// Draw every picture the website and the Android app need, from the SVG in scripts/icon-svg.js, using Chrome:
//   web/icons/   favicon.svg, favicon-32.png, icon-192/512.png, maskable-192/512.png, monochrome-512.png, apple-touch-icon.png
//   web/og.png   the link preview (1200x630)
//   web/screenshots/phone.png, wide.png   for the install sheet (needs site/ built first: `npm run build`)
//   android/app/src/main/res/   launcher icons (vector + PNG fallbacks), themed icon, launch screen
// The results are committed, so run this only when the logo or the look changes: `npm run icons`.
// usage: node scripts/make-icons.js [--no-shots]
const fs = require('fs');
const path = require('path');
const I = require('./icon-svg.js');
const ROOT = path.join(__dirname, '..');
const P = (...a) => path.join(ROOT, ...a);
let pw;
try { pw = require('playwright'); } catch (e) { pw = require('/opt/node22/lib/node_modules/playwright'); }
const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

/* ---------- Android vector drawables: the same mark, as VectorDrawable XML ---------- */
function vectorMark(size, scale, o = {}) {
  const w = 3.2, ol = o.outline ?? 1.05, sh = o.shadow ?? 1.15, ink = o.ink || '#FF111111', col = o.color || '#FF2448FF';
  const tx = size / 2 - I.CX * scale, ty = size / 2 - I.CY * scale;
  const paths = (stroke, width) => [I.CURVE, I.HEAD].map(d =>
    `        <path android:pathData="${d}" android:strokeColor="${stroke}" android:strokeWidth="${width}" android:strokeLineCap="round" android:strokeLineJoin="round" android:fillColor="#00000000"/>`).join('\n');
  return `<?xml version="1.0" encoding="utf-8"?>
<!-- Made by scripts/make-icons.js from scripts/icon-svg.js: edit those, then run npm run icons -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="${o.dp || size}dp" android:height="${o.dp || size}dp"
    android:viewportWidth="${size}" android:viewportHeight="${size}">
${o.circle ? `    <path android:pathData="M${size / 2},${size / 2 - o.circle}a${o.circle},${o.circle} 0,1 1,0 ${2 * o.circle}a${o.circle},${o.circle} 0,1 1,0 -${2 * o.circle}z" android:fillColor="${o.circleColor}"/>\n` : ''}    <group android:translateX="${tx.toFixed(3)}" android:translateY="${ty.toFixed(3)}" android:scaleX="${scale.toFixed(4)}" android:scaleY="${scale.toFixed(4)}">
${sh ? `      <group android:translateX="${sh}" android:translateY="${sh}">\n${paths(ink, (w + 2 * ol).toFixed(2))}\n      </group>\n` : ''}${ol ? paths(ink, (w + 2 * ol).toFixed(2)) + '\n' : ''}${paths(col, w)}
    </group>
</vector>
`;
}

(async () => {
  const browser = await pw.chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  async function png(svgText, size, file) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0;background:transparent">${svgText.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`)}</body></html>`);
    await page.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  }
  const out = [];
  const icons = P('web/icons');
  fs.mkdirSync(icons, { recursive: true });
  /* the website */
  write(path.join(icons, 'favicon.svg'), I.favicon() + '\n');
  await png(I.favicon(), 32, path.join(icons, 'favicon-32.png'));
  for (const s of [192, 512]) {
    await png(I.tile(512), s, path.join(icons, `icon-${s}.png`));
    await png(I.maskable(512, 0.52), s, path.join(icons, `maskable-${s}.png`));
  }
  await png(I.mono(512, 0.52), 512, path.join(icons, 'monochrome-512.png'));
  await png(I.maskable(512, 0.6), 180, path.join(icons, 'apple-touch-icon.png'));
  out.push('web/icons');

  /* the link preview */
  const font = f => 'data:font/woff2;base64,' + fs.readFileSync(P('web/fonts', f)).toString('base64');
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`<html><head><style>
    @font-face{font-family:Rubik;font-weight:300 900;src:url(${font('rubik-latin-wght-normal.woff2')}) format("woff2")}
    body{margin:0;width:1200px;height:630px;background:${I.Y};font-family:Rubik;color:#111;display:flex;align-items:center;gap:56px;padding:0 84px;box-sizing:border-box;overflow:hidden}
    .t{font-size:112px;font-weight:800;letter-spacing:-.035em;line-height:.95;margin:0 0 18px}
    .s{font-size:40px;font-weight:600;line-height:1.2;margin:0 0 34px;max-width:620px}
    .b{display:inline-block;background:${I.BLUE};color:#fff;font-size:30px;font-weight:700;padding:16px 30px;border:4px solid #111;border-radius:999px;box-shadow:6px 6px 0 #111}
  </style></head><body>${I.tile(340).replace('<svg ', '<svg style="flex:none" ')}<div><p class="t">Turnaround</p><p class="s">The daily business puzzle. Rescue one made-up company a day.</p><span class="b">Play free</span></div></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: P('web/og.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } });
  out.push('web/og.png');

  /* Android: adaptive icon layers, themed icon, launch screen, PNG fallbacks */
  const res = P('android/app/src/main/res');
  write(path.join(res, 'drawable/ic_launcher_foreground.xml'), vectorMark(108, 108 * 0.5 / 24.5));
  write(path.join(res, 'drawable/ic_launcher_monochrome.xml'), vectorMark(108, 108 * 0.5 / 24.5, { outline: 0, shadow: 0, color: '#FF000000' }));
  /* launch screen icon for Android 8 to 11 (newer phones draw the launcher icon themselves) */
  write(path.join(res, 'drawable/splash_icon.xml'), vectorMark(108, 108 * 0.5 / 24.5, { dp: 160, circle: 36, circleColor: '#FFFFD84D' }));
  const adaptive = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@drawable/ic_launcher_foreground"/>
    <monochrome android:drawable="@drawable/ic_launcher_monochrome"/>
</adaptive-icon>
`;
  write(path.join(res, 'mipmap-anydpi-v26/ic_launcher.xml'), adaptive);
  write(path.join(res, 'mipmap-anydpi-v26/ic_launcher_round.xml'), adaptive);
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [d, k] of Object.entries(dens)) {
    const dir = path.join(res, 'mipmap-' + d);
    fs.mkdirSync(dir, { recursive: true });
    await png(I.tile(512), Math.round(48 * k), path.join(dir, 'ic_launcher.png'));
    await png(I.svg(512, `<circle cx="256" cy="256" r="256" fill="${I.Y}"/>` + I.mark(256, 256, 512 * 0.56 / 24.5)), Math.round(48 * k), path.join(dir, 'ic_launcher_round.png'));
    fs.rmSync(path.join(dir, 'ic_launcher_foreground.png'), { force: true });
  }
  out.push('android res');

  /* screenshots of the real thing, for the install sheet */
  if (!process.argv.includes('--no-shots') && fs.existsSync(P('site/index.html'))) {
    const { serve } = require('./serve.js');
    const srv = await serve(P('site'), 0, '/turnaround/');
    const url = `http://127.0.0.1:${srv.address().port}/turnaround/`;
    const seen = { v: 1, set: { review: false, anim: true, hard: false, test: true }, seen: { welcome: true }, pretend: null, days: {} };
    fs.mkdirSync(P('web/screenshots'), { recursive: true });
    for (const [f, w, h, dpr] of [['phone.png', 390, 844, 2], ['wide.png', 1280, 800, 1]]) {
      const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, colorScheme: 'light', serviceWorkers: 'block' });
      const p = await c.newPage();
      await p.addInitScript(s => { localStorage.setItem('turnaround.app.v1', JSON.stringify(s)); }, seen);
      await p.goto(url);
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(600);
      await p.screenshot({ path: P('web/screenshots', f) });
      await c.close();
    }
    srv.close();
    out.push('web/screenshots');
  }
  await browser.close();
  console.log('drew ' + out.join(', '));
})().catch(e => { console.error(e); process.exit(1); });
