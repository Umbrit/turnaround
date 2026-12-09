// Checks the content of the quick extras (Shockwave, Breakpoint, Cash Gap) and the starting versions of the newer
// games (The Mix, Pecking Order, Staffroom, Shortcut). usage: node test/extras-validate.js
const path = require('path');
const SHOCK = require(path.join(__dirname, '../src/shock/data.js'));
const BRK = require(path.join(__dirname, '../src/brk/data.js'));
const C = require(path.join(__dirname, '../src/gap/calc.js'));
const GAP = require(path.join(__dirname, '../src/gap/data.js'));
const ORDER = require(path.join(__dirname, '../src/order.js'));
const MIX = require(path.join(__dirname, '../src/mix/data.js'));
const RANK = require(path.join(__dirname, '../src/rank/data.js'));
const STAFF = require(path.join(__dirname, '../src/staff/data.js'));
const PATH = require(path.join(__dirname, '../src/path/data.js'));
const fs = require('fs');
const errs = [], warns = [];
const err = m => errs.push(m), warn = m => warns.push(m);
const LV = [1, 2, 3, 3, 4, 5, 4]; /* Monday gentle, Saturday hardest, Sunday a big one */
const plainText = (where, t, max) => {
  if (typeof t !== 'string' || !t.trim()) { err(`${where}: missing text`); return; }
  if (t.length > max) err(`${where}: ${t.length} characters, limit ${max}`);
  if (/ - |—|–/.test(t)) err(`${where}: dash in text`);
  if (/\s{2,}/.test(t)) err(`${where}: double space`);
  if (/'/.test(t)) err(`${where}: straight apostrophe, use ’`);
};
const names = new Map(), firsts = new Map();
const firmName = (where, n) => {
  if (names.has(n)) err(`${where}: firm name ${n} also used in ${names.get(n)}`);
  names.set(n, where);
  const f = n.split(' ')[0];
  if (firsts.has(f) && firsts.get(f) !== n) warn(`${where}: ${n} starts like ${firsts.get(f)}`);
  firsts.set(f, n);
};
/* the Daily Case companies come first, so no extra reuses one of their names */
for (const m of fs.readFileSync(path.join(__dirname, '../src/case/words.js'), 'utf8').matchAll(/company: '([^']+)'/g)) firmName('the Daily Case', m[1]);

/* ---------- Shockwave ---------- */
if (SHOCK.length !== 7) err(`Shockwave has ${SHOCK.length} days, expected 7`);
SHOCK.forEach((d, i) => {
  const w = `Shockwave ${i + 1}`;
  if (d.lvl !== LV[i]) err(`${w}: level ${d.lvl}, expected ${LV[i]}`);
  plainText(`${w} headline`, d.h, 75);
  plainText(`${w} dek`, d.dek, 110);
  plainText(`${w} lesson`, d.lesson, 230);
  if (d.firms.length !== 5) err(`${w}: ${d.firms.length} firms, expected 5`);
  const kinds = new Set(d.firms.map(f => f[2]));
  if (kinds.size < 2) err(`${w}: every firm has the same answer`);
  d.firms.forEach(([n, prof, ans, why], k) => {
    firmName(`${w} firm ${k + 1}`, n);
    if (!['up', 'down', 'none'].includes(ans)) err(`${w} ${n}: answer ${ans}`);
    plainText(`${w} ${n} profile`, prof, 62);
    plainText(`${w} ${n} reason`, why, 135);
  });
});

/* ---------- Breakpoint ---------- */
const total = v => (Array.isArray(v) ? Math.round(v.reduce((a, x) => a + x[1], 0) * 100) / 100 : v);
if (BRK.length !== 7) err(`Breakpoint has ${BRK.length} days, expected 7`);
BRK.forEach((p, i) => {
  const w = `Breakpoint ${i + 1} (${p.firm})`;
  firmName(w, p.firm);
  if (p.lvl !== LV[i]) err(`${w}: level ${p.lvl}, expected ${LV[i]}`);
  const price = p.q.type === 'price' ? p.q.price : p.price, vc = total(p.vc), fc = total(p.fc);
  const c = Math.round((price - vc) * 100) / 100;
  if (c <= 0) { err(`${w}: no contribution`); return; }
  const need = fc + (p.q.type === 'target' ? p.q.profit : 0), a = need / c;
  if (Math.abs(a - Math.round(a)) > 1e-9) err(`${w}: answer ${a} isn’t a whole number`);
  if (Math.round(a) % p.step) err(`${w}: answer ${a} isn’t on a step of ${p.step}`);
  const f = a / p.max;
  if (f < 0.2 || f > 0.8) err(`${w}: answer sits at ${Math.round(f * 100)}% of the slider`);
  if (p.sells && p.sells <= a) err(`${w}: sells ${p.sells}, below break-even`);
});

/* ---------- Cash Gap ---------- */
const MON = Object.keys(C.MONTHS);
if (GAP.length !== 7) err(`Cash Gap has ${GAP.length} days, expected 7`);
GAP.forEach((p, i) => {
  const w = `Cash Gap ${i + 1} (${p.firm})`;
  firmName(w, p.firm);
  if (p.lvl !== LV[i]) err(`${w}: level ${p.lvl}, expected ${LV[i]}`);
  if (p.months.length !== 4) err(`${w}: ${p.months.length} months, expected 4`);
  p.months.forEach((m, k) => { if (!MON.includes(m)) err(`${w}: bad month ${m}`); else if (k && MON.indexOf(m) !== (MON.indexOf(p.months[k - 1]) + 1) % 12) err(`${w}: months not in a row`); });
  if (p.ins.length < 1 || p.ins.length > 2 || p.outs.length < 2 || p.outs.length > 3) err(`${w}: ${p.ins.length} cash-in and ${p.outs.length} cash-out rows; the table fits 1 to 2 and 2 to 3`);
  [...p.ins, ...p.outs].forEach(([l, v]) => {
    if (l.length > 15) err(`${w}: row label ${l} is too long for a phone`);
    if (v.length !== 4) err(`${w}: row ${l} needs four numbers`);
    if (v.some(x => x < 0 || x % 100)) err(`${w}: row ${l} has a number that isn’t a positive multiple of £100`);
  });
  if (p.blanks.length !== 3) err(`${w}: ${p.blanks.length} blanks, expected 3`);
  const keys = p.blanks.map(([r, m]) => C.key(r, m));
  if (new Set(keys).size !== keys.length) err(`${w}: the same blank twice`);
  const t = C.table(p);
  p.blanks.forEach(([r, m]) => { if (!t[r] || t[r][m] === undefined) err(`${w}: blank ${r}@${m} isn’t a cell`); });
  const s = C.solve(p);
  if (!s.ok) err(`${w}: blanks ${s.left.join(', ')} can’t be worked out from the table`);
  /* every number has to fit a column on a 360px phone: at most 7 characters, like (4,800) or 13,500 */
  for (const row of Object.values(t)) for (const v of row) { const f = v < 0 ? `(${Math.abs(v).toLocaleString('en-GB')})` : v.toLocaleString('en-GB'); if (f.length > 7) err(`${w}: ${f} is too wide for a phone column`); }
  /* every blank's hint must explain it without going round in circles */
  p.blanks.forEach((b, k) => {
    const rt = C.route(p, k);
    if (rt.wait.some(x => s.order.indexOf(C.key(...x)) > s.order.indexOf(C.key(...b)))) err(`${w}: hint for ${C.cellName(p, b)} leans on a later blank`);
    const sum = rt.terms.reduce((a, [[r, m], sg]) => a + sg * t[r][m], 0);
    if (sum !== t[b[0]][b[1]]) err(`${w}: hint for ${C.cellName(p, b)} adds up to ${sum}, not ${t[b[0]][b[1]]}`);
  });
  const lo = C.lowest(p, t);
  if (lo.v >= 0) err(`${w}: never runs short, so there’s no cash gap to find`);
  const loTxt = Math.abs(lo.v).toLocaleString('en-GB');
  if (!p.line.includes(loTxt) && !p.lesson.includes(loTxt) && !/every other month/.test(p.line)) warn(`${w}: neither the line nor the lesson names the lowest balance (£${loTxt})`);
  plainText(`${w} note`, p.note, 72);
  plainText(`${w} line`, p.line, 80);
  plainText(`${w} lesson`, p.lesson, 260);
  plainText(`${w} what`, p.what, 40);
  plainText(`${w} topic`, p.topic, 24);
});

/* ---------- The Mix (starting version) ---------- */
const PS = ['product', 'price', 'place', 'promotion'], fitAt = [0, 0, 0];
MIX.forEach((m, i) => {
  const w = `The Mix ${i + 1} (${m.name})`;
  firmName(w, m.name);
  if (!(m.lvl >= 1 && m.lvl <= 5)) err(`${w}: level ${m.lvl}`);
  plainText(`${w} what`, m.what, 46);
  plainText(`${w} target`, m.target, 120);
  plainText(`${w} lesson`, m.lesson, 220);
  if (m.ps.map(p => p[0]).join() !== PS.join()) err(`${w}: the Ps must be ${PS.join(', ')}, in that order`);
  const places = [];
  m.ps.forEach(([pn, opts]) => {
    if (opts.length !== 3) err(`${w} ${pn}: ${opts.length} options, expected 3`);
    const fits = opts.filter(o => o[1] === 'fit').length;
    if (fits !== 1) err(`${w} ${pn}: ${fits} fits, expected exactly 1`);
    if (new Set(opts.map(o => o[0])).size !== opts.length) err(`${w} ${pn}: two options say the same thing`);
    opts.forEach(([label, v, why]) => {
      if (!['fit', 'part', 'miss'].includes(v)) err(`${w} ${pn} ${label}: verdict ${v}`);
      plainText(`${w} ${pn} option`, label, 36);
      plainText(`${w} ${pn} ${label} reason`, why, 100);
    });
    /* where the fit shows on screen, after the game's fixed shuffle */
    const at = ORDER(opts.length, m.name + '|' + pn).indexOf(opts.findIndex(o => o[1] === 'fit'));
    fitAt[at]++; places.push(at);
  });
  if (new Set(places).size === 1) err(`${w}: the fit shows in the same place for every P`);
});
if (Math.min(...fitAt) < MIX.length) err(`The Mix: the fit shows first, second and third ${fitAt.join(', ')} times; spread it more evenly`);

/* ---------- Pecking Order (starting version) ---------- */
const tops = [];
RANK.forEach((r, i) => {
  const w = `Pecking Order ${i + 1} (${r.tag})`;
  if (!(r.lvl >= 1 && r.lvl <= 5)) err(`${w}: level ${r.lvl}`);
  if (r.firms.length !== 5) err(`${w}: ${r.firms.length} firms, expected 5`);
  if (r.cols.length !== 2 || ![0, 1].includes(r.num) || ![0, 1].includes(r.den) || r.num === r.den) err(`${w}: needs two columns, one on top of the other`);
  plainText(`${w} measure`, r.measure, 28);
  plainText(`${w} formula`, r.formula, 44);
  plainText(`${w} lesson`, r.lesson, 230);
  const v = r.firms.map(f => (f[2 + r.num] / f[2 + r.den]) * (r.pct ? 100 : 1));
  const ord = [...v.keys()].sort((a, b) => v[b] - v[a]), sv = ord.map(k => v[k]);
  for (let k = 0; k < 4; k++) if (sv[k] - sv[k + 1] < (r.pct ? 2 : 0.2)) err(`${w}: ${r.firms[ord[k]][0]} and ${r.firms[ord[k + 1]][0]} are too close to tell apart`);
  v.forEach((x, k) => { if (Math.abs(x * (r.pct ? 1 : 100) - Math.round(x * (r.pct ? 1 : 100))) > 1e-6) warn(`${w}: ${r.firms[k][0]} works out at ${x}, not a round figure`); });
  const inPlace = ord.filter((k, j) => k === j).length;
  if (inPlace > 1) err(`${w}: ${inPlace} firms start in the right place`);
  if (ord.join() === '4,3,2,1,0') err(`${w}: the start order is just the answer upside down`);
  tops.push(ord[0]);
  r.firms.forEach(([n, what, a, b]) => {
    firmName(w, n);
    plainText(`${w} ${n} description`, what, 22);
    if (n.length > 20) err(`${w}: ${n} is too long for a phone row`);
    if (![a, b].every(Number.isFinite)) err(`${w}: ${n} needs two numbers`);
  });
});
tops.forEach((t, i) => { if (i && t === tops[i - 1]) err(`Pecking Order ${i + 1}: the top firm starts in the same place as the day before`); });

/* ---------- Staffroom (starting version) ---------- */
const moveAt = [0, 0, 0];
STAFF.forEach((d, i) => {
  const w = `Staffroom ${i + 1}`;
  if (!(d.lvl >= 1 && d.lvl <= 5)) err(`${w}: level ${d.lvl}`);
  if (d.rounds.length !== 3) err(`${w}: ${d.rounds.length} people, expected 3`);
  if (new Set(d.rounds.map(r => r.who.replace(/^(Mrs|Mr|Ms|Dr)\s+/, '').charAt(0))).size !== d.rounds.length) warn(`${w}: two people share an initial, so their circles look alike`);
  d.rounds.forEach(r => {
    const x = `${w} ${r.who}`;
    plainText(`${x} says`, r.say, 100);
    plainText(`${x} role`, r.role, 40);
    [r.q1, r.q2].forEach((q, n) => {
      plainText(`${x} question ${n + 1}`, q.ask, 72);
      plainText(`${x} reason ${n + 1}`, q.why, 145);
      if (!(q.a >= 0 && q.a < q.opts.length)) err(`${x} question ${n + 1}: answer ${q.a} isn’t an option`);
      if (new Set(q.opts.map(o => o[0])).size !== q.opts.length) err(`${x} question ${n + 1}: two options say the same thing`);
      q.opts.forEach(o => plainText(`${x} option`, o[0], n ? 48 : 16));
    });
    if (r.q1.opts.length !== 4 || r.q1.opts.some(o => !o[1])) err(`${x}: the first question needs four ideas, each with a few words on what it means`);
    if (r.q2.opts.length !== 3 || r.q2.opts.some(o => o[1])) err(`${x}: the second question needs three moves, with no extra words`);
    moveAt[ORDER(r.q2.opts.length, r.who + '|then').indexOf(r.q2.a)]++;
  });
});
if (Math.min(...moveAt) < 2) err(`Staffroom: the best move shows first, second and third ${moveAt.join(', ')} times; spread it more evenly`);

/* ---------- Shortcut (starting version) ---------- */
PATH.forEach((p, i) => {
  const w = `Shortcut ${i + 1} (${p.name})`;
  if (!(p.lvl >= 1 && p.lvl <= 5)) err(`${w}: level ${p.lvl}`);
  plainText(`${w} what`, p.what, 46);
  plainText(`${w} lesson`, p.lesson, 220);
  if (p.name.length > 18) err(`${w}: project name too long`);
  const T = {}, order = [];
  p.tasks.forEach(([id, name, d, after, col, row], k) => {
    if (id !== 'ABCDEFGH'[k]) err(`${w}: task ${k + 1} should be ${'ABCDEFGH'[k]}`);
    if (name.length > 16 || name.split(' ').some(x => x.length > 8)) err(`${w}: ${name} won’t fit a task box on a phone`);
    if (!(d >= 1 && d === Math.round(d))) err(`${w}: ${id} takes ${d} days`);
    after.forEach(a => { if (!T[a]) err(`${w}: ${id} comes after ${a}, which isn’t an earlier task`); else if (T[a].col >= col) err(`${w}: the arrow from ${a} to ${id} would point backwards`); });
    if (Object.values(T).some(t => t.col === col && Math.abs(t.row - row) < 1)) err(`${w}: ${id} sits on top of another task`);
    T[id] = { id, d, after, col, row }; order.push(id);
  });
  for (const id of order) { const t = T[id]; t.es = Math.max(0, ...t.after.map(a => T[a].es + T[a].d)); }
  const end = Math.max(...order.map(id => T[id].es + T[id].d));
  const paths = [];
  const walk = (id, acc) => { const nx = order.filter(x => T[x].after.includes(id)); if (!nx.length) paths.push([...acc, id]); else nx.forEach(n => walk(n, [...acc, id])); };
  order.filter(id => !T[id].after.length).forEach(s => walk(s, []));
  const long = paths.filter(pp => pp.reduce((a, id) => a + T[id].d, 0) === end);
  if (long.length !== 1) err(`${w}: ${long.length} critical paths, expected exactly 1`);
  else if (new Set(long[0].map(id => T[id].row)).size === 1) err(`${w}: the critical path is a straight row, which gives it away`);
  if (paths.length < 3) err(`${w}: only ${paths.length} paths, too easy`);
  const second = Math.max(...paths.map(pp => pp.reduce((a, id) => a + T[id].d, 0)).filter(x => x < end));
  if (end - second > 2) warn(`${w}: the next-longest path is ${end - second} days shorter, which makes it easy`);
  /* an arrow that skips a column runs along its own row: nothing may sit in its way */
  for (const id of order) for (const a of T[id].after) for (const t of Object.values(T)) {
    if (t.col > T[a].col && t.col < T[id].col && Math.abs(t.row - T[a].row) < 0.75) err(`${w}: the arrow from ${a} to ${id} runs through ${t.id}`);
  }
});

warns.forEach(m => console.log('warn:', m));
errs.forEach(m => console.log('ERROR:', m));
console.log(errs.length ? `${errs.length} errors` : `extras content OK (${SHOCK.length} Shockwave, ${BRK.length} Breakpoint, ${GAP.length} Cash Gap days; starting versions: ${MIX.length} Mix, ${RANK.length} Pecking Order, ${STAFF.length} Staffroom, ${PATH.length} Shortcut)`);
process.exit(errs.length ? 1 : 0);
