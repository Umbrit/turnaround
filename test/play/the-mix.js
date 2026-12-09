// Plays one Mix: a miss for every P, then the full right mix.
module.exports = async (p, snap) => {
  const ps = await p.evaluate(() => MixGame._data[Shell.sel % 4].ps.map(([, o]) => o.map(x => x[1])));
  /* first try: the first non-fit option for each P */
  for (let j = 0; j < 4; j++) await p.click(`.mx-row:nth-child(${j + 1}) .mx-c[data-k="${ps[j].findIndex(v => v !== 'fit')}"]`);
  await snap('the-mix-picked');
  await p.click('#mxcheck'); await p.waitForTimeout(400);
  await snap('the-mix-1');
  for (let j = 0; j < 4; j++) { const b = await p.$(`.mx-row:nth-child(${j + 1}) .mx-c[data-k="${ps[j].indexOf('fit')}"]:not(:disabled)`); if (b) await b.click(); }
  await p.click('#mxcheck'); await p.waitForTimeout(800);
  await snap('the-mix-done');
};
