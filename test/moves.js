// The Daily Case's move list on small screens: moves sit two to a row, the whole list fits a tall phone without scrolling,
// each move's help button opens its words in a sheet, and picking still works. usage: node test/moves.js
const { open, close, seen, overflow } = require('./ui.js');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ok  ' : '  FAIL ') + m); };
const NOW = Date.UTC(2026, 11, 9, 12);
(async () => {
  for (const [w, h] of [[360, 640], [390, 844], [412, 915]]) for (const day of [0, 2, 6]) {
    const p = await open({ w, h, save: seen({ pretend: day }), hash: 'case', now: NOW });
    const tag = `${w}x${h} day ${day + 1}`;
    for (let k = 0; k < 6 && await p.$('#bnext'); k++) { await p.click('#bnext'); await p.waitForTimeout(420); }
    const info = await p.evaluate(() => { const d = CaseGame._days[Shell.sel % 7]; return { good: d.K.diag.find(x => x.pts === 20).id, n: d.K.moves.length, first: d.K.moves[0].id, t: d.W.moves[d.K.moves[0].id].d }; });
    await p.click(`.opt[data-id="${info.good}"]`); await p.click('#next'); await p.waitForTimeout(350);
    const cols = await p.evaluate(() => new Set([...document.querySelectorAll('.move')].map(e => Math.floor(e.getBoundingClientRect().left / 60))).size);
    ok(cols === 2, `${tag}: two moves to a row (${cols} columns)`);
    const o = await overflow(p);
    if (h >= 844) ok(o.v <= 8, `${tag}: ${info.n} moves fit without scrolling (${o.v}px over)`);
    ok(o.h === 0, `${tag}: nothing spills sideways`);
    await p.click(`#mv-${info.first} .mv-i`); await p.waitForTimeout(250);
    const sheet = await p.evaluate(() => ({ open: !document.getElementById('sheet').hidden, text: document.getElementById('sheet').innerText }));
    ok(sheet.open && sheet.text.includes(info.t.replace(/\{\{[^|]*\|([^}]*)\}\}/g, '$1').slice(0, 25)), `${tag}: the help button opens the move's words`);
    await p.click('#sheet [data-first]'); await p.waitForTimeout(250);
    await p.click(`#mv-${info.first} .mv-hit`);
    ok(await p.$eval(`#mv-${info.first}`, e => e.classList.contains('on')), `${tag}: tapping a move picks it`);
    ok(p.errors.length === 0, `${tag}: no console errors ${p.errors.join(' | ')}`);
    await p.ctx.close();
  }
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED` : '\nall move-list checks passed');
  process.exit(fails.length ? 1 : 0);
})();
