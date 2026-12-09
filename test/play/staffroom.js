// Plays one Staffroom day, checking the screen after every answer (the reason shows then, so it's the tallest).
// Even days miss the second question (5 of 6, a pass); odd days miss every second question (3 of 6, not a pass).
module.exports = async (p, snap) => {
  const { qs, day } = await p.evaluate(() => { const d = StaffGame._data[Shell.sel % StaffGame._data.length]; return { qs: d.rounds.flatMap(r => [[r.q1.a, r.q1.opts.length], [r.q2.a, r.q2.opts.length]]), day: Shell.sel }; });
  const miss = day % 2 ? [1, 3, 5] : [1];
  for (let s = 0; s < 6; s++) {
    const [a, n] = qs[s], pick = miss.includes(s) ? (a + 1) % n : a;
    await p.click(`.st-o[data-j="${pick}"]`); await p.waitForTimeout(150);
    await snap(`staffroom-q${s + 1}${miss.includes(s) ? '-wrong' : ''}`);
    await p.click('#stnext'); await p.waitForTimeout(200);
  }
  await p.waitForTimeout(700);
  await snap('staffroom-done');
};
