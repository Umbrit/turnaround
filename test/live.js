// After a release: is the live website serving this build? Run by the Release workflow once GitHub Pages has
// published, and handy by hand: node test/live.js [site] [version]
// Checks the page, version.json (and that the Android app may read it from its own origin), the manifest, the
// service worker, the APK when there is one, then opens the site in Chrome and lets the service worker take over.
const site = (process.argv[2] || require('../package.json').turnaround.site).replace(/\/?$/, '/');
const want = process.argv[3] || '';
let pw;
try { pw = require('playwright'); } catch (e) { pw = require('/opt/node22/lib/node_modules/playwright'); }
let fails = 0;
const ok = (cond, msg, extra) => { console.log(`${cond ? '  ok  ' : '  FAIL'} ${msg}${extra !== undefined ? ' ' + JSON.stringify(extra) : ''}`); if (!cond) fails++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  /* Pages can take a minute or two to serve a new deploy everywhere: wait for this version */
  let v = null;
  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch(site + 'version.json?t=' + Date.now(), { cache: 'no-store' });
      if (r.ok) { v = await r.json(); if (!want || v.version === want) break; }
    } catch (e) { /* not there yet */ }
    await sleep(10000);
  }
  console.log(`live site ${site}: ${JSON.stringify(v)}`);
  ok(v && (!want || v.version === want), `version.json says ${want || 'something'}`, v);
  const vr = await fetch(site + 'version.json', { headers: { Origin: 'https://localhost' } });
  ok(vr.headers.get('access-control-allow-origin') === '*', 'the Android app may read version.json (CORS)', vr.headers.get('access-control-allow-origin'));

  /* the page itself, past the CDN's copy (Pages caches for up to 10 minutes) */
  let page = null, html = '';
  for (let i = 0; i < 12; i++) {
    page = await fetch(site + '?t=' + Date.now(), { cache: 'no-store' });
    html = await page.text();
    if (page.ok && (!want || html.includes(`"version":"${want}"`))) break;
    await sleep(10000);
  }
  ok(page.ok && html.includes('window.TURNAROUND_BUILD') && (!want || html.includes(`"version":"${want}"`)), 'the page is this build');
  ok(!html.includes('fonts.googleapis.com'), 'the page uses the bundled font');
  for (const [f, type] of [['manifest.webmanifest', 'application/manifest+json'], ['sw.js', 'javascript'], ['icons/icon-512.png', 'image/png'], ['og.png', 'image/png'], ['fonts/rubik-latin-wght-normal.woff2', 'font/woff2']]) {
    const r = await fetch(site + f);
    ok(r.ok && (r.headers.get('content-type') || '').includes(type), `${f} (${type})`, [r.status, r.headers.get('content-type')]);
  }
  /* live updates: the app's page and every file version.json lists, byte for byte */
  for (const f of (v && v.live && v.live.files) || []) {
    const r = await fetch(site + 'app/' + f.path + '?t=' + Date.now());
    const b = Buffer.from(await r.arrayBuffer());
    ok(r.ok && b.length === f.size && require('crypto').createHash('sha256').update(b).digest('hex') === f.sha256, `live update file app/${f.path} matches its hash`, [r.status, b.length]);
  }
  const nf = await fetch(site + 'no-such-page-' + Date.now());
  ok(nf.status === 404 && (await nf.text()).includes('gone under'), 'missing pages get the 404 page');
  if (v && v.apk) {
    const r = await fetch(site + v.apk + '?t=' + Date.now(), { method: 'HEAD' });
    const size = +r.headers.get('content-length');
    ok(r.ok && size > 1e6, `the APK is there (${(size / 1048576).toFixed(1)} MB)`, [r.status, r.headers.get('content-type')]);
    ok(v.apkSize === size && /^[0-9a-f]{64}$/.test(v.apkSha256 || ''), 'version.json carries the APK’s size and hash', [v.apkSize, v.apkSha256]);
    const body = Buffer.from(await (await fetch(site + v.apk + '?t=' + Date.now())).arrayBuffer());
    ok(require('crypto').createHash('sha256').update(body).digest('hex') === v.apkSha256, 'and the hash matches the file the site serves');
  }

  /* in a browser */
  const browser = await pw.chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto(site);
  await p.evaluate(() => document.fonts.ready);
  ok(await p.$('#view h1, #view .hub') !== null, 'the game opens in Chrome');
  ok(await p.evaluate(() => document.fonts.check('800 20px Rubik')), 'in Rubik');
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload();
  ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'the service worker takes over (offline play)');
  ok(!errors.length, 'no errors in the console', errors.slice(0, 5));
  await browser.close();
  console.log(fails ? `${fails} live check(s) failed` : 'the live site is good');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
