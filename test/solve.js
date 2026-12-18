// Solver: plays every plan of every case, in every week, and checks each day is well designed.
// usage: node test/solve.js [case id or week (w1, w2) = all] [rows=14]
const ENGINE = require('../src/case/engine.js');
const WEEKS = [require('../src/case/cases.js'), require('../src/case/cases2.js'), require('../src/case/cases3.js'), require('../src/case/cases4.js'), require('../src/case/cases5.js'), require('../src/case/cases6.js')];
const [only = 'all', rowsArg = '14'] = process.argv.slice(2);
const ROWS = +rowsArg;
const k = v => (v / 1000).toFixed(1).replace(/\.0$/, '');
const name = p => (p.length ? p.join('+') : 'nothing');
let fails = 0;
const check = (ok, msg) => { if (!ok) { fails++; console.log('  FAIL:', msg); } else console.log('  ok:  ', msg); };

for (const [w, CASES] of WEEKS.entries()) for (const K of CASES) {
  if (only !== 'all' && only !== K.id && only !== 'w' + (w + 1)) continue;
  const E = ENGINE.make(K);
  const good = K.diag.find(d => d.pts === 20).id;
  console.log(`\n=== ${K.id.toUpperCase()}  start ${k(K.start)}  limit ${k(K.limit)}  headroom ${k(K.headroom)}  best ${name(E.BEST)}  best profit ${k(E.BEST_PROFIT)}${E.PAR != null ? '  par ' + k(E.PAR) : ''}`);
  const fc = E.forecast();
  console.log('Forecast (no curveball):', fc.bal.map(k).join(' '), fc.survived ? 'SURVIVES' : 'under in M' + fc.breach, '| limits', fc.lim.slice(1).map(k).join(' '));
  const rows = E.plans().map(p => {
    const r = E.run(p, 0, good), nc = E.run(p, 0, good, false);
    let min = null;
    for (let s = 0; s <= 30000; s += 1000) if (E.run(p, s, good).survived) { min = s; break; }
    return { p, r, nc, min };
  }).sort((a, b) => b.r.score - a.r.score || a.p.length - b.p.length);
  for (const { p, r, nc, min } of rows.slice(0, ROWS)) {
    console.log(' ', name(p).padEnd(30), (r.survived ? 'SURV' : 'M' + r.breach).padEnd(5), String(r.score).padStart(3),
      `c${r.parts.cash} p${r.parts.profit} s${r.parts.people} j${r.parts.judge}`.padEnd(16), 'room', k(r.lowRoom).padStart(5), 'profit', k(r.profit).padStart(6),
      '| nocurve', (nc.survived ? 'SURV' : 'M' + nc.breach).padEnd(5), String(nc.score).padStart(3), '| min stake', min === null ? 'none' : k(min) + 'k', '|', r.bal.map(k).join(' '));
  }
  const surv = rows.filter(x => x.r.survived).length;
  console.log(`  ${rows.length} plans; ${surv} survive with the curveball, ${rows.filter(x => x.nc.survived).length} without`);
  const dead = rows.filter(x => !x.r.survived).map(x => name(x.p) + ' M' + x.r.breach);
  console.log('  goes under:', dead.slice(0, 40).join(', ') + (dead.length > 40 ? ' …' : ''));
  const best = rows[0];
  check(name(best.p) === name(E.BEST) && best.r.score === 100, `best line is ${name(E.BEST)} at 100 (top: ${name(best.p)} ${best.r.score})`);
  check(rows[1].r.score < 100, `best line is unique (next ${rows[1].r.score} ${name(rows[1].p)})`);
  check(!E.run([], 0, good).survived, 'doing nothing fails');
  const victims = rows.filter(x => !x.r.survived && x.nc.survived).map(x => name(x.p));
  check(victims.length >= 1, `curveball breaks plans that would otherwise survive (${victims.length}): ${victims.slice(0, 12).join(', ')}`);
  const rescued = rows.filter(x => !x.r.survived && x.min !== null).map(x => name(x.p) + ' (' + k(x.min) + 'k)');
  check(rescued.length >= 2, `stake can rescue some weak plans (${rescued.length}): ${rescued.slice(0, 8).join(', ')}`);
  // a plan that only your stake keeps alive scores 50 at most, so it never beats a plan that stands up on its own by doing nothing
  const overCap = [];
  for (const p of E.plans()) for (const s of [1000, 5000, 10000, 20000, 30000]) { const r = E.run(p, s, good); if (r.saved && r.score > ENGINE.FUND.rescueCap) overCap.push(name(p) + '@' + k(s) + 'k=' + r.score); }
  check(!overCap.length, `a rescued plan scores ${ENGINE.FUND.rescueCap} at most` + (overCap.length ? ': ' + overCap.slice(0, 6).join(', ') : ''));
  const halfDiag = K.diag.find(d => d.pts === 10).id;
  check(E.run(E.BEST, 0, halfDiag).score === 90, 'half-right diagnosis scores 90 on the best line');
  check(E.run(E.BEST, 30000, good).fund === 15000, 'best line with the full stake returns 15,000');
  // curveball must not change anything before its month (the sim reveals it then)
  const cbs = (K.cb || []).map(x => x.month);
  let early = [];
  for (const p of E.plans()) for (let i = 0; i < cbs.length; i++) {
    const before = E.run(p, 0, good, i), after = E.run(p, 0, good, i + 1);
    for (let m = 1; m < cbs[i]; m++) if (before.bal[m] !== after.bal[m] || before.lim[m] !== after.lim[m]) { early.push(name(p) + ' cb' + (i + 1) + ' M' + m); break; }
  }
  check(!early.length, 'curveballs change nothing before they are revealed' + (early.length ? ': ' + early.slice(0, 6).join(', ') : ''));
  // the stake never raises the score of a plan that survives anyway
  let stakeBump = E.plans().filter(p => { const a = E.run(p, 0, good), b = E.run(p, 30000, good); return a.survived && b.score !== a.score; });
  check(!stakeBump.length, 'stake does not change the score of a plan that survives anyway');
  let max = -1e9, min = 1e9;
  for (const p of E.plans()) for (const s of [0, 30000]) { const r = E.run(p, s, good); const b = r.survived ? r.bal : r.bal.slice(0, r.breach + 1); max = Math.max(max, ...b); min = Math.min(min, ...b); }
  console.log(`  balance range across all plans and stakes: ${k(min)} to ${k(max)}; scores: ` + [...new Set(rows.map(x => x.r.score))].join(' '));
}
console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
