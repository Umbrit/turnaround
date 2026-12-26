// Saved games keep the puzzle they were played with, even after a game's list gets longer. usage: node test/saves.js
// Saves made before games remembered their puzzle hold no place (p); they get it from the length the lists had then.
const { open, close, seen } = require('./ui.js');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ok  ' : '  FAIL ') + m); };
const WAS = { case: 42, jargon: 56, shock: 7, brk: 7, gap: 7, mix: 28, rank: 28, staff: 28, path: 28 };
const REC = {
  case: { picks: [], stake: 0, diag: 'x', score: 50, fund: 0, survived: true, breach: 0, prac: true }, jargon: { g: ['-'], st: 'play', a: true },
  shock: { m: ['up', null, null, null, null], st: 'play', a: true }, brk: { g: [10], st: 'play', v: 10, a: true }, gap: { v: ['1', '', ''], ok: [0, 0, 0], miss: [0, 0, 0], last: ['', '', ''], n: 1, st: 'play', a: true },
  mix: { t: [[0, 0, 0, 0]], cur: [0, 0, 0, 0], st: 'play', a: true }, rank: { o: [0, 1, 2, 3, 4], t: [[0, 1, 2, 3, 4]], lock: [false, false, false, false, false], st: 'play', a: true },
  staff: { ans: [0, -1, -1, -1, -1, -1], at: 0, st: 'play', a: true }, path: { sel: [], t: [], lock: [], st: 'play', a: true }
};
const copy = o => JSON.parse(JSON.stringify(o));
(async () => {
  /* 1. old saves on days past the end of every old list */
  const days = {};
  for (const i of [3, 9, 45, 100]) days[i] = copy(REC);
  days[60] = { cdraft: { step: 'moves', slide: 0, diag: null, picks: [], stake: 10000, pitch: null } };
  let p = await open({ save: seen({ days, pretend: 0 }) });
  const at = await p.evaluate(() => { const o = {}; for (const [i, d] of Object.entries(Store.D.days)) for (const [k, r] of Object.entries(d)) (o[k] = o[k] || {})[i] = r.p; return o; });
  for (const [id, n] of Object.entries(WAS)) ok([3, 9, 45, 100].every(i => at[id][i] === i % n), `${id}: old saves get their place from a list of ${n} (${JSON.stringify(at[id])})`);
  ok(at.cdraft[60] === 60 % 42, `a half-made plan gets its case’s place (${at.cdraft[60]})`);
  const same = await p.evaluate(() => {
    const G = { shock: ShockGame, brk: BreakGame, gap: GapGame, mix: MixGame, rank: RankGame, staff: StaffGame, path: PathGame }, out = {};
    /* which puzzle of its list a game shows: the monthly games take turns, and a game may have an order of its own */
    const turn = (id, g, i) => (EXCL.ROTATION.includes(id) ? EXCL.turn(id, i, g._data.length) : g._order ? g._order[i % g._order.length] : i % g._data.length);
    for (const [id, g] of Object.entries(G)) out[id] = g._puzzle(100) === g._data[Store.peek(100, id).p] && g._puzzle(101) === g._data[turn(id, g, 101)];
    out.jargon = JargonGame._puzzle(100).d === JGMOD.DAILY[100 % 56] && JargonGame._puzzle(100).no === 101 && JargonGame._puzzle(101).d === JGMOD.DAILY[101 % JGMOD.DAILY.length];
    out.case = CaseGame._day(100).id === CaseGame._weeks[2].days[2].id && CaseGame._day(60).id === CaseGame._weeks[2].days[4].id && CaseGame._day(101).id === CaseGame._weeks[Math.floor(101 / 7) % CaseGame._weeks.length].days[3].id;
    return out;
  });
  for (const [id, v] of Object.entries(same)) ok(v, `${id}: a played day opens its own puzzle, an unplayed day the next in turn`);
  await p.ctx.close();

  /* 2. lists that get longer: played days stay, unplayed days move on */
  p = await open({ save: seen({ days: { 9: copy(REC) }, pretend: 0 }) });
  const grown = await p.evaluate(WAS => Object.keys(WAS).map(id => { Store.deck(id, 700); return [id, Store.nth(id, 9), Store.nth(id, 150)]; }), WAS);
  for (const [id, a, b] of grown) ok(a === 9 % WAS[id] && b === 150, `${id}: with a longer list, day 10 keeps place ${a} and day 151 gets place ${b}`);
  /* a game can give its own order, or its own rule, for days not played yet: a saved game still keeps its place */
  const by = await p.evaluate(() => {
    const a = Store.deck('shock', 28, [7, 8, 9, 0]), one = [a(9), a(10), a(13), a(4)];
    const b = Store.deck('mix', 56, i => (i * 2) % 56), two = [b(9), b(10), b(30)];
    Store.put(13, 'shock', { m: ['up', null, null, null, null], st: 'play' });
    return { one, two, saved: Store.peek(13, 'shock').p };
  });
  ok(JSON.stringify(by.one) === '[2,9,8,7]' && by.saved === 8, `a game’s own order is used for fresh days (${by.one}), and saved (${by.saved})`);
  ok(JSON.stringify(by.two) === '[9,20,4]', `a game’s own rule is used for fresh days (${by.two})`);
  /* a place the list doesn't have (it should never shrink) falls back to the turn, without an error */
  ok(await p.evaluate(() => { Store.D.days[9].shock.p = 5000; Store.deck('shock', 7); return Store.nth('shock', 9) === 2; }), 'a place past the end of the list is ignored');
  ok(!p.errors.length, 'no errors ' + p.errors.join(' | '));
  await p.ctx.close();

  /* 3. games played now save their place, and keep it over a reload */
  p = await open({ save: seen({ pretend: 10 }), hash: 'shockwave' });
  const n = await p.evaluate(() => ShockGame._data.length);
  await p.click('.sw-f:nth-child(1) [data-v=up]');
  ok(await p.evaluate(() => Store.peek(10, 'shock').p) === 10 % n, 'a new Shockwave game saves its place');
  await p.reload(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => { Store.deck('shock', 700); return Store.nth('shock', 10); }) === 10 % n, 'and keeps it after a reload');
  await p.ctx.close();
  p = await open({ save: seen({ pretend: 10 }), hash: 'jargon' });
  await p.keyboard.type('revenue'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const r = Store.peek(10, 'jargon'); return r.g.length === 1 && r.p === 10; }), 'a new Jargon game saves its place');
  await p.ctx.close();

  /* 4. the Daily Case: draft, result and replay all stay with the same case */
  p = await open({ save: seen({ days: { 10: { cdraft: { p: 24, step: 'diag', slide: 0, diag: null, picks: [], stake: 10000, pitch: null } } }, pretend: 10 }), hash: 'case' });
  const c = await p.evaluate(() => { const d = CaseGame._weeks[3].days[3]; return { name: d.W.company, good: d.K.diag.find(x => x.pts === 20).id, best: d.E.BEST }; });
  ok((await p.textContent('#view')).includes('really wrong') || await p.$(`.opt[data-id="${c.good}"]`) !== null, 'a half-made plan opens the case it was made for');
  await p.click(`.opt[data-id="${c.good}"]`); await p.click('#next'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => Store.peek(10, 'cdraft').p) === 24, 'the plan keeps the case’s place');
  for (const id of c.best) await p.click(`#mv-${id} .mv-hit`);
  await p.click('#next'); await p.waitForTimeout(300);
  await p.click('[data-act=preset][data-v="10000"]').catch(() => {});
  await p.click('[data-act=run]'); await p.waitForTimeout(600);
  await p.click('[data-act=skip]').catch(() => {}); await p.waitForTimeout(400);
  await p.click('#seescore'); await p.waitForTimeout(600);
  ok(await p.evaluate(() => { const r = Store.peek(10, 'case'); return !!r && r.p === 24 && r.score === 100; }), 'the result keeps the case’s place');
  await p.evaluate(() => { Shell.home(); }); await p.waitForTimeout(500);
  ok((await p.textContent('.cc-body h2')) === c.name, `Today shows the case that was played (${await p.textContent('.cc-body h2')})`);
  await p.evaluate(() => { CaseGame.replay(10); Shell.open('case'); }); await p.waitForTimeout(500);
  for (let k = 0; k < 6 && await p.$('#bnext'); k++) { await p.click('#bnext'); await p.waitForTimeout(420); }
  ok(await p.$(`.opt[data-id="${c.good}"]`) !== null && await p.evaluate(() => Store.peek(10, 'cdraft').p) === 24, 'a replay is of the same case');
  ok(!p.errors.length, 'no errors ' + p.errors.join(' | '));
  await p.ctx.close();
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED\n${fails.join('\n')}` : '\nall saved-game checks passed');
  process.exit(fails.length ? 1 : 0);
})();
