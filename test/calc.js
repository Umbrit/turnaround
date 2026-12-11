// The calculator tab in Breakpoint and Cash Gap: docked on the right edge, opens and closes, adds up, and never makes the
// page taller or hides the game's own buttons. usage: node test/calc.js
const { open, close, seen, overflow } = require('./ui.js');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ok  ' : '  FAIL ') + m); };
(async () => {
  for (const [w, h] of [[360, 640], [390, 844], [1280, 800]]) for (const g of ['breakpoint', 'cash-gap']) {
    const p = await open({ w, h, save: seen({ pretend: 0 }), hash: g });
    const tag = `${w}x${h} ${g}`;
    const tab = await p.$('.calc .cl-tab');
    ok(!!tab, `${tag}: calculator tab is there`);
    const box = await tab.boundingBox();
    ok(Math.abs(box.x + box.width - w) < 2, `${tag}: docked to the right edge`);
    ok(box.height >= 44 && box.width >= 30, `${tag}: big enough to tap (${box.width}x${box.height})`);
    const before = await overflow(p);
    ok(await p.$eval('.cl-pad', e => e.hidden), `${tag}: closed at first`);
    await tab.click(); await p.waitForTimeout(150);
    ok(!(await p.$eval('.cl-pad', e => e.hidden)), `${tag}: opens when tapped`);
    const pad = await (await p.$('.cl-pad')).boundingBox();
    ok(pad.x >= 0 && pad.x + pad.width <= w && pad.y >= 0 && pad.y + pad.height <= h, `${tag}: keypad stays on screen`);
    for (const k of ['1', '2', '3', '×', '4', '.', '5', '=']) await p.click(`.cl-k[data-ck="${k}"]`);
    ok((await p.$eval('.cl-out', e => e.textContent)) === '553.5', `${tag}: 123 × 4.5 = ${await p.$eval('.cl-out', e => e.textContent)}`);
    await p.click('.cl-k[data-ck="clr"]');
    for (const k of ['3', '+', '2', '×', '4']) await p.click(`.cl-k[data-ck="${k}"]`);
    ok((await p.$eval('.cl-out', e => e.textContent)) === '11', `${tag}: 3 + 2 × 4 = 11 (order of sums)`);
    await p.click('.cl-k[data-ck="clr"]');
    for (const k of ['1', '2', '÷', '0', '=']) await p.click(`.cl-k[data-ck="${k}"]`);
    ok(/Check/.test(await p.$eval('.cl-out', e => e.textContent)), `${tag}: dividing by zero says so`);
    const during = await overflow(p);
    ok(during.v === before.v && during.h === 0, `${tag}: no extra scrolling while open (${JSON.stringify(during)})`);
    await tab.click(); await p.waitForTimeout(150);
    ok(await p.$eval('.cl-pad', e => e.hidden), `${tag}: closes when tapped again`);
    await tab.click(); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    ok(await p.$eval('.cl-pad', e => e.hidden), `${tag}: Escape closes it`);
    await p.click('[aria-label="Back"], .back, header button').catch(() => {});
    ok(p.errors.length === 0, `${tag}: no console errors ${p.errors.join(' | ')}`);
    await p.ctx.close();
  }
  /* only these two games have it */
  const p = await open({ w: 390, h: 844, save: seen({ pretend: 0 }), hash: 'shockwave' });
  ok(!(await p.$('.calc')), 'Shockwave has no calculator');
  await p.ctx.close();
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED` : '\nall calculator checks passed');
  process.exit(fails.length ? 1 : 0);
})();
