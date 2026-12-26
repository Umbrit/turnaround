// Checks that every case, in every week, has all the words the screens need, and that every glossary link points at a definition.
// usage: node test/check.js
const ENGINE = require('../src/case/engine.js');
const ART = require('../src/case/art.js');
const WEEKS = require('../src/case/weeks.js').map(n => [require(`../src/case/cases${n}.js`), require(`../src/case/words${n}.js`)]);
const WJ = '⁠', MINUS = '−' + WJ;
const gbp = v => (Math.round(v) < 0 ? MINUS : '') + '£' + Math.abs(Math.round(v)).toLocaleString('en-GB');
let bad = 0;
const fail = m => { bad++; console.log('  FAIL', m); };
const strings = [];
const collect = (v, path, out = strings) => {
  if (typeof v === 'string') out.push([path, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => collect(x, path + '[' + i + ']', out));
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) collect(v[k], path + '.' + k, out);
};
/* the game merges every week's shared glossary words */
const SHARED = Object.assign({}, ...WEEKS.map(([CASES, WORDS]) => WORDS({ gbp }, CASES).terms));
const seenNames = new Map(), seenArt = new Map();
for (const [CASES, WORDS] of WEEKS) {
const WD = WORDS({ gbp }, CASES);
if (Object.keys(WD.days).length !== CASES.length) fail(`week has ${CASES.length} cases but words for ${Object.keys(WD.days).length}`);
for (const K of CASES) {
  const E = ENGINE.make(K), W = WD.days[K.id];
  if (!W) { fail('no words for ' + K.id); continue; }
  console.log('==', K.id, W.company);
  const T = Object.assign({}, SHARED, W.terms || {});
  for (const [map, v, what] of [[seenNames, W.company, 'company'], [seenNames, W.name, 'short name'], [seenArt, W.art, 'picture']]) {
    if (map.has(v) && map.get(v) !== K.id) fail(`${what} ${v} is used by ${map.get(v)} too`); else map.set(v, K.id);
  }
  if (K.peopleExtra && !W.peopleWho) fail('peopleExtra but no peopleWho');
  if (!ART[W.art]) fail('no art ' + W.art);
  for (const d of K.diag) if (!W.diag[d.id] || W.diag[d.id].length !== 5) fail('diag words ' + d.id);
  for (const id of Object.keys(W.diag)) if (!K.diag.some(d => d.id === id)) fail('extra diag words ' + id);
  for (const d of K.diag) if (!W.judge[d.id]) fail('judge ' + d.id);
  for (const m of K.moves) {
    const w = W.moves[m.id];
    if (!w) { fail('move words ' + m.id); continue; }
    for (const f of ['t', 'short', 'd', 'w']) if (!w[f]) fail(`move ${m.id} has no ${f}`);
    if (m.people && !w.who) fail(`move ${m.id} hurts people but has no who`);
    if (w.term && !T[w.term[0]]) fail(`move ${m.id} term ${w.term[0]} missing`);
  }
  for (const c of K.clashes || []) if (!W.clash[c[0] + '|' + c[1]] && !W.clash[c[1] + '|' + c[0]]) fail('clash words ' + c.join('|'));
  for (const k of Object.keys(W.clash)) { const [a, b] = k.split('|'); if (!E.conflict(a, b)) fail('clash words for moves that do not clash: ' + k); }
  if ((K.cb || []).length !== W.cb.length) fail('curveball count');
  for (const k of W.words) if (!T[k]) fail('word list term ' + k);
  // every line label used by any plan
  const keys = new Set();
  for (const p of E.plans()) for (const curve of [true, false, 1]) for (const l of E.lines(p, 1000, curve)) keys.add(l.key);
  for (const k of keys) if (!E.LABEL[k] || E.LABEL[k] === k) fail('no label for line ' + k);
  // run every plan through every text function
  for (const p of E.plans()) for (const dg of K.diag) {
    const r = E.run(p, 10000, dg.id), has = id => r.picks.includes(id);
    for (const id of r.picks) { const v = W.verdict(id, r, has); if (!v || !v[1] || !v[2]) fail(`verdict ${id} for ${p.join('+')}`); else strings.push(['verdict ' + id, v[2]]); }
    if (!r.picks.length && !r.survived) strings.push(['noMoves', W.noMoves(r)]);
    for (const [i, cb] of W.cb.entries()) { for (const past of [false, true]) { const t = cb.line(has, past, r); if (typeof t !== 'string') fail('cb line ' + i); else strings.push(['cb line', t]); } }
    for (const ph of ['fc', 'mini', 'sim', 'result']) for (let seen = 0; seen <= W.cb.length; seen++) {
      const mk = W.marks({ ph, seen, has, r, done: true });
      if (!Array.isArray(mk)) fail('marks');
      for (const x of mk) if (!(x.at >= 1 && x.at <= 6)) fail('mark month ' + x.at);
    }
    if (W.extraNote) strings.push(['extraNote', W.extraNote(r, has)]);
    if (W.profitTail) strings.push(['profitTail', W.profitTail(r, E)]);
  }
  /* these are shown just as they are written, so a glossary link in one would show its brackets */
  const plain = [];
  collect({ company: W.company, name: W.name, pills: W.pills, hook: W.hook, glance: W.glance, judge: W.judge, clash: W.clash, everyone: W.everyone, bestName: W.bestName, lesson: W.lesson[0], feature: W.feature.h, labels: K.labels, diag: Object.fromEntries(Object.entries(W.diag).map(([id, x]) => [id, x.slice(0, 4)])), moves: W.moves }, K.id, plain);
  for (const [path, t] of plain) if (/\{\{/.test(t)) fail(`${path}: no glossary links here, they would show as "${t.slice(0, 60)}"`);
  const ideal = E.run(E.BEST, 0, K.diag.find(d => d.pts === 20).id);
  strings.push(['best', W.best(ideal)]);
  collect(W, K.id);
  for (const [path, t] of strings.splice(0)) {
    for (const m of t.matchAll(/\{\{([a-z0-9]+)\|([^}]*)\}\}/g)) if (!T[m[1]]) fail(`${path}: unknown term ${m[1]}`);
    if (/\{\{|\}\}/.test(t.replace(/\{\{[a-z0-9]+\|[^}]*\}\}/g, ''))) fail(`${path}: broken markup in "${t.slice(0, 60)}"`);
    if (/ {2}|\s[.,]/.test(t)) fail(`${path}: spacing "${t.slice(0, 80)}"`);
    if (/[—–]/.test(t) && !/\d–\d/.test(t)) fail(`${path}: dash "${t.slice(0, 80)}"`);
    if (/undefined|NaN|\[object|month 0\b/.test(t)) fail(`${path}: bad value "${t.slice(0, 80)}"`);
    if (/'/.test(t.replace(/<[^>]*>/g, ''))) fail(`${path}: straight apostrophe "${t.slice(0, 80)}"`);
    if (/(^|[\s(])-\d|-£/.test(t)) fail(`${path}: hyphen used as a minus sign "${t.slice(0, 80)}"`);
  }
}
}
/* giveaways: the right diagnosis must not be the longest label, case after case */
{
  let longest = 0, n = 0;
  for (const [CASES, WORDS] of WEEKS) {
    const WD = WORDS({ gbp }, CASES);
    for (const K of CASES) {
      const W = WD.days[K.id], good = K.diag.find(d => d.pts === 20).id;
      const L = Object.entries(W.diag).map(([id, x]) => [id, x[0].length]), mx = Math.max(...L.map(x => x[1]));
      n++;
      if (L.find(x => x[0] === good)[1] === mx && L.filter(x => x[1] === mx).length === 1) longest++;
      for (const [id, len] of L) if (len < 24) fail(`${K.id}: diagnosis ${id} is only ${len} characters; make it as specific as the right one`);
    }
  }
  console.log(`  the right diagnosis is the longest label in ${longest} of ${n} cases`);
  if (longest / n > 0.4) fail(`the right diagnosis is the longest label in ${longest} of ${n} cases (limit 40%)`);
}
/* giveaways: over the weeks, the right answers stand in every place about equally often */
{
  const cases = WEEKS.flatMap(([CASES]) => CASES);
  const spread = (what, places, at) => {
    const c = Array(places).fill(0);
    for (const k of at) c[k]++;
    console.log(`  ${what}, by place in the list: ${c.join(' ')}`);
    c.forEach((n, k) => { if (n > 1.5 * at.length / places || n < 0.5 * at.length / places) fail(`${what}: ${n} of ${at.length} are number ${k + 1} in the list (about ${Math.round(at.length / places)} would be even)`); });
  };
  const right = K => K.diag.findIndex(d => d.pts === 20), best = K => K.best.map(id => K.moves.findIndex(m => m.id === id));
  spread('the right diagnosis', 4, cases.map(right));
  spread('the best moves, Monday to Saturday', 8, cases.filter(K => K.moves.length === 8).flatMap(best));
  spread('the best moves, Sundays', 10, cases.filter(K => K.moves.length === 10).flatMap(best));
}
console.log(bad ? `${bad} problem(s)` : 'All words check out');
process.exit(bad ? 1 : 0);
