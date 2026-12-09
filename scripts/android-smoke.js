// Smoke test of a real APK on an Android emulator (CI runs it after the test build; see .github/workflows/ci.yml).
// Installs the APK, opens it as a new player would, and drives the page inside the app through the WebView's DevTools
// connection and adb: the game draws in Rubik inside the native app, the back button closes the welcome and help
// sheets, then leaves a game, then puts the app away; copying reaches the phone's clipboard, the phone's dark mode
// reaches the page, phones stay upright, and nothing crashes or logs a page error.
// On a phone whose WebView is older than the app needs (android.minWebViewVersion, e.g. the Android 8 emulator), it
// checks the app shows the page that asks for a WebView update instead, and doesn't crash.
// usage: node scripts/android-smoke.js <apk> [package]     (needs adb with one device attached)
const { execFileSync } = require('child_process');
const fs = require('fs');
const APK = process.argv[2];
const PKG = process.argv[3] || 'io.github.umbrit.turnaround.dev';
const ACT = `${PKG}/io.github.umbrit.turnaround.MainActivity`;
const SHOTS = process.env.SHOTS || '/tmp/shots';
const adb = (...a) => execFileSync('adb', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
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
    const pid = adb('shell', 'pidof', PKG).trim();
    const sock = pid && adb('shell', 'cat', '/proc/net/unix').split('\n').map(l => (l.match(/@(webview_devtools_remote_\d+)/) || [])[1]).find(s => s === 'webview_devtools_remote_' + pid);
    if (sock) {
      adb('forward', 'tcp:9333', 'localabstract:' + sock);
      try {
        const list = await (await fetch('http://127.0.0.1:9333/json')).json();
        const page = list.find(t => t.type === 'page' && /^https?:\/\/localhost/.test(t.url));
        if (page) {
          ws = new WebSocket(page.webSocketDebuggerUrl);
          await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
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
  const d = await p;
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
  const url = await connect();
  ok(/^https:\/\/localhost\/?/.test(url), 'the app serves its page from https://localhost', url);
  const wv = +((/Chrome\/(\d+)/.exec(await js('navigator.userAgent')) || [])[1] || 0);
  console.log(`  Android API level ${tryAdb('shell', 'getprop', 'ro.build.version.sdk').trim()}, WebView ${wv}; the game needs WebView ${MIN} or later`);
  if (wv < MIN) { await oldWebView(url); return finish(); }
  ok(await until("typeof Shell !== 'undefined' && !!document.querySelector('#view h1, #view .hub')"), 'the Today screen is drawn');
  await sleep(1500);
  shot('today');
  const s = await js(`(async () => { await document.fonts.ready; const cx = window.capacitorExports; return {
    native: cx.Capacitor.isNativePlatform(), platform: cx.Capacitor.getPlatform(), build: window.TURNAROUND_BUILD,
    rubik: document.fonts.check('800 20px Rubik'), view: Shell.view, dark: matchMedia('(prefers-color-scheme: dark)').matches,
    top: getComputedStyle(document.querySelector('.top')).paddingTop, size: [innerWidth, innerHeight], webview: (navigator.userAgent.match(/Chrome\\/[\\d.]+/) || [''])[0] }; })()`);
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
  ok(/saved in this app only/.test(small), 'settings say games are saved in this app');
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
  let dark = await until("matchMedia('(prefers-color-scheme: dark)').matches", 8000);
  if (!dark && wv < 109) {
    /* WebView 91 (Android 12's own) only takes the phone's dark mode when the app opens; 109 and later follow a
       switch while it's open. Phones update their WebView, so most have the newer behaviour. */
    console.log(`  note: WebView ${wv} doesn't pass a dark mode switch to an open app, so checking it at the next launch`);
    adb('shell', 'am', 'force-stop', PKG);
    adb('shell', 'am', 'start', '-W', '-n', ACT);
    if (ws) ws.close();
    await connect();
    dark = await until("matchMedia('(prefers-color-scheme: dark)').matches", 8000);
    ok(dark, 'the phone’s dark mode reaches the page when the app opens');
  } else ok(dark, 'the phone’s dark mode reaches the page');
  await sleep(500);
  shot('today-dark');
  adb('shell', 'cmd', 'uimode', 'night', 'no');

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
  ok(/^https:\/\/[^_]+$/.test(p.site), 'and to the website, to play in the browser', p.site);
  ok(p.fits, 'it fits the screen', p.size);
  ok(resumed().includes(PKG), 'the app stays open', resumed());
}

/* nothing went wrong underneath: no crash or freeze of the app, no error from the page */
function finish() {
  const pid = tryAdb('shell', 'pidof', PKG).trim();
  const log = adb('logcat', '-d', '-v', 'brief').split('\n');
  const crash = log.filter(l => /^E\/AndroidRuntime/.test(l) && l.includes('Process: ' + PKG + ','));
  const anr = log.filter(l => l.includes('ANR in ' + PKG));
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
