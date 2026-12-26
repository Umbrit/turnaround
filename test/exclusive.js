// The exclusive slot on the Today screen: the rotation (month and week), the days left, and the slot on phones,
// in light and dark, across the four months of the rotation. usage: node test/exclusive.js
const fs = require('fs');
const path = require('path');
const { open, close, seen, overflow } = require('./ui.js');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ok  ' : '  FAIL ') + m); };
const load = every => new Function('module', fs.readFileSync(path.join(__dirname, '..', 'src', 'excl.js'), 'utf8').replace("const EVERY = 'month'", `const EVERY = '${every}'`) + '\nreturn EXCL;')({});
const day = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 11, 7)) / 864e5);

/* the rotation */
const M = load('month'), W = load('week');
ok(M.period(day(2026, 12, 7)).id === 'mix' && M.period(day(2026, 12, 31)).id === 'mix', 'December 2026 features The Mix');
ok(M.period(day(2027, 1, 1)).id === 'rank' && M.period(day(2027, 2, 15)).id === 'staff' && M.period(day(2027, 3, 31)).id === 'path' && M.period(day(2027, 4, 1)).id === 'mix', 'then Pecking Order, Staffroom, Shortcut, and back to The Mix');
ok(M.period(day(2026, 12, 31)).left === 1 && M.period(day(2026, 12, 9)).left === 23 && M.period(day(2027, 2, 1)).length === 28, 'days left: 23 on 9 Dec, 1 on the last day, February has 28');
ok(M.period(day(2026, 12, 31)).next === 'rank', 'the next game in the rotation is named');
ok(W.period(0).id === 'mix' && W.period(6).id === 'mix' && W.period(7).id === 'rank' && W.period(28).id === 'mix' && W.period(6).left === 1 && W.period(7).length === 7, 'weekly: a new game each Monday, one cycle every four weeks');
ok(W.noun() === 'Weekly' && M.noun() === 'Monthly', 'the badge says Monthly or Weekly');

/* whose turn it is: when a game's month comes round again it carries on through its list, each weekday with its own level */
for (const [name, X, want] of [['monthly', M, 50], ['weekly', W, 56]]) for (const id of X.ROTATION) {
  const len = 56, open = [...Array(800).keys()].filter(i => X.period(i).id === id), got = open.map(i => X.turn(id, i, len));
  ok(got.every((t, k) => t % 7 === open[k] % 7), `${name} ${id}: every puzzle comes up on its own weekday`);
  const fresh = new Set(got.slice(0, want)).size;
  ok(fresh === want, `${name} ${id}: the first ${want} days it’s open bring ${fresh} different puzzles`);
}
ok([0, 1, 2, 9, 24].every(i => M.turn('mix', i, 56) === i) && M.turn('mix', day(2027, 4, 1), 56) === 31 && M.turn('rank', day(2027, 1, 1), 56) === 4 && M.turn('rank', day(2027, 1, 8), 56) === 11, 'The Mix plays 1 to 25 in December, then new ones in April');
ok(M.turn('mix', day(2027, 1, 5), 56) === day(2027, 1, 5) % 56, 'a day in another game’s month just counts days');

(async () => {
  const names = { mix: 'The Mix', rank: 'Pecking Order', staff: 'Staffroom', path: 'Shortcut' };
  const cases = [[2026, 12, 9, 'mix'], [2027, 1, 20, 'rank'], [2027, 2, 28, 'staff'], [2027, 3, 14, 'path']];
  for (const [y, m, d, id] of cases) for (const [w, h] of [[360, 640], [390, 844], [1280, 800]]) for (const dark of [false, true]) {
    const p = await open({ w, h, dark, now: Date.UTC(y, m - 1, d, 12), save: seen({ set: { test: false } }) });
    const tag = `${y}-${m}-${d} ${w}x${h}${dark ? ' dark' : ''}`;
    const slot = await p.evaluate(() => { const s = document.querySelector('.excl .xx'); return s && { g: s.dataset.g, t: s.textContent, b: document.querySelector('.excl .xx-b').textContent }; });
    ok(slot && slot.g === id && slot.t.includes(names[id]) && /Monthly exclusive/i.test(slot.b), `${tag}: the slot features ${names[id]}`);
    const o = await overflow(p);
    ok(o.v <= 0 && o.h <= 0 && !o.wide.length, `${tag}: Today fits ${JSON.stringify(o)}`);
    const mg = await p.evaluate(() => [...document.querySelectorAll('.xt')].map(b => b.dataset.g).filter(g => ['mix', 'rank', 'staff', 'path'].includes(g)));
    ok(mg.length === 1 && mg[0] === id && !(await p.isVisible('.ex-more')), `${tag}: only ${id} is playable, no More games`);
    const blocked = await p.evaluate(id => { const o = ['mix', 'rank', 'staff', 'path'].find(x => x !== id); Shell.open(o); const v = Shell.view; return v; }, id);
    ok(blocked === 'today', `${tag}: another month's game can't be opened (${blocked})`);
    ok(!p.errors.length, `${tag}: no errors ${p.errors.join(' | ')}`);
    await p.ctx.close();
  }
  /* playing the featured game from the slot, and the tally */
  {
    const p = await open({ w: 390, h: 844, now: Date.UTC(2026, 11, 9, 12), save: seen({ set: { test: false } }) });
    await p.click('.excl .xx');
    await p.waitForTimeout(400);
    ok(await p.evaluate(() => Shell.view) === 'mix', 'the slot opens The Mix');
    await p.evaluate(() => {
      const r = { t: [], cur: [-1, -1, -1, -1], st: 'play' };
      const P = MixGame._puzzle(Shell.sel);
      r.t.push(P.ps.map(ps => ps[1].findIndex(o => o[1] === 'fit'))); r.st = 'won'; r.a = false;
      Store.put(Shell.sel, 'mix', r);
      Shell.go ? Shell.go('today') : (location.hash = '');
    });
    await p.waitForTimeout(400);
    await p.evaluate(() => { location.hash = ''; });
    await p.waitForTimeout(400);
    const txt = await p.evaluate(() => document.querySelector('.excl .xx') && document.querySelector('.excl .xx').textContent);
    ok(txt && /Solved in 1/.test(txt), `after a win the slot shows it and the tally (${txt})`);
    await p.ctx.close();
  }
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED\n${fails.join('\n')}` : '\nall exclusive-slot checks passed');
  process.exit(fails.length ? 1 : 0);
})();
