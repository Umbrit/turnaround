// The website and the Android app's page, in headless Chrome (run `npm run build` first).
// Website (site/, served under /turnaround/ like GitHub Pages): loads clean, asks no other site for anything, uses
// the bundled Rubik, is installable (manifest, icons, CDP's installability check), the service worker takes over
// and the game still opens offline, the settings sheet shows the version, and missing pages get the 404 page.
// App (www/, served at the root like the APK's https://localhost): runs against a stand-in for Android's Capacitor
// bridge (the real native-bridge.js, with the native side faked), so the launch screen is hidden, the back button
// closes a sheet, then a game, then puts the app away, copying goes through the native clipboard, and a newer
// version on the website is announced once with a download in settings.
// usage: node test/web.js
const fs = require('fs');
const path = require('path');
let pw;
try { pw = require('playwright'); } catch (e) { pw = require('/opt/node22/lib/node_modules/playwright'); }
const { serve } = require('../scripts/serve.js');
const ROOT = path.join(__dirname, '..');
const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const INFO = JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'version.json'), 'utf8'));
const SITE = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).turnaround.site;
let fails = 0;
const ok = (cond, msg, extra) => { console.log(`${cond ? '  ok  ' : '  FAIL'} ${msg}${!cond && extra !== undefined ? ' ' + JSON.stringify(extra) : ''}`); if (!cond) fails++; };
const seen = { v: 1, set: { review: false, anim: true, hard: false, test: true }, seen: { welcome: true, case: true, jargon: true, shock: true, brk: true, gap: true, mix: true, rank: true, staff: true, path: true }, pretend: null, days: {} };

function watch(p, origin) {
  const w = { errors: [], away: [] };
  p.on('pageerror', e => w.errors.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') w.errors.push('console: ' + m.text()); });
  p.on('request', r => { const u = r.url(); if (!u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('blob:')) w.away.push(u); });
  return w;
}

async function website(browser) {
  console.log('website');
  const srv = await serve(path.join(ROOT, 'site'), 0, '/turnaround/');
  const origin = `http://127.0.0.1:${srv.address().port}`, url = origin + '/turnaround/';
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 } });
  const p = await ctx.newPage();
  const w = watch(p, origin);
  await p.addInitScript(s => { if (!localStorage.getItem('turnaround.app.v1')) localStorage.setItem('turnaround.app.v1', JSON.stringify(s)); }, seen);
  const res = await p.goto(url);
  ok(res.status() === 200, 'the page loads');
  await p.evaluate(() => document.fonts.ready);
  ok(await p.$('#view .hub, #view h1') !== null, 'the Today screen is drawn');
  ok(await p.evaluate(() => document.fonts.check('800 20px Rubik') && [...document.fonts].some(f => f.family.replace(/"/g, '') === 'Rubik' && f.status === 'loaded')), 'Rubik comes from the bundled fonts');
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.logo, h1')).fontFamily.startsWith('Rubik')), 'the page uses Rubik');

  /* the manifest and icons */
  const man = await (await p.request.get(url + 'manifest.webmanifest')).json();
  ok(man.name === 'Turnaround' && man.display === 'standalone' && man.start_url === './' && man.scope === './', 'manifest basics', man);
  for (const ic of [...man.icons, ...(man.screenshots || [])]) {
    const r = await p.request.get(url + ic.src);
    const b = await r.body();
    const dims = `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
    ok(r.status() === 200 && r.headers()['content-type'] === 'image/png' && dims === ic.sizes, `${ic.src} is a ${ic.sizes} PNG`, { status: r.status(), dims });
  }
  ok(man.icons.some(i => i.purpose === 'maskable' && i.sizes === '512x512') && man.icons.some(i => i.purpose === 'any' && i.sizes === '192x192'), 'has the icons Android needs');
  const cdp = await ctx.newCDPSession(p);
  /* a test browser is always a private window, which can't install anything: that one complaint doesn't count */
  const inst = (await cdp.send('Page.getInstallabilityErrors')).installabilityErrors.filter(e => e.errorId !== 'in-incognito');
  ok(inst.length === 0, 'Chrome says it can be installed', inst);
  const am = await cdp.send('Page.getAppManifest');
  ok(!am.errors.length, 'Chrome reads the manifest without complaint', am.errors);

  /* the head */
  const head = await p.evaluate(() => ({
    og: document.querySelector('meta[property="og:image"]')?.content, canon: document.querySelector('link[rel=canonical]')?.href,
    themes: [...document.querySelectorAll('meta[name=theme-color]')].map(m => [m.content, m.media]), robots: document.querySelector('meta[name=robots]')?.content,
    build: window.TURNAROUND_BUILD
  }));
  ok(head.og === SITE + 'og.png' && head.canon === SITE, 'link preview and canonical address point at the live site', head);
  ok(head.themes.length === 2 && head.themes[0][1] === '(prefers-color-scheme: dark)', 'a dark theme colour comes before the yellow one', head.themes);
  ok(head.build && head.build.version === INFO.version && head.build.target === 'web', 'the page knows its version', head.build);

  /* settings: the version line and the install rows fit */
  await p.click('[data-act=settings]');
  await p.waitForTimeout(250);
  const set = await p.evaluate(() => ({ ver: document.querySelector('#sheet .app-ver')?.textContent, small: [...document.querySelectorAll('#sheet .small')].map(e => e.textContent).join(' '), wide: document.querySelector('#sheet-in').scrollWidth - document.querySelector('#sheet-in').clientWidth }));
  ok(set.ver && set.ver.includes(INFO.version), 'settings show the version', set.ver);
  ok(/saved in this browser only/i.test(set.small), 'settings say games are saved in this browser', set.small);
  ok(set.wide <= 0, 'the settings sheet fits a 360px phone', set.wide);
  await p.keyboard.press('Escape');

  /* offline */
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload();
  await p.evaluate(() => document.fonts.ready);
  ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'the service worker looks after the page');
  await ctx.setOffline(true);
  await p.reload();
  await p.evaluate(() => document.fonts.ready);
  ok(await p.$('#view .hub, #view h1') !== null, 'with no connection the game still opens');
  ok(await p.evaluate(() => document.fonts.check('800 20px Rubik')), 'and still has its font');
  await p.evaluate(() => Shell.open('jargon'));
  await p.waitForTimeout(300);
  ok(await p.evaluate(() => Shell.view) === 'jargon', 'and a game opens offline');
  await ctx.setOffline(false);

  /* the rest of the site */
  const nf = await p.request.get(url + 'no-such-page');
  ok(nf.status() === 404 && (await nf.text()).includes('gone under') && (await nf.text()).includes('href="/turnaround/"'), 'missing pages get the 404 page, which links home');
  const v = await (await p.request.get(url + 'version.json')).json();
  ok(v.version === INFO.version && Number.isInteger(v.build), 'version.json', v);
  /* live updates: version.json lists the app's page and fonts, and every listed file is there with the hash it claims */
  const crypto = require('crypto');
  const listed = (v.live && v.live.files) || [];
  const bad = listed.filter(f => { const fp = path.join(ROOT, 'site/app', f.path); return !fs.existsSync(fp) || crypto.createHash('sha256').update(fs.readFileSync(fp)).digest('hex') !== f.sha256 || fs.statSync(fp).size !== f.size; });
  ok(v.live && v.live.build === v.build && listed.some(f => f.path === 'index.html') && listed.some(f => /\.woff2$/.test(f.path)) && !bad.length, 'version.json lists the app page and fonts for live updates, each with its hash', bad.map(f => f.path));
  ok(Number.isInteger(v.nativeApi) && v.nativeApi === JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).turnaround.nativeApi, 'version.json says which native side the page needs', v.nativeApi);
  const java = fs.readFileSync(path.join(ROOT, 'android/app/src/main/java/io/github/umbrit/turnaround/LiveUpdatePlugin.java'), 'utf8');
  ok(v.nativeApi <= +(java.match(/NATIVE_API = (\d+);/) || [])[1], 'and the app’s native side (LiveUpdatePlugin.NATIVE_API) is at least that new');
  ok((await p.request.get(url + 'robots.txt')).status() === 200 && (await p.request.get(url + 'og.png')).status() === 200, 'robots.txt and the link preview image');
  ok(w.away.length === 0, 'nothing is fetched from any other site', w.away.slice(0, 5));
  ok(w.errors.length === 0, 'no errors in the console', w.errors);
  await ctx.close();
  await landing(browser, origin);
  srv.close();
}

/* the download page people are sent to: site/get/ */
async function landing(browser, origin) {
  console.log('download page');
  const url = origin + '/turnaround/get/';
  for (const [wd, ht] of [[360, 740], [1280, 800]]) {
    const ctx = await browser.newContext({ viewport: { width: wd, height: ht } });
    const p = await ctx.newPage();
    const w = watch(p, origin);
    const res = await p.goto(url);
    ok(res.status() === 200, `${wd}px: /get/ loads`);
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
    const d = await p.evaluate(() => ({
      apk: [...document.querySelectorAll('a[data-apk]')].map(a => a.href), play: [...document.querySelectorAll('a')].filter(a => /Play in your browser/.test(a.textContent)).map(a => a.href),
      broken: [...document.images].filter(i => !i.naturalWidth).map(i => i.src), over: document.documentElement.scrollWidth - innerWidth,
      robots: document.querySelector('meta[name=robots]')?.content, h1: document.querySelector('h1')?.textContent, font: getComputedStyle(document.querySelector('h1')).fontFamily,
      steps: document.querySelectorAll('ol.steps li').length, faq: document.querySelectorAll('details').length, unknown: /unknown sources/i.test(document.body.textContent) }));
    ok(d.apk.length >= 3 && d.apk.every(h => h === origin + '/turnaround/turnaround.apk'), `${wd}px: every download button points at the APK`, d.apk);
    ok(d.play.length >= 2 && d.play.every(h => h === origin + '/turnaround/'), `${wd}px: Play in your browser opens the game`, d.play);
    ok(!d.broken.length, `${wd}px: every picture loads`, d.broken);
    ok(d.over <= 0, `${wd}px: nothing overflows sideways`, d.over);
    ok(d.font.startsWith('Rubik') && /business/i.test(d.h1) && d.steps >= 4 && d.faq >= 5 && d.unknown, `${wd}px: headline, install steps, unknown-sources note and FAQ are there`, d);
    ok((d.robots || '').includes('noindex') === !require(path.join(ROOT, 'package.json')).turnaround.searchEngines, `${wd}px: noindex matches package.json`);
    ok(w.away.length === 0 && w.errors.length === 0, `${wd}px: no errors, nothing fetched from other sites`, [...w.away, ...w.errors].slice(0, 5));
    if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/landing-${wd}.png`, fullPage: true });
    await ctx.close();
  }
}

async function app(browser) {
  console.log('Android app page (with a stand-in for the native side)');
  const srv = await serve(path.join(ROOT, 'www'), 0, '/');
  const origin = `http://127.0.0.1:${srv.address().port}`;
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const w = watch(p, origin);
  /* the update check goes to the live site: answer it here with a newer build */
  await ctx.route(SITE + 'version.json', r => r.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ version: '1.0.999', build: 999, date: '1 Jan 2027', apk: 'turnaround.apk' }) }));
  const bridge = fs.readFileSync(path.join(ROOT, 'node_modules/@capacitor/android/capacitor/src/main/assets/native-bridge.js'), 'utf8');
  const headers = [
    { name: 'App', methods: ['exitApp', 'getInfo', 'getLaunchUrl', 'getState', 'minimizeApp', 'removeAllListeners', 'toggleBackButtonHandler'].map(n => ({ name: n, rtype: 'promise' })).concat([{ name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'promise' }]) },
    { name: 'SplashScreen', methods: [{ name: 'show', rtype: 'promise' }, { name: 'hide', rtype: 'promise' }] },
    { name: 'Clipboard', methods: [{ name: 'write', rtype: 'promise' }, { name: 'read', rtype: 'promise' }] }
  ];
  await p.addInitScript(([bridgeJS, hdr, s, resp]) => {
    window.__responses = resp;
    if (!localStorage.getItem('turnaround.app.v1')) localStorage.setItem('turnaround.app.v1', JSON.stringify(s));
    window.Capacitor = { DEBUG: false, isLoggingEnabled: false, Plugins: {} };
    window.CapacitorNativeConfig = { cookiesEnabled: false, httpEnabled: false };
    window.__native = { calls: [], listeners: {}, responses: window.__responses || {} };
    window.androidBridge = {
      postMessage(json) {
        const m = JSON.parse(json);
        if (m.pluginId === 'Console') return;
        window.__native.calls.push({ plugin: m.pluginId, method: m.methodName, options: m.options });
        if (m.methodName === 'addListener') { window.__native.listeners[m.options.eventName] = m.callbackId; return; }
        const data = window.__native.responses[m.pluginId + '.' + m.methodName];
        setTimeout(() => window.Capacitor.fromNative({ callbackId: m.callbackId, pluginId: m.pluginId, methodName: m.methodName, success: true, data: data || {} }), 0);
      }
    };
    window.__fire = (event, data) => window.Capacitor.fromNative({ callbackId: window.__native.listeners[event], pluginId: 'App', methodName: 'addListener', success: true, data, save: true });
    (0, eval)(bridgeJS);
    window.Capacitor.PluginHeaders = hdr;
  }, [bridge, headers, seen, {}]);
  await p.goto(origin + '/');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const calls = () => p.evaluate(() => window.__native.calls.map(c => c.plugin + '.' + c.method));
  ok(await p.evaluate(() => window.capacitorExports.Capacitor.isNativePlatform() && window.capacitorExports.Capacitor.getPlatform() === 'android'), 'the page sees itself as the Android app');
  ok((await calls()).includes('SplashScreen.hide'), 'the launch screen is hidden once the first screen is drawn', await calls());
  ok(await p.evaluate(() => 'backButton' in window.__native.listeners), 'listens for the back button');
  ok(await p.evaluate(() => !document.querySelector('link[rel=manifest]') && !document.querySelector('meta[property^="og:"]')), 'no website-only tags in the app');

  /* back: sheet, then game, then away */
  await p.click('[data-act=settings]');
  await p.waitForTimeout(200);
  ok(await p.evaluate(() => Shell.sheetOpen), 'settings open');
  const small = await p.evaluate(() => [...document.querySelectorAll('#sheet .small')].map(e => e.textContent).join(' '));
  ok(/saved in this app only/i.test(small), 'settings say games are saved in this app', small);
  await p.evaluate(() => window.__fire('backButton', { canGoBack: false }));
  await p.waitForTimeout(200);
  ok(await p.evaluate(() => !Shell.sheetOpen && Shell.view === 'today'), 'back closes the sheet and stays on Today');
  await p.evaluate(() => Shell.open('shock'));
  await p.waitForTimeout(300);
  ok(await p.evaluate(() => Shell.view) === 'shock', 'a game opens');
  await p.evaluate(() => window.__fire('backButton', { canGoBack: true }));
  await p.waitForTimeout(500);
  ok(await p.evaluate(() => Shell.view) === 'today', 'back leaves the game for Today');
  await p.evaluate(() => window.__fire('backButton', { canGoBack: false }));
  await p.waitForTimeout(200);
  ok((await calls()).includes('App.minimizeApp'), 'back on Today puts the app away', await calls());

  /* copying */
  await p.evaluate(() => navigator.clipboard.writeText('Turnaround No. 3'));
  const clip = await p.evaluate(() => window.__native.calls.filter(c => c.plugin === 'Clipboard').map(c => c.options));
  ok(clip.length === 1 && clip[0].string === 'Turnaround No. 3', 'copying goes through the native clipboard', clip);

  /* a newer version */
  await p.waitForTimeout(2800);
  const toast = await p.evaluate(() => document.getElementById('toast').textContent);
  ok(/Version 1\.0\.999 of Turnaround is out/.test(toast), 'a newer version is announced on Today', toast);
  await p.click('[data-act=settings]');
  await p.waitForTimeout(200);
  const up = await p.evaluate(() => { const a = document.querySelector('#sheet a.app-row'); return a && { href: a.href, text: a.textContent, target: a.target }; });
  ok(up && up.href === SITE + 'turnaround.apk' && /Get version 1\.0\.999/.test(up.text) && up.target === '_blank', 'settings offer the new APK from the website', up);
  await p.keyboard.press('Escape');
  await p.reload();
  await p.waitForTimeout(3200);
  ok(!/is out/.test(await p.evaluate(() => document.getElementById('toast').className.includes('on') ? document.getElementById('toast').textContent : '')), 'the same version is only announced once');

  ok(await p.evaluate(async () => !navigator.serviceWorker || !(await navigator.serviceWorker.getRegistrations()).length), 'no service worker in the app');
  ok(w.away.every(u => u === SITE + 'version.json'), 'the app only asks the website for version.json', w.away.slice(0, 5));
  ok(w.errors.length === 0, 'no errors in the console', w.errors);
  await ctx.close();
  srv.close();
}

/* the app with the update plugin (an APK made since live updates): page updates arrive by themselves, app files on request */
async function appLive(browser, scenario) {
  console.log(`Android app page with the update plugin: ${scenario}`);
  const srv = await serve(path.join(ROOT, 'www'), 0, '/');
  const origin = `http://127.0.0.1:${srv.address().port}`;
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const w = watch(p, origin);
  const needsApp = scenario === 'needs a new app file';
  const remote = { version: '1.0.999', build: 999, date: '1 Jan 2027', apk: 'turnaround.apk', apkSha256: 'ab'.repeat(32), apkSize: 5000000, nativeApi: needsApp ? 2 : 1, live: { build: 999, files: [] } };
  await ctx.route(SITE + 'version.json', r => r.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(remote) }));
  const bridge = fs.readFileSync(path.join(ROOT, 'node_modules/@capacitor/android/capacitor/src/main/assets/native-bridge.js'), 'utf8');
  const m = n => ({ name: n, rtype: 'promise' });
  const headers = [
    { name: 'App', methods: ['exitApp', 'getInfo', 'getLaunchUrl', 'getState', 'minimizeApp', 'removeAllListeners', 'toggleBackButtonHandler'].map(m).concat([{ name: 'addListener', rtype: 'callback' }, m('removeListener')]) },
    { name: 'SplashScreen', methods: [m('show'), m('hide')] },
    { name: 'Clipboard', methods: [m('write'), m('read')] },
    { name: 'Reminder', methods: ['status', 'ask', 'schedule', 'cancel', 'test'].map(m) },
    { name: 'Widget', methods: ['update', 'status', 'pin'].map(m) },
    { name: 'LiveUpdate', methods: ['getInfo', 'ok', 'stage', 'apply'].map(m).concat([{ name: 'addListener', rtype: 'callback' }, m('removeListener')]) }
  ];
  const responses = {
    'Widget.pin': { asked: true },
    'LiveUpdate.getInfo': { nativeApi: 1, versionCode: 1, versionName: '1.0.1' },
    'Reminder.ask': { allowed: true }, 'Reminder.schedule': { allowed: true },
    'LiveUpdate.stage': needsApp ? { status: 'needsApk' } : { status: 'staged', version: '1.0.999', build: 999 }
  };
  await p.addInitScript(([bridgeJS, hdr, s, resp]) => {
    window.__responses = resp;
    if (!localStorage.getItem('turnaround.app.v1')) localStorage.setItem('turnaround.app.v1', JSON.stringify(s));
    window.Capacitor = { DEBUG: false, isLoggingEnabled: false, Plugins: {} };
    window.CapacitorNativeConfig = { cookiesEnabled: false, httpEnabled: false };
    window.__native = { calls: [], listeners: {}, responses: resp };
    window.androidBridge = {
      postMessage(json) {
        const mm = JSON.parse(json);
        if (mm.pluginId === 'Console') return;
        window.__native.calls.push({ plugin: mm.pluginId, method: mm.methodName, options: mm.options });
        if (mm.methodName === 'addListener') { window.__native.listeners[mm.options.eventName] = mm.callbackId; return; }
        const data = window.__native.responses[mm.pluginId + '.' + mm.methodName];
        setTimeout(() => window.Capacitor.fromNative({ callbackId: mm.callbackId, pluginId: mm.pluginId, methodName: mm.methodName, success: true, data: data || {} }), 0);
      }
    };
    (0, eval)(bridgeJS);
    window.Capacitor.PluginHeaders = hdr;
  }, [bridge, headers, seen, responses]);
  await p.goto(origin + '/');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(3500);
  const calls = () => p.evaluate(() => window.__native.calls.map(c => c.plugin + '.' + c.method));
  const names = await calls();
  ok(names.includes('LiveUpdate.ok'), 'the page tells the native side it has drawn its first screen', names);
  ok(names.includes('LiveUpdate.getInfo'), 'it asks the native side what it is');
  const toast = await p.evaluate(() => document.getElementById('toast').textContent);
  await p.click('[data-act=settings]');
  await p.waitForTimeout(250);
  if (!needsApp) {
    /* the daily reminder: off until switched on, then one notification a day at the chosen time */
    ok(!names.includes('Reminder.schedule'), 'no reminder is set until the player asks', names);
    await p.click('#remind-sw');
    await p.waitForTimeout(300);
    let rc = await p.evaluate(() => window.__native.calls.filter(c => c.plugin === 'Reminder').map(c => [c.method, c.options]));
    ok(rc.some(c => c[0] === 'ask') && rc.some(c => c[0] === 'schedule' && c[1].hour === 19 && c[1].minute === 0 && c[1].at > Date.now() && c[1].body), 'switching it on asks permission and sets 19:00', rc);
    await p.fill('#remind-time', '07:30');
    await p.waitForTimeout(300);
    rc = await p.evaluate(() => window.__native.calls.filter(c => c.method === 'schedule').map(c => c.options));
    const last = rc[rc.length - 1];
    ok(last.hour === 7 && last.minute === 30 && last.at > Date.now(), 'changing the time sets the new time', last);
    await p.click('#remind-sw');
    await p.waitForTimeout(300);
    ok((await calls()).includes('Reminder.cancel'), 'switching it off cancels it');
    /* the home-screen widget: told the day, whether today is played and the streak; can ask the launcher to add it */
    const wc = await p.evaluate(() => window.__native.calls.filter(c => c.plugin === 'Widget' && c.method === 'update').map(c => c.options));
    ok(wc.length >= 1 && wc[0].played === false && wc[0].streak === 0 && Math.abs(wc[0].day - Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5)) <= 1, 'the widget is told today is not played yet', wc);
    await p.click('[data-act=widget-pin]');
    await p.waitForTimeout(250);
    ok((await calls()).includes('Widget.pin'), 'the widget row asks the launcher to add it');
    ok(names.includes('LiveUpdate.stage'), 'a newer page is downloaded by the native side', names);
    const st = await p.evaluate(() => window.__native.calls.find(c => c.method === 'stage').options);
    ok(st.site === SITE, 'asking the website only', st);
    ok(/Version 1\.0\.999 is ready/.test(toast), 'and announced once, calmly', toast);
    ok(await p.evaluate(() => !!document.querySelector('[data-act=live-apply]')), 'settings offer to use it now');
    ok(await p.evaluate(() => !!document.querySelector('a[href$="turnaround.apk"]') && !document.querySelector('[data-act=apk-install]')), 'a newer app file is offered as a plain link, but only quietly in Settings');
    ok(!/needs a new app file/.test(toast), 'and is not announced');
    await p.click('[data-act=live-apply]');
    await p.waitForTimeout(250);
    ok((await calls()).includes('LiveUpdate.apply'), 'tapping it switches to the new page');
    /* coming back to the app switches too, but never in the middle of the tutorial */
    const back = async view => {
      await p.evaluate(v => (v === 'today' ? Shell.home() : Shell.open(v)), view);
      await p.waitForTimeout(250);
      const on = await p.evaluate(() => Shell.view), was = (await calls()).filter(c => c === 'LiveUpdate.apply').length;
      await p.evaluate(() => window.Capacitor.fromNative({ callbackId: window.__native.listeners.appStateChange, pluginId: 'App', methodName: 'addListener', success: true, data: { isActive: true }, save: true }));
      await p.waitForTimeout(250);
      return [on, (await calls()).filter(c => c === 'LiveUpdate.apply').length - was];
    };
    const tut = await back('tut'), day = await back('today');
    ok(tut[0] === 'tut' && tut[1] === 0, 'coming back to a half-played tutorial leaves it alone', tut);
    ok(day[0] === 'today' && day[1] === 1, 'coming back to Today switches to the new page', day);
  } else {
    ok(!names.includes('LiveUpdate.stage'), 'a page that needs a newer app is not downloaded', names);
    ok(/needs a new app file/.test(toast), 'the player is told why', toast);
    ok(await p.evaluate(() => !document.querySelector('[data-act=live-apply]')), 'no use-it-now row');
    const l = await p.evaluate(() => { const a = document.querySelector('a[href$="turnaround.apk"]'); return a && { href: a.href, text: a.textContent }; });
    ok(l && l.href === SITE + 'turnaround.apk' && /Get version 1\.0\.999/.test(l.text), 'the new app file is a plain download link to the website', l);
    ok(!(await calls()).some(c => /downloadApk|installApk/.test(c)), 'nothing is installed from inside the app');
  }
  ok(w.errors.length === 0, 'no errors in the console', w.errors);
  await ctx.close();
  srv.close();
}

(async () => {
  for (const d of ['site/index.html', 'site/sw.js', 'www/index.html']) if (!fs.existsSync(path.join(ROOT, d))) { console.error(`${d} is missing: run npm run build first`); process.exit(1); }
  const browser = await pw.chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
  try { await website(browser); await app(browser); await appLive(browser, 'a newer page'); await appLive(browser, 'needs a new app file'); } finally { await browser.close(); }
  console.log(fails ? `${fails} web check(s) failed` : 'web checks passed');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
