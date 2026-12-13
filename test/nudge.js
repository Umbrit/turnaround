// The once-a-day streak reminder: shows with a running streak and an unplayed case, once, never otherwise.
const { open, seen } = require('./ui.js');
(async () => {
  let bad = 0; const ok = (c, m) => { if (!c) bad++; console.log((c ? '  ok  ' : '  FAIL ') + m); };
  const base = await open({ save: seen(), w: 390, h: 844 });
  const t = await base.evaluate(() => Shell.today());
  const days = {}; days[t - 1] = { case: { fund: 1000 } }; days[t - 2] = { case: { fund: 1000 } };
  let p = await open({ save: seen({ days }), w: 390, h: 844 });
  ok(/2-day streak/.test(await p.textContent('#toast')), 'toast shows with a 2-day streak');
  await p.reload(); await p.waitForTimeout(400);
  ok(!/streak/.test(await p.textContent('#toast')), 'not shown a second time that day');
  p = await open({ save: seen(), w: 390, h: 844 });
  ok(!/streak/.test(await p.textContent('#toast')), 'no streak, no toast');
  process.exit(bad ? 1 : 0);
})();
