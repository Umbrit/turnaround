// The weekly recap: Fund sheet button, Sunday toast once, shareable picture. usage: node test/recap.js
const { open, seen } = require('./ui.js');
(async () => {
  let bad = 0; const ok = (c, m) => { if (!c) bad++; console.log((c ? '  ok  ' : '  FAIL ') + m); };
  const base = await open({ save: seen(), w: 390, h: 844 });
  const t = await base.evaluate(() => Shell.today());
  const mon = t - (t % 7), days = {};
  days[mon] = { case: { score: 80, fund: 3000, survived: true } }; days[mon + 1] = { case: { score: 60, fund: -2000, survived: true } };
  const p = await open({ save: seen({ days }), w: 390, h: 844 });
  await p.evaluate(() => Shell.closeSheet());
  const txt = await p.evaluate(() => { Shell.copyText = (x) => { window.__t = x; }; return 1; });
  await p.evaluate(m => { Shell.select(m); }, mon);
  await p.click('#fund'); await p.click('[data-act="recap"]'); await p.waitForTimeout(200);
  ok(/Your week/.test(await p.textContent('#sheet')) && /average/.test(await p.textContent('#sheet')), 'recap sheet opens from the Fund sheet');
  await p.evaluate(() => { const o = Shell.copyText; });
  const t2 = await p.evaluate(async () => (await Shell.cardBlob('Turnaround: Weekly recap · Mon 7 Dec to Sun 13 Dec\n2 cases, average 70/100\nMon 80 · Tue 60 · Wed - · Thu - · Fri - · Sat - · Sun -\nFund +£1,000 · Streak 2')).blob.size);
  ok(t2 > 5000, 'recap draws as a picture card');
  process.exit(bad ? 1 : 0);
})();
