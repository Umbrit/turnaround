// Plays one game of Shortcut: a wrong path first, then the critical path; checks every task box fits.
module.exports = async (p, snap) => {
  const info = await p.evaluate(() => { const c = PathGame._cpm(PathGame._data[Shell.sel % PathGame._data.length]); const wrong = c.paths.filter(x => x.days < c.end).sort((a, b) => a.days - b.days)[0]; return { crit: c.crit, wrong: wrong.ids }; });
  for (const id of info.wrong) { await p.click(`.ph-t[data-id="${id}"]`); await p.waitForTimeout(80); }
  await snap('shortcut-picked');
  await p.click('#phcheck'); await p.waitForTimeout(250);
  await snap('shortcut-try1');
  const locked = await p.evaluate(() => [...document.querySelectorAll('.ph-t.on')].map(b => b.dataset.id));
  for (const id of info.crit.filter(x => !locked.includes(x))) { await p.click(`.ph-t[data-id="${id}"]`); await p.waitForTimeout(80); }
  await p.click('#phcheck'); await p.waitForTimeout(900);
  await snap('shortcut-done');
  /* every task name must fit its box in two lines or fewer */
  const bad = await p.evaluate(() => [...document.querySelectorAll('.ph-t')].map(b => {
    const n = b.querySelector('b'), sm = b.querySelector('small'), lh = parseFloat(getComputedStyle(n).lineHeight), id = b.querySelector('.ph-id').getBoundingClientRect();
    const rg = document.createRange(); rg.selectNodeContents(n);
    const hit = [...rg.getClientRects(), sm.getBoundingClientRect()].some(r => r.right > id.left + 1 && r.left < id.right - 1 && r.bottom > id.top + 1 && r.top < id.bottom - 1);
    const smallW = (() => { const r2 = document.createRange(); r2.selectNodeContents(sm); const w = r2.getBoundingClientRect().width; return w > b.clientWidth - 2; })();
    return [b.dataset.id, Math.round(n.getBoundingClientRect().height / lh), n.scrollWidth > n.clientWidth + 1, b.scrollHeight > b.clientHeight + 1, smallW, hit];
  }).filter(([, lines, wide, tall, sw, hit]) => lines > 2 || wide || tall || sw || hit));
  console.log(bad.length ? 'OVER shortcut boxes ' + JSON.stringify(bad) : 'ok   shortcut boxes');
};
