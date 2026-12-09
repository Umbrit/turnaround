/* Turnaround: Pecking Order (starting version). Five made-up firms and two lines of their accounts.
   Put them in order by the day's measure, highest first: tap two firms to swap them. Three tries;
   firms in the right place lock in after each. At the end every firm shows its figure. */
const RankGame = (() => {
const { esc, ic } = U;
const G = {
  id: 'rank', name: 'Pecking Order', go: 'See the firms', preview: true,
  intro: 'Five made-up firms, a few lines of their accounts, and one measure. Put them in order, highest first.',
  rules: [
    ['order', 'Work out today’s measure for each firm, in your head or on paper.'],
    ['tap', '<b>Tap two firms to swap them.</b> Highest goes at the top.'],
    ['check', 'Check your order. Firms in the right place lock in. You get <b>three tries</b>.'],
    ['help', 'At the end, every firm shows its figure, with the working in the detailed review.']
  ]
};
const TRIES = 3;
let app = null, DAY = 0, P = RANK[0], picked = -1;
const pz = i => RANK[((i % RANK.length) + RANK.length) % RANK.length];
const value = (p, f) => f[2 + p.num] / f[2 + p.den] * (p.pct ? 100 : 1);
/* the right order: firm indexes, highest measure first */
const right = p => p.firms.map((f, k) => k).sort((a, b) => value(p, p.firms[b]) - value(p, p.firms[a]));
const fresh = () => ({ o: P.firms.map((f, k) => k), t: [], lock: [0, 0, 0, 0, 0], st: 'play' });
const rec = () => Store.peek(DAY, 'rank') || fresh();
/* money in short: £56k, £1m, −£6k */
const short = v => { const a = Math.abs(v), s = v < 0 ? U.MINUS : ''; return a >= 1e6 ? `${s}£${+(a / 1e6).toFixed(1)}m` : `${s}£${Math.round(a / 1000)}k`; };
const shown = v => (P.pct ? `${Math.round(v * 10) / 10}%`.replace('-', U.MINUS) : (Math.round(v * 100) / 100).toFixed(2).replace(/0$/, ''));
const marks = (o) => o.map((k, pos) => (right(P)[pos] === k ? 'y' : 'w'));

function rows(r, done) {
  const ok = right(P);
  return r.o.map((k, pos) => {
    const f = P.firms[k], lk = done ? ok[pos] === k : r.lock[pos], sel = picked === pos;
    const fig = `<span class="pk-n">${short(f[2])}</span><span class="pk-n">${short(f[3])}</span>`;
    const label = `${pos + 1}. ${f[0]}, ${f[1]}. ${P.cols[0]} ${U.plain(short(f[2]))}, ${P.cols[1]} ${U.plain(short(f[3]))}.${done ? ` ${P.measure} ${U.plain(shown(value(P, f)))}.` : ''}${lk ? ' In the right place.' : ''}${sel ? ' Picked up: tap another firm to swap.' : ''}`;
    return `<li><button type="button" class="pk-r${lk ? ' lk' : ''}${sel ? ' sel' : ''}${done && !lk ? ' bad' : ''}" data-act="pkpick" data-pos="${pos}" aria-label="${esc(label)}"${done || lk ? ' disabled' : ''}>
      <span class="pk-pos" aria-hidden="true">${lk ? ic('check', 15) : pos + 1}</span>
      <span class="pk-f"><b>${esc(f[0])}</b><small>${esc(f[1])}</small></span>${done ? `<span class="pk-v">${shown(value(P, f))}</span>` : fig}</button></li>`;
  }).join('');
}
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st !== 'play', left = TRIES - r.t.length;
  const n = r.t.length ? marks(r.t[r.t.length - 1]).filter(x => x === 'y').length : 0;
  const bar = done
    ? XG.result(G, DAY, { stamp: r.st === 'won' ? (r.t.length === 1 ? 'First try!' : `Got it in ${r.t.length}`) : 'Not this time', bad: r.st !== 'won', fresh: o.fresh, marks: marks(r.t[r.t.length - 1]), marksLabel: `${n} of 5 in the right place`, line: r.st === 'won' ? 'All five in the right order.' : 'Here’s the right order, with each firm’s figure.', reviewDesc: 'The working for every firm, and what the measure tells you.' })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML([...r.t.map(t => (marks(t).every(x => x === 'y') ? 'y' : 'w')), ...Array(left).fill('e')])}<small>${left} ${left === 1 ? 'try' : 'tries'} left</small></span><button type="button" class="btn" data-act="pkcheck" id="pkcheck">Check ${ic('check', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-rank${done ? ' done' : ''}">
    <section class="pk-m" aria-label="Today’s measure">
      <div class="pk-mt"><p class="pk-k"><span class="xg-pv">Preview</span>Today’s measure</p><span class="xlvl" role="img" aria-label="Level ${P.lvl} of 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= P.lvl ? 'f' : ''}"></i>`).join('')}</span></div>
      <h1 tabindex="-1">${esc(P.measure)}</h1>
      <p class="pk-fx">= ${esc(P.formula)}</p>
    </section>
    <p class="pk-hint" id="pkhint">${done ? 'Highest at the top.' : picked >= 0 ? 'Now tap the firm to swap it with.' : r.t.length ? `${n} of 5 in the right place. Swap the others.` : 'Highest at the top. Tap two firms to swap them.'}</p>
    <div class="pk-list">
      <div class="pk-h" aria-hidden="true"><span></span><span>Firm</span>${done ? `<span>${esc(P.tag || P.measure)}</span>` : `<span>${esc(P.cols[0])}</span><span>${esc(P.cols[1])}</span>`}</div>
      <ol class="pk-ol" aria-label="Your order, highest first">${rows(r, done)}</ol>
    </div>
    ${done && Store.set.review ? XG.reviewWrap('The working', `<ol class="pk-work">${right(P).map(k => { const f = P.firms[k]; return `<li><b>${esc(f[0])}</b>: ${U.plain(short(f[2 + P.num]))} ÷ ${U.plain(short(f[2 + P.den]))}${P.pct ? ' × 100' : ''} = <b>${shown(value(P, f))}</b></li>`; }).join('')}</ol><p>${esc(P.lesson)}</p>`) : ''}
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
const shareLines = r => [...r.t.map(t => XG.sqText(marks(t))), `${r.st === 'won' ? r.t.length : 'X'}/${TRIES} · ${P.measure}`];
function act(a, t) {
  if (a === 'pkpick') pick(+t.dataset.pos);
  else if (a === 'pkcheck') check();
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Pecking Order result');
  else if (a === 'xhelp') XG.help(G, t);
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
  if (r && r.st !== 'play') return { state: 'done', done: true, good: r.st === 'won', line: r.st === 'won' ? `Solved in ${r.t.length}` : 'Not this time', say: r.st === 'won' ? `solved in ${r.t.length}` : 'not solved' };
  if (r && r.t && r.t.length) { const left = TRIES - r.t.length; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'try' : 'tries'} left`, say: `${left} tries left` }; }
  return { state: 'new', done: false, line: p.tag || p.measure, say: `${p.measure}, not played` };
}
return { id: 'rank', name: 'Pecking Order', icon: U.ic('order', 22), preview: true, blurb: 'Rank five firms by a measure from their accounts.', mount, unmount, act, key, onSetting, status, _data: RANK, _right: right };
})();
