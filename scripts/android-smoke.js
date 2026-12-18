// Smoke test of a real APK on an Android emulator (CI runs it after the test build; see .github/workflows/ci.yml).
// Installs the APK, opens it as a new player would, and drives the page inside the app through the WebView's DevTools
// connection and adb: the game draws in Rubik inside the native app, the back button closes the welcome and help
// sheets, then leaves a game, then puts the app away; copying reaches the phone's clipboard, the phone's dark mode
// reaches the page, phones stay upright, and nothing crashes or logs a page error.
// On a phone whose WebView is older than the app needs (android.minWebViewVersion, e.g. the Android 8 emulator), it
// checks the app shows the page that asks for a WebView update instead, and doesn't crash.
// With UPDATE_APK (a newer build of the same app) it also plays the whole of self-updating against a pretend website
// served from this computer (the test APK is built to ask http://10.0.2.2:8099/): a newer page is downloaded and used
// by the next start, a page that never starts is dropped for the one inside the APK, and a new app file is offered as a plain
// download link (the app never installs anything itself).
// usage: node scripts/android-smoke.js <apk> [package]     (needs adb with one device attached)
const { execFileSync } = require('child_process');
const fs = require('fs');
const http = require('http');
const crypto = require('crypto');
const APK = process.argv[2];
const PKG = process.argv[3] || 'io.github.umbrit.turnaround.dev';
const ACT = `${PKG}/io.github.umbrit.turnaround.MainActivity`;
const SHOTS = process.env.SHOTS || '/tmp/shots';
const adb = (...a) => execFileSync('adb', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
let earlyLog = [];
const tryAdb = (...a) => { try { return adb(...a); } catch (e) { return ''; } }; /* for commands older Androids lack */
const MIN = require('../capacitor.config.json').android.minWebViewVersion;
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (cond, msg, extra) => { console.log(`${cond ? '  ok  ' : '  FAIL'} ${msg}${extra !== undefined ? ' ' + JSON.stringify(extra) : ''}`); if (!cond) fails++; };
fs.mkdirSync(SHOTS, { recursive: true });
const shot = name => fs.writeFileSync(`${SHOTS}/android-${name}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p']));

/* ---------- the page inside the app, over the WebView's DevTools socket ---------- */
let ws = null, seq = 0;
const waiting = new Map();
async function connect() {
  for (let i = 0; i < 60; i++) {
    const pid = tryAdb('shell', 'pidof', PKG).trim();
    const sock = pid && adb('shell', 'cat', '/proc/net/unix').split('\n').map(l => (l.match(/@(webview_devtools_remote_\d+)/) || [])[1]).find(s => s === 'webview_devtools_remote_' + pid);
    if (sock) {
      adb('forward', 'tcp:9333', 'localabstract:' + sock);
      try {
        const list = await (await fetch('http://127.0.0.1:9333/json')).json();
        const page = list.find(t => t.type === 'page' && /^https?:\/\/localhost/.test(t.url));
        if (page) {
          ws = new WebSocket(page.webSocketDebuggerUrl);
          await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; setTimeout(() => rej(new Error('DevTools socket did not open')), 8000); });
          ws.onmessage = m => { const d = JSON.parse(m.data); if (waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } };
          return page.url;
        }
      } catch (e) { /* not ready yet */ }
    }
    await sleep(1000);
  }
  throw new Error('could not reach the page inside the app');
}
async function js(expr) {
  const id = ++seq;
  const p = new Promise(r => waiting.set(id, r));
  ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: expr, awaitPromise: true, returnByValue: true } }));
  /* a page that is reloading or going away never answers: give up on that call after a while instead of hanging the test */
  const d = await Promise.race([p, new Promise((_, rej) => setTimeout(() => { waiting.delete(id); rej(new Error('no answer from the page: ' + expr.slice(0, 80))); }, 60000))]);
  if (d.result && d.result.exceptionDetails) throw new Error('page error: ' + JSON.stringify(d.result.exceptionDetails.exception || d.result.exceptionDetails.text));
  return d.result && d.result.result ? d.result.result.value : undefined;
}
async function until(expr, ms = 15000) {
  const end = Date.now() + ms;
  while (Date.now() < end) { try { if (await js(expr)) return true; } catch (e) { /* page still loading */ } await sleep(300); }
  return false;
}
const resumed = () => /(mResumedActivity|topResumedActivity|ResumedActivity)[^\n]*/.exec(adb('shell', 'dumpsys', 'activity', 'activities'))?.[0] || '';
const back = async () => { adb('shell', 'input', 'keyevent', 'KEYCODE_BACK'); await sleep(900); };
/* the window that gets key presses and may read the clipboard: a CI emulator sometimes puts a system dialog
   ("System UI isn't responding") over the app, which would swallow every back press */
const focused = () => ((/mCurrentFocus=([^\n]*)/.exec(adb('shell', 'dumpsys', 'window')) || [])[1] || '').trim();
async function inFront(why) {
  for (let i = 0; i < 10; i++) {
    const f = focused();
    if (f.includes(PKG)) return true;
    console.log(`  (before ${why}: the phone's focus is on ${f || 'nothing'}; closing system dialogs and bringing the app back)`);
    if (i === 0) shot('not-in-focus');
    adb('shell', 'am', 'broadcast', '-a', 'android.intent.action.CLOSE_SYSTEM_DIALOGS');
    adb('shell', 'am', 'start', '-W', '-n', ACT);
    await sleep(1500);
  }
  return false;
}

(async () => {
  /* no crash or "isn't responding" dialogs over the app (crashes and freezes still reach the log, checked at the end) */
  tryAdb('shell', 'settings', 'put', 'global', 'hide_error_dialogs', '1');
  tryAdb('shell', 'am', 'broadcast', '-a', 'android.intent.action.CLOSE_SYSTEM_DIALOGS');
  /* and the screen stays on and unlocked for the whole test */
  tryAdb('shell', 'svc', 'power', 'stayon', 'true');
  tryAdb('shell', 'input', 'keyevent', 'KEYCODE_WAKEUP');
  tryAdb('shell', 'wm', 'dismiss-keyguard');
  console.log(`installing ${APK}`);
  adb('install', '-r', APK);
  tryAdb('logcat', '-c'); /* older emulators sometimes refuse; the log checks only look at this app's lines */
  tryAdb('shell', 'cmd', 'uimode', 'night', 'no');
  adb('shell', 'am', 'start', '-W', '-n', ACT);
  /* a slow CI emulator now and then never shows the page on its first start: start the app again, up to twice, before giving up.
     Only an unreachable page is retried; a failed check is never retried. */
  let url;
  for (let tryNo = 1; ; tryNo++) {
    try { url = await connect(); break; }
    catch (e) {
      if (tryNo >= 3) throw e;
      console.log(`  (the page was not reachable on start ${tryNo}; starting the app again)`);
      shot('first-start-unreachable');
      tryAdb('shell', 'am', 'force-stop', PKG); await sleep(1500);
      tryAdb('shell', 'input', 'keyevent', 'KEYCODE_WAKEUP');
      adb('shell', 'am', 'start', '-W', '-n', ACT);
    }
  }
  ok(/^https:\/\/localhost\/?/.test(url), 'the app serves its page from https://localhost', url);
  const wv = +((/Chrome\/(\d+)/.exec(await js('navigator.userAgent')) || [])[1] || 0);
  console.log(`  Android API level ${tryAdb('shell', 'getprop', 'ro.build.version.sdk').trim()}, WebView ${wv}; the game needs WebView ${MIN} or later`);
  if (wv < MIN) { await oldWebView(url); return finish(); }
  ok(await until("typeof Shell !== 'undefined' && !!document.querySelector('#view h1, #view .hub')"), 'the Today screen is drawn');
  await sleep(1500);
  shot('today');
  /* a CI emulator now and then leaves the page frozen on its first start: start the app afresh once before calling it broken */
  const probe = () => js(`(async () => { await document.fonts.ready; const cx = window.capacitorExports; return {
    native: cx.Capacitor.isNativePlatform(), platform: cx.Capacitor.getPlatform(), build: window.TURNAROUND_BUILD,
    rubik: document.fonts.check('800 20px Rubik'), view: Shell.view, dark: matchMedia('(prefers-color-scheme: dark)').matches,
    top: getComputedStyle(document.querySelector('.top')).paddingTop, size: [innerWidth, innerHeight], webview: (navigator.userAgent.match(/Chrome\\/[\\d.]+/) || [''])[0] }; })()`);
  let s;
  try { s = await probe(); } catch (e) { console.log('  (the page did not answer on its first start; starting the app again)'); shot('first-start-stuck'); await relaunch(); s = await probe(); }

  /* The cold first start of a CI emulator can be slow enough for Android to log an ANR for it, whatever the app does.
     Keep that early log for crashes and page errors, but only count freezes from here on. */
  earlyLog = tryAdb('logcat', '-d', '-v', 'brief').split('\n');
  tryAdb('logcat', '-c');
  console.log('  page:', JSON.stringify(s));
  ok(s.native && s.platform === 'android', 'the page knows it is in the Android app');
  ok(s.build && s.build.target === 'app', 'the app build of the page', s.build);
  ok(s.rubik, 'Rubik is loaded from inside the APK');
  ok(s.view === 'today' && !s.dark, 'opens on Today, light in light mode');
  const upd = await js("fetch('/update-webview.html').then(r => r.ok ? r.text() : '').then(t => t.includes('play.google.com') && !t.includes('__SITE'))");
  ok(upd, 'the page for phones with an old WebView is inside the APK');

  /* back, as a new player meets it: the welcome sheet, settings, a game's how-to-play, the game, then away */
  const where = async () => (await js('JSON.stringify({ view: Shell.view, sheet: Shell.sheetOpen, hash: location.hash })')) + ' focus: ' + focused();
  ok(await until('Shell.sheetOpen', 5000), 'a new player is welcomed with a sheet');
  ok(await inFront('pressing back'), 'the app has the phone’s focus', focused());
  shot('welcome');
  await back();
  ok(await until('!Shell.sheetOpen && Shell.view === "today"', 3000), 'back closes the welcome sheet', await where());
  await js("document.querySelector('[data-act=settings]').click()");
  ok(await until('Shell.sheetOpen', 3000), 'settings open');
  shot('settings');
  const small = await js("[...document.querySelectorAll('#sheet .small')].map(e => e.textContent).join(' ')");
  ok(/saved in this app only/i.test(small), 'settings say games are saved in this app');
  await back();
  ok(await until('!Shell.sheetOpen && Shell.view === "today"', 3000), 'back closes settings', await where());
  await js("Shell.open('jargon')");
  ok(await until('Shell.view === "jargon" && Shell.sheetOpen', 3000), 'a game opens, with how to play on the first visit', await where());
  await back();
  ok(await until('!Shell.sheetOpen && Shell.view === "jargon"', 3000), 'back closes how to play and stays in the game', await where());
  shot('jargon');
  await back();
  ok(await until('Shell.view === "today" && !location.hash', 3000), 'back leaves the game for Today', await where());
  ok(resumed().includes(PKG), 'the app is still in front', resumed());
  await back();
  let gone = false;
  for (let i = 0; i < 12 && !gone; i++) { gone = !resumed().includes(PKG); if (!gone) await sleep(500); }
  ok(gone, 'back on Today puts the app away', resumed());
  adb('shell', 'am', 'start', '-W', '-n', ACT);
  await sleep(1200);
  ok(await until('Shell.view === "today" && !Shell.sheetOpen', 5000), 'opening it again goes straight back to Today', await where());

  /* copying (Android lets only the app in focus read the clipboard back) */
  await inFront('copying');
  const clip = await js("(async () => { try { await navigator.clipboard.writeText('Turnaround No. 3 test'); return (await window.capacitorExports.registerPlugin('Clipboard').read()).value; } catch (e) { return 'error: ' + e.message; } })()");
  ok(clip === 'Turnaround No. 3 test', 'copying reaches the phone clipboard', clip);

  /* phones stay upright */
  adb('shell', 'settings', 'put', 'system', 'accelerometer_rotation', '0');
  adb('shell', 'settings', 'put', 'system', 'user_rotation', '1');
  await sleep(1500);
  const orient = await js('screen.orientation.type + " " + innerWidth + "x" + innerHeight');
  ok(/^portrait/.test(orient), 'turning the phone keeps the game upright', orient);
  adb('shell', 'settings', 'put', 'system', 'user_rotation', '0');

  /* dark mode follows the phone */
  adb('shell', 'cmd', 'uimode', 'night', 'yes');
  await sleep(2500);
  if (!ws || ws.readyState !== 1) await connect();
  const dark = await until("matchMedia('(prefers-color-scheme: dark)').matches", 8000);
  ok(dark, 'the phone’s dark mode reaches the page');
  await sleep(500);
  shot('today-dark');
  adb('shell', 'cmd', 'uimode', 'night', 'no');

  /* the daily reminder: the native side keeps the next one, and a notification really shows */
  tryAdb('shell', 'pm', 'grant', PKG, 'android.permission.POST_NOTIFICATIONS');
  const R = "window.capacitorExports.registerPlugin('Reminder')";
  const when = Date.now() + 20 * 3600e3;
  const sch = await js(`${R}.schedule({ at: ${when}, hour: 19, minute: 0, title: 'Turnaround', body: 'test body', alt: 'alt' }).then(r => JSON.stringify(r), e => 'ERR ' + e)`);
  ok(/"allowed":true/.test(sch), 'a daily reminder can be set and notifications are allowed', sch);
  const st = await js(`${R}.status().then(r => JSON.stringify(r), e => 'ERR ' + e)`);
  ok(new RegExp(`"scheduled":true.*"at":${when}|"at":${when}.*"scheduled":true`).test(st), 'the native side keeps the next reminder', st);
  await js(`${R}.test({ title: 'Turnaround', body: 'smoke reminder' }).then(() => 'ok', e => 'ERR ' + e)`);
  await sleep(1500);
  ok(/smoke reminder/.test(tryAdb('shell', 'dumpsys', 'notification', '--noredact')), 'a reminder notification shows on the phone');
  await js(`${R}.cancel().then(() => 'ok')`);
  ok(/"scheduled":false/.test(await js(`${R}.status().then(r => JSON.stringify(r))`)), 'switching it off clears it');
  /* the home-screen widget: the page's note is kept, and the native side words it from the clock */
  const W = "window.capacitorExports.registerPlugin('Widget')";
  const dayNo = await js('Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5)');
  await js(`${W}.update({ day: ${dayNo}, played: true, streak: 4 }).then(() => 'ok', e => 'ERR ' + e)`);
  ok(/done \| 4 day streak/.test(await js(`${W}.status().then(r => r.text, e => 'ERR ' + e)`)), 'the widget says done with a 4 day streak');
  await js(`${W}.update({ day: ${dayNo} - 1, played: true, streak: 4 }).then(() => 'ok')`);
  ok(/not played \| 4 day streak at stake/.test(await js(`${W}.status().then(r => r.text)`)), 'a new day: not played, streak at stake');
  await js(`${W}.update({ day: ${dayNo} - 3, played: true, streak: 4 }).then(() => 'ok')`);
  ok(/not played \| Start a streak/.test(await js(`${W}.status().then(r => r.text)`)), 'after missed days the streak is gone');

  if (process.env.UPDATE_APK) await selfUpdate();
  finish();
})().catch(e => { console.error(e); try { console.log(adb('logcat', '-d', '-t', '120', '-v', 'brief')); } catch (x) { /* no log */ } process.exit(1); });

/* a phone whose WebView is too old for the game: the app shows the page that asks for an update */
async function oldWebView(url) {
  ok(/\/update-webview\.html$/.test(url), 'a WebView too old for the game gets the page that asks for an update', url);
  await sleep(3500); /* the launch screen hides itself after 3 seconds, as the game isn't there to hide it */
  shot('update-webview');
  const p = JSON.parse(await js(`JSON.stringify({ play: !!document.querySelector('a[href="https://play.google.com/store/apps/details?id=com.google.android.webview"]'),
    site: (document.querySelector('.small a') || {}).href || '', fits: document.documentElement.scrollWidth <= innerWidth, size: [innerWidth, innerHeight] })`));
  ok(p.play, 'it links to Android System WebView on Google Play');
  ok(/^https?:\/\/[^_]+$/.test(p.site), 'and to the website, to play in the browser', p.site);
  ok(p.fits, 'it fits the screen', p.size);
  ok(resumed().includes(PKG), 'the app stays open', resumed());
}


/* ---------- self-updating, against a pretend website on this computer ---------- */
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const PLUG = "window.capacitorExports.registerPlugin('LiveUpdate')";
const PORT = 8099;
const fake = { mode: 'live', hits: [] };
function startFakeSite(apkPath, updateApk) {
  const names = execFileSync('unzip', ['-Z1', apkPath], { encoding: 'utf8' }).split('\n').filter(n => n.startsWith('assets/public/') && !n.endsWith('/'));
  const bundled = {};
  for (const n of names) bundled[n.slice('assets/public/'.length)] = execFileSync('unzip', ['-p', apkPath, n], { maxBuffer: 64 * 1024 * 1024 });
  const upd = fs.readFileSync(updateApk);
  /* the page of a pretend newer build: the same files, a newer version in the page, and (when asked) one that never says it has started */
  const files = mode => {
    const out = {};
    const build = mode === 'bad' ? 1000 : 999;
    for (const [f, b] of Object.entries(bundled)) {
      if (f !== 'index.html') { out[f] = b; continue; }
      let html = b.toString('utf8');
      html = html.replace(/window\.TURNAROUND_BUILD=(\{.*?\})<\/script>/, (m, j) => {
        const o = JSON.parse(j);
        o.version = '9.9.' + build; o.build = build;
        return 'window.TURNAROUND_BUILD=' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
      });
      if (mode === 'bad') html = html.replace('Live.ok()', 'Promise.resolve()');
      html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, () => `<!--pretend-${build}--></body>`);
      out[f] = Buffer.from(html);
    }
    return out;
  };
  const srv = http.createServer((req, res) => {
    const url = req.url.split('?')[0];
    fake.hits.push(url);
    const send = (code, body, type) => { res.writeHead(code, { 'Content-Type': type || 'application/octet-stream', 'Access-Control-Allow-Origin': '*' }); res.end(body); };
    const mode = fake.mode === 'apk' ? 'live' : fake.mode;
    const set = files(mode);
    if (url === '/version.json') {
      const build = mode === 'bad' ? 1000 : 999;
      const v = { version: '9.9.' + build, build, date: '1 Jan 2027', commit: '', apk: null, nativeApi: 1,
        live: { build, files: Object.entries(set).map(([path, b]) => ({ path, size: b.length, sha256: sha(b) })) } };
      if (fake.mode === 'apk') Object.assign(v, { apk: 'turnaround.apk', nativeApi: 3, apkSize: upd.length, apkSha256: sha(upd) });
      return send(200, JSON.stringify(v), 'application/json');
    }
    if (url === '/turnaround.apk') return send(200, upd, 'application/vnd.android.package-archive');
    const m = /^\/app\/(.+)$/.exec(url);
    if (m && set[m[1]]) return send(200, set[m[1]], m[1].endsWith('.html') ? 'text/html' : 'application/octet-stream');
    send(404, 'no');
  });
  return new Promise(res => srv.listen(PORT, '0.0.0.0', () => res(srv)));
}
async function relaunch() {
  console.log('  (restarting the app)');
  try { if (ws) ws.close(); } catch (e) { /* already gone */ }
  ws = null;
  adb('shell', 'am', 'force-stop', PKG);
  await sleep(600);
  adb('shell', 'am', 'start', '-W', '-n', ACT);
  const u = await connect();
  console.log('  (page up at ' + u + ')');
  if (!(await until("typeof Shell !== 'undefined' && !!document.querySelector('#view h1, #view .hub')", 25000))) {
    console.log('  (the Today screen did not appear after a restart)');
    shot('restart-stuck');
    console.log('  resumed: ' + resumed() + ' | focus: ' + focused());
    const lines = adb('logcat', '-d', '-v', 'brief').split('\n').filter(l => /Capacitor|chromium|AndroidRuntime|turnaround|WebView|FATAL/i.test(l));
    console.log(lines.slice(-50).join('\n'));
    console.log('  page says: ' + await js('document.readyState + " " + location.href + " " + typeof Shell + " " + document.body.innerText.slice(0, 120)').catch(e => String(e)));
  }
}
const pageBuild = () => js('window.TURNAROUND_BUILD.build');
const info = () => js(`${PLUG}.getInfo()`);
async function tapButton(re, ms = 25000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    tryAdb('shell', 'uiautomator', 'dump', '/sdcard/ui.xml');
    const xml = tryAdb('shell', 'cat', '/sdcard/ui.xml');
    for (const n of xml.match(/<node [^>]*>/g) || []) {
      const t = (/ text="([^"]*)"/.exec(n) || [])[1] || '';
      const b = /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(n);
      if (re.test(t) && b && /clickable="true"/.test(n)) {
        adb('shell', 'input', 'tap', String(Math.round((+b[1] + +b[3]) / 2)), String(Math.round((+b[2] + +b[4]) / 2)));
        return t;
      }
    }
    await sleep(1000);
  }
  return '';
}

async function selfUpdate() {
  console.log('self-updating');
  const server = await startFakeSite(APK, process.env.UPDATE_APK);
  const isTest = await js('window.TURNAROUND_BUILD.site');
  ok(isTest === `http://10.0.2.2:${PORT}/`, 'this test build asks the pretend website', isTest);
  const have = await info();
  ok(have.nativeApi === 2 && have.versionCode >= 1, 'the native side answers', have);
  ok((await pageBuild()) === 0, 'it starts on the page inside the APK');

  /* 1. a newer page is downloaded, then used from the next start */
  fake.mode = 'live';
  await relaunch();
  ok(await until(`${PLUG}.getInfo().then(i => i.staged === 999)`, 40000), 'a newer page is downloaded and kept, with every file checked', await info());
  ok(fake.hits.includes('/app/index.html') && fake.hits.some(h => h.includes('/app/fonts/')), 'its page and fonts came from the website', fake.hits.slice(0, 8));
  ok((await pageBuild()) === 0, 'the page in use is not swapped under the player’s hands');
  await relaunch();
  ok((await pageBuild()) === 999, 'the next start uses the new page', await pageBuild());
  ok(await js("document.documentElement.outerHTML.includes('pretend-999') && document.fonts.check('800 20px Rubik')"), 'it is the downloaded one, in its own font');
  ok(await until(`${PLUG}.getInfo().then(i => i.tries === 0)`, 8000), 'the page says it started, so it stays', await info());
  const run = (await info()).running;
  ok(/\/files\/live\/b999$/.test(run || ''), 'the app serves it from its own storage', run);
  shot('live-update');
  await js("document.querySelector('[data-act=settings]').click()");
  ok(await until("/9\\.9\\.999/.test(document.querySelector('#sheet .app-ver').textContent)", 3000), 'Settings show the new version');
  await js('Shell.closeSheet()');

  /* 2. a page that never says it started is dropped after three tries, and the one inside the APK comes back */
  fake.mode = 'bad';
  await relaunch();
  ok(await until(`${PLUG}.getInfo().then(i => i.staged === 1000)`, 40000), 'a newer page that will not start is downloaded', await info());
  const seen = [];
  for (let i = 0; i < 4; i++) { await relaunch(); seen.push(await pageBuild()); }
  ok(seen.join() === '1000,1000,1000,0', 'after three starts that never finish, the page inside the APK comes back', seen);
  await sleep(6000);
  const after = await info();
  ok(after.staged === 0 && (await pageBuild()) === 0, 'and the broken page is not downloaded again', after);
  ok(await js("!!document.querySelector('#view h1, #view .hub')"), 'the game plays');

  /* 3. a page that needs a newer native side: the new app file is downloaded, checked and handed to Android */
  fake.mode = 'apk';
  await relaunch();
  await sleep(5000);
  await js("document.querySelector('[data-act=settings]').click()");
  ok(await until("!!document.querySelector('a[href$=\"turnaround.apk\"]')", 5000), 'Settings offer the app update as a plain download link');
  shot('app-update');
  ok(!(await js("!!document.querySelector('[data-act=apk-install]')")), 'the app does not install anything itself');
  const perms = tryAdb('shell', 'dumpsys', 'package', PKG);
  ok(!/REQUEST_INSTALL_PACKAGES/.test(perms), 'and holds no install permission');
  server.close();
}

/* nothing went wrong underneath: no crash or freeze of the app, no error from the page */
function finish() {
  const pid = tryAdb('shell', 'pidof', PKG).trim();
  const late = adb('logcat', '-d', '-v', 'brief').split('\n');
  const log = [...earlyLog, ...late];
  const crash = log.filter(l => /^E\/AndroidRuntime/.test(l) && l.includes('Process: ' + PKG + ','));
  const anr = late.filter(l => l.includes('ANR in ' + PKG));
  ok(!crash.length && !anr.length, 'no crash or freeze in the log', [...crash, ...anr].slice(0, 5));
  const mine = new RegExp('\\(\\s*' + pid + '\\):');
  const jsErr = log.filter(l => /^E\/Capacitor\/Console/.test(l) || (pid && mine.test(l) && /Uncaught /.test(l)));
  /* the update check asks the live website; before the site is up (or with no network) the WebView logs that as an
     error, which the app shrugs off. test/live.js checks the real thing after each release. */
  const away = jsErr.filter(l => l.includes('version.json'));
  if (away.length) console.log(`  note: the update check couldn't reach the website (${away.length}x), so it will try again later`);
  ok(jsErr.length === away.length, 'no page errors in the log', jsErr.filter(l => !away.includes(l)).slice(0, 5));
  if (ws) ws.close();
  console.log(fails ? `${fails} Android check(s) failed` : 'Android smoke test passed');
  process.exit(fails ? 1 : 0);
}
