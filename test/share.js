// The picture scorecard: every share button draws a PNG card and hands it to the share sheet (or saves it and copies
// the text where files can't be shared). usage: node test/share.js
const { open, close } = require('./ui.js');
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); console.log((cond ? '  ok  ' : '  FAIL ') + msg); };
const TEXTS = {
  case: 'Turnaround: The Daily Case No. 12\nPetal & Co. survived, thanks to the stake\n🟨🟨🟨🟨🟨🟨\nScore 87/100\n🟨🟨🟨🟨⬜ Cash\n🟨🟨🟨⬜⬜ Profit\n🟨🟨⬜⬜⬜ People\n🟨🟨🟨🟨⬜ Judgement\nFund +£8,700',
  jargon: 'Turnaround Jargon No. 5\n🟧🟨⬜⬜ 2/6\nMarketing, level 3\nStreak 4',
  mix: 'Turnaround The Mix No. 9 (practice)\nFit 3 of 4 first time\n🟨🟨⬜🟨',
  day: 'Turnaround No. 12 · 12 Dec\nCase 87/100 🟨🟨🟨🟨🟨🟨\nJargon 🟨🟨⬜ 3/6\nShockwave 2/3\nFund +£8,700 · Streak 6',
};
(async () => {
  const p = await open({ w: 390, h: 844 });
  for (const [k, t] of Object.entries(TEXTS)) {
    const r = await p.evaluate(async t => { const m = await Shell.cardBlob(t); const u = URL.createObjectURL(m.blob); return { size: m.blob.size, type: m.blob.type, w: m.canvas.width, h: m.canvas.height, url: m.canvas.toDataURL('image/png') }; }, t);
    ok(r.type === 'image/png' && r.size > 5000 && r.w === 1080 && r.h > 600, `${k}: a ${r.w}x${r.h} PNG card (${r.size} bytes)`);
    require('fs').writeFileSync(`/tmp/shots/share-${k}.png`, Buffer.from(r.url.split(',')[1], 'base64'));
  }
  /* the browser's own share sheet with the file */
  await p.evaluate(() => { window.__shared = null; navigator.canShare = d => !!(d && d.files && d.files.length); navigator.share = async d => { window.__shared = { n: d.files[0].name, t: d.files[0].type, s: d.files[0].size, text: d.text }; }; });
  await p.evaluate(() => Shell.copyText('Turnaround Jargon No. 5\n🟧🟨⬜⬜ 2/6\nStreak 4', null, 'Your Jargon result'));
  const sh = await p.evaluate(() => window.__shared);
  ok(sh && sh.t === 'image/png' && /\.png$/.test(sh.n) && sh.s > 5000 && /^Look at my Turnaround Jargon score today!/.test(sh.text) && !/🟧/.test(sh.text), 'Web Share gets the PNG file and the text', sh);
  /* the app's native bridge wins when present */
  await p.evaluate(() => { window.__nat = null; Shell.setShare(async o => { window.__nat = { n: o.name, s: o.blob.size }; }); window.__shared = null; });
  await p.evaluate(() => Shell.copyText('Turnaround Jargon No. 5\n🟧🟨⬜⬜ 2/6', null, 'x'));
  ok(await p.evaluate(() => !!window.__nat && !window.__shared), 'the native bridge is used first');
  await p.evaluate(() => Shell.setShare(null));
  /* no file sharing: the card is shown in a sheet with Save picture and Copy text */
  await p.evaluate(() => { navigator.canShare = () => false; window.__c = []; Object.defineProperty(navigator, 'clipboard', { value: { writeText: t => { window.__c.push(t); return Promise.resolve(); } }, configurable: true }); });
  await p.evaluate(() => Shell.copyText('Turnaround Jargon No. 5\n🟧🟨⬜⬜ 2/6', null, 'x'));
  const im = await p.evaluate(async () => { const i = document.querySelector('#sheet img.sharecard'); if (!i) return null; await i.decode().catch(() => {}); return { w: i.naturalWidth, save: (document.getElementById('sc-save') || {}).download }; });
  ok(im && im.w === 1080 && /\.png$/.test(im.save), 'without file sharing the card shows in a sheet with a Save picture link', im);
  await p.screenshot({ path: '/tmp/shots/share-sheet.png' });
  await p.click('#sc-copy'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => window.__c.length === 1), 'and Copy text copies the text');
  await p.evaluate(() => Shell.closeSheet());
  /* cancelling the share sheet does nothing else */
  await p.evaluate(() => { navigator.canShare = () => true; navigator.share = async () => { const e = new Error('x'); e.name = 'AbortError'; throw e; }; window.__c = []; });
  await p.evaluate(() => Shell.copyText('Turnaround Jargon No. 5\n🟧🟨⬜⬜ 2/6', null, 'x'));
  ok(await p.evaluate(() => window.__c.length === 0 && document.getElementById('sheet').hidden), 'closing the share sheet copies nothing and opens nothing');
  ok(p.errors.length === 0, 'no console errors', p.errors);
  await close();
  if (fails.length) { console.log('\nFAILED:\n' + fails.join('\n')); process.exit(1); }
  console.log('\nshare: all ok');
})();
