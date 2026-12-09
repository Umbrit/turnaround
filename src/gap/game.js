/* Turnaround: Cash Gap. A four-month cash flow forecast for a made-up firm, with three blanks.
   Tap a blank and type its number on the keypad. Three checks: right answers lock in, and each wrong one
   gets the rule for its row, then the numbers. At the end the table shows where the cash runs short. */
const GapGame = (() => {
const { esc, ic } = U;
const C = GAPCALC;
const G = {
  id: 'gap', name: 'Cash Gap', go: 'See the forecast',
  intro: 'A cash flow forecast shows the money a firm expects to come in and go out each month, and where it could run short. Fill in the three blanks.',
  rules: [
    ['grid', 'Tap a blank, then type its number on the keypad.'],
    ['check', 'Fill all three, then check. You get <b>three checks</b>, and right answers lock in.'],
    ['help', 'Miss one and you’ll see the rule for that row. Miss it again and you’ll see the numbers too.'],
    ['bars', '<b>Net cash flow</b> = cash in − cash out. <b>Closing balance</b> = opening balance + net cash flow, and it becomes next month’s opening balance.'],
    ['minus', 'Brackets mean a negative number: (500) is £500 short. Tap <b>(−)</b> to make yours negative.']
  ]
};
const TRIES = 3;
let app = null, DAY = 0, P = GAP[0], T = null, ANS = [], sel = 0;
const pz = i => GAP[((i % GAP.length) + GAP.length) % GAP.length];
const fresh = () => ({ v: ['', '', ''], ok: [0, 0, 0], miss: [0, 0, 0], last: ['', '', ''], n: 0, st: 'play' });
const rec = () => Store.peek(DAY, 'gap') || fresh();
/* an entry is a string of digits, with a leading "-" when it's negative */
const digits = s => (s || '').replace('-', '');
const val = s => (digits(s) ? (s[0] === '-' ? -1 : 1) * Number(digits(s)) : null);
const n0 = v => Math.abs(v).toLocaleString('en-GB');
/* forecast style: negatives in brackets */
const fmt = v => (v < 0 ? `(${n0(v)})` : n0(v));
/* maths style, for the working: a real minus sign */
const sgn = v => (v < 0 ? '−' : '') + n0(v);
const said = v => (v < 0 ? 'minus ' : '') + n0(v);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const nameOf = k => C.cellName(P, P.blanks[k]);
const filled = r => [0, 1, 2].every(k => r.ok[k] || digits(r.v[k]));
const openBlanks = r => [0, 1, 2].filter(k => !r.ok[k]);
/* squares: right on the first check, right later, or never */
const marks = r => r.ok.map(x => (x === 1 ? 'y' : x ? 'o' : 'w'));

function shown(s) {
  const d = digits(s), neg = (s || '')[0] === '-';
  if (!d) return `<span class="ph">${neg ? '(−)' : '?'}</span>`;
  const n = Number(d).toLocaleString('en-GB');
  return neg ? `(${n})` : n;
}
function blank(k, r, done) {
  const okAt = r.ok[k], v = r.v[k], a = ANS[k], nm = esc(cap(nameOf(k)));
  if (done) {
    return `<button type="button" class="gp-b ${okAt ? 'ok' : 'bad'}${fmt(a).length >= 7 ? ' long' : ''}" data-act="gpwhy" data-k="${k}" aria-haspopup="dialog" aria-label="${nm}: ${said(a)}. ${okAt ? 'You got it.' : 'You missed it.'} Show the working.">${fmt(a)}</button>`;
  }
  if (okAt) return `<span class="gp-b ok${fmt(a).length >= 7 ? ' long' : ''}" role="img" aria-label="${nm}: ${said(a)}, right">${fmt(a)}</span>`;
  const wrong = r.miss[k] && v === r.last[k];
  const long = digits(v).length + (v[0] === '-' ? 2 : 0) + (digits(v).length > 3 ? 1 : 0) >= 7;
  return `<button type="button" class="gp-b${k === sel ? ' sel' : ''}${wrong ? ' bad' : ''}${v[0] === '-' ? ' neg' : ''}${long ? ' long' : ''}" data-act="gpsel" data-k="${k}" id="gpb${k}"${k === sel ? ' aria-current="true"' : ''} aria-label="${nm}, blank${digits(v) ? `: ${said(val(v))}` : ''}${wrong ? ', not right yet' : ''}">${shown(v)}</button>`;
}
function grid(r, done) {
  const lo = C.lowest(P, T);
  const head = `<thead><tr><th scope="col" class="gp-cur"><span class="sr">Figures in </span>£</th>${P.months.map(m => `<th scope="col" aria-label="${C.MONTHS[m]}">${m}</th>`).join('')}</tr></thead>`;
  const body = C.rows(P).map(({ r: row, label, kind }) => {
    const hasB = P.blanks.some(b => b[0] === row);
    const cells = P.months.map((_, m) => {
      const k = P.blanks.findIndex(b => b[0] === row && b[1] === m);
      if (k >= 0) return `<td class="bk">${blank(k, r, done)}</td>`;
      const v = T[row][m], low = done && row === 'close' && m === lo.m && lo.v < 0;
      return `<td class="${v < 0 ? 'neg' : ''}${!v && kind === 'item' ? ' z' : ''}${low ? ' low' : ''}">${fmt(v)}</td>`;
    }).join('');
    return `<tr class="${kind}${hasB ? ' hb' : ''}"><th scope="row">${esc(label)}</th>${cells}</tr>`;
  }).join('');
  return `<table class="gp-t">${head}<tbody>${body}</tbody></table>`;
}
/* the hint for a blank you got wrong: the rule for its row, then the numbers */
function hint(k, r) {
  const rt = C.route(P, k, r.ok.map(Boolean)), a = ANS[k], v = val(r.last[k]);
  const out = [];
  if (v !== null && v === -a) out.push(`<b>So close: right number, wrong sign.</b> ${a < 0 ? 'It’s negative, so it goes in brackets: tap (−).' : 'It isn’t negative, so it needs no brackets.'}`);
  else out.push(`<b>${esc(cap(nameOf(k)))} isn’t ${v === null ? 'that' : fmt(v)}.</b>`);
  out.push(`${esc(C.words(P, k, rt))}.`);
  if (rt.wait.length) out.push(`It needs the ${esc(C.cellName(P, rt.wait[0]))} first.`);
  else if (r.miss[k] >= 2) out.push(`Here that’s <span class="gp-sum">${C.sums(P, k, rt)}</span>.`);
  return out.join(' ');
}
/* the full working for a blank, for the sheet and the review */
function working(k) {
  const rt = C.route(P, k, [1, 1, 1]), a = ANS[k];
  return `<p class="gp-wk"><b>${esc(cap(nameOf(k)))}</b><br>${esc(C.words(P, k, rt))}<br>= ${C.sums(P, k, rt)} = <b>${sgn(a)}</b>${a < 0 ? `, written <b>${fmt(a)}</b>` : ''}</p>`;
}
function gapLine() {
  const lo = C.lowest(P, T);
  return lo.v < 0 ? `Its lowest balance is <b>${fmt(lo.v)}</b>, in ${C.MONTHS[P.months[lo.m]]}: it needs at least £${n0(lo.v)} more cash, or an overdraft, to get through.` : 'It never runs below zero.';
}
const pad = () => `<div class="gp-pad" role="group" aria-label="Keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '00', 'neg', 'del', 'next'].map(k => {
  if (k === 'neg') return '<button type="button" class="gp-k gp-neg" data-act="gpkey" data-k="neg" aria-label="Negative, in brackets">(−)</button>';
  if (k === 'del') return `<button type="button" class="gp-k" data-act="gpkey" data-k="del" aria-label="Delete">${ic('del', 24)}</button>`;
  if (k === 'next') return `<button type="button" class="gp-k" data-act="gpkey" data-k="next" aria-label="Next blank">${ic('right', 22)}</button>`;
  return `<button type="button" class="gp-k" data-act="gpkey" data-k="${k}">${k}</button>`;
}).join('')}</div>`;
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st !== 'play', left = TRIES - r.n;
  if (!done && r.ok[sel]) sel = openBlanks(r)[0] ?? 0;
  const solved = r.ok.filter(Boolean).length;
  const showHint = !done && r.miss[sel] > 0 && !r.ok[sel];
  const bar = done
    ? XG.result(G, DAY, { stamp: r.st === 'won' ? (r.n === 1 ? 'First check!' : `Got it in ${r.n}`) : 'Not this time', bad: r.st !== 'won', fresh: o.fresh, marks: marks(r), marksLabel: `${solved} of 3 blanks right`, line: P.line, reviewDesc: 'The working for every blank, and how the firm could close its gap.' })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML(r.ok.map(x => (x ? 'y' : 'e')), `${solved} of 3 blanks right`)}<small id="gpleft">${left} ${left === 1 ? 'check' : 'checks'} left</small></span><button type="button" class="btn" data-act="gpcheck" id="gpcheck"${filled(r) ? '' : ' disabled'}>Check ${ic('check', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-gap${done ? ' done' : ''}${showHint ? ' hinted' : ''}">
    <section class="gp-card" aria-label="Cash flow forecast">
      <div class="gp-top"><div><h1 tabindex="-1">${esc(P.firm)}</h1><p class="gp-note"><b>${esc(P.what)}.</b> ${esc(P.note)}</p></div><span class="xlvl" role="img" aria-label="Level ${P.lvl} of 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= P.lvl ? 'f' : ''}"></i>`).join('')}</span></div>
      ${grid(r, done)}
    </section>
    ${done ? '<p class="gp-tap">Tap a blank to see the working.</p>' : `<p class="gp-fb" id="gpfb"${showHint ? '' : ' hidden'}>${showHint ? hint(sel, r) : ''}</p>`}
    ${done && Store.set.review ? XG.reviewWrap('The working', [0, 1, 2].map(working).join('') + `<p>${gapLine()}</p><p>${esc(P.lesson)}</p>`) : ''}
    ${done ? '' : pad()}
    <div class="xg-bar">${bar}</div>
  </div>`;
  document.body.classList.toggle('fit', !(done && Store.set.review));
}
/* light touch while typing: redraw one blank, the hint and the Check button */
function paint(k) {
  const r = rec(), b = document.getElementById('gpb' + k);
  if (b) b.outerHTML = blank(k, r, false);
  const ck = document.getElementById('gpcheck'); if (ck) ck.disabled = !filled(r);
}
function select(k, quiet) {
  const r = rec();
  if (r.st !== 'play' || r.ok[k]) return;
  const was = sel; sel = k;
  paint(was); paint(k);
  const fb = document.getElementById('gpfb'), show = r.miss[k] > 0;
  if (fb) { fb.hidden = !show; fb.innerHTML = show ? hint(k, r) : ''; }
  app.querySelector('.xg-gap').classList.toggle('hinted', show);
  if (!quiet) Shell.say(`${cap(nameOf(k))}. ${digits(r.v[k]) ? said(val(r.v[k])) : 'Empty'}.${show ? ' ' + document.getElementById('gpfb').textContent : ''}`);
}
function move(d) {
  const o = openBlanks(rec());
  if (!o.length) return;
  const i = o.indexOf(sel);
  select(o[((i < 0 ? 0 : i + d) % o.length + o.length) % o.length]);
}
function press(key) {
  const r = rec();
  if (r.st !== 'play') return;
  if (key === 'next') { move(1); return; }
  if (r.ok[sel]) { sel = openBlanks(r)[0]; if (sel === undefined) return; }
  const s = r.v[sel] || '';
  let neg = s[0] === '-', d = digits(s);
  if (key === 'neg') neg = !neg;
  else if (key === 'del') { if (d) d = d.slice(0, -1); else neg = false; }
  else {
    if (d.length >= 7) { U.shake(document.getElementById('gpb' + sel)); return; }
    d = (d === '0' ? '' : d) + key;
    if (/^0+$/.test(d)) d = '0';
  }
  r.v = r.v.slice(); r.v[sel] = (neg ? '-' : '') + d;
  XG.save('gap', DAY, r);
  paint(sel);
}
function check() {
  const r = rec();
  if (r.st !== 'play') return;
  const open = openBlanks(r), empty = open.find(k => !digits(r.v[k]));
  if (empty !== undefined) { select(empty, true); Shell.toast('Fill in all three blanks first.'); return; }
  if (r.n && open.every(k => r.v[k] === r.last[k])) { Shell.toast('Change an answer before you check again.'); U.shake(document.getElementById('gpb' + sel)); return; }
  r.n += 1; r.ok = r.ok.slice(); r.miss = r.miss.slice(); r.last = r.last.slice();
  for (const k of open) {
    if (val(r.v[k]) === ANS[k]) r.ok[k] = r.n;
    else { r.miss[k] += 1; r.last[k] = r.v[k]; }
  }
  if (r.ok.every(Boolean)) r.st = 'won'; else if (r.n >= TRIES) r.st = 'lost';
  XG.save('gap', DAY, r);
  const wrong = openBlanks(r);
  if (r.st === 'play' && !wrong.includes(sel)) sel = wrong[0];
  render({ fresh: r.st !== 'play' });
  if (r.st === 'won') Shell.say(`All three right. ${U.plain(P.line)}`);
  else if (r.st === 'lost') Shell.toast('Not this time. The answers are in the table: tap one to see the working.');
  else {
    const right = 3 - wrong.length;
    Shell.say(`${right} of 3 right. ${wrong.length === 1 ? 'One to fix' : `${wrong.length} to fix`}. ${document.getElementById('gpfb').textContent}`);
    U.shake(document.getElementById('gpb' + sel));
  }
  const nb = app.querySelector(r.st === 'play' ? '#gpb' + sel : '[data-act=next]');
  if (nb) nb.focus({ preventScroll: true });
}
const shareLines = r => [`${XG.sqText(marks(r))} ${r.st === 'won' ? r.n : 'X'}/${TRIES}`, P.topic];
function act(a, t) {
  if (a === 'gpkey') press(t.dataset.k);
  else if (a === 'gpsel') select(+t.dataset.k);
  else if (a === 'gpcheck') check();
  else if (a === 'gpwhy') {
    const k = +t.dataset.k, r = rec();
    Shell.sheet(`<div class="xg-sheet gp-sheet"><h2 id="sheet-t">The working</h2>
      ${r.ok[k] ? `<p class="sw-ans ok">${ic('check', 20)}You got it${r.ok[k] > 1 ? ` on check ${r.ok[k]}` : ' first time'}.</p>` : `<p class="sw-ans bad">${ic('x', 20)}You said ${r.last[k] ? `<b>${fmt(val(r.last[k]))}</b>` : 'nothing'}.</p>`}
      ${working(k)}
      <button class="btn" type="button" data-act="close" data-first>Got it</button></div>`, { from: t, name: 'gpwhy' });
  }
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Cash Gap result');
  else if (a === 'xhelp') XG.help(G, t);
}
function key(e) {
  if (!app || e.ctrlKey || e.metaKey || e.altKey) return;
  if (rec().st !== 'play') return;
  const t = document.activeElement;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
  if (/^[0-9]$/.test(e.key)) { e.preventDefault(); press(e.key); }
  else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); press('del'); }
  else if (e.key === '-' || e.key === '(' || e.key === ')') { e.preventDefault(); press('neg'); }
  else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(1); }
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
  else if (e.key === 'Enter') {
    if (t && t.classList && t.classList.contains('gp-k')) return; /* Enter on a key presses that key */
    e.preventDefault();
    if (filled(rec())) check(); else move(1);
  }
}
function mount(el, i) {
  app = el; DAY = i; P = pz(i); T = C.table(P); ANS = P.blanks.map(([r, m]) => T[r][m]);
  sel = openBlanks(rec())[0] ?? 0;
  XG.head(G, i);
  render();
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (!Store.seen('gap')) XG.help(G, null, true);
}
function unmount() { document.body.classList.remove('fit'); app = null; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'gap');
  if (r && r.st !== 'play') {
    const won = r.st === 'won';
    return { state: 'done', done: true, good: won, line: won ? `Solved in ${r.n}` : 'Not this time', say: won ? `solved in ${r.n} ${r.n === 1 ? 'check' : 'checks'}` : 'not solved', share: `Cash Gap ${XG.sqText(marks(r))} ${won ? r.n : 'X'}/${TRIES}${r.a ? ' (practice)' : ''}` };
  }
  if (r && r.n) { const left = TRIES - r.n; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'check' : 'checks'} left`, say: `${left} checks left` }; }
  if (r && r.v && r.v.some(digits)) return { state: 'play', done: false, line: 'Filling in', say: 'started' };
  return { state: 'new', done: false, line: 'Fill 3 blanks', say: 'three blanks to fill, not played' };
}
return { id: 'gap', name: 'Cash Gap', icon: U.ic('grid', 22), mount, unmount, act, key, onSetting, status, _data: GAP, _answers: p => { const t = C.table(p); return p.blanks.map(([r, m]) => t[r][m]); } };
})();
