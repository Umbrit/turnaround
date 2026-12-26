/* Turnaround: Rematch, part 2. Up to eight questions the player got wrong, back for one more go each week.
   A round opens on Monday, made from the days before it, and stays open until Sunday. Each question gets one go and the
   reason shows straight after. A right answer takes it off the list; a miss comes back in a later round.
   It's practice, so it never touches the Fund, streaks, stats, badges or a finished day. */
const Rematch = (() => {
const { esc, ic } = U;
const SIZE = 8;
const G = {
  id: 'rematch', name: 'Rematch', go: 'Start',
  intro: 'The questions that beat you are back for one more go.',
  rules: [
    ['replay', `Up to <b>${SIZE} questions</b> you got wrong, from any game. A new round opens every Monday.`],
    ['check', '<b>One go each.</b> The reason shows straight after.'],
    ['star', 'Get it right and it’s off the list. Miss it and it comes back.']
  ],
  helpNote: 'Rematch is practice: it doesn’t change your Fund or streak.'
};
const weekOf = i => Math.floor(i / 7), week = () => weekOf(Shell.today());

/* ---------- the mistakes ---------- */
/* Every question still to put right before week w starts. The latest go at each one is what counts, whether that was in
   its own game or in an earlier Rematch. Nothing extra is saved for this: it's all read from the games' own results. */
function owed(w) {
  const last = new Map(), note = (key, x) => { const o = last.get(key); if (!o || x.d >= o.d) last.set(key, x); };
  for (const [i, day] of Object.entries(Store.D.days)) {
    if (+i >= w * 7) continue;
    for (const id of Object.keys(REASK.GAMES)) if (day[id]) for (const [key, wt, was] of REASK.marks(id, day[id])) note(key, { d: +i, wt, was, day: +i });
  }
  for (const [k, r] of Object.entries(Store.D.rematch)) {
    if (+k < w) r.a.forEach(([v, ok, d], n) => { const [key, was, day] = r.q[n]; note(key, { d, wt: ok ? 0 : 3, was: REASK.GAMES[REASK.parse(key).id].keep ? was : v, day, again: true }); });
  }
  return [...last].filter(([, x]) => x.wt).map(([key, x]) => ({ key, ...REASK.parse(key), ...x }));
}
/* The round for week w: misses from earlier rounds first (four at most), then last week's mistakes, then older ones,
   the worst before the near misses, and shared out between the games. The same saves always give the same round. */
function choose(w) {
  const all = owed(w), left = ORDER(all.length, 'rematch' + w).map(k => all[k]), out = [];
  const base = x => [0, 10, 45, 60][x.wt] + (x.d >= (w - 1) * 7 ? 30 : Math.max(-10, 10 - (w - weekOf(x.d))));
  while (out.length < SIZE && left.length) {
    const again = out.filter(x => x.again).length;
    const score = x => {
      const same = out.filter(y => y.id === x.id);
      return base(x) + (x.again && again < 4 ? 60 : 0) - 14 * same.length - (same.some(y => y.at === x.at) ? 40 : 0) - (same.length >= (x.id === 'case' ? 2 : 3) ? 200 : 0);
    };
    const x = left.reduce((a, b) => (score(b) > score(a) ? b : a));
    left.splice(left.indexOf(x), 1);
    if (REASK.ask(x.key, x.was, w)) out.push(x);
  }
  return arrange(out, w).map(x => [x.key, x.was, x.day]);
}
/* a good running order: start with a quick one, mix sums with quick ones, no game twice in a row, and a case to finish */
function arrange(qs, w) {
  const heavy = x => !!REASK.GAMES[x.id].heavy;
  const cost = o => o.reduce((c, x, k) => c + (k ? (x.id === o[k - 1].id ? 10 : 0) + (heavy(x) && heavy(o[k - 1]) ? 3 : 0) : heavy(x) ? 4 : 0) + (x.id === 'case' && k < o.length - 1 ? 2 : 0), 0);
  let best = qs, low = cost(qs);
  for (let n = 0; n < 240 && low; n++) { const o = ORDER(qs.length, `run${w}/${n}`).map(k => qs[k]), c = cost(o); if (c < low) { low = c; best = o; } }
  /* two parts of one puzzle go in the order the game asks them, because the later one can show the earlier answer */
  const out = best.slice(), twin = (a, b) => a.id === b.id && a.at === b.at;
  out.forEach((x, k) => { for (let j = k + 1; j < out.length; j++) if (twin(out[k], out[j]) && out[k].part > out[j].part) [out[k], out[j]] = [out[j], out[k]]; });
  return out;
}
const round = w => Store.D.rematch[w] || { q: choose(w), a: [] };

/* ---------- the screen ---------- */
let app = null, W = 0, R = { q: [], a: [] }, at = 0, Q = null, ro = null;
const mine = () => R.a[at] || null;
const load = () => { Q = at < R.q.length ? REASK.ask(R.q[at][0], R.q[at][1], W) : null; };
const right = () => R.a.filter(x => x[1]).length;
const marks = () => R.q.map((x, k) => (!R.a[k] ? 'e' : R.a[k][1] ? 'y' : 'w'));
const nextRound = () => U.longDate(U.dateOf((W + 1) * 7));
const gameName = id => Shell.G[id].name, icon = id => `<span class="re-ic" aria-hidden="true">${Shell.G[id].icon || ic('brief', 22)}</span>`;
const source = (id, day) => `<p class="re-src">${icon(id)}<b>${esc(gameName(id))}</b><span>${esc(U.shortDate(U.dateOf(day)))}</span></p>`;
/* the reason, with every result kept on the same line as its equals sign */
const reason = (q, v) => q.why(v).replace(/ = /g, ' =\u00a0');
const card = (q, told) => (typeof q.card === 'function' ? q.card(told) : q.card);

function option(x, k, a) {
  const ok = a && x.v === Q.right, bad = a && !ok && x.v === a[0], keep = Q.kind === 'row' || Q.kind === 'firms';
  if (a && !ok && !bad && !keep) return '';
  const mark = ok ? `<i class="st-m" aria-hidden="true">${ic('check', 14)}</i>` : bad ? `<i class="st-m" aria-hidden="true">${ic('x', 13)}</i>` : '';
  const cls = `${Q.kind === 'firms' ? 'pk-r' : 'st-o'}${ok ? ' right' : bad ? ' wrong' : a ? ' dim' : ''}`;
  return `<button type="button" class="${cls}" data-act="reans" data-n="${k}"${a ? ' disabled' : ''} aria-label="${esc(U.plain(x.say || x.text))}${ok ? ' (the answer)' : bad ? ' (your answer)' : ''}">${mark}${a && x.done ? x.done : x.html}</button>`;
}
/* an answer inside a sentence: words get quote marks, numbers and paths don't */
const quote = t => (/^[\d(]|→/.test(t) ? esc(t) : `“${esc(t)}”`);
/* what they said last time, once it can't give anything away */
function lastTime(a, was) {
  if (Q.lastLine) return Q.lastLine;
  const said = was == null ? null : Q.last(was);
  return !said ? '' : !a[1] && a[0] === was ? `That’s what you ${Q.verb || 'said'} last time too.` : `Last time you ${Q.verb || 'said'} ${quote(said)}.`;
}
function question() {
  const [, was, day] = R.q[at], a = mine(), n = R.q.length, lastTold = a ? lastTime(a, was) : '';
  return `<div class="xg xg-re ${Q.cls}${a ? ' told' : ''}">
    <div class="re-main" id="remain">
      ${source(Q.id, day)}
      ${card(Q, !!a)}
      <div class="re-q" role="group" aria-labelledby="re-ask">
        <div class="re-askrow${Q.calc && !a ? ' sum' : ''}" id="reask"><p class="re-ask" id="re-ask">${Q.ask}</p></div>
        ${Q.sub ? `<p class="re-sub">${Q.sub}</p>` : ''}
        ${Q.top ? Q.top(!!a) : ''}
        <div class="re-os k-${Q.kind}">${Q.opts.map((x, k) => option(x, k, a)).join('')}</div>
        ${a ? `<div class="re-why ${a[1] ? 'ok' : 'bad'}" id="rewhy"><p><b>${a[1] ? 'Right.' : 'Not quite.'}</b> ${reason(Q, a[0])}</p>${lastTold ? `<p class="re-was">${lastTold}</p>` : ''}</div>` : ''}
      </div>
    </div>
    <div class="xg-bar"><div class="xg-play"><span class="xg-count">${XG.sqHTML(marks())}<small>Question ${at + 1} of ${n}</small></span><button type="button" class="btn" data-act="renext" id="renext"${a ? '' : ' disabled'}>${at === n - 1 ? 'Finish' : 'Next'} ${ic('right', 20)}</button></div></div>
  </div>`;
}
function summary() {
  const n = R.q.length, miss = n - right();
  if (!miss) return `${n === 1 ? 'Off the list' : 'All off the list'}. The next round opens on ${nextRound()}.`;
  return `${n === 1 ? 'It comes' : miss === n ? 'They come' : miss === 1 ? 'The one you missed comes' : `The ${miss} you missed come`} back from ${nextRound()}.`;
}
function results(o) {
  const n = R.q.length, ok = right(), nx = Shell.next(G.id);
  const stamp = n === 1 ? (ok ? 'Put right!' : 'Not this time') : ok < n ? `${ok} of ${n}` : n === 2 ? 'Both!' : `All ${n}!`;
  const rows = R.q.map(([key, was, day], k) => {
    const q = REASK.ask(key, was, W), good = R.a[k][1];
    if (!q) return '';
    return `<li><button type="button" class="re-row ${good ? 'ok' : 'bad'}" data-act="rewhy" data-n="${k}" aria-haspopup="dialog" aria-label="${esc(gameName(q.id))}. ${esc(q.title)}: ${esc(q.line || q.answer)}. ${good ? 'You got it right.' : 'You missed it.'} Show why.">${icon(q.id)}<span class="re-rt"><b>${esc(q.title)}</b><span>${esc(q.line || q.answer)}</span></span><i class="re-m" aria-hidden="true">${ic(good ? 'check' : 'x', good ? 16 : 14)}</i></button></li>`;
  }).join('');
  return `<div class="xg xg-re fin">
    <div class="re-main" id="remain">
      <h1 class="sr" tabindex="-1">Your Rematch</h1>
      <p class="re-tap">Tap a question to see why.</p>
      <ol class="re-list">${rows}</ol>
    </div>
    <div class="xg-bar"><div class="xg-res">
      <div class="xg-rh"><span class="stamp${ok * 2 < n ? ' bad' : ''}${o.fresh ? ' in' : ''}">${stamp}</span><p class="xg-line">${summary()}</p></div>
      <div class="xg-btns"><button class="btn alt" type="button" data-act="xcopy">${ic('share')}Share<span class="wide"> result</span></button><button class="btn" type="button" data-act="next" data-from="${G.id}">${esc(Shell.nextLabel(nx))} ${ic('right', 20)}</button></div>
    </div></div>
  </div>`;
}
/* nothing to put right this week: say when there will be */
function empty() {
  const soon = owed(W + 1).length;
  return `<div class="xg xg-re"><section class="re-none"><span class="re-big" aria-hidden="true">${ic('replay', 40)}</span><h1 tabindex="-1">Nothing to put right</h1>
    <p>Questions you get wrong come back here every Monday.${soon ? ` The next round opens on ${nextRound()}.` : ''}</p>
    <button class="btn" type="button" data-act="home">Back to today</button></section></div>`;
}
function render(o = {}) {
  if (!app) return;
  app.innerHTML = !R.q.length ? empty() : at < R.q.length ? question() : results(o);
  fit();
  if (ro) ro.disconnect();
  const m = document.getElementById('remain');
  if (m) { let first = true; ro = new ResizeObserver(() => { if (first) first = false; else fit(); }); ro.observe(m); }
}
/* One phone screen, whatever the question: if it comes out taller than the space, the text and gaps step down, then the
   background makes way for the question. Only very large text on a very small screen ends up scrolling. */
const STEPS = ['f1', 'f2', 'f3', 'f4'];
function fit() {
  const box = app && app.querySelector('.xg-re'), m = document.getElementById('remain'), draw = () => { if (Q && Q.draw && m) Q.draw(m, !!mine()); };
  document.body.classList.toggle('fit', !!m);
  if (!m) return;
  box.classList.remove(...STEPS);
  const over = () => m.scrollHeight > m.clientHeight + 1;
  for (const s of STEPS) { if (!over()) break; box.classList.add(s); }
  if (over()) document.body.classList.remove('fit');
  draw();
  /* sums get the calculator, its tab beside the question and out of the way of every number */
  if (Q && Q.calc && !mine()) { const r = document.getElementById('reask').getBoundingClientRect(); CALC.mount((r.top + r.height / 2) / innerHeight * 100, true); }
  else CALC.unmount();
}

/* ---------- playing ---------- */
function answer(k) {
  const x = Q && Q.opts[k];
  if (!x || mine()) return;
  const ok = x.v === Q.right;
  R.a.push([x.v, ok ? 1 : 0, Shell.today()]);
  Store.D.rematch[W] = R; Store.save();
  render();
  const why = document.getElementById('rewhy'), b = document.getElementById('renext');
  Shell.say(`${ok ? '' : `It’s ${(Q.opts.find(y => y.v === Q.right) || {}).text}. `}${why ? why.textContent : ''}`);
  if (b) b.focus({ preventScroll: true });
}
function next() {
  if (!mine()) return;
  at += 1; load();
  render({ fresh: at === R.q.length });
  window.scrollTo(0, 0);
  const b = app.querySelector(Q ? 'h1' : '[data-act=next]'); if (b) b.focus({ preventScroll: true });
  Shell.say(Q ? `Question ${at + 1} of ${R.q.length}. ${app.querySelector('.re-ask').textContent}` : `${right()} of ${R.q.length} right. ${summary()}`);
}
function whySheet(k, from) {
  const [key, was, day] = R.q[k], q = REASK.ask(key, was, W), [v, ok] = R.a[k], said = (q.opts.find(x => x.v === v) || {}).text;
  Shell.sheet(`<div class="xg-sheet re-sheet"><h2 id="sheet-t">${esc(q.title)}</h2><p class="small">${esc(gameName(q.id))}, ${esc(U.longDate(U.dateOf(day)))}</p>
    <p>${esc(U.plain(q.brief))}</p>
    <p class="sw-ans ${ok ? 'ok' : 'bad'}">${ic(ok ? 'check' : 'x', 20)}<span>${ok || !said ? `<b>${esc(q.answer)}</b>` : `You ${q.verb || 'said'} ${quote(said)}. It’s <b>${esc(q.answer.replace(/\.$/, ''))}</b>.`}</span></p>
    <div class="re-why"><p>${reason(q, ok || !said ? q.right : v)}</p></div>
    ${q.more ? `<p class="re-more">${esc(q.more)}</p>` : ''}
    <button class="btn" type="button" data-act="close" data-first>Got it</button></div>`, { from, name: 'rewhy' });
  /* a long one steps down on a small phone too: smaller text, then without the lesson, then the smallest text */
  const box = document.querySelector('#sheet .in');
  for (const s of ['s1', 's2', 's3']) { if (box.scrollHeight <= box.clientHeight + 1) break; box.querySelector('.re-sheet').classList.add(s); }
}
const shareText = () => U.plain([`Turnaround: ${G.name} · ${U.shortDate(U.dateOf(Shell.today()))}`, `${XG.sqText(marks())} ${right()}/${R.q.length}`, right() ? `${right()} ${right() === 1 ? 'mistake' : 'mistakes'} put right` : 'They’ll be back'].join('\n'));
function act(a, t) {
  if (a === 'reans') answer(+t.dataset.n);
  else if (a === 'renext') next();
  else if (a === 'rewhy') whySheet(+t.dataset.n, t);
  else if (a === 'refacts') Shell.sheet(`<div class="xg-sheet re-sheet"><h2 id="sheet-t">Key facts</h2>${Q.facts}<button class="btn" type="button" data-act="close" data-first>Got it</button></div>`, { from: t, name: 'refacts' });
  else if (a === 'xcopy') Shell.copyText(shareText(), t, 'Your Rematch result');
  else if (a === 'xhelp') XG.help(G, t);
}
/* number keys pick an option; Enter moves on */
function key(e) {
  if (!Q || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-4]$/.test(e.key) && !mine()) { e.preventDefault(); answer(+e.key - 1); }
  else if (e.key === 'Enter' && mine() && !(document.activeElement && document.activeElement.closest('button:not(#renext)'))) { e.preventDefault(); next(); }
}
function mount(el) {
  app = el; W = week(); R = round(W);
  /* a question whose puzzle has gone since the round began is dropped */
  R.q = R.q.filter(([key, was], k) => k < R.a.length || REASK.ask(key, was, W));
  at = R.a.length; load();
  Shell.head({ title: G.name, tools: [['xhelp', 'help', `How to play ${G.name}`, 'aria-haspopup="dialog"']] });
  render();
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (R.q.length && !Store.seen(G.id)) XG.help(G, null, true);
  if (document.fonts && document.fonts.status === 'loading') document.fonts.ready.then(() => { if (app === el) fit(); });
}
function unmount() { CALC.unmount(); if (ro) ro.disconnect(); ro = null; document.body.classList.remove('fit'); app = null; Q = null; }
function onSetting(k) { if (k === 'test' && app) { const el = app; unmount(); mount(el); } }
/* for tests: put any question on the screen */
const show = (key, was = null) => { R = { q: [[key, was, 0]], a: [] }; at = 0; load(); render(); return Q; };
/* for the Today screen: this week's round in a few words, or null when there's nothing to put right */
function status() {
  const r = round(week()), n = r.q.length, d = r.a.length, ok = r.a.filter(x => x[1]).length;
  if (!n) return null;
  if (d >= n) return { state: 'done', done: true, good: true, n, line: `${ok} of ${n} right`, say: `finished, ${ok} of ${n} right` };
  if (d) return { state: 'play', done: false, n, line: `${d} of ${n} done`, say: `${d} of ${n} done` };
  return { state: 'new', done: false, n, line: `${n} to put right`, say: `${n} ${n === 1 ? 'question' : 'questions'} you got wrong, back for one more go` };
}
return { id: G.id, name: G.name, icon: ic('replay', 22), mount, unmount, act, key, onSetting, status, _owed: owed, _choose: choose, _show: show };
})();
