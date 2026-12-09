// Plays one Pecking Order: one swap and a check, then the right order.
module.exports = async (p, snap) => {
  const ok = await p.evaluate(() => RankGame._right(RankGame._data[Shell.sel % RankGame._data.length]));
  /* swap the first two, check (likely partly wrong) */
  await p.click('.pk-r[data-pos="0"]'); await snap('pecking-order-picked');
  await p.click('.pk-r[data-pos="1"]');
  await p.click('#pkcheck'); await p.waitForTimeout(400);
  await snap('pecking-order-1');
  /* now put every firm in its right place by swapping */
  for (let pos = 0; pos < 5; pos++) {
    const o = await p.evaluate(() => Store.peek(Shell.sel, 'rank').o);
    if (o[pos] === ok[pos]) continue;
    const from = o.indexOf(ok[pos]);
    await p.click(`.pk-r[data-pos="${pos}"]`); await p.click(`.pk-r[data-pos="${from}"]`);
  }
  await p.click('#pkcheck'); await p.waitForTimeout(800);
  await snap('pecking-order-done');
};
