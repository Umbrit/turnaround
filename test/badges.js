// Achievement badges: unlocks from saves, the toast, the sheet, no spill on phones, practice never counts. usage: node test/badges.js
const { open, seen, overflow } = require('./ui.js');
(async () => {
  let bad = 0; const ok = (c, m) => { if (!c) bad++; console.log((c ? '  ok  ' : '  FAIL ') + m); };
  const base = await open({ save: seen(), w: 390, h: 844 });
  const t = await base.evaluate(() => Shell.today());
  const days = {};
  for (let k = 1; k <= 3; k++) days[t - k] = { case: { score: k === 1 ? 100 : 70, fund: 2000, survived: true } };
  const ids = p => p.evaluate(() => Badges._status().filter(s => s.done).map(s => s.b.id));

  /* 1. a save with three live cases, one perfect: the right badges, none for practice */
  days[t - 5] = { case: { score: 100, fund: 9000, survived: true, prac: true } };
  let p = await open({ save: seen({ days }), w: 390, h: 844 });
  let got = await ids(p);
  ok(['first', 'perfect', 'streak3'].every(x => got.includes(x)), 'first, perfect and 3-day streak earned: ' + got);
  ok(!got.includes('streak7') && !got.includes('ten') && !got.includes('partner'), 'bigger badges stay locked');
  /* fund: 3 x 2000 = 6000 live only (the practice 9000 is ignored) */
  ok((await p.evaluate(() => Shell.fund())) === 106000, 'practice case does not count towards the Fund or badges');

  /* 2. the sheet, from the Fund sheet, quiet catch-up (no toast for old saves) */
  await p.click('#fund'); await p.waitForTimeout(150);
  ok(/Badges\s*\(3\/15\)/.test(await p.textContent('#sheet')), 'Fund sheet shows the count');
  await p.click('[data-act="badges"]'); await p.waitForTimeout(250);
  const txt = await p.textContent('#sheet');
  ok(/3 of 15 earned/.test(txt) && /Perfect score/.test(txt) && /Whole library/.test(txt), 'badges sheet lists earned and locked');
  ok(await p.evaluate(() => Store.D.badges.perfect != null), 'earn day is saved');
  for (const [w, h] of [[360, 640], [390, 844], [1280, 800]]) {
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(150);
    const o = await p.evaluate(() => { const s = document.querySelector('#sheet .in'); return { w: s.scrollWidth - s.clientWidth, off: s.getBoundingClientRect().right - innerWidth, wide: [...s.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > s.getBoundingClientRect().right + 1).length }; });
    ok(o.w <= 0 && o.off <= 0 && !o.wide, `sheet fits at ${w}x${h}`);
  }
  await p.keyboard.press('Escape');

  /* 3. earning one while playing shows the toast once, and it opens the sheet */
  p = await open({ save: seen(), w: 360, h: 640 });
  await p.evaluate(() => { Store.put(Shell.today(), 'case', { score: 80, fund: 1000, survived: true }); });
  ok(!/Badge/.test(await p.textContent('#toast')), 'toast waits a moment');
  await p.waitForTimeout(1400);
  const tt = await p.textContent('#toast');
  ok(/Badge unlocked/.test(tt) && /First rescue/.test(tt), 'unlock toast: ' + tt.trim());
  const tb = await p.evaluate(() => { const r = document.querySelector('#toast').getBoundingClientRect(); return [r.left, r.right, innerWidth]; });
  ok(tb[0] >= 0 && tb[1] <= tb[2], 'toast fits the phone');
  await p.click('#toast [data-act="badges"]'); await p.waitForTimeout(250);
  ok(/1 of 15 earned/.test(await p.textContent('#sheet')), 'toast opens the badges sheet');
  await p.keyboard.press('Escape');
  await p.evaluate(() => { Shell.clearToast(); Store.put(Shell.today(), 'case', { score: 81, fund: 1000, survived: true }); });
  await p.waitForTimeout(1400);
  ok(!(await p.evaluate(() => document.getElementById('toast').classList.contains('on'))), 'no toast for a badge already earned');

  /* 4. Jargon hole in one, and clearing saves clears badges */
  p = await open({ save: seen({ days: { [t]: { jargon: { st: 'won', g: ['x'] } } } }), w: 390, h: 844 });
  got = await ids(p);
  ok(got.includes('hole'), 'solved Jargon on the first guess earns Hole in one');
  await p.evaluate(() => { Store.reset(); });
  ok((await p.evaluate(() => Object.keys(Store.D.badges).length)) === 0, 'clearing saved games clears badges');
  /* 5. every extra and every More game: the two collection badges */
  p = await open({ save: seen(), w: 390, h: 844 });
  /* records exist for every game on a live day, and every game says it went well */
  await p.evaluate(() => { const i = Shell.today(); for (const id of [...Shell.ORDER, ...Shell.MORE]) { Shell.G[id].status = () => ({ done: true, good: true }); Store.D.days[i] = Object.assign(Store.D.days[i] || {}, { [id]: id === 'case' ? { score: 60, survived: true, fund: 0 } : { st: 'won', g: [] } }); } Store.save(); });
  got = await ids(p);
  ok(['full', 'library', 'sweep'].every(x => got.includes(x)), 'collection badges: ' + got);
  await p.evaluate(() => { Shell.G.shock.status = () => ({ done: true, good: false }); const i = Shell.today(); delete Store.D.badges.sweep; });
  ok(!(await ids(p)).includes('sweep'), 'a poor result in one game breaks the clean sweep');
  ok(p.errors.length === 0, 'no console errors ' + p.errors.join(';'));
  process.exit(bad ? 1 : 0);
})();
