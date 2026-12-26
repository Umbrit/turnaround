// Checks the content of the quick extras (Shockwave, Breakpoint, Cash Gap) and of the newer games, 56 days each
// (The Mix, Pecking Order, Staffroom, Shortcut). usage: node test/extras-validate.js
const path = require('path');
const SHOCK = require(path.join(__dirname, '../src/shock/data.js'));
const BRK = require(path.join(__dirname, '../src/brk/data.js'));
const C = require(path.join(__dirname, '../src/gap/calc.js'));
const GAP = require(path.join(__dirname, '../src/gap/data.js'));
const CLAIMS = require('./gap-claims.js');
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
  const f = n.replace(/^The /, '').split(' ')[0];
  if (firsts.has(f) && firsts.get(f) !== n) warn(`${where}: ${n} starts like ${firsts.get(f)}`);
  firsts.set(f, n);
};
firmName('the tutorial', require('../src/tutorial/case.js').W({ gbp: String }).company);
/* the Daily Case companies come first, so no extra reuses one of their names */
for (const f of ['words.js', 'words2.js', 'words3.js', 'words4.js', 'words5.js', 'words6.js']) for (const m of fs.readFileSync(path.join(__dirname, '../src/case', f), 'utf8').matchAll(/company: '([^']+)'/g)) firmName('the Daily Case', m[1]);

/* ---------- Shockwave ---------- */
if (SHOCK.length !== 42) err(`Shockwave has ${SHOCK.length} days, expected 42`);
const swAt = { up: [0, 0, 0, 0, 0], down: [0, 0, 0, 0, 0], none: [0, 0, 0, 0, 0] }, swHeads = new Set();
SHOCK.forEach((d, i) => {
  const w = `Shockwave ${i + 1} (${d.topic})`;
  if (d.lvl !== LV[i % 7]) err(`${w}: level ${d.lvl}, expected ${LV[i % 7]}`);
  plainText(`${w} topic`, d.topic, 14); /* one line on the Today screen's tile, down to a 360px phone */
  if (swHeads.has(d.h)) err(`${w}: the same headline twice`);
  swHeads.add(d.h);
  plainText(`${w} headline`, d.h, 56);
  plainText(`${w} dek`, d.dek, 110);
  plainText(`${w} lesson`, d.lesson, 230);
  if (d.firms.length !== 5) err(`${w}: ${d.firms.length} firms, expected 5`);
  const kinds = new Set(d.firms.map(f => f[2]));
  if (kinds.size < 2) err(`${w}: every firm has the same answer`);
  d.firms.forEach(([n, prof, ans, why], k) => {
    firmName(`${w} firm ${k + 1}`, n);
    if (!['up', 'down', 'none'].includes(ans)) err(`${w} ${n}: answer ${ans}`); else swAt[ans][k]++;
    plainText(`${w} ${n} profile`, prof, 62);
    plainText(`${w} ${n} reason`, why, 135);
    if (![prof, why].every(t => /[.!?]$/.test(t))) err(`${w} ${n}: a sentence without its full stop`);
  });
});
/* a firm's place in the list never gives its answer away: each answer turns up about equally in all five places */
for (const [a, at] of Object.entries(swAt)) { const n = at.reduce((x, y) => x + y); at.forEach((c, k) => { if (c < n * 0.14 || c > n * 0.26) err(`Shockwave: ${c} of the ${n} "${a}" answers sit in place ${k + 1}, expected about ${Math.round(n / 5)}`); }); }
/* the order fresh days play in: every headline once a round, always on its own weekday, and never the same topic two days running */
const swO = SHOCK.ORDER;
if (swO.length !== SHOCK.length || new Set(swO).size !== SHOCK.length || swO.some(x => !SHOCK[x])) err('Shockwave: SHOCK_ORDER must hold every headline once');
else swO.forEach((x, s) => {
  if (x % 7 !== s % 7) err(`Shockwave: ${SHOCK[x].topic} is written for another weekday than its place in SHOCK_ORDER`);
  if (SHOCK[x].topic === SHOCK[swO[(s + 1) % swO.length]].topic) err(`Shockwave: ${SHOCK[x].topic} two days running`);
});

/* ---------- Breakpoint: whole weeks of days ---------- */
const r2 = v => Math.round(v * 100) / 100, total = v => (Array.isArray(v) ? r2(v.reduce((a, x) => a + x[1], 0)) : v);
const gbp = v => '£' + Math.abs(v).toLocaleString('en-GB', { maximumFractionDigits: 2, minimumFractionDigits: Math.round(v) === v ? 0 : 2 });
if (BRK.length < 28 || BRK.length % 7) err(`Breakpoint has ${BRK.length} days, expected whole weeks and at least 28`);
/* saved games are marked against their day's answer, so a day keeps its place and its answer. New days go at the end. */
const BRK_ANS = [600, 660, 360, 1640, 1400, 2500, 1500, 40, 420, 88, 400, 112, 340, 145, 60, 4200, 32, 480, 920, 440, 1300, 24, 30, 180, 210, 780, 560, 820, 44, 35, 450, 190, 900, 380, 1350, 20, 1300, 580, 140, 460, 85, 180];
const brkAns = [];
BRK.forEach((p, i) => {
  const w = `Breakpoint ${i + 1} (${p.firm})`, q = p.q;
  firmName(w, p.firm);
  if (p.firm.length > 18) err(`${w}: name is ${p.firm.length} characters, limit 18`);
  if (p.lvl !== LV[i % 7]) err(`${w}: level ${p.lvl}, expected ${LV[i % 7]}`);
  plainText(`${w} what`, p.what, 40);
  plainText(`${w} lesson`, p.lesson, 210);
  /* the words around them read "a pizza" and "a month", so neither may need "an" */
  if (p.unit.length !== 2 || p.unit.some(u => !/^[b-df-hj-np-tv-z][a-z]{1,9}$/.test(u))) err(`${w}: unit ${p.unit.join(', ')} has to be two short words that follow "a"`);
  if (!['day', 'night', 'weekend', 'week', 'month', 'season', 'year', 'trip', 'race', 'run', 'match'].includes(p.per)) err(`${w}: period ${p.per}`);
  /* a cost is one figure with a note, or two or three parts that fit one row on a phone */
  [['vc', 'vcNote'], ['fc', 'fcNote']].forEach(([k, note]) => {
    if (!Array.isArray(p[k])) { plainText(`${w} ${note}`, p[note], 48); return; }
    if (p[note]) err(`${w}: ${note} never shows, as ${k} is in parts`);
    if (p[k].length < 2 || p[k].length > 3) err(`${w}: ${k} is in ${p[k].length} parts, expected 2 or 3`);
    p[k].forEach(([n]) => plainText(`${w} ${k} part`, n, 17));
    const len = p[k].reduce((a, [n, v]) => a + n.length + gbp(v).length, 0);
    if (len > 34) err(`${w}: the ${k} parts are ${len} characters, too long for one row on a phone (limit 34)`);
  });
  const price = q.price != null ? q.price : p.price, vc = r2(total(p.vc) + (q.vcAdd || 0)), fc = total(p.fc) + (q.fcAdd || 0);
  const c = r2(price - vc), was = r2(p.price - total(p.vc));
  if (c <= 0 || was <= 0) { err(`${w}: no contribution`); return; }
  const need = fc + (q.profit || 0), a = need / c;
  /* the sums have to be worth a calculator: a contribution that isn't a whole number, and no round figures to divide */
  if (Math.abs(c - Math.round(c)) < 1e-9) err(`${w}: contribution ${c} is a whole number, too easy to do in your head`);
  if (i > 0 && need % 100 === 0) warn(`${w}: the figure to divide, ${need}, is a round hundred`);
  /* a question of its own has to give, in bold, every figure that isn't on the card */
  if ((q.price != null || q.vcAdd || q.fcAdd) && !q.ask) err(`${w}: a change needs a question that explains it`);
  if (q.ask) {
    plainText(`${w} question`, q.ask.replace(/<\/?b>/g, ''), 125);
    const bold = [...q.ask.matchAll(/<b>(.*?)<\/b>/g)].map(m => m[1]);
    [q.price, q.vcAdd, q.fcAdd, q.profit].filter(v => v).forEach(v => { if (!bold.some(b => b.split(' ')[0] === gbp(v))) err(`${w}: the question doesn’t give ${gbp(v)} in bold`); });
  }
  if (Math.abs(a - Math.round(a)) > 1e-9) err(`${w}: answer ${a} isn’t a whole number`);
  if (Math.round(a) % p.step) err(`${w}: answer ${a} isn’t on a step of ${p.step}`);
  if (BRK_ANS[i] !== undefined && Math.round(a) !== BRK_ANS[i]) err(`${w}: answer is ${a}, but games already saved for this place were marked against ${BRK_ANS[i]}`);
  const f = a / p.max;
  if (f < 0.2 || f > 0.8) err(`${w}: answer sits at ${Math.round(f * 100)}% of the slider`);
  if (p.max % 4 || p.max % p.step) err(`${w}: a scale to ${p.max} doesn’t split into quarters and steps of ${p.step}`);
  if (p.max / p.step < 40) err(`${w}: only ${p.max / p.step} places on the slider, so three guesses are too likely to hit`);
  if (p.sells && (p.sells <= a || p.sells > p.max)) err(`${w}: sells ${p.sells}, which should be above break-even (${a}) and on the chart (${p.max})`);
  const same = brkAns.lastIndexOf(Math.round(a));
  if (same >= 0 && i - same < 14) err(`${w}: the same answer as ${BRK[same].firm}, ${i - same} days before`);
  brkAns.push(Math.round(a));
});

/* ---------- Cash Gap ---------- */
const MON = Object.keys(C.MONTHS);
if (GAP.length !== 28) err(`Cash Gap has ${GAP.length} days, expected 28`);
/* days play the forecasts in their own order: each one once, and still gentle on Monday and hardest on Saturday */
if ([...GAP.order].sort((a, b) => a - b).join() !== GAP.map((_, i) => i).join()) err('Cash Gap’s play order must use every forecast once');
GAP.order.forEach((k, i) => { if (GAP[k] && GAP[k].lvl !== LV[i % 7]) err(`Cash Gap’s play order puts ${GAP[k].firm}, level ${GAP[k].lvl}, on a level ${LV[i % 7]} day`); });
GAP.forEach((p, i) => {
  const w = `Cash Gap ${i + 1} (${p.firm})`;
  firmName(w, p.firm);
  if (p.lvl !== LV[i % 7]) err(`${w}: level ${p.lvl}, expected ${LV[i % 7]}`);
  if (p.months.length !== 4) err(`${w}: ${p.months.length} months, expected 4`);
  p.months.forEach((m, k) => { if (!MON.includes(m)) err(`${w}: bad month ${m}`); else if (k && MON.indexOf(m) !== (MON.indexOf(p.months[k - 1]) + 1) % 12) err(`${w}: months not in a row`); });
  if (p.ins.length < 1 || p.ins.length > 2 || p.outs.length < 2 || p.outs.length > 3) err(`${w}: ${p.ins.length} cash-in and ${p.outs.length} cash-out rows; the table fits 1 to 2 and 2 to 3`);
  [...p.ins, ...p.outs].forEach(([l, v]) => {
    if (l.length > 15) err(`${w}: row label ${l} is too long for a phone`);
    if (v.length !== 4) err(`${w}: row ${l} needs four numbers`);
    if (v.some(x => x < 0 || x % 10)) err(`${w}: row ${l} has a number that isn’t a positive multiple of £10`);
  });
  /* sums worth a calculator: most of the figures are not round hundreds */
  const cells = [...p.ins, ...p.outs].flatMap(([, v]) => v).filter(x => x);
  if (cells.filter(x => x % 100).length < cells.length / 2) err(`${w}: too many round figures, the sums are too easy`);
  if (p.blanks.length !== 3) err(`${w}: ${p.blanks.length} blanks, expected 3`);
  const keys = p.blanks.map(([r, m]) => C.key(r, m));
  if (new Set(keys).size !== keys.length) err(`${w}: the same blank twice`);
  const t = C.table(p);
  p.blanks.forEach(([r, m]) => { if (!t[r] || t[r][m] === undefined) err(`${w}: blank ${r}@${m} isn’t a cell`); });
  const s = C.solve(p);
  if (!s.ok) err(`${w}: blanks ${s.left.join(', ')} can’t be worked out from the table`);
  /* a row that repeats a number would give its blank away */
  p.blanks.forEach(([r, m]) => { if (/^(in|out)\d/.test(r) && t[r].some((v, k) => k !== m && v === t[r][m])) err(`${w}: ${C.cellName(p, [r, m])} is the same as another month, so the row gives it away`); });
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
  if (!p.line.includes(loTxt) && !p.lesson.includes(loTxt)) warn(`${w}: neither the line nor the lesson names the lowest balance (£${loTxt})`);
  /* what the words claim has to be true of the table, and every figure in them has to come from somewhere */
  const says = CLAIMS[p.firm] && CLAIMS[p.firm](t);
  if (!says) err(`${w}: add what its words claim to test/gap-claims.js`);
  else {
    says.ok.forEach(([what, yes]) => { if (!yes) err(`${w}: not true that ${what}`); });
    const known = new Set([...Object.values(t).flat().map(Math.abs), ...(says.nums || [])]);
    for (const [, n] of `${p.note} ${p.line} ${p.lesson}`.matchAll(/£(\d[\d,]*)/g)) if (!known.has(Number(n.replace(/,/g, '')))) err(`${w}: £${n} isn’t in its table, or in test/gap-claims.js`);
  }
  plainText(`${w} note`, p.note, 72);
  plainText(`${w} line`, p.line, 80);
  plainText(`${w} lesson`, p.lesson, 260);
  plainText(`${w} what`, p.what, 40);
  plainText(`${w} topic`, p.topic, 24);
});

/* ---------- The Mix: 56 launches ---------- */
if (MIX.length !== 56) err(`The Mix has ${MIX.length} launches, expected 56`);
const PS = ['product', 'price', 'place', 'promotion'], fitAt = [0, 0, 0];
MIX.forEach((m, i) => {
  const w = `The Mix ${i + 1} (${m.name})`;
  firmName(w, m.name);
  if (m.lvl !== LV[i % 7]) err(`${w}: level ${m.lvl}, expected ${LV[i % 7]}`);
  if (m.name.length > 18) err(`${w}: name is ${m.name.length} characters, limit 18`);
  plainText(`${w} what`, m.what, 46);
  plainText(`${w} target`, m.target, 120);
  plainText(`${w} lesson`, m.lesson, 220);
  if (m.ps.map(p => p[0]).join() !== PS.join()) err(`${w}: the Ps must be ${PS.join(', ')}, in that order`);
  const places = [];
  m.ps.forEach(([pn, opts]) => {
    if (opts.length !== 3) err(`${w} ${pn}: ${opts.length} options, expected 3`);
    /* one of each, so a second try is a real choice between two */
    const vs = opts.map(o => o[1]).sort().join();
    if (vs !== 'fit,miss,part') err(`${w} ${pn}: verdicts ${vs}, expected one fit, one part and one miss`);
    if (new Set(opts.map(o => o[0].toLowerCase())).size !== opts.length) err(`${w} ${pn}: two options say the same thing`);
    opts.forEach(([label, v, why]) => {
      plainText(`${w} ${pn} option`, label, 36);
      plainText(`${w} ${pn} ${label} reason`, why, 100);
    });
    /* where the fit shows on screen, after the game's fixed shuffle */
    const at = ORDER(opts.length, m.name + '|' + pn).indexOf(opts.findIndex(o => o[1] === 'fit'));
    fitAt[at]++; places.push(at);
  });
  if (new Set(places).size === 1) err(`${w}: the fit shows in the same place for every P`);
});
/* giveaways: the fit must not be the longest option every time, or the player can just pick the longest */
{
  let longest = 0, total = 0;
  MIX.forEach((m, i) => {
    let n = 0;
    m.ps.forEach(([, opts]) => { const L = opts.map(o => o[0].length), mx = Math.max(...L); total++; if (opts.find(o => o[1] === 'fit')[0].length === mx && L.filter(x => x === mx).length === 1) { n++; longest++; } });
    if (n >= 3) err(`The Mix ${i + 1} (${m.name}): the fit is the longest option in ${n} of 4 Ps`);
  });
  if (longest / total > 0.4) err(`The Mix: the fit is the longest option ${longest} times in ${total} (limit 40%)`);
}
/* 224 Ps: each place should hold the fit roughly a third of the time */
if (Math.min(...fitAt) < 62) err(`The Mix: the fit shows first, second and third ${fitAt.join(', ')} times; spread it more evenly`);

/* ---------- Pecking Order: 56 days ---------- */
if (RANK.length !== 56) err(`Pecking Order has ${RANK.length} days, expected 56`);
const FX3 = ['acid', 'be', 'opm', 'roce', 'tc', 'dep', 'ev', 'npv', 'cover', 'tp'], UNITS = ['%', 'ratio', 'times', 'days', 'years', 'g', 'n'];
const tops = [];
RANK.forEach((r, i) => {
  const w = `Pecking Order ${i + 1} (${r.tag})`;
  if (r.lvl !== LV[i % 7]) err(`${w}: level ${r.lvl}, expected ${LV[i % 7]}`);
  if (r.firms.length !== 5) err(`${w}: ${r.firms.length} firms, expected 5`);
  if (!RANK.fx[r.fx]) { err(`${w}: no formula called ${r.fx}`); return; }
  if (!UNITS.includes(r.unit)) err(`${w}: unit ${r.unit}`);
  const nc = FX3.includes(r.fx) ? 3 : 2;
  if (r.cols.length !== nc) err(`${w}: ${r.fx} needs ${nc} columns, not ${r.cols.length}`);
  if (['pct', 'div', 'days'].includes(r.fx) && !([0, 1].includes(r.num) && [0, 1].includes(r.den) && r.num !== r.den)) err(`${w}: needs one column on top of the other`);
  r.cols.forEach(([lab, fmt]) => { if (!['g', 'n', 'p', 'r'].includes(fmt)) err(`${w}: column ${lab} has format ${fmt}`); if (lab.length > 20) err(`${w}: column label ${lab} is too long`); });
  plainText(`${w} measure`, r.measure, 28);
  plainText(`${w} tag`, r.tag, 18);
  plainText(`${w} formula`, r.formula, 58);
  plainText(`${w} lesson`, r.lesson, 230);
  const v = r.firms.map(f => RANK.value(r, f));
  if (v.some(x => !Number.isFinite(x))) { err(`${w}: a firm’s figure doesn’t work out`); return; }
  const ord = RANK.right(r), sv = ord.map(k => v[k]);
  /* far enough apart to tell by careful sums: 2 points on a percentage (or, for small ones like a defect rate, half a point
     that is a quarter of the figure), 15% otherwise */
  for (let k = 0; k < 4; k++) {
    const a = sv[k], b = sv[k + 1], pts = a - b, share = pts / Math.max(Math.abs(a), Math.abs(b));
    if (!(r.unit === '%' ? pts >= 2 || (pts >= 0.5 && share >= 0.25) : share >= 0.15)) err(`${w}: ${r.firms[ord[k]][0]} and ${r.firms[ord[k + 1]][0]} are too close to tell apart (${a}, ${b})`);
  }
  /* every answer comes out exactly at the precision it's shown at */
  const dp = { '%': 1, ratio: 2, times: 1, days: 0, years: 1, g: 2, n: 0 }[r.unit];
  v.forEach((x, k) => { if (Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) > 1e-6) err(`${w}: ${r.firms[k][0]} works out at ${x}, which doesn’t show exactly`); });
  const inPlace = ord.filter((k, j) => k === j).length;
  if (inPlace > 1) err(`${w}: ${inPlace} firms start in the right place`);
  if (ord.join() === '4,3,2,1,0') err(`${w}: the start order is just the answer upside down`);
  tops.push(ord[0]);
  r.firms.forEach(f => {
    const [n, what] = f;
    firmName(w, n);
    plainText(`${w} ${n} description`, what, 22);
    if (n.length > 20) err(`${w}: ${n} is too long for a phone row`);
    if (nc === 3 && n.length > 19) err(`${w}: ${n} is too long for a three-column row`);
    if (f.length !== 2 + nc || !f.slice(2).every(Number.isFinite)) err(`${w}: ${n} needs ${nc} numbers`);
  });
});
tops.forEach((t, i) => { if (t === tops[(i + tops.length - 1) % tops.length]) err(`Pecking Order ${i + 1}: the top firm starts in the same place as the day before`); });

/* ---------- Staffroom: 56 days ---------- */
if (STAFF.length !== 56) err(`Staffroom has ${STAFF.length} days, expected 56`);
const ideaIn = new Map();
for (const [kind, [ask, ideas]] of Object.entries(STAFF.KINDS)) {
  plainText(`Staffroom ${kind} question`, ask, 44);
  if (ideas.length < 4) err(`Staffroom: ${kind} has only ${ideas.length} ideas, so it can’t fill four options`);
  ideas.forEach(([n, g]) => {
    plainText(`Staffroom idea ${n}`, n, 18); plainText(`Staffroom idea ${n} meaning`, g, 34);
    /* meanings are looked up by name, so a name can belong to one kind only */
    if (ideaIn.has(n)) err(`Staffroom: ${n} is in both ${ideaIn.get(n)} and ${kind}`);
    ideaIn.set(n, kind);
  });
}
const moveAt = [0, 0, 0], whoAt = new Map(), uses = {};
STAFF.forEach((d, i) => {
  const w = `Staffroom ${i + 1}`, raw = STAFF.RAW[i];
  if (d.lvl !== LV[i % 7]) err(`${w}: level ${d.lvl}, expected ${LV[i % 7]}`);
  if (d.rounds.length !== 3) err(`${w}: ${d.rounds.length} people, expected 3`);
  if (new Set(d.rounds.map(r => r.who.replace(/^(Mrs|Mr|Ms|Dr)\s+/, '').charAt(0))).size !== d.rounds.length) warn(`${w}: two people share an initial, so their circles look alike`);
  if (new Set(raw.rounds.map(r => r.kind)).size !== raw.rounds.length) warn(`${w}: two people get the same kind of first question`);
  raw.rounds.forEach((p, k) => {
    const r = d.rounds[k], x = `${w} ${p.who}`, kind = STAFF.KINDS[p.kind];
    if (whoAt.has(p.who)) err(`${x}: the name ${p.who} is also used on ${whoAt.get(p.who)}`);
    whoAt.set(p.who, w);
    if (!kind) { err(`${x}: no kind of idea called ${p.kind}`); return; }
    const ideas = kind[1].map(o => o[0]);
    if (!ideas.includes(p.a)) err(`${x}: ${p.a} isn’t one of the ${p.kind} ideas`);
    /* four ideas show: all of them, or for a kind with more, the four the day picks (always with the answer) */
    if (ideas.length > 4) {
      if (!p.opts || p.opts.length !== 4 || new Set(p.opts).size !== 4 || p.opts.some(o => !ideas.includes(o)) || !p.opts.includes(p.a)) err(`${x}: needs opts: four ${p.kind} ideas, including ${p.a}`);
    } else if (p.opts) err(`${x}: ${p.kind} always shows all four ideas, so leave out opts`);
    if (r.q1.opts.length !== 4 || r.q1.opts[r.q1.a][0] !== p.a) err(`${x}: the first question doesn’t come out right`);
    /* the person’s words mustn’t name the answer */
    const say = p.say.toLowerCase(), ans = p.a.toLowerCase();
    if (say.includes(ans) || say.includes(ans.replace(/-/g, ' '))) err(`${x}: what they say names the answer, ${p.a}`);
    uses[p.a] = (uses[p.a] || 0) + 1;
    plainText(`${x} name`, p.who, 12);
    plainText(`${x} role`, p.role, 44);
    plainText(`${x} says`, p.say, 100);
    if (p.ask) plainText(`${x} question 1`, p.ask, 44);
    plainText(`${x} reason 1`, p.why, 140);
    plainText(`${x} question 2`, r.q2.ask, 66);
    plainText(`${x} reason 2`, r.q2.why, 140);
    if (r.q2.opts.length !== 3 || new Set(r.q2.opts.map(o => o[0])).size !== 3 || r.q2.a !== 0) err(`${x}: the second question needs three different moves, the best one first`);
    r.q2.opts.forEach(o => plainText(`${x} move`, o[0], 46));
    moveAt[ORDER(3, p.who + '|then').indexOf(0)]++;
  });
});
/* giveaways: the best move must not be the longest (or the shortest) option too often */
{
  let lo = 0, hi = 0, n = 0;
  STAFF.forEach((d, i) => {
    let day = 0;
    d.rounds.forEach(r => {
      const L = r.q2.opts.map(o => o[0].length), mx = Math.max(...L), mn = Math.min(...L); n++;
      if (L[0] === mx && L.filter(x => x === mx).length === 1) { hi++; day++; }
      if (L[0] === mn && L.filter(x => x === mn).length === 1) lo++;
    });
    if (day === 3) err(`Staffroom ${i + 1}: the best move is the longest option all three times`);
  });
  if (hi / n > 0.4) err(`Staffroom: the best move is the longest option ${hi} times in ${n} (limit 40%)`);
  if (lo / n > 0.4) err(`Staffroom: the best move is the shortest option ${lo} times in ${n} (limit 40%)`);
}
for (const n of STAFF.CANON) if (!uses[n]) warn(`Staffroom: ${n} never comes up`);
/* 168 people: the best move should show in each place roughly a third of the time */
if (Math.min(...moveAt) < 45) err(`Staffroom: the best move shows first, second and third ${moveAt.join(', ')} times; spread it more evenly`);

/* ---------- Shortcut: 56 projects ---------- */
if (PATH.length !== 56) err(`Shortcut has ${PATH.length} projects, expected 56`);
const projNames = new Set();
PATH.forEach((p, i) => {
  const w = `Shortcut ${i + 1} (${p.name})`, unit = p.unit || 'day';
  if (!['minute', 'hour', 'day', 'week', 'month'].includes(unit) || p.unit === 'day') err(`${w}: unit ${p.unit}`);
  if (p.lvl !== LV[i % 7]) err(`${w}: level ${p.lvl}, expected ${LV[i % 7]}`);
  if (projNames.has(p.name)) err(`${w}: the same project name twice`);
  projNames.add(p.name);
  plainText(`${w} what`, p.what, 46);
  plainText(`${w} lesson`, p.lesson, 220);
  if (p.name.length > 18) err(`${w}: project name too long`);
  if (p.tasks.length < 6 || p.tasks.length > 8) err(`${w}: ${p.tasks.length} tasks; the diagram fits 6 to 8`);
  const T = {}, order = [];
  p.tasks.forEach(([id, name, d, after, col, row], k) => {
    if (id !== 'ABCDEFGH'[k]) err(`${w}: task ${k + 1} should be ${'ABCDEFGH'[k]}`);
    plainText(`${w} task ${id}`, name, 16);
    if (name.split(' ').some(x => x.length > 8)) err(`${w}: ${name} won’t fit a task box on a phone`);
    if (!(d >= 1 && d === Math.round(d))) err(`${w}: ${id} takes ${d} ${unit}s`);
    if (!(col >= 0 && col <= 3 && row >= 0 && row <= 2)) err(`${w}: ${id} sits off the diagram`);
    after.forEach(a => { if (!T[a]) err(`${w}: ${id} comes after ${a}, which isn’t an earlier task`); else if (T[a].col >= col) err(`${w}: the arrow from ${a} to ${id} would point backwards`); });
    if (Object.values(T).some(t => t.col === col && Math.abs(t.row - row) < 1)) err(`${w}: ${id} sits on top of another task`);
    T[id] = { id, d, after, col, row }; order.push(id);
  });
  for (const id of order) { const t = T[id]; t.es = Math.max(0, ...t.after.map(a => T[a].es + T[a].d)); }
  const end = Math.max(...order.map(id => T[id].es + T[id].d));
  const paths = [];
  const walk = (id, acc) => { const nx = order.filter(x => T[x].after.includes(id)); if (!nx.length) paths.push([...acc, id]); else nx.forEach(n => walk(n, [...acc, id])); };
  order.filter(id => !T[id].after.length).forEach(s => walk(s, []));
  const len = pp => pp.reduce((a, id) => a + T[id].d, 0);
  const long = paths.filter(pp => len(pp) === end);
  if (long.length !== 1) err(`${w}: ${long.length} critical paths, expected exactly 1`);
  else if (new Set(long[0].map(id => T[id].row)).size === 1) err(`${w}: the critical path is a straight row, which gives it away`);
  if (paths.length < 3) err(`${w}: only ${paths.length} paths, too easy`);
  const second = Math.max(...paths.map(len).filter(x => x < end));
  if (end - second > Math.max(2, end * 0.15)) err(`${w}: the next-longest path is ${end - second} ${unit}s shorter, which makes it easy`);
  /* a redundant arrow (A to C when A to B to C exists) only clutters the diagram */
  const reach = (from, to) => order.filter(x => T[x].after.includes(from)).some(n => n === to || reach(n, to));
  for (const id of order) for (const a of T[id].after) if (T[id].after.some(b => b !== a && reach(a, b))) err(`${w}: the arrow from ${a} to ${id} is already implied`);
  /* the lesson's numbers must match the diagram, and its times must be in the project's own unit */
  const said = p.lesson.match(new RegExp(`sets? (?:the (?:pace: )?)?(\\d+) ${unit}s\\b`));
  if (said && +said[1] !== end) err(`${w}: the lesson gives ${said[1]} ${unit}s, but the finish is ${end}`);
  for (const u of ['minute', 'hour', 'day', 'week', 'month']) if (u !== unit && new RegExp(`(\\d|\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten))[ -]${u}s? (?:spare|to spare|of float|longer|shorter|to arrive|late\\b)`).test(p.lesson)) err(`${w}: the lesson counts in ${u}s, but the project is in ${unit}s`);
  /* an arrow that skips a column runs along its own row: nothing may sit in its way */
  for (const id of order) for (const a of T[id].after) for (const t of Object.values(T)) {
    if (t.col > T[a].col && t.col < T[id].col && Math.abs(t.row - T[a].row) < 0.75) err(`${w}: the arrow from ${a} to ${id} runs through ${t.id}`);
  }
});
/* the critical path's length shows in the result line; levels rise through the week, so check the spread */
const crits = PATH.map(p => { const T = {}; p.tasks.forEach(([id, , d, after]) => { T[id] = { d, after, es: 0 }; }); for (const [id] of p.tasks) T[id].es = Math.max(0, ...T[id].after.map(a => T[a].es + T[a].d)); return Math.max(...p.tasks.map(([id]) => T[id].es + T[id].d)); });
if (new Set(crits).size < 5) warn(`Shortcut: finishes are ${crits.join(', ')}; vary them more`);

warns.forEach(m => console.log('warn:', m));
errs.forEach(m => console.log('ERROR:', m));
console.log(errs.length ? `${errs.length} errors` : `extras content OK (${SHOCK.length} Shockwave, ${BRK.length} Breakpoint, ${GAP.length} Cash Gap days; ${MIX.length} Mix, ${RANK.length} Pecking Order, ${STAFF.length} Staffroom, ${PATH.length} Shortcut days)`);
process.exit(errs.length ? 1 : 0);
