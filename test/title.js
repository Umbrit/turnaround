// The "Promoted" / "Demoted" notice after a Daily Case: a fall past a title says Demoted, a rise says Promoted, and a change of
// Fund inside the same title says neither. usage: node test/title.js
const { open, close, seen } = require('./ui.js');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ok  ' : '  FAIL ') + m); };
const NOW = Date.UTC(2026, 11, 9, 12);
async function run(name, fund0, plan, stake, want, day = 1) {
  const p = await open({ w: 390, h: 844, save: seen({ pretend: day, days: { [day === 1 ? 0 : 3]: { case: { fund: fund0 - 100000, score: 50, best: 50 } } } }), hash: 'case', now: NOW });
  const info = await p.evaluate(() => { const d = CaseGame._days[Shell.sel % 7]; return { best: d.E.BEST, good: d.K.diag.find(x => x.pts === 20).id }; });
  const start = await p.evaluate(() => Shell.fund());
  ok(start === fund0, `${name}: starts with ${fund0} (got ${start})`);
  for (let k = 0; k < 6 && await p.$('#bnext'); k++) { await p.click('#bnext'); await p.waitForTimeout(420); }
  if (await p.$('[data-act=go][data-to=diag]')) await p.click('[data-act=go][data-to=diag]');
  await p.waitForTimeout(300);
  await p.click(`.opt[data-id="${info.good}"]`); await p.click('#next'); await p.waitForTimeout(300);
  for (const id of plan === 'best' ? info.best : []) await p.click(`#mv-${id} .mv-hit`);
  await p.click('#next'); await p.waitForTimeout(300);
  await p.click(`[data-act=preset][data-v="${stake}"]`);
  await p.click('[data-act=run]'); await p.waitForTimeout(600);
  await p.click('[data-act=skip]').catch(() => {}); await p.waitForTimeout(400);
  await p.click('#seescore'); await p.waitForTimeout(800);
  const toast = await p.evaluate(() => { const t = document.getElementById('toast'); return t ? t.textContent : ''; });
  const end = await p.evaluate(() => Shell.fund());
  ok(want ? toast.includes(want) : !/Promoted|Demoted/.test(toast), `${name}: Fund ${start} to ${end}, notice "${toast}"${want ? ` has ${want}` : ' has no promotion or demotion'}`);
  await p.ctx.close();
}
(async () => {
  await run('rise past Partner', 110000, 'best', 20000, 'Promoted');
  await run('fall below Partner', 120000, 'none', 30000, 'Demoted', 0);
  await run('fall inside Sole trader', 112000, 'none', 30000, null, 0);
  await run('rise inside one title', 100000, 'best', 10000, null);
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED` : '\nall title checks passed');
  process.exit(fails.length ? 1 : 0);
})();
