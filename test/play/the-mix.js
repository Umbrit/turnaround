// Plays one Mix: a first try with no fits, then either the right mix (a win) or two more wrong tries
// (a loss, the tallest finished screen). Even days win, odd days lose; PLAY_LOSE=1 or 0 forces one.
module.exports = async (p, snap) => {
  const { ps, day } = await p.evaluate(() => ({ ps: MixGame._data[Shell.sel % MixGame._data.length].ps.map(([, o]) => o.map(x => x[1])), day: Shell.sel }));
  const lose = process.env.PLAY_LOSE ? process.env.PLAY_LOSE === '1' : day % 2 === 1;
  const row = j => `.mx-row:nth-child(${j + 1})`;
  /* first try: the close option for each P */
  for (let j = 0; j < 4; j++) await p.click(`${row(j)} .mx-c[data-k="${ps[j].indexOf('part')}"]`);
  await snap('the-mix-picked');
  await p.click('#mxcheck'); await p.waitForTimeout(400);
  await snap('the-mix-1');
  for (let j = 0; j < 4; j++) await p.click(`${row(j)} .mx-c[data-k="${ps[j].indexOf(lose ? 'miss' : 'fit')}"]`);
  await p.click('#mxcheck'); await p.waitForTimeout(800);
  if (lose) {
    /* the third and last try: three fit and one miss, still wrong */
    for (let j = 0; j < 4; j++) await p.click(`${row(j)} .mx-c[data-k="${ps[j].indexOf(j === 3 ? 'part' : 'fit')}"]`);
    await snap('the-mix-2');
    await p.click('#mxcheck'); await p.waitForTimeout(800);
  }
  await snap('the-mix-done');
};
