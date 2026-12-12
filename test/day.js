// A whole day, played the way a person would: first visit, the Daily Case and all four extras, the day's share text,
// then a reload to check everything was saved, then test mode on another day. usage: node test/day.js [WxH]
const { open, close, overflow } = require('./ui.js');
const [w, h] = (process.argv[2] || '390x844').split('x').map(Number);
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); console.log((cond ? '  ok  ' : '  FAIL ') + msg); };
const sheetOpen = p => p.evaluate(() => !document.getElementById('sheet').hidden);
async function shut(p) { if (await sheetOpen(p)) { await p.click('#sheet [data-first], #sheet .x'); await p.waitForTimeout(200); } }
async function fits(p, where) {
  const o = await overflow(p);
  const scrolls = o.v > 0 && !(await p.evaluate(() => document.body.classList.contains('scrolly')));
  if (o.h > 0 || o.clip > 0 || o.wide.length) ok(false, `${where} spills over the screen ${JSON.stringify(o)}`);
  return { ...o, scrolls };
}
async function playCase(p) {
  await shut(p);
  const deck = await p.$('.deck');
  if (deck) { for (let k = 0; k < 6 && await p.$('#bnext'); k++) { await p.click('#bnext'); await p.waitForTimeout(420); } }
  else await p.click('[data-act=go][data-to=diag]');
  await p.waitForTimeout(300);
  const info = await p.evaluate(() => { const d = CaseGame._days[Shell.sel % 7]; return { best: d.E.BEST, good: d.K.diag.find(x => x.pts === 20).id }; });
  await p.click(`.opt[data-id="${info.good}"]`);
  await p.click('#next'); await p.waitForTimeout(300);
  for (const id of info.best) await p.click(`#mv-${id} .mv-hit`);
  await p.click('#next'); await p.waitForTimeout(300);
  await p.click('[data-act=preset][data-v="20000"]');
  await p.click('[data-act=run]'); await p.waitForTimeout(600);
  await p.click('[data-act=skip]').catch(() => {});
  await p.waitForTimeout(400);
  await p.click('#seescore'); await p.waitForTimeout(1500);
  await fits(p, 'case result');
  return p.evaluate(() => CaseGame.status(Shell.sel));
}
async function playJargon(p) {
  await shut(p);
  const ans = await p.evaluate(() => JGMOD.ENGINE.puzzle(Shell.sel).e.term);
  await p.keyboard.type(ans.toLowerCase()); await p.keyboard.press('Enter'); await p.waitForTimeout(1300);
  await fits(p, 'jargon result');
  return p.evaluate(() => JargonGame.status(Shell.sel));
}
async function playShock(p) {
  await shut(p);
  const ans = await p.evaluate(() => ShockGame._data[Shell.sel % 7].firms.map(f => f[2]));
  for (let k = 0; k < 5; k++) await p.click(`.sw-f:nth-child(${k + 1}) [data-v=${ans[k]}]`);
  await p.click('#swcheck'); await p.waitForTimeout(700);
  await fits(p, 'shockwave result');
  return p.evaluate(() => ShockGame.status(Shell.sel));
}
async function playBrk(p) {
  await shut(p);
  const a = await p.evaluate(() => BreakGame._answer(BreakGame._data[Shell.sel % 7]));
  await p.evaluate(v => { const i = document.getElementById('bkrange'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }, a);
  await p.click('#bkcheck'); await p.waitForTimeout(800);
  await fits(p, 'breakpoint result');
  return p.evaluate(() => BreakGame.status(Shell.sel));
}
async function playGap(p) {
  await shut(p);
  const ans = await p.evaluate(() => GapGame._answers(GapGame._data[Shell.sel % 7]));
  for (let k = 0; k < 3; k++) {
    await p.click('#gpb' + k);
    for (const ch of String(Math.abs(ans[k]))) await p.keyboard.press(ch);
    if (ans[k] < 0) await p.keyboard.press('-');
  }
  await p.keyboard.press('Enter'); await p.waitForTimeout(900);
  await fits(p, 'cash gap result');
  return p.evaluate(() => GapGame.status(Shell.sel));
}
const PLAY = { case: playCase, jargon: playJargon, shock: playShock, brk: playBrk, gap: playGap };

(async () => {
  console.log(`A whole day at ${w}x${h}`);
  const p = await open({ w, h, save: null });
  await p.addInitScript(() => { window.__copied = []; try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: t => { window.__copied.push(t); return Promise.resolve(); } } }); } catch (e) {} });
  await p.reload(); await p.waitForTimeout(400);
  ok(await sheetOpen(p), 'first visit opens the welcome sheet');
  await shut(p);
  const fund0 = await p.evaluate(() => Shell.fund());
  ok(fund0 === 100000, `the Fund starts at £100,000 (${fund0})`);
  await fits(p, 'today, new');
  /* play everything in the order the app suggests */
  await p.click('[data-act=open][data-g=case]'); await p.waitForTimeout(400);
  let id = 'case';
  for (let n = 0; n < 5 && id; n++) {
    const s = await PLAY[id](p);
    ok(s.done && s.good !== false, `${id}: finished and won (${s.line})`);
    const nx = await p.evaluate(from => Shell.next(from), id);
    await p.click(`[data-act=next][data-from=${id}]`); await p.waitForTimeout(500);
    id = nx;
  }
  ok(await p.evaluate(() => Shell.view === 'today' || location.hash === ''), 'after the last game, back on the Today screen');
  await fits(p, 'today, all done');
  await p.screenshot({ path: `/tmp/shots/day-done-${w}x${h}.png` });
  const fund1 = await p.evaluate(() => Shell.fund());
  ok(fund1 === 110000, `a perfect case with a £20,000 stake adds £10,000 (${fund1})`);
  ok(await p.evaluate(() => Shell.streak()) === 1, 'streak is 1 day');
  await p.click('[data-act=shareday]'); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !!document.querySelector('#sheet img.sharecard')), 'Share day shows the picture scorecard');
  await p.click('#sc-copy'); await p.waitForTimeout(200);
  const txt = await p.evaluate(() => window.__copied.slice(-1)[0] || '');
  console.log(txt.split('\n').map(l => '      | ' + l).join('\n'));
  for (const name of ['Case 100/100', 'Jargon', 'Shockwave', 'Breakpoint', 'Cash Gap']) ok(txt.includes(name), `day share mentions ${name}`);
  ok(!/practice/i.test(txt), 'today’s share has no practice marks');
  /* saved between visits */
  await p.reload(); await p.waitForTimeout(500);
  const st = await p.evaluate(() => [CaseGame, JargonGame, ShockGame, BreakGame, GapGame].map(g => g.status(Shell.sel).done));
  ok(st.every(Boolean), `after a reload every game is still done (${st})`);
  ok(await p.evaluate(() => Shell.fund()) === 110000, 'after a reload the Fund is still £110,000');
  if (process.env.DUMP) require('fs').writeFileSync(process.env.DUMP, await p.evaluate(() => localStorage.getItem('turnaround.app.v1')));
  /* test mode: another day plays as if it were today */
  const sel0 = await p.evaluate(() => Shell.sel);
  const other = sel0 > 0 ? sel0 - 1 : sel0 + 1;
  await p.evaluate(() => { Store.set.test = true; Store.save(); }); /* test mode is off by default now */
  await p.evaluate(i => Shell.select(i), other); await p.waitForTimeout(300);
  ok(await p.evaluate(i => Shell.sel === i && Shell.live(i), other), `test mode: day ${other + 1} plays as today`);
  await p.click('[data-act=open][data-g=gap]'); await p.waitForTimeout(400);
  const g2 = await playGap(p);
  ok(g2.done && !/practice/.test(g2.share), 'test mode: that day counts, no practice mark');
  await p.evaluate(() => Shell.home()); await p.waitForTimeout(300);
  /* back to the real today: the streak and the Fund are as they were, plus nothing from the extra */
  await p.evaluate(i => Shell.select(i), sel0); await p.waitForTimeout(300);
  ok(await p.evaluate(() => Shell.streak()) === 1, 'back on today, the streak is still 1');
  ok(await p.evaluate(() => Shell.fund()) === 110000, 'an extra on another day doesn’t touch the Fund');
  console.log(`errors: ${JSON.stringify(p.errors)}`);
  ok(!p.errors.length, 'no errors in the console');
  await p.ctx.close(); await close();
  console.log(fails.length ? `${fails.length} FAILED` : 'day test passed');
  process.exit(fails.length ? 1 : 0);
})();
