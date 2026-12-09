// Checks the word bank and the engine. usage: node test/validate.js
const path = require('path');
const W = require(path.join(__dirname, '../src/jargon/words.js'));
global.GLOSSARY = W.GLOSSARY; global.DAILY = W.DAILY;
const E = require(path.join(__dirname, '../src/jargon/engine.js'));
const errs = [], warns = [];
const err = m => errs.push(m), warn = m => warns.push(m);

// 1. glossary: unique keys, tidy definitions
const seen = new Map();
for (const [term, topic, def, alt] of W.GLOSSARY) {
  if (!E.TOPIC[topic]) err(`bad topic ${topic} on ${term}`);
  if (!/[.!?]$/.test(def)) err(`definition of ${term} needs a full stop`);
  if (def.length > 140) warn(`long definition (${def.length}) on ${term}`);
  if (/ - |—|–/.test(def)) err(`dash in definition of ${term}`);
  for (const n of [term, ...(alt ? alt.split('|') : [])]) {
    const k = E.canon(n);
    if (seen.has(k) && seen.get(k) !== term) err(`key "${n}" (${k}) used by ${seen.get(k)} and ${term}`);
    seen.set(k, term);
  }
}
// 2. daily puzzles
const LV = [1, 2, 3, 3, 4, 5, 4];
const stop = new Set(['the', 'and', 'of', 'in', 'for', 'to', 'a', 'an', 'on']);
W.DAILY.forEach((d, i) => {
  const e = E.lookup(d.t);
  if (!e) { err(`daily ${i + 1} ${d.t} not in glossary`); return; }
  if (e.term !== d.t) err(`daily ${i + 1} ${d.t} resolves to ${e.term}`);
  if (d.lvl !== LV[i % 7]) err(`daily ${i + 1} ${d.t} level ${d.lvl}, expected ${LV[i % 7]}`);
  if ((d.ex.match(/___/g) || []).length !== 1) err(`daily ${i + 1} example needs exactly one ___`);
  // length limits keep every state on one phone screen (see test/fit.js)
  if (d.clue.length > 120) err(`daily ${i + 1} clue is ${d.clue.length} characters; keep it to 120`);
  if (d.ex.length > 150) err(`daily ${i + 1} example is ${d.ex.length} characters; keep it to 150`);
  if (d.tip.length > 105) err(`daily ${i + 1} tip is ${d.tip.length} characters; keep it to 105`);
  const ws = E.slots(e.term).words.map(w => w.filter(s => !s.fix).length);
  if (Math.max(...ws) > 12) err(`daily ${i + 1} has a word longer than 12 letters`);
  const allow = new Set(d.allow || []);
  const answerWords = e.term.toLowerCase().split(/[^a-z]+/).filter(w => w.length >= 4 && !stop.has(w) && !allow.has(w));
  for (const [label, text] of [['clue', d.clue], ['example', d.ex]]) {
    const tw = text.toLowerCase().split(/[^a-z]+/).filter(Boolean);
    for (const a of answerWords) {
      const stem = a.slice(0, Math.max(4, a.length - 3));
      const hit = tw.find(w => w.startsWith(stem));
      if (hit) err(`daily ${i + 1} ${d.t}: ${label} uses "${hit}" (answer word "${a}")`);
    }
    for (const a of e.alt) if (a.length <= 4 && new RegExp(`\\b${a}\\b`, 'i').test(text)) err(`daily ${i + 1} ${d.t}: ${label} contains alias ${a}`);
  }
  if (d.clue.length > 150) warn(`daily ${i + 1} clue is ${d.clue.length} chars`);
  if (d.ex.length > 210) warn(`daily ${i + 1} example is ${d.ex.length} chars`);
  if (d.tip.length > 130) warn(`daily ${i + 1} tip is ${d.tip.length} chars`);
  for (const [t, note] of d.near) {
    const n = E.lookup(t);
    if (!n) err(`daily ${i + 1} near "${t}" not in glossary`);
    else if (n.id === e.id) err(`daily ${i + 1} near "${t}" is the answer`);
    if (note.length > 125) warn(`daily ${i + 1} near note for ${t} is ${note.length} chars`);
    if (/ - |—|–/.test(note)) err(`dash in near note ${t}`);
  }
  // the answer and every alias must be accepted
  for (const n of [e.term, ...e.alt]) if (E.lookup(n)?.id !== e.id) err(`daily ${i + 1}: "${n}" does not resolve to the answer`);
  // autocomplete must find the answer from its first two letters
  const s2 = E.suggest(e.term.slice(0, 4), 30);
  if (!s2.some(x => x.e.id === e.id)) warn(`daily ${i + 1}: "${e.term.slice(0, 4)}" does not suggest ${e.term}`);
});
// 3. engine behaviour
const pz = E.puzzle(1);
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) err(`${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); };
eq(E.dayIndex(new Date(2026, 11, 7, 0, 1)), 0, 'launch day index');
eq(E.dayIndex(new Date(2026, 11, 8, 23, 59)), 1, 'day 2 index');
eq(E.dayIndex(new Date(2027, 2, 29, 12)), 112, 'index across the clocks going forward');
eq(pz.e.term, 'Unique selling point', 'No. 2 answer');
eq(E.lookup('usp')?.term, 'Unique selling point', 'alias USP');
eq(E.lookup('Unique Selling Points')?.term, 'Unique selling point', 'plural forgiven');
eq(E.lookup('organization chart')?.term, 'Organisational chart', 'US spelling');
eq(E.lookup('globalization')?.term, 'Globalisation', 'US spelling 2');
eq(E.lookup('break even')?.term, 'Break-even', 'hyphen ignored');
eq(E.lookup('zzz'), null, 'unknown');
eq(E.fuzzy('liquidty')?.term, 'Liquidity', 'typo');
eq(E.suggest('uni')[0]?.e.term, 'Unique selling point', 'suggest uni');
eq(E.suggest('selling').some(x => x.e.term === 'Unique selling point'), true, 'suggest by inner word');
eq(E.suggest('kaiz')[0]?.e.term, 'Kaizen', 'suggest kaiz');
eq(E.suggest('organiz').some(x => x.e.term === 'Organisational chart'), true, 'suggest with z');
let r = E.blank();
r = E.play(pz, r, E.lookup('brand').id); eq([r.st, E.misses(pz, r), E.mark(pz, r.g[0])], ['play', 1, 'close'], 'close miss');
r = E.play(pz, r, '-'); eq([r.st, E.exampleShown(pz, r), [...E.shownLetters(pz, r)].length], ['play', true, 2], 'pass shows example');
r = E.play(pz, r, pz.id); eq(r.st, 'won', 'win');
eq(E.share(pz, r, { streak: 3 }), 'Turnaround Jargon No. 2\n🟧⬛🟨 3/4\nMarketing, level 2\nStreak 3', 'share text');
let l = E.blank(); for (const t of ['profit', 'brand', 'revenue', 'market share']) l = E.play(pz, l, E.lookup(t).id);
eq(l.st, 'lost', 'four misses lose');
eq(E.suggest('orgnic')[0]?.e.term, 'Organic growth', 'fuzzy suggest');
eq(E.suggest('li').map(x => x.e.term).includes('Minimum wage'), false, 'no alias noise at two letters');
const days = { 0: { g: ['x'], st: 'won' }, 1: { g: ['a', 'b'], st: 'won' }, 3: { g: ['a', 'b', 'c', 'd'], st: 'lost' }, 4: { g: ['a'], st: 'won' }, 5: { g: ['a'], st: 'won', a: true } };
const st = E.stats(days, 5);
eq([st.played, st.won, st.cur, st.best, st.dist], [4, 3, 1, 2, [2, 1, 0, 0]], 'stats');
eq(E.stats({ 6: { g: ['a'], st: 'won' }, 7: { g: [], st: 'play' } }, 7).cur, 1, 'streak holds while today is unplayed');
// reveal order looks sensible
for (const t of ['Liquidity', 'Cash flow', 'Price elasticity of demand', 'Gearing']) {
  const s = E.slots(t), o = E.revealOrder(s), flat = s.words.flat().filter(x => !x.fix).map(x => x.ch);
  console.log(`  reveals ${t}: ${o.slice(0, Math.min(3, Math.max(1, Math.floor(s.letters * 0.4)))).map(i => flat[i]).join(' ')}  (cap ${Math.min(3, Math.max(1, Math.floor(s.letters * 0.4)))})`);
}
console.log(`${W.GLOSSARY.length} glossary terms, ${W.DAILY.length} daily puzzles`);
warns.forEach(w => console.log('warn: ' + w));
errs.forEach(e => console.log('ERROR: ' + e));
console.log(errs.length ? `${errs.length} errors` : 'all checks passed');
process.exit(errs.length ? 1 : 0);
