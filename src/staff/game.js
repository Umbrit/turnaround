/* Turnaround: Staffroom. Three people at work say what's on their mind. For each, two questions: the idea behind it
   (a theory, a leadership style, a way to pay, a need, a way to design a job, training, a contract or a word for how
   the firm is organised), then what should happen next. One go at each; the reason shows straight after every
   answer. Six answers make the day's score, and 4 or more keeps the streak going. */
const StaffGame = (() => {
const { esc, ic } = U;
const PASS = 4;
let app = null, DAY = 0, P = STAFF[0];
const pz = i => STAFF[((i % STAFF.length) + STAFF.length) % STAFF.length];
const Qp = (p, s) => { const r = p.rounds[s >> 1]; return s % 2 ? r.q2 : r.q1; };
const scoreOf = (p, r) => r.ans.filter((x, s) => x === Qp(p, s).a).length;
const G = {
  id: 'staff', name: 'Staffroom', go: 'Meet the staff', noun: 'staffroom',
  intro: 'Three people at work tell you what’s on their mind. Spot the idea behind it, then pick the best thing to do.',
  rules: [
    ['chat', 'Read what each person says. There are <b>three people</b>, with <b>two questions</b> each.'],
    ['target', 'First: which idea is behind it? A theory, a leadership style, a way to pay, a kind of training and more.'],
    ['check', 'Then: what should happen next? You get <b>one go</b> at each question.'],
    ['help', 'The reason shows after every answer, so you learn as you play.'],
    ['flame', 'Get <b>4 or more</b> right to keep your streak. New people every day: gentle on Monday, hardest on Saturday.']
  ],
  out: (r, i) => { if (r.st !== 'done') return null; const n = scoreOf(pz(i), r); return { win: n >= PASS, b: Math.min(4, 6 - n) }; },
  bars: [['6'], ['5'], ['4'], ['3'], ['0–2', '0 to 2']],
  barsTitle: 'Right answers',
  winWord: 'Passed',
  streakRule: 'Your streak counts days in a row with 4 or more right.'
};
const COLS = ['#2448ff', '#ff7a1a', '#14a06f'];
const rec = () => Store.peek(DAY, 'staff') || { ans: [-1, -1, -1, -1, -1, -1], at: 0, st: 'play' };
const Q = s => Qp(P, s);
const marksOf = (p, r) => r.ans.map((x, s) => (x < 0 ? 'e' : x === Qp(p, s).a ? 'y' : 'w'));
const marks = r => marksOf(P, r);
const score = r => scoreOf(P, r);
const initial = n => n.replace(/^(Mrs|Mr|Ms|Dr)\s+/, '').charAt(0);
/* the order options show in. Ideas come in their kind's fixed order (data.js sorts them), so players learn where to
   look; moves come in a fixed shuffle, so the best one isn't always in the same place */
const ord = s => { const all = [...Array(Q(s).opts.length).keys()]; return s % 2 ? ORDER(all.length, P.rounds[s >> 1].who + '|then') : all; };

function person(k, small) {
  const p = P.rounds[k];
  return `<div class="st-who${small ? ' sm' : ''}"><span class="st-av" style="--c:${COLS[k % 3]}" aria-hidden="true">${esc(initial(p.who))}</span><span><b>${esc(p.who)}</b><small>${esc(p.role)}</small></span></div>`;
}
function stepView(r) {
  const s = r.at, k = s >> 1, q = Q(s), mine = r.ans[s], answered = mine >= 0, two = s % 2 === 1;
  const opts = ord(s).map(j => {
    const [name, gloss] = q.opts[j];
    const cls = ['st-o', answered && j === q.a ? 'right' : '', answered && j === mine && j !== q.a ? 'wrong' : '', answered && j !== q.a && j !== mine ? 'dim' : ''].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-act="stpick" data-j="${j}"${answered ? ' disabled' : ''}>${answered && j === q.a ? `<i class="st-m" aria-hidden="true">${ic('check', 14)}</i>` : answered && j === mine ? `<i class="st-m" aria-hidden="true">${ic('x', 13)}</i>` : ''}<b>${esc(name)}</b>${gloss ? `<small>${esc(gloss)}</small>` : ''}${answered && j === q.a ? '<span class="sr"> (the answer)</span>' : ''}</button>`;
  }).join('');
  return `<section class="st-card" aria-label="${esc(P.rounds[k].who)}">
      ${person(k)}
      <blockquote class="st-say">${esc(P.rounds[k].say)}</blockquote>
    </section>
    <div class="st-q" role="group" aria-labelledby="st-ask">
      <p class="st-ask" id="st-ask"><span class="st-n">${two ? 'Then' : 'First'}</span>${esc(q.ask)}</p>
      <div class="st-os${q.opts[0][1] ? ' grid' : ''}">${opts}</div>
      ${answered ? `<p class="st-why ${mine === q.a ? 'ok' : 'bad'}" id="stwhy"><b>${mine === q.a ? 'Right.' : 'Not quite.'}</b> ${esc(q.why)}</p>` : ''}
    </div>`;
}
function doneView(r) {
  return `<ul class="st-sum">${P.rounds.map((p, k) => {
    const a = r.ans[2 * k], b = r.ans[2 * k + 1], q1 = p.q1, q2 = p.q2;
    const pill = (ok, text) => `<span class="st-p ${ok ? 'ok' : 'bad'}">${ok ? ic('check', 13) : ic('x', 12)}${esc(text)}</span>`;
    return `<li><button type="button" class="st-row" data-act="stwhyk" data-k="${k}" aria-haspopup="dialog" aria-label="${esc(p.who)}: ${esc(q1.opts[q1.a][0])}, ${a === q1.a ? 'right' : 'wrong'}. Best move: ${esc(q2.opts[q2.a][0])}, ${b === q2.a ? 'right' : 'wrong'}. Show why.">${person(k, true)}<span class="st-ps">${pill(a === q1.a, q1.opts[q1.a][0])}${pill(b === q2.a, 'Best move')}</span><i class="st-go" aria-hidden="true">${ic('help', 18)}</i></button></li>`;
  }).join('')}</ul>`;
}
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st === 'done', n = score(r);
  const answered = !done && r.ans[r.at] >= 0, last = r.at === 5;
  const bar = done
    ? XG.result(G, DAY, { stamp: n === 6 ? 'All six!' : `${n} of 6`, bad: n < PASS, fresh: o.fresh, marks: marks(r), marksLabel: `${n} of 6 right`, line: n === 6 ? 'You read the staffroom perfectly.' : n >= PASS ? 'You read the staffroom well. Tap a person for the reasons.' : 'Tap a person to see the reasons again.', reviewDesc: 'Every question, with its answer and the reason.' })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML(marks(r))}<small>Question ${r.at + 1} of 6</small></span><button type="button" class="btn" data-act="stnext" id="stnext"${answered ? '' : ' disabled'}>${last ? 'Finish' : r.at % 2 ? 'Next person' : 'Next question'} ${ic('right', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-staff${done ? ' done' : ''}">
    <p class="st-k">${XG.practice('staff', DAY) ? '<span class="xg-pr">Practice</span>' : ''}${done ? 'How you did' : `Person ${(r.at >> 1) + 1} of 3`}${XG.lvl(P.lvl)}</p>
    <h1 class="sr" tabindex="-1">Staffroom</h1>
    ${done ? doneView(r) : stepView(r)}
    ${done && Store.set.review ? XG.reviewWrap('The reasons', P.rounds.map(p => `<p><b>${esc(p.who)}:</b> ${esc(p.q1.opts[p.q1.a][0])}. ${esc(p.q1.why)} <b>${esc(p.q2.opts[p.q2.a][0])}.</b> ${esc(p.q2.why)}</p>`).join('')) : ''}
    <div class="xg-bar">${bar}</div>
  </div>`;
  document.body.classList.toggle('fit', !(done && Store.set.review));
}
function pickOpt(j) {
  const r = rec();
  if (r.st === 'done' || r.ans[r.at] >= 0) return;
  r.ans = r.ans.slice(); r.ans[r.at] = j;
  XG.save('staff', DAY, r);
  render();
  const q = Q(r.at);
  Shell.say(`${j === q.a ? 'Right.' : `Not quite. It’s ${q.opts[q.a][0]}.`} ${q.why}`);
  const b = document.getElementById('stnext'); if (b) b.focus({ preventScroll: true });
}
function next() {
  const r = rec();
  if (r.st === 'done' || r.ans[r.at] < 0) return;
  if (r.at === 5) r.st = 'done'; else r.at += 1;
  XG.save('staff', DAY, r);
  render({ fresh: r.st === 'done' });
  if (r.st === 'done') { Shell.say(`${score(r)} of 6 right.`); const b = app.querySelector('[data-act=next]'); if (b) b.focus({ preventScroll: true }); }
  else { const b = app.querySelector('.st-o'); if (b) b.focus({ preventScroll: true }); Shell.say(`${r.at % 2 ? '' : P.rounds[r.at >> 1].who + ' says: ' + P.rounds[r.at >> 1].say + ' '}${Q(r.at).ask}`); }
}
function whyK(k, from) {
  const p = P.rounds[k], r = rec();
  const part = (q, x) => `<p class="sw-ans ${x === q.a ? 'ok' : 'bad'}">${x === q.a ? ic('check', 20) : ic('x', 20)}${esc(q.ask)} <b>${esc(q.opts[q.a][0])}</b></p><p>${esc(q.why)}${x !== q.a && x >= 0 ? ` You said: ${esc(q.opts[x][0])}.` : ''}</p>`;
  Shell.sheet(`<div class="xg-sheet"><h2 id="sheet-t">${esc(p.who)}</h2><p class="small">${esc(p.role)}</p><blockquote class="st-say in">${esc(p.say)}</blockquote>${part(p.q1, r.ans[2 * k])}${part(p.q2, r.ans[2 * k + 1])}<button class="btn" type="button" data-act="close" data-first>Got it</button></div>`, { from, name: 'stwhy' });
}
/* share: two squares per person, then the score and the level */
const sqLine = m => `${XG.sqText(m.slice(0, 2))} ${XG.sqText(m.slice(2, 4))} ${XG.sqText(m.slice(4))}`;
const shareLines = r => [sqLine(marks(r)), `${score(r)}/6 · level ${P.lvl}`];
function act(a, t) {
  if (a === 'stpick') pickOpt(+t.dataset.j);
  else if (a === 'stnext') next();
  else if (a === 'stwhyk') whyK(+t.dataset.k, t);
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Staffroom result');
  else if (a === 'xhelp') XG.help(G, t);
  else if (a === 'xstats') XG.statsSheet(G, t);
}
function key(e) {
  const r = rec();
  if (r.st === 'done' || e.ctrlKey || e.metaKey || e.altKey) return;
  /* number keys pick an option; Enter moves on once answered */
  const n = +e.key;
  if (n >= 1 && n <= Q(r.at).opts.length && r.ans[r.at] < 0) { e.preventDefault(); pickOpt(ord(r.at)[n - 1]); }
  else if (e.key === 'Enter' && r.ans[r.at] >= 0 && !(document.activeElement && document.activeElement.closest('button:not(#stnext)'))) { e.preventDefault(); next(); }
}
function mount(el, i) {
  app = el; DAY = i; P = pz(i);
  XG.head(G, i);
  render();
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (!Store.seen('staff')) XG.help(G, null, true);
}
function unmount() { document.body.classList.remove('fit'); app = null; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'staff'), p = pz(i);
  if (r && r.st === 'done') { const n = scoreOf(p, r); return { state: 'done', done: true, good: n >= PASS, line: `${n} of 6 right`, say: `${n} of 6 right`, share: `Staffroom ${sqLine(marksOf(p, r))} ${n}/6${r.a ? ' (practice)' : ''}` }; }
  if (r && r.ans && r.ans.some(x => x >= 0)) return { state: 'play', done: false, line: `Question ${r.at + 1} of 6`, say: `on question ${r.at + 1} of 6` };
  return { state: 'new', done: false, line: 'People at work', say: 'people at work, not played' };
}
return { id: 'staff', name: 'Staffroom', icon: U.ic('chat', 22), blurb: 'Spot what drives three people at work, then pick what to do.', mount, unmount, act, key, onSetting, status, _data: STAFF };
})();
