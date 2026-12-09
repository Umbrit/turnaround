// Plays one Cash Gap: a sign slip and a wrong number, then the right answers.
module.exports = async (p, snap) => {
  const ans = await p.evaluate(() => GapGame._answers(GapGame._data[Shell.sel % 7]));
  const typeIn = async (v) => {
    const s = String(Math.abs(v));
    for (const ch of s) await p.click(`.gp-k[data-k="${ch}"]`);
    if (v < 0) await p.click('.gp-k[data-k="neg"]');
  };
  /* first check: first blank right, second wrong sign, third way off */
  await typeIn(ans[0]); await p.click('.gp-k[data-k="next"]');
  await typeIn(-ans[1]); await p.click('.gp-k[data-k="next"]');
  await typeIn(ans[2] + 1000);
  await snap('cash-gap-typed');
  await p.click('#gpcheck'); await p.waitForTimeout(400);
  await snap('cash-gap-1miss');
  /* second check: fix the sign, keep the third wrong */
  await p.click('#gpb1');
  for (let i = 0; i < 8; i++) await p.click('.gp-k[data-k="del"]');
  await typeIn(ans[1]);
  await p.click('#gpb2');
  await p.click('.gp-k[data-k="del"]'); await p.click('.gp-k[data-k="5"]');
  await p.click('#gpcheck'); await p.waitForTimeout(400);
  await snap('cash-gap-2miss');
  await p.click('#gpb2');
  for (let i = 0; i < 8; i++) await p.click('.gp-k[data-k="del"]');
  await typeIn(ans[2]);
  await p.click('#gpcheck'); await p.waitForTimeout(900);
  await snap('cash-gap-done');
};
