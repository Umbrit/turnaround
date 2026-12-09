// Plays one Staffroom day: every answer right except the second.
module.exports = async (p, snap) => {
  const qs = await p.evaluate(() => { const d = StaffGame._data[Shell.sel % 3]; return d.rounds.flatMap(r => [r.q1.a, r.q2.a]); });
  for (let s = 0; s < 6; s++) {
    const pick = s === 1 ? (qs[s] + 1) % 3 : qs[s];
    await p.click(`.st-o[data-j="${pick}"]`); await p.waitForTimeout(150);
    if (s === 0) await snap('staffroom-q1');
    if (s === 1) await snap('staffroom-q2-wrong');
    await p.click('#stnext'); await p.waitForTimeout(200);
  }
  await p.waitForTimeout(700);
  await snap('staffroom-done');
};
