// Renders every company picture at hero and brief sizes, for a visual check.
// usage: node test/art.js <out.png>
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const ART = require('../src/case/art.js');
const out = process.argv[2] || '/tmp/art/art.png';
const names = Object.keys(ART);
const html = `<!doctype html><html><head><style>
body{margin:0;padding:16px;font:14px system-ui;background:#fff;display:grid;grid-template-columns:repeat(2,auto);gap:16px;justify-content:start}
.hero{width:420px;height:230px;border:2.5px solid #111;border-radius:14px;overflow:hidden;position:relative;background:radial-gradient(circle at 70% 46%,#fff7cf 0 30%,transparent 30.5%),#ffe27a}
.hero svg{position:absolute;inset:0;width:100%;height:100%}
.row{display:flex;gap:12px;align-items:flex-end}
.co{width:92px;height:70px;border:2.5px solid #111;border-radius:12px;background:#ffd84d;overflow:hidden}
.co svg{width:100%;height:100%;display:block}
.dark{background:#121212;padding:8px;border-radius:12px}
</style></head><body>${names.map(n => `<div class="row"><div class="hero">${ART[n](true)}</div><div><div class="co">${ART[n](false)}</div><p>${n}</p></div></div>`).join('')}</body></html>`;
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
  console.log('saved', out);
})();
