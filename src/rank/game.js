/* Turnaround: Pecking Order. Five made-up firms and two or three lines of their figures.
   Put them in order by the day's measure, highest first: tap two firms to swap them. Three tries;
   firms in the right place lock in after each. At the end every firm shows its figure. */
const RankGame = (() => {
const { esc, ic } = U;
const TRIES = 3;
const G = {
  id: 'rank', name: 'Pecking Order', short: 'Pecking Order', go: 'See the firms', noun: 'set of firms',
  intro: '',
  rules: [
    ['order', 'Work out the measure for each firm.'],
    ['tap', '<b>Tap two firms to swap them.</b> Highest on top.'],
    ['check', '<b>Three tries.</b> Right places lock in.']
  ],
  /* stats: solved in 1, 2 or 3 tries, or not */
  out: (r, i) => (r.st === 'play' ? null : { win: r.st === 'won', b: r.st === 'won' ? r.t.length - 1 : TRIES }),
  bars: [['1'], ['2'], ['3'], ['✕', 'Not solved']],
  barsTitle: 'Tries to solve',
  streakRule: 'Your streak counts days in a row solved.'
};
let app = null, DAY = 0, P = RANK[0], picked = -1;
const nth = Store.deck('rank', RANK.length, i => EXCL.turn('rank', i, RANK.length)), pz = i => RANK[nth(i)];
const value = (p, f) => RANK.value(p, f);
const right = p => RANK.right(p);
const fresh = () => ({ o: P.firms.map((f, k) => k), t: [], lock: [0, 0, 0, 0, 0], st: 'play' });
const rec = () => Store.peek(DAY, 'rank') || fresh();
const M = U.MINUS;
/* a figure in a column: money in short (£56k, £1.46m, £4.50), a count (3,600), a change (+10%) or a rate (45%).
   One small figure that has to be written out (£1,200) means its whole column is (£2,000, not £2k) */
const trim = (v, d) => String(+v.toFixed(d));
const inFull = (c, p = P) => p.firms.some(f => { const a = Math.abs(f[2 + c]); return a > 1000 && a < 10000 && a % 1000 !== 0; });
function money(v, full) {
  const a = Math.abs(v), s = v < 0 ? M : '';
  if (a >= 1e6) return `${s}£${trim(a / 1e6, 2)}m`;
  if (a >= 1000 && a % 1000 === 0 && !(full && a < 10000)) return `${s}£${a / 1000}k`;
  if (a >= 10000) return `${s}£${trim(a / 1000, 1)}k`;
  if (a >= 1000) return `${s}£${a.toLocaleString('en-GB')}`;
  return `${s}£${Math.round(a) === a ? a : a.toFixed(2)}`;
}
const count = v => (v < 0 ? M : '') + Math.abs(v).toLocaleString('en-GB');
const change = v => (v > 0 ? '+' : v < 0 ? M : '') + Math.abs(v) + '%';
const cell = (v, c, p = P) => { const fmt = p.cols[c][1]; return fmt === 'n' ? count(v) : fmt === 'p' ? change(v) : fmt === 'r' ? `${v}%` : money(v, inFull(c, p)); };
/* the measure itself, as the answer shows it */
function shown(v, p = P) {
  const u = p.unit;
  if (u === '%') return (v < 0 ? M : '') + trim(Math.abs(v), 1) + '%';
  if (u === 'ratio') return (v < 0 ? M : '') + (Math.round(Math.abs(v) * 100) / 100).toFixed(2).replace(/0$/, '');
  if (u === 'times') return `${trim(v, 1)} times`;
  if (u === 'days') return `${Math.round(v)} days`;
  if (u === 'years') return `${trim(v, 1)} ${v === 1 ? 'year' : 'years'}`;
  if (u === 'g') return XG.money(Math.round(v * 100) / 100);
  return count(Math.round(v));
}
const marks = o => o.map((k, pos) => (right(P)[pos] === k ? 'y' : 'w'));
const nc = () => P.cols.length;

function rows(r, done) {
  const ok = right(P);
  return r.o.map((k, pos) => {
    const f = P.firms[k], lk = done ? ok[pos] === k : r.lock[pos], sel = picked === pos;
    const figs = P.cols.map((col, c) => `<span class="pk-n">${cell(f[2 + c], c)}</span>`).join('');
    const said = P.cols.map(([lab], c) => `${lab} ${U.plain(cell(f[2 + c], c))}`).join(', ');
    const label = `${pos + 1}. ${f[0]}, ${f[1]}. ${said}.${done ? ` ${P.measure} ${U.plain(shown(value(P, f)))}.` : ''}${lk ? ' In the right place.' : ''}${sel ? ' Picked up: tap another firm to swap.' : ''}`;
    return `<li><button type="button" class="pk-r${lk ? ' lk' : ''}${sel ? ' sel' : ''}${done && !lk ? ' bad' : ''}" data-act="pkpick" data-pos="${pos}" aria-label="${esc(label)}"${done || lk ? ' disabled' : ''}>
      <span class="pk-pos" aria-hidden="true">${lk ? ic('check', 15) : pos + 1}</span>
      <span class="pk-f"><b>${esc(f[0])}</b><small>${esc(f[1])}</small></span>${done ? `<span class="pk-v">${shown(value(P, f))}</span>` : figs}</button></li>`;
  }).join('');
}
/* the working for one firm, for the review: 45 ÷ 150 × 100 = 30% */
function working(f, p = P) {
  const v = f.slice(2).map((x, c) => U.plain(cell(x, c, p))), n = p.num, d = p.den;
  const sum = {
    pct: () => `${v[n]} ÷ ${v[d]} × 100`, div: () => `${v[n]} ÷ ${v[d]}`, days: () => `${v[n]} ÷ ${v[d]} × 365`,
    growth: () => `(${v[1]} − ${v[0]}) ÷ ${v[0]} × 100`, sub: () => `${v[0]} − ${v[1]}`, mul: () => `${v[0]} × ${v[1]}`,
    acid: () => `(${v[0]} − ${v[1]}) ÷ ${v[2]}`, be: () => `${v[0]} ÷ (${v[1]} − ${v[2]})`, opm: () => `(${v[1]} − ${v[2]}) ÷ ${v[0]} × 100`,
    roce: () => `${v[0]} ÷ (${v[1]} + ${v[2]}) × 100`, mos: () => `(${v[0]} − ${v[1]}) ÷ ${v[0]} × 100`, ped: () => `${v[1]} ÷ ${v[0]}`,
    cut: () => `${v[0]} × ${v[1]}`, yed: () => `${v[1]} ÷ ${v[0]}`, tc: () => `(${v[0]} − ${v[1]}) × ${v[2]}`, dep: () => `(${v[0]} − ${v[1]}) ÷ ${v[2]}`,
    sum: () => `${v[0]} ${f[3] < 0 ? '−' : '+'} ${U.plain(cell(Math.abs(f[3]), 1, p))}`, ev: () => `${v[0]} × ${v[1]} − ${100 - f[2]}% × ${v[2]}`,
    npv: () => `${v[1]} × ${v[2]} − ${v[0]}`, cover: () => `(${v[0]} − ${v[1]}) ÷ ${v[2]}`, tp: () => `(${v[0]} + ${v[1]}) ÷ ${v[2]}`
  }[p.fx]();
  return `${sum} = <b>${shown(value(p, f), p)}</b>`;
}
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st !== 'play', left = TRIES - r.t.length;
  const n = r.t.length ? marks(r.t[r.t.length - 1]).filter(x => x === 'y').length : 0;
  const bar = done
    ? XG.result(G, DAY, { stamp: r.st === 'won' ? (r.t.length === 1 ? 'First try!' : `Got it in ${r.t.length}`) : 'Not this time', bad: r.st !== 'won', fresh: o.fresh, marks: marks(r.t[r.t.length - 1]), marksLabel: `${n} of 5 in the right place`, line: r.st === 'won' ? 'All five in the right order.' : 'Here’s the right order, with each firm’s figure.' })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML([...r.t.map(t => (marks(t).every(x => x === 'y') ? 'y' : 'w')), ...Array(left).fill('e')])}<small>${left} ${left === 1 ? 'try' : 'tries'} left</small></span><button type="button" class="btn" data-act="pkcheck" id="pkcheck">Check ${ic('check', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-rank${done ? ' done' : ''}${nc() === 3 ? ' c3' : ''}">
    <section class="pk-m" aria-label="Today’s measure">
      <div class="pk-mt"><p class="pk-k">${XG.practice('rank', DAY) ? '<span class="xg-pr">Practice</span>' : ''}Today’s measure</p>${XG.lvl(P.lvl)}</div>
      <h1 tabindex="-1">${esc(P.measure)}</h1>
      <p class="pk-fx">= ${esc(P.formula)}</p>
    </section>
    <p class="pk-hint" id="pkhint">${done ? 'Highest at the top.' : picked >= 0 ? 'Now tap the firm to swap it with.' : r.t.length ? `${n} of 5 in the right place. Swap the others.` : 'Highest at the top. Tap two firms to swap them.'}</p>
    <div class="pk-list">
      <div class="pk-h" aria-hidden="true"><span></span><span>Firm</span>${done ? `<span>${esc(P.tag)}</span>` : P.cols.map(([lab]) => `<span>${esc(lab)}</span>`).join('')}</div>
      <ol class="pk-ol" aria-label="Your order, highest first">${rows(r, done)}</ol>
    </div>
    ${done && Store.set.review ? XG.reviewWrap('The working', `<ol class="pk-work">${right(P).map(k => { const f = P.firms[k]; return `<li><b>${esc(f[0])}</b>: ${working(f)}</li>`; }).join('')}</ol><p>${esc(P.lesson)}</p>`) : ''}
    <div class="xg-bar">${bar}</div>
  </div>`;
  document.body.classList.toggle('fit', !(done && Store.set.review));
}
function pick(pos) {
  const r = rec();
  if (r.st !== 'play' || r.lock[pos]) return;
  if (picked < 0) { picked = pos; render(); focusPos(pos); Shell.say(`${P.firms[r.o[pos]][0]} picked up. Tap another firm to swap.`); return; }
  if (picked === pos) { picked = -1; render(); focusPos(pos); Shell.say('Put back.'); return; }
  const a = picked; picked = -1;
  r.o = r.o.slice(); [r.o[a], r.o[pos]] = [r.o[pos], r.o[a]];
  XG.save('rank', DAY, r);
  render(); focusPos(pos);
  Shell.say(`Swapped. ${P.firms[r.o[pos]][0]} is now ${pos + 1}, ${P.firms[r.o[a]][0]} is ${a + 1}.`);
}
const focusPos = pos => { const b = app && app.querySelector(`.pk-r[data-pos="${pos}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); };
function check() {
  const r = rec();
  if (r.st !== 'play') return;
  if (r.t.some(t => t.every((k, j) => k === r.o[j]))) { Shell.toast('You’ve tried that order already. Swap some firms first.'); return; }
  picked = -1;
  r.t = [...r.t, r.o.slice()];
  const ok = right(P);
  r.lock = r.o.map((k, pos) => (ok[pos] === k ? 1 : 0));
  if (r.lock.every(Boolean)) r.st = 'won'; else if (r.t.length >= TRIES) r.st = 'lost';
  XG.save('rank', DAY, r);
  render({ fresh: r.st !== 'play' });
  const n = r.lock.filter(Boolean).length;
  Shell.say(r.st === 'won' ? 'All five in the right order.' : r.st === 'lost' ? 'Not this time. The right order is shown, with each figure.' : `${n} of 5 in the right place. They’re locked in.`);
  const nb = app.querySelector(r.st === 'play' ? '.pk-r:not(:disabled)' : '[data-act=next]'); if (nb) nb.focus({ preventScroll: true });
}
/* share: one row of squares per try, then the score and the measure */
const shareLines = r => [...r.t.map(t => XG.sqText(marks(t))), `${r.st === 'won' ? r.t.length : 'X'}/${TRIES} · ${P.measure}, level ${P.lvl}`];
function act(a, t) {
  if (a === 'pkpick') pick(+t.dataset.pos);
  else if (a === 'pkcheck') check();
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Pecking Order result');
  else if (a === 'xhelp') XG.help(G, t);
  else if (a === 'xstats') XG.statsSheet(G, t);
}
function key(e) {
  if (e.key === 'Escape' && picked >= 0) { const p = picked; picked = -1; render(); focusPos(p); return; }
  /* with a firm picked up, the arrow keys move it up and down */
  if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && picked >= 0) {
    const r = rec(), d = e.key === 'ArrowUp' ? -1 : 1;
    let to = picked + d;
    while (to >= 0 && to < 5 && r.lock[to]) to += d;
    if (to < 0 || to > 4) return;
    e.preventDefault(); pick(to); picked = to; render(); focusPos(to);
  }
}
function mount(el, i) {
  app = el; DAY = i; P = pz(i); picked = -1;
  XG.head(G, i);
  render();
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (!Store.seen('rank')) XG.help(G, null, true);
}
function unmount() { document.body.classList.remove('fit'); app = null; picked = -1; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'rank'), p = pz(i);
  if (r && r.st !== 'play') {
    const keep = P; P = p; const first = XG.sqText(marks(r.t[0])); P = keep;
    return { state: 'done', done: true, good: r.st === 'won', line: r.st === 'won' ? `Solved in ${r.t.length}` : 'Not this time', say: r.st === 'won' ? `solved in ${r.t.length}` : 'not solved', share: `Pecking Order ${first} ${r.st === 'won' ? r.t.length : 'X'}/${TRIES}${r.a ? ' (practice)' : ''}` };
  }
  if (r && r.t && r.t.length) { const left = TRIES - r.t.length; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'try' : 'tries'} left`, say: `${left} tries left` }; }
  return { state: 'new', done: false, line: p.tag, say: `${p.measure}, not played` };
}
return { id: 'rank', name: 'Pecking Order', icon: U.ic('order', 22), blurb: 'Rank five firms by a measure from their accounts.', mount, unmount, act, key, onSetting, status, _data: RANK, _puzzle: pz, _right: right, _shown: shown, _cell: cell, _work: (p, f) => working(f, p) };
})();
