// Plays one Shockwave: one firm marked the wrong way.
module.exports = async (p, snap) => {
  const ans = await p.evaluate(() => ShockGame._data[Shell.sel % 7].firms.map(f => f[2]));
  for (let k = 0; k < 5; k++) { const v = k === 2 ? (ans[k] === 'up' ? 'down' : 'up') : ans[k]; await p.click(`.sw-f:nth-child(${k + 1}) [data-v=${v}]`); }
  await snap('shockwave-marked');
  await p.click('#swcheck');
  await p.waitForTimeout(700);
  await snap('shockwave-done');
};
