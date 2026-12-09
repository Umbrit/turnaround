// Plays one Breakpoint: too high, too low, then right.
module.exports = async (p, snap) => {
  const ans = await p.evaluate(() => BreakGame._answer(BreakGame._data[Shell.sel % 7]));
  const max = await p.evaluate(() => BreakGame._data[Shell.sel % 7].max);
  const setTo = async v => { await p.evaluate(v => { const i = document.getElementById('bkrange'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }, v); };
  await setTo(Math.round(ans * 1.3 / 10) * 10);
  await snap('breakpoint-set');
  await p.click('#bkcheck'); await p.waitForTimeout(300);
  await setTo(Math.round(ans * 0.93 / 10) * 10);
  await p.click('#bkcheck'); await p.waitForTimeout(300);
  await snap('breakpoint-2miss');
  await setTo(ans);
  await p.click('#bkcheck'); await p.waitForTimeout(800);
  await snap('breakpoint-done');
};
