/* Turnaround: The Mix. A launch brief and a target customer: pick one option for each of the 4 Ps.
   Two tries; after the first, every P says fit, close or miss, and fits lock in. Each P has one fit, one close
   and one miss, so the second try is a real choice between the two left. */
const MixGame = (() => {
const { esc, ic } = U;
const TRIES = 2;
const G = {
  id: 'mix', name: 'The Mix', short: 'Mix', go: 'See the launch', noun: 'launch',
  intro: 'A new product is about to launch. Set its marketing mix, the 4 Ps, so it suits the target customer.',
  rules: [
    ['mix', 'Pick one option for each P: <b>product</b>, <b>price</b>, <b>place</b> and <b>promotion</b>.'],
    ['check', 'Check your mix. Each P shows <b>fit</b> (yellow), <b>close</b> (orange) or <b>miss</b> (grey).'],
    ['target', 'Fits lock in. Find the whole mix in <b>two tries</b>.'],
    ['help', 'At the end, tap any P to see why each option works or doesn’t.'],
    ['flame', 'A new launch every day: gentle on Monday, hardest on Saturday.']
  ],
  out: r => (r.st === 'play' ? null : { win: r.st === 'won', b: r.st === 'won' ? r.t.length - 1 : TRIES }),
  bars: [['1'], ['2'], ['✕', 'Not solved']],
  barsTitle: 'Tries to solve',
  streakRule: 'Your streak counts days in a row solved.'
};
const P_NAME = { product: 'Product', price: 'Price', place: 'Place', promotion: 'Promotion' };
const V = { fit: 'y', part: 'o', miss: 'w' };
const VWORD = { fit: 'Fit', part: 'Close', miss: 'Miss' };
let app = null, DAY = 0, P = MIX[0];
const pz = i => MIX[((i % MIX.length) + MIX.length) % MIX.length];
const rec = () => Store.peek(DAY, 'mix') || { t: [], cur: [-1, -1, -1, -1], st: 'play' };
const verdict = (j, k) => P.ps[j][1][k][1];
const fitOf = j => P.ps[j][1].findIndex(o => o[1] === 'fit');
const rowMarks = t => t.map((k, j) => V[verdict(j, k)]);
/* what the player knows about an option: its verdict, once tried */
const known = (r, j, k) => (r.t.some(t => t[j] === k) ? verdict(j, k) : null);
const locked = (r, j) => r.t.some(t => verdict(j, t[j]) === 'fit');
/* the order the options show in: fixed for each launch and P, so the right one isn't always in the same place */
const ord = j => ORDER(P.ps[j][1].length, P.name + '|' + P.ps[j][0]);

/* once it's over: one line per P with the right option, and a tap for the reasons */
function answers(r) {
  const last = r.t[r.t.length - 1] || [];
  return `<ul class="mx-ans">${P.ps.map(([pn, opts], j) => {
    const f = fitOf(j), got = last[j] === f, when = r.t.findIndex(t => t[j] === f);
    return `<li><button type="button" class="mx-a ${got ? 'ok' : 'bad'}" data-act="mxwhy" data-j="${j}" aria-haspopup="dialog" aria-label="${P_NAME[pn]}: ${esc(opts[f][0])}. ${got ? `You found it on try ${when + 1}.` : 'You missed it.'} Show why.">
      <span class="mx-al">${P_NAME[pn]}</span><b>${esc(opts[f][0])}</b>${got ? '' : `<small>You picked: ${esc(opts[last[j]] ? opts[last[j]][0] : 'nothing')}</small>`}<i class="mx-ai" aria-hidden="true">${ic('help', 18)}</i></button></li>`;
  }).join('')}</ul>`;
}
function grid(r, done) {
  if (done) return answers(r);
  return P.ps.map(([pn, opts], j) => {
    const lock = locked(r, j), pick = done ? (r.t.length ? r.t[r.t.length - 1][j] : -1) : r.cur[j];
    const chips = ord(j).map(k => {
      const [label] = opts[k], kv = known(r, j, k), on = pick === k, right = done && k === fitOf(j);
      const cls = ['mx-c', on ? 'on' : '', kv ? 'k-' + kv : '', right ? 'right' : ''].filter(Boolean).join(' ');
      const say = `${label}${kv ? `, ${VWORD[kv].toLowerCase()}` : ''}`;
      return `<button type="button" class="${cls}" data-act="mxpick" data-j="${j}" data-k="${k}" aria-pressed="${on}" aria-label="${esc(say)}"${done || lock ? ' disabled' : ''}>${kv ? `<i class="mx-v" aria-hidden="true">${kv === 'fit' ? ic('check', 14) : kv === 'part' ? '~' : ic('x', 13)}</i>` : ''}<span>${esc(label)}</span></button>`;
    }).join('');
    const head = done
      ? `<button type="button" class="mx-l linkish" data-act="mxwhy" data-j="${j}" aria-haspopup="dialog">${P_NAME[pn]}: why?</button>`
      : `<span class="mx-l">${P_NAME[pn]}${lock ? ` <b class="mx-lock">${ic('check', 14)}Locked in</b>` : ''}</span>`;
    return `<div class="mx-row${lock ? ' locked' : ''}" role="group" aria-label="${P_NAME[pn]}">${head}<div class="mx-cs">${chips}</div></div>`;
  }).join('');
}
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st !== 'play', left = TRIES - r.t.length;
  const set = r.cur.filter(k => k >= 0).length;
  const last = r.t[r.t.length - 1];
  const tally = last ? ['fit', 'part', 'miss'].map(v => [v, last.filter((k, j) => verdict(j, k) === v).length]).filter(x => x[1]).map(([v, n]) => `${n} ${VWORD[v].toLowerCase()}`).join(', ') : '';
  const bar = done
    ? XG.result(G, DAY, { stamp: r.st === 'won' ? (r.t.length === 1 ? 'First try!' : `Got it in ${r.t.length}`) : 'Not this time', bad: r.st !== 'won', fresh: o.fresh, marks: last ? rowMarks(last) : [], marksLabel: tally, line: r.st === 'won' ? 'Every P suits the customer. Tap one to see why.' : 'The right mix is above. Tap a P to see why.', reviewDesc: 'Why each option fits or misses, and the lesson behind this launch.' })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML([...r.t.map(() => 'w'), ...Array(left).fill('e')].slice(0, TRIES))}<small>${left} ${left === 1 ? 'try' : 'tries'} left</small></span><button type="button" class="btn" data-act="mxcheck" id="mxcheck"${set < 4 ? ' disabled' : ''}>Check ${ic('check', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-mix${done ? ' done' : ''}">
    <section class="mx-brief" aria-label="The launch">
      <div class="mx-top"><div><p class="mx-k">${XG.practice('mix', DAY) ? '<span class="xg-pr">Practice</span>' : ''}New launch</p><h1 tabindex="-1">${esc(P.name)}</h1><p class="mx-what">${esc(P.what)}</p></div>${XG.lvl(P.lvl)}</div>
      <p class="mx-tg"><b>Target customer:</b> ${esc(P.target)}</p>
    </section>
    ${r.t.length && !done ? `<p class="mx-fb" id="mxfb">Try ${r.t.length}: ${tally}.</p>` : ''}
    <div class="mx-grid">${grid(r, done)}</div>
    ${done && Store.set.review ? XG.reviewWrap('Why it works', P.ps.map(([pn, opts], j) => `<p><b>${P_NAME[pn]}: ${esc(opts[fitOf(j)][0])}.</b> ${esc(opts[fitOf(j)][2])}</p>`).join('') + `<p>${esc(P.lesson)}</p>`) : ''}
    <div class="xg-bar">${bar}</div>
  </div>`;
  document.body.classList.toggle('fit', !(done && Store.set.review));
}
function pick(j, k) {
  const r = rec();
  if (r.st !== 'play' || locked(r, j)) return;
  r.cur = r.cur.slice(); r.cur[j] = r.cur[j] === k ? -1 : k;
  XG.save('mix', DAY, r);
  const row = app.querySelectorAll('.mx-row')[j];
  row.querySelectorAll('.mx-c').forEach(b => { const on = r.cur[j] === +b.dataset.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  document.getElementById('mxcheck').disabled = r.cur.some(x => x < 0);
}
function check() {
  const r = rec();
  if (r.st !== 'play' || r.cur.some(x => x < 0)) return;
  if (r.t.some(t => t.every((k, j) => k === r.cur[j]))) { Shell.toast('You’ve tried that exact mix already.'); return; }
  r.t = [...r.t, r.cur.slice()];
  const all = r.cur.every((k, j) => verdict(j, k) === 'fit');
  if (all) r.st = 'won'; else if (r.t.length >= TRIES) r.st = 'lost';
  /* keep the fits for the next try, clear the rest */
  r.cur = r.cur.map((k, j) => (verdict(j, k) === 'fit' ? k : -1));
  XG.save('mix', DAY, r);
  render({ fresh: r.st !== 'play' });
  const fb = document.getElementById('mxfb');
  Shell.say(r.st === 'won' ? 'Every P fits. You found the mix.' : r.st === 'lost' ? 'Not this time. The right mix is shown.' : fb ? fb.textContent : '');
  const nb = app.querySelector(r.st === 'play' ? '.mx-c:not(:disabled)' : '[data-act=next]'); if (nb) nb.focus({ preventScroll: true });
}
function why(j, from) {
  const [pn, opts] = P.ps[j], r = rec(), mine = r.t.length ? r.t[r.t.length - 1][j] : -1;
  Shell.sheet(`<div class="xg-sheet mx-sheet"><h2 id="sheet-t">${P_NAME[pn]}</h2>
    <ul class="mx-why">${ord(j).map(k => [...opts[k], k]).map(([label, v, reason, k]) => `<li class="w-${v}"><b><i aria-hidden="true">${v === 'fit' ? ic('check', 14) : v === 'part' ? '~' : ic('x', 13)}</i>${esc(label)}</b><span><em>${VWORD[v]}${k === mine ? ', your pick' : ''}.</em> ${esc(reason)}</span></li>`).join('')}</ul>
    <button class="btn" type="button" data-act="close" data-first>Got it</button></div>`, { from, name: 'mxwhy' });
}
/* share: a row per try, a square per P (fit, close or miss), then the score and the launch */
const shareLines = r => [...r.t.map(t => XG.sqText(rowMarks(t))), `${r.st === 'won' ? r.t.length : 'X'}/${TRIES} · ${P.name}, level ${P.lvl}`];
function act(a, t) {
  if (a === 'mxpick') pick(+t.dataset.j, +t.dataset.k);
  else if (a === 'mxcheck') check();
  else if (a === 'mxwhy') why(+t.dataset.j, t);
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Mix result');
  else if (a === 'xhelp') XG.help(G, t);
  else if (a === 'xstats') XG.statsSheet(G, t);
}
function key(e) {
  if (e.key === 'Enter' && rec().st === 'play' && !(document.activeElement && document.activeElement.closest('button'))) { e.preventDefault(); check(); }
}
function mount(el, i) {
  app = el; DAY = i; P = pz(i);
  XG.head(G, i);
  render();
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (!Store.seen('mix')) XG.help(G, null, true);
}
function unmount() { document.body.classList.remove('fit'); app = null; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'mix');
  if (r && r.st !== 'play') {
    /* the day's share line: the first try's squares, one per P, and the score */
    const p = pz(i), sq = r.t[0].map((k, j) => V[p.ps[j][1][k][1]]);
    return { state: 'done', done: true, good: r.st === 'won', line: r.st === 'won' ? `Solved in ${r.t.length}` : 'Not this time', say: r.st === 'won' ? `solved in ${r.t.length}` : 'not solved', share: `The Mix ${XG.sqText(sq)} ${r.st === 'won' ? r.t.length : 'X'}/${TRIES}${r.a ? ' (practice)' : ''}` };
  }
  if (r && r.t && r.t.length) { const left = TRIES - r.t.length; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'try' : 'tries'} left`, say: `${left} tries left` }; }
  return { state: 'new', done: false, line: 'Marketing mix', say: 'marketing mix, not played' };
}
return { id: 'mix', name: 'The Mix', icon: U.ic('mix', 22), blurb: 'Set the 4 Ps for a new product launch.', mount, unmount, act, key, onSetting, status, _data: MIX };
})();
