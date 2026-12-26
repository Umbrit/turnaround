// Plays one Breakpoint: too high, too low, then right, and opens the working. The calculator tab floats over the right
// edge of the screen, so on the way it also checks that the tab never covers any words.
const under = p => p.evaluate(() => {
  const tab = document.querySelector('.cl-tab').getBoundingClientRect(), hits = [];
  document.querySelectorAll('.bk-card h1, .bk-card li, .bk-q, .bk-num, .bk-fb, .bk-ans, .bk-svg text').forEach(e => {
    const g = document.createRange(); g.selectNodeContents(e);
    const boxes = e.closest('svg') ? [e.getBoundingClientRect()] : [...g.getClientRects()];
    if (boxes.some(r => r.width && r.right > tab.left + 1 && r.left < tab.right && r.bottom > tab.top + 1 && r.top < tab.bottom - 1)) hits.push(e.textContent.slice(0, 40));
  });
  return hits;
});
module.exports = async (p, snap) => {
  const { ans, step } = await p.evaluate(() => { const P = BreakGame._puzzle(Shell.sel); return { ans: BreakGame._answer(P), step: P.step }; });
  const setTo = async v => { await p.evaluate(v => { const i = document.getElementById('bkrange'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }, v); };
  const miss = f => { const v = Math.round(ans * f / step) * step; return v === ans ? ans + (f > 1 ? step : -step) : v; };
  const look = async name => { await snap(name); const u = await under(p); if (u.length) p.errors.push(`${name}: the calculator tab covers ${u.join(' and ')}`); };
  await setTo(miss(1.25));
  await look('breakpoint-set');
  await p.click('#bkcheck'); await p.waitForTimeout(300);
  await setTo(miss(0.93));
  await p.click('#bkcheck'); await p.waitForTimeout(300);
  await look('breakpoint-2miss');
  await setTo(ans);
  await p.click('#bkcheck'); await p.waitForTimeout(800);
  await look('breakpoint-done');
  /* the working ends with the day's lesson */
  await p.click('[data-act=bkwork]'); await p.waitForTimeout(350);
  if (!(await p.$eval('.sheet .bk-tip', e => e.textContent.trim().length > 60).catch(() => false))) p.errors.push('the working has no lesson');
  await snap('breakpoint-working');
  await p.click('.sheet [data-first]'); await p.waitForTimeout(300);
};
