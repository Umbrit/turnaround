// Shared Playwright helpers for the UI tests: open the built app at a size, with a seeded save if wanted.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path');
const FILE = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
/* The page links Google Fonts. Answer those links from the bundled Rubik, so tests need no network: a slow font server
   used to stall page loads and leave text in a wider fallback font. */
const FONTS = path.join(__dirname, '..', 'web', 'fonts');
const fontCSS = ['normal', 'italic'].map(st => `@font-face{font-family:Rubik;font-style:${st};font-weight:300 900;font-display:swap;src:url(https://fonts.gstatic.com/rubik-latin-wght-${st}.woff2) format("woff2")}`).join('\n');
async function localFonts(ctx) {
  const headers = { 'access-control-allow-origin': '*' };
  await ctx.route('https://fonts.googleapis.com/**', r => r.fulfill({ headers, contentType: 'text/css', body: fontCSS }));
  await ctx.route('https://fonts.gstatic.com/**', r => r.fulfill({ headers, contentType: 'font/woff2', path: path.join(FONTS, path.basename(new URL(r.request().url()).pathname)) }));
}
let browser = null;
async function launch() {
  if (!browser) browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined, args: ['--no-sandbox'] });
  return browser;
}
/* o: { w, h, save (object for localStorage), hash, dark, now (ms epoch to fake the clock), reduce } */
async function open(o = {}) {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, colorScheme: o.dark ? 'dark' : 'light', reducedMotion: o.reduce ? 'reduce' : 'no-preference', deviceScaleFactor: o.dpr || 1 });
  await localFonts(ctx);
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await p.addInitScript(([save, now]) => {
    if (now) { const RealDate = Date; const off = now - RealDate.now(); class FakeDate extends RealDate { constructor(...a) { if (!a.length) super(RealDate.now() + off); else super(...a); } static now() { return RealDate.now() + off; } } window.Date = FakeDate; }
    try { if (save && localStorage.getItem('turnaround.app.v1') === null) localStorage.setItem('turnaround.app.v1', JSON.stringify(save)); } catch (e) {}
  }, [o.save || null, o.now || 0]);
  await p.goto((o.file || FILE) + (o.hash ? '#' + o.hash : ''));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(o.wait ?? 300);
  /* headless Chrome sometimes drops a file:// page's saved state across a reload, so a reload carries the save over by hand */
  const reload = p.reload.bind(p);
  p.reload = async (...a) => {
    const snap = await p.evaluate(() => localStorage.getItem('turnaround.app.v1'));
    await p.addInitScript(s => { if (s) localStorage.setItem('turnaround.app.v1', s); }, snap);
    return reload(...a);
  };
  p.errors = errors;
  p.ctx = ctx;
  return p;
}
const seen = (extra = {}) => ({ v: 1, set: { review: false, anim: true, hard: false, test: true, ...(extra.set || {}) }, seen: { welcome: true, case: true, jargon: true, shock: true, brk: true, gap: true, mix: true, rank: true, staff: true, path: true, ...(extra.seen || {}) }, pretend: extra.pretend ?? null, days: extra.days || {} });
/* how far the page scrolls, and anything wider than the screen */
const overflow = p => p.evaluate(() => {
  const de = document.documentElement;
  const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1) && getComputedStyle(e).position !== 'fixed' && !e.closest('.slides,.scroll,.log,.sugs,.xs-scroll'); }).slice(0, 5).map(e => e.className || e.tagName);
  /* on fixed-height screens the page can't scroll, so look for anything that spills out of the view instead */
  const view = document.getElementById('view');
  let clip = 0;
  if (document.body.classList.contains('fit')) {
    const vb = view.getBoundingClientRect().bottom;
    for (const e of view.querySelectorAll('*')) {
      const cs = getComputedStyle(e);
      if (cs.position === 'fixed' || cs.position === 'absolute' || cs.visibility === 'hidden' || e.closest('.slides .slide:not(:first-child), [hidden]')) continue;
      const r = e.getBoundingClientRect();
      if (!r.height) continue;
      if (e.closest('.mcard,.slide,.cb')) continue; /* these scroll inside themselves on purpose */
      clip = Math.max(clip, Math.round(r.bottom - vb));
    }
  }
  return { v: de.scrollHeight - innerHeight, h: de.scrollWidth - innerWidth, clip, wide };
});
async function close() { if (browser) await browser.close(); browser = null; }
module.exports = { open, close, seen, overflow, FILE };
