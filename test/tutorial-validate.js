// Checks the tutorial's numbers and words (src/tutorial/case.js): every plan, at every stake, ends the way the guide says
// it does, and every amount in the text is one the game really uses. usage: node test/tutorial-validate.js
const fs = require('fs'), path = require('path');
const ENGINE = require('../src/case/engine.js');
const ART = require('../src/case/art.js');
const { K, W: words, SAY } = require('../src/tutorial/case.js');
const MINUS = '\u2212\u2060'; /* the game keeps its minus signs on the same line as the amount */
const gbp = v => (Math.round(v) < 0 ? MINUS : '') + '£' + Math.abs(Math.round(v)).toLocaleString('en-GB');
let bad = 0;
const ok = (cond, msg, x) => { if (!cond) bad++; console.log((cond ? '  ok  ' : '  FAIL ') + msg + (cond || x === undefined ? '' : ' ' + JSON.stringify(x))); };
const E = ENGINE.make(K), W = words({ gbp }), right = K.diag.find(d => d.pts === 20).id;

/* ---------- the plans ---------- */
const fc = E.forecast();
ok(!fc.survived && fc.breach === 2, `doing nothing goes under in month 2: ${fc.bal.join(', ')}`);
const ends = {};
for (const p of E.plans()) for (let stake = 0; stake <= ENGINE.FUND.stakeMax; stake += ENGINE.FUND.stakeStep) {
  const r = E.run(p, stake, right), id = p.join('+') || 'nothing';
  (ends[id] = ends[id] || new Set()).add(!r.survived ? `under in month ${r.breach} with ${r.score}` : `${r.saved ? 'rescued' : 'survives'} with ${r.score}`);
}
const end = id => [...(ends[id] || [])].join(', ');
for (const id of Object.keys(ends)) console.log(`       ${id}: ${end(id)}`);
ok(Object.keys(ends).length === K.moves.length + 1, 'one move at most, so there is one plan for each move and one for none');
ok(end('deposit') === 'survives with 100' && E.BEST.join() === 'deposit', 'the deposit scores 100 at any stake');
ok(/^survives with [5-9]\d$/.test(end('cancel')), 'cancelling the order survives, but scores well under 100');
for (const id of ['loan', 'later']) ok(end(id) === 'under in month 2 with 5, rescued with 50', `${id}: under in month 2 with 5 points, as the guide says, or rescued by a big stake for 50`);
ok(Object.keys(SAY.end).sort().join() === 'bad,best,cancel,saved', 'the guide has a line for each of those endings, and no others');
const cash = {};
for (const id of ['', 'loan', 'later', 'deposit', 'cancel']) for (const l of E.lines(id ? [id] : [], 0, true)) (cash[id] = cash[id] || {})[l.key] = [l.m, l.amt];
const row = ([m, , v], key) => { const [cm, cv] = cash[''][key]; return m === 'Month ' + cm && v.replace(/^\+/, '') === gbp(cv).replace('\u2060', ''); };
ok(['blanks', 'print', 'schools'].every((key, k) => row(W.feature.rows[k], key)), 'the big order’s three rows are the payments the game makes');
ok(cash.loan.loanin[0] === 3 && cash.later.blanksLate[0] === 2 && cash.deposit.half1[0] === 1, 'the loan lands in month 3, the late bill in month 2 and the deposit in month 1');

/* ---------- the amounts in the text ---------- */
const [, bill1] = cash[''].blanks, [, bill2] = cash[''].print, [, order] = cash[''].schools, L = K.calc.LOAN;
const hoodies = 6000, price = order / hoodies, cost = -(bill1 + bill2) / hoodies, profit = order + bill1 + bill2;
const AMOUNTS = { price, cost: Math.round(cost), order, profit, bills: -(bill1 + bill2), blanks: -bill1, print: -bill2, limit: -K.limit, start: K.start, trade: cash[''].trade[1], deposit: cash.deposit.half1[1], loan: L.amount, repayment: L.pay, repair: -cash[''].repair[1] };
ok(price === 20 && Math.round(cost) === 13 && profit === 40000, `6,000 hoodies at £${price}, costing £${cost.toFixed(2)} each, make £${profit}`);
ok(profit === K.pool && K.moves.find(m => m.id === 'cancel').lost === profit, 'cancelling loses all of the order’s profit');
const texts = [];
const collect = (v, at) => { if (typeof v === 'string') texts.push([at, v]); else if (v && typeof v === 'object') for (const k of Object.keys(v)) collect(v[k], `${at}.${k}`); };
collect(W, 'W'); collect(SAY, 'SAY');
for (const p of E.plans()) for (const past of [false, true]) texts.push([`curveball after ${p.join() || 'nothing'}`, W.cb[0].line(id => p.includes(id), past)]);
const odd = [];
for (const [at, t] of texts) for (const m of t.matchAll(/£(\d+(?:,\d{3})*)(k?)/g)) { const v = +m[1].replace(/,/g, '') * (m[2] ? 1000 : 1); if (!Object.values(AMOUNTS).includes(v)) odd.push(`${at}: ${m[0]}`); }
ok(!odd.length, 'every £ amount in the text is one of the game’s', odd);

/* ---------- the words ---------- */
const style = [];
for (const [at, t] of texts) {
  if (/[—–]| - /.test(t)) style.push(`${at}: dash`);
  if (/'/.test(t)) style.push(`${at}: straight apostrophe`);
  if (/ {2}|\s[.,]|undefined|NaN/.test(t)) style.push(`${at}: spacing or a missing value`);
  if (/(^|[\s(])-\d|-£/.test(t)) style.push(`${at}: hyphen used as a minus sign`);
  if (at.startsWith('SAY') && t.length > 120) style.push(`${at}: ${t.length} characters is too long for the bubble`);
}
ok(!style.length, 'clean text', style);
for (const d of K.diag) ok(W.diag[d.id].length === 5 && W.judge[d.id] && SAY.diag[d.id] && W.diag[d.id][0].length >= 24, `diagnosis ${d.id} has its words, and an answer from the guide`);
for (const m of K.moves) ok(['t', 'short', 'd', 'w'].every(f => W.moves[m.id][f]) && SAY.moves[m.id] && (!m.people || W.moves[m.id].who), `move ${m.id} has its words, and an answer from the guide`);
const longest = Math.max(...K.diag.map(d => W.diag[d.id][0].length));
ok(W.diag[right][0].length < longest, 'the right diagnosis is not the longest answer');
ok(!!ART[W.art], 'it has a picture');
/* the daily cases: their glossary explains the underlined words, and none of them shares a name or a picture with it */
const dir = path.join(__dirname, '../src/case'), days = [], TERMS = {};
for (const f of fs.readdirSync(dir).filter(f => /^words\d*\.js$/.test(f))) {
  const w = require(path.join(dir, f))({ gbp }, require(path.join(dir, f.replace('words', 'cases'))));
  days.push(...Object.values(w.days)); Object.assign(TERMS, w.terms);
}
ok(days.length >= 42 && !days.some(d => d.company === W.company || d.name === W.name || d.art === W.art), `none of the ${days.length} daily cases has its name or picture`);
const links = [...W.words, ...K.moves.map(m => W.moves[m.id].term).filter(Boolean).map(t => t[0]), ...texts.flatMap(([, t]) => [...t.matchAll(/\{\{([a-z0-9]+)\|/g)].map(m => m[1]))];
ok(links.length > 5 && links.every(k => TERMS[k]), 'every underlined word has its meaning in the glossary', links.filter(k => !TERMS[k]));

console.log(bad ? `${bad} problem(s) in the tutorial` : 'The tutorial’s numbers and words check out');
process.exit(bad ? 1 : 0);
