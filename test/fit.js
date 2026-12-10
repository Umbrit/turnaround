// Every screen of every game at a list of sizes, light and dark: nothing may spill sideways, and only the screens
// that scroll on purpose (the case's move list and its desktop brief, and any detailed review) may scroll.
// usage: node test/fit.js [sizes] [games]   e.g. node test/fit.js 360x640,1280x800 case,gap
const { open, close, seen, overflow } = require('./ui.js');
const sizes = (process.argv[2] || '360x640,375x667,390x664,390x844,412x915,768x1024,1280x800').split(',').map(s => s.split('x').map(Number));
const games = (process.argv[3] || 'case,jargon,shockwave,breakpoint,cash-gap,the-mix,pecking-order,staffroom,shortcut').split(',');
const SCROLLS_OK = new Set(['case-moves', 'case-brief-board']);
let probs = 0;
async function check(p, tag, name, dark) {
  await p.waitForTimeout(300);
  const o = await overflow(p);
  const scrollOk = SCROLLS_OK.has(name) || (name === 'case-brief' && (await p.$('.deck')) === null);
  const bad = o.h > 0 || o.clip > 0 || o.wide.length || (o.v > 0 && !scrollOk);
  if (bad) { probs++; await p.screenshot({ path: `/tmp/shots/fit-${name}-${tag}${dark ? '-dark' : ''}.png` }); }
  console.log(`${bad ? 'OVER' : 'ok  '} ${tag}${dark ? ' dark' : ''} ${name} ${JSON.stringify(o)}`);
}
const PLAY = {
  async case(p, snap) {
    const deck = await p.$('.deck');
    if (deck) { for (let k = 0; k < 6 && await p.$('#bnext'); k++) { await snap('case-brief' + (k ? '-' + k : '')); await p.click('#bnext'); await p.waitForTimeout(420); } }
    else { await snap('case-brief-board'); await p.click('[data-act=go][data-to=diag]'); }
    await p.waitForTimeout(300);
    const info = await p.evaluate(() => { const d = CaseGame._days[Shell.sel % 7]; return { best: d.E.BEST, good: d.K.diag.find(x => x.pts === 20).id }; });
    await p.click(`.opt[data-id="${info.good}"]`); await snap('case-diag');
    await p.click('#next'); await p.waitForTimeout(300);
    for (const id of info.best) await p.click(`#mv-${id} .mv-hit`);
    await snap('case-moves');
    await p.click('#next'); await p.waitForTimeout(300);
    await p.click('[data-act=preset][data-v="20000"]'); await snap('case-stake');
    await p.click('[data-act=run]'); await p.waitForTimeout(2500); await snap('case-sim');
    await p.click('[data-act=skip]').catch(() => {}); await p.waitForTimeout(400); await snap('case-sim-end');
    await p.click('#seescore'); await p.waitForTimeout(1500); await snap('case-result');
  },
  async jargon(p, snap) {
    await snap('jargon-start');
    const ans = await p.evaluate(() => JGMOD.ENGINE.puzzle(Shell.sel).e.term);
    for (const c of 'profit') await p.keyboard.press(c);
    await snap('jargon-typing');
    await p.keyboard.press('Escape');
    await p.keyboard.type('revenue'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
    await p.keyboard.type('cash flow'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
    await snap('jargon-2miss');
    await p.keyboard.type(ans.toLowerCase()); await p.keyboard.press('Enter'); await p.waitForTimeout(1300);
    await snap('jargon-won');
  },
  /* the quick extras and the newer games each have a short script in test/play */
  ...Object.fromEntries(['shockwave', 'breakpoint', 'cash-gap', 'the-mix', 'pecking-order', 'staffroom', 'shortcut'].map(g => [g, require('./play/' + g + '.js')]))
};
/* the four monthly games are only playable in their own month */
const MONTH = { 'the-mix': Date.UTC(2026, 11, 12, 12), 'pecking-order': Date.UTC(2027, 0, 12, 12), staffroom: Date.UTC(2027, 1, 12, 12), shortcut: Date.UTC(2027, 2, 12, 12) };
(async () => {
  for (const [w, h] of sizes) for (const dark of (process.env.DARK ? [false, true] : [false])) for (const g of games) {
    const p = await open({ w, h, save: seen(), hash: g, dark, now: MONTH[g] });
    const tag = `${w}x${h}`;
    const snap = name => check(p, tag, name, dark);
    if (g !== 'case') await snap(g + '-start');
    await PLAY[g](p, snap);
    /* the detailed review on: the one place a result may scroll */
    if (p.errors.length) { probs++; console.log(`ERRORS ${tag} ${g}`, p.errors); }
    await p.ctx.close();
  }
  await close();
  console.log(probs ? `${probs} problems` : 'everything fits');
})();
