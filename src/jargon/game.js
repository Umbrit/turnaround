/* Turnaround: Jargon inside the app. Name the business term from its definition in four tries.
   Each miss shows a letter; after two misses a worked example unfolds. One record per day in the shared save. */
const JargonGame = (() => {
const E = JGMOD.ENGINE;
const { esc } = U;
const $ = id => document.getElementById(id);
const lowerFirst = t => t[0].toLowerCase() + t.slice(1);
/* how a term reads mid-sentence: keep names and acronyms capitalised */
const inSentence = t => (/^(Ansoff|Boston|Maslow|Herzberg|Porter|[A-Z]{2,})/.test(t) ? t : lowerFirst(t));
const pips = (n, label = true) => `<span class="lvl" ${label ? `role="img" aria-label="Level ${n} of 5"` : 'aria-hidden="true"'}>${[1, 2, 3, 4, 5].map(k => `<i class="${k <= n ? 'f' : ''}"></i>`).join('')}</span>`;
const P = {
  bksp: '<path d="M21 6H9l-6 6 6 6h12z"/><path d="m11.5 9.5 5 5M16.5 9.5l-5 5"/>',
  skip: '<path d="M5 6.5 11 12l-6 5.5zM13 6.5l6 5.5-6 5.5z"/>',
  cross: '<path d="M7 7l10 10M17 7 7 17"/>',
  tile: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m9 16 3-8 3 8M10.2 13.2h3.6"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 9.5h18M7 13.5h7"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  note: '<path d="M5 4h14v10l-6 6H5z"/><path d="M13 20v-6h6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const ic = (n, s = 22, fill = false) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/* ---------- state ---------- */
let app = null, board = null, ctrl = null, game = null;
const S = { day: 0, input: '', sel: -1, sugs: [] };
let PZ = E.puzzle(0);
const rec = () => Store.peek(S.day, 'jargon') || E.blank();
const practice = () => !Shell.live(S.day) || !!(Store.peek(S.day, 'jargon') || {}).a;
const busy = () => Shell.sheetOpen || rec().st !== 'play';
const stats = () => E.stats(Store.all('jargon'), Shell.today());

/* ---------- board ---------- */
/* how many rows the tiles need at size s, or Infinity when a word is wider than the row */
function rowsAt(s, W) {
  const tg = 4, gap = s * .42;
  let rows = 1, x = 0;
  for (const w of PZ.sl.words) {
    const ww = w.reduce((a, c) => a + (c.fix ? s * .4 : s), 0) + (w.length - 1) * tg;
    if (ww > W) return Infinity;
    if (x && x + gap + ww > W) { rows++; x = ww; } else x = x ? x + gap + ww : ww;
  }
  return rows;
}
/* the biggest tiles that fit the width and the height that's left, keeping room for the
   worked example before it unfolds, so the tiles never change size halfway through a game */
function fitTiles() {
  const t = $('tiles');
  if (!t || !t.clientWidth || !board) return;
  const css = getComputedStyle(app), v = (k, d) => parseFloat(css.getPropertyValue(k)) || d;
  const max = v('--tmax', 44), TMIN = v('--tmin', 22), rg = v('--tgap', 8);
  const W = t.clientWidth, bIn = board.firstElementChild, bs = getComputedStyle(board), cs = getComputedStyle(ctrl);
  const ex = $('ex'), res = ctrl.querySelector('.res');
  const later = ex && ex.classList.contains('locked') ? Math.max(0, ex.scrollHeight - ex.clientHeight) : 0;
  const ctrlH = res ? res.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) : ctrl.offsetHeight;
  const below = getComputedStyle(game).display !== 'grid'; /* in landscape the controls sit beside the board */
  const topH = document.querySelector('.top').offsetHeight;
  const used = topH + parseFloat(bs.paddingTop) + parseFloat(bs.paddingBottom) + bIn.offsetHeight - t.offsetHeight + (below ? ctrlH : 0) + later;
  const room = Math.min(innerHeight - used - 2, innerHeight * .24, 180);
  const tall = (s, r) => r * s * 1.1 + (r - 1) * rg + 4;
  let pick = 0, widest = 0;
  for (let s = Math.floor(max); s >= 16; s--) {
    const r = rowsAt(s, W);
    if (r === Infinity) continue;
    if (!widest) widest = s;
    if (tall(s, r) <= room || s <= TMIN) { pick = s; break; }
  }
  t.style.setProperty('--t', (pick || widest || 16) + 'px');
}
function tilesHTML(r, o) {
  const done = r.st !== 'play', won = r.st === 'won', shown = E.shownLetters(PZ, r);
  let n = 0;
  return PZ.sl.words.map(w => `<span class="word">${w.map(c => {
    if (c.fix) return `<span class="tile fix" aria-hidden="true">${esc(c.ch)}</span>`;
    const hint = shown.has(c.i), cls = ['tile'];
    if (won) cls.push('win'); else if (done) cls.push('lose'); if (hint && !won) cls.push('hint');
    let st = '';
    const flip = (o.win) || (o.lose && !hint) || (o.flip && o.flip.has(c.i));
    if (flip) { cls.push('flip'); st = ` style="--i:${o.flip ? 0 : n++}"`; }
    return `<span class="${cls.join(' ')}"${st}>${done || hint ? esc(c.ch) : ''}</span>`;
  }).join('')}</span>`).join('');
}
function tilesLabel(r) {
  if (r.st !== 'play') return `The term is ${PZ.e.term}.`;
  const lens = PZ.sl.words.map(w => w.filter(c => !c.fix).length);
  const shape = lens.length === 1 ? `One word of ${lens[0]} letters` : `${lens.length} words of ${lens.slice(0, -1).join(', ')} and ${lens[lens.length - 1]} letters`;
  const flat = PZ.sl.words.flat().filter(c => !c.fix), shown = [...E.shownLetters(PZ, r)].sort((a, b) => a - b);
  return shape + (shown.length ? `. Shown so far: ${shown.map(i => `${flat[i].ch} as letter ${i + 1}`).join(', ')}.` : '. No letters shown yet.');
}
const MARK = { win: 'solved', close: 'close', miss: 'missed', pass: 'passed' };
function pipsHTML(r, done) {
  const marks = r.g.map(x => E.mark(PZ, x));
  const pip = [0, 1, 2, 3].map(k => `<i class="${marks[k] ? 'k-' + marks[k] : !done && k === r.g.length ? 'now' : ''}"></i>`).join('');
  return done ? `<span class="pips" role="img" aria-label="Your tries: ${marks.map(m => MARK[m]).join(', ')}">${pip}</span>` : `<span class="pips" aria-hidden="true">${pip}</span>`;
}
function boardHTML(r, o) {
  const done = r.st !== 'play', ex = E.exampleShown(PZ, r), left = E.TRIES - r.g.length;
  const exText = esc(PZ.d.ex).replace('___', done ? `<mark class="fill">${esc(inSentence(PZ.e.term))}</mark>` : '<span class="blank" role="img" aria-label="the hidden term"></span>');
  const log = r.g.map((x, k) => {
    const m = E.mark(PZ, x);
    if (m === 'win') return '';
    if (m === 'pass') return `<li><span class="chip">${ic('skip', 14, true)}Passed</span></li>`;
    return `<li><button class="chip ${m}" type="button" data-act="why" data-n="${k}" aria-label="${esc(E.BY.get(x).term)}: ${m === 'close' ? 'close' : 'not it'}. Show why.">${ic('cross', 14)}<s>${esc(E.BY.get(x).term)}</s>${m === 'close' ? '<b>close</b>' : ''}</button></li>`;
  }).reverse().join('');
  const end = left === 1 ? '<span class="lastone">Last try</span>' : `<button class="passbtn" type="button" data-act="pass" aria-label="Pass: use a try to see a letter">${ic('skip', 14, true)}Pass</button>`;
  const tries = done ? '' : `<div class="tries${left === 1 ? ' last' : ''}">${pipsHTML(r, false)}${log ? `<ul class="log" id="log" aria-label="Your guesses, newest first">${log}</ul>` : `<span class="left">${left} tries left</span>`}${end}</div>`;
  const d = U.dateOf(S.day);
  return `<div class="b-in">
  <h1 class="sr" tabindex="-1">Jargon No. ${PZ.no}${practice() ? ', practice' : ''}</h1>
  <article class="note" id="note" tabindex="-1" aria-label="Definition">
    <div class="note-top">${practice() ? '<span class="prac">Practice</span>' : ''}<span class="dl">${esc(U.longDate(d))}</span><span class="ds">${esc(U.shortDate(d))}</span><span class="tp">${E.TOPIC[PZ.e.topic]}</span>${pips(PZ.d.lvl)}</div>
    <p class="clue">${esc(PZ.d.clue)}</p>
  </article>
  <aside class="ex${ex && !o.exIn ? '' : ' locked'}" id="ex" aria-label="${ex ? 'Worked example' : 'Worked example, unlocks after two misses'}"><p><b class="exh">Example</b> <span class="ext"${ex ? '' : ' aria-hidden="true"'}>${exText}</span></p><span class="lk">${ic('lock', 14)}After two misses</span></aside>
  <div class="tiles" id="tiles" role="img" aria-label="${esc(tilesLabel(r))}">${tilesHTML(r, o)}</div>
  ${tries}
  </div>`;
}

/* ---------- controls: guess bar and keyboard, or the result ---------- */
const keyBtn = (k, label, cls = '', aria = '') => `<button class="key ${cls}" type="button" tabindex="-1" data-k="${k}"${aria ? ` aria-label="${aria}"` : ''}>${label}</button>`;
const KB = `<div class="kr">${[...'qwertyuiop'].map(c => keyBtn(c, c)).join('')}</div>
<div class="kr"><span class="sp"></span>${[...'asdfghjkl'].map(c => keyBtn(c, c)).join('')}<span class="sp"></span></div>
<div class="kr">${keyBtn(' ', 'space', 'w', 'Space')}${[...'zxcvbnm'].map(c => keyBtn(c, c)).join('')}${keyBtn('del', ic('bksp', 24), 'w', 'Delete')}</div>`;
const playHTML = () => `<div class="sugs" id="sugs" role="listbox" aria-label="Suggestions"></div>
<div class="bar"><div class="field" id="field" role="textbox" aria-readonly="true" aria-label="Your guess"><span class="tx" id="tx"></span><i class="caret" aria-hidden="true"></i><span class="ph" id="ph">Type a business term</span></div>
<button class="btn go" id="go" type="button" data-act="guess" disabled>Guess</button></div>
<div class="kb" id="kb">${KB}</div>`;
function resultHTML(r, o) {
  const won = r.st === 'won', n = r.g.length, st = stats(), pr = practice(), nx = Shell.next('jargon');
  const stamp = won ? (n === 1 ? 'First try!' : `Got it in ${n}`) : 'Not this time';
  return `<div class="res">
  <div class="res-head"><span class="stamp${won ? '' : ' bad'}${o.fresh ? ' in' : ''}">${stamp}</span>${pipsHTML(r, true)}</div>
  <p class="tip"><b>Remember it:</b> ${esc(PZ.d.tip)}</p>
  <div class="res-btns"><button class="btn alt" type="button" data-act="copy">${ic('copy')}Copy<span class="wide"> result</span></button><button class="btn" type="button" data-act="next" data-from="jargon">${esc(Shell.nextLabel(nx))} ${ic('right', 20)}</button></div>
  <p class="next">${pr ? '<span>Practice: your Jargon stats and streak don’t change.</span>' : `<span>Jargon streak <b>${st.cur}</b></span>${Shell.live(S.day) && S.day === Shell.real ? `<span>Next term in <b data-cd>${U.clock()}</b></span>` : ''}`}</p>
  ${Shell.switchRow('review', 'What every guess means, and the other names that count.')}
  </div>${Store.set.review ? reviewHTML(r) : ''}`;
}
function reviewHTML(r) {
  const items = r.g.filter(x => x !== PZ.id).map(x => {
    if (x === '-') return '<li><b>Passed</b><p>You swapped a try for a letter.</p></li>';
    const e = E.BY.get(x), note = PZ.near.get(x);
    return `<li><b>${esc(e.term)}</b>${note ? '<span class="tag close">close</span>' : ''}<p>${esc(e.def)}</p>${note ? `<p class="nn">${esc(note)}</p>` : ''}</li>`;
  }).join('');
  const base = E.canon(PZ.e.term), alts = PZ.e.alt.filter(a => ![base, base + 's', base + 'es'].includes(E.canon(a)));
  const also = alts.length ? `<p class="also">Also accepted: ${alts.map(esc).join(', ')}.</p>` : '';
  return `<section class="review" aria-labelledby="rv-t"><h2 id="rv-t" tabindex="-1">Your guesses</h2>${items ? `<ul>${items}</ul>` : '<p class="small">Solved first time, so there’s nothing to go over.</p>'}${also}</section>`;
}

/* ---------- render ---------- */
function headCfg() {
  return { title: 'Jargon', pill: `No. ${PZ.no}`, tools: [['jgstats', 'bars', 'Your Jargon stats', 'aria-haspopup="dialog"'], ['jghelp', 'help', 'How to play Jargon', 'aria-haspopup="dialog"']] };
}
function render(o = {}) {
  if (!app) return;
  PZ = E.puzzle(S.day);
  const r = rec(), done = r.st !== 'play';
  game.classList.toggle('done', done);
  document.body.classList.toggle('jg-done', done);
  board.setAttribute('aria-label', practice() ? `Practice: term No. ${PZ.no}` : 'Today’s term');
  board.innerHTML = boardHTML(r, o);
  ctrl.innerHTML = done ? resultHTML(r, o) : playHTML();
  fitTiles();
  fadeLog();
  if (o.exIn) unfold();
  if (!done) renderInput();
}
/* a soft edge on the guesses when there are more than fit, as they scroll sideways */
function fadeLog() {
  const lg = $('log');
  if (lg) lg.classList.toggle('more', lg.scrollWidth > lg.clientWidth + 1 && lg.scrollLeft + lg.clientWidth < lg.scrollWidth - 1);
}
function unfold() {
  const ex = $('ex');
  if (!ex) return;
  ex.style.setProperty('--exh', ex.scrollHeight + 8 + 'px');
  void ex.offsetWidth;
  ex.classList.remove('locked');
  ex.setAttribute('aria-label', 'Worked example');
  ex.querySelector('.ext').removeAttribute('aria-hidden');
}
function renderInput() {
  const tx = $('tx');
  if (!tx) return;
  tx.textContent = S.input;
  $('ph').hidden = !!S.input;
  $('go').disabled = !S.input.trim();
  const field = $('field');
  field.scrollLeft = field.scrollWidth;
  S.sugs = Store.set.hard ? [] : E.suggest(S.input, 6);
  if (S.sel >= S.sugs.length) S.sel = -1;
  const used = new Set(rec().g), exact = E.lookup(S.input);
  $('sugs').innerHTML = S.sugs.map((x, i) => {
    const on = i === S.sel || (S.sel < 0 && exact && exact.id === x.e.id);
    return `<button class="sug${on ? ' on' : ''}" type="button" role="option" aria-selected="${on}" data-act="sug" data-id="${x.e.id}"${used.has(x.e.id) ? ' disabled' : ''}>${esc(x.e.term)}${x.via ? `<small>${esc(x.via)}</small>` : ''}</button>`;
  }).join('');
  const on = $('sugs').querySelector('.on');
  if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

/* ---------- playing ---------- */
function type(k) {
  if (busy()) return;
  if (k === 'del') S.input = S.input.slice(0, -1);
  else if (k === ' ') { if (S.input && !S.input.endsWith(' ')) S.input += ' '; }
  else if (S.input.length < 40) S.input += k;
  S.sel = -1;
  renderInput();
}
function pickSug(id) {
  const e = E.BY.get(id);
  if (!e || busy()) return;
  const cur = E.lookup(S.input);
  if (cur && cur.id === id) { submit(); return; }
  S.input = e.term; S.sel = -1;
  renderInput();
}
function nudge(msg, fix) {
  Shell.toast(msg);
  U.shake($('field'));
  if (fix) { S.input = fix.term; S.sel = -1; renderInput(); }
}
function submit() {
  if (busy()) return;
  const text = S.input.trim();
  if (S.sel >= 0 && S.sugs[S.sel]) { pickSug(S.sugs[S.sel].e.id); return; }
  if (!text) { nudge('Type a business term first.'); return; }
  const e = E.lookup(text);
  if (!e) {
    const f = E.fuzzy(text);
    nudge(f ? `That’s not in the glossary. Did you mean <b>${esc(f.term)}</b>? Press Guess again if so.` : 'That’s not in the glossary, so it didn’t cost a try. Try a suggestion.', f);
    return;
  }
  if (rec().g.includes(e.id)) { nudge(`You’ve already tried <b>${esc(e.term)}</b>.`); return; }
  commit(e.id);
}
function feedback(id) {
  if (id === '-') return '<b>Passed.</b>';
  const e = E.BY.get(id), note = PZ.near.get(id);
  if (note) return /^So close/.test(note) ? `<b>${esc(note.split('!')[0])}!</b>${esc(note.slice(note.indexOf('!') + 1))}` : `<b>Close.</b> ${esc(note)}`;
  return `<b>Not it.</b> ${esc(e.term)}: ${esc(lowerFirst(e.def))}`;
}
function commit(id) {
  const had = Store.peek(S.day, 'jargon'), before = rec(), wasShown = E.shownLetters(PZ, before), exBefore = E.exampleShown(PZ, before);
  const r = E.play(PZ, before, id);
  r.a = had ? !!before.a : !Shell.live(S.day);
  if (!Store.set.hard) r.soft = true;
  if (r.st !== 'play') r.h = !r.soft;
  Store.put(S.day, 'jargon', r);
  S.input = ''; S.sel = -1;
  if (r.st === 'won') {
    render({ win: true, fresh: true, exIn: !exBefore });
    Shell.clearToast();
    Shell.say(`Correct: ${PZ.e.term}, in ${r.g.length} ${r.g.length === 1 ? 'try' : 'tries'}.`);
    focusRes();
    return;
  }
  if (r.st === 'lost') {
    render({ lose: true, fresh: true, exIn: !exBefore });
    Shell.toast(`${feedback(id)} The term was <b>${esc(PZ.e.term)}</b>.`);
    focusRes();
    return;
  }
  const now = E.shownLetters(PZ, r), got = [...now].filter(i => !wasShown.has(i)), exNew = !exBefore && E.exampleShown(PZ, r);
  render({ flip: new Set(got), exIn: exNew });
  const left = E.TRIES - r.g.length;
  const tail = (got.length && exNew ? ' Here’s a letter and a worked example.' : exNew ? ' Here’s a worked example.' : got.length ? ' Here’s a letter.' : '') + (left === 1 ? ' Last try!' : '');
  Shell.toast(feedback(id) + tail);
  if (got.length) { const flat = PZ.sl.words.flat().filter(c => !c.fix); Shell.say(`Letter ${got[0] + 1} is ${flat[got[0]].ch}.`); }
}
const focusRes = () => { const b = ctrl && ctrl.querySelector('[data-act=next]'); if (b) b.focus({ preventScroll: true }); };

/* ---------- sheets ---------- */
const demo = [...'DIVIDEND'].map(c => `<span class="tile win">${c}</span>`).join('');
function helpSheet(from, first) {
  Shell.sheet(`<div class="jg-sheet"><h2 id="sheet-t">How to play Jargon</h2>
  <div class="demo" aria-hidden="true"><div class="note"><p>A share of a company’s profit paid out to its shareholders.</p></div><div class="tiles" style="--t:30px"><span class="word">${demo}</span></div></div>
  <ol class="rules">
  <li><span class="ico">${ic('note', 20)}</span><span>Name the business term from its definition. You get <b>four tries</b>.</span></li>
  <li><span class="ico">${ic('tile', 20)}</span><span>Type or tap a suggestion. Typos and made-up terms never cost a try.</span></li>
  <li><span class="ico">${ic('card', 20)}</span><span>Each miss shows a letter. After two, a <b>worked example</b> appears. Stuck? <b>Pass</b> swaps a try for a letter.</span></li>
  <li><span class="ico">${ic('clock', 20)}</span><span>A new term every day: gentle on Monday, hardest on Saturday.</span></li>
  </ol>
  <button class="btn" type="button" data-act="close" data-first>${first ? 'Play today’s term' : 'Back to the game'}</button></div>`, { from, name: 'jghelp', onClose: () => Store.see('jargon') });
}
function statsSheet(from) {
  const st = stats(), t = Store.peek(Shell.today(), 'jargon'), real = t && !t.a && t.st !== 'play';
  const max = Math.max(1, ...st.dist, st.lost);
  const bar = (lab, v, me, aria) => `<div class="${me ? 'me' : ''}"><span${aria ? ` aria-label="${aria}"` : ''}>${lab}</span><i style="width:${Math.max(10, v / max * 100)}%">${v}</i></div>`;
  Shell.sheet(`<div class="jg-sheet"><h2 id="sheet-t">Your Jargon</h2>
    <div class="figs"><div><b>${st.played}</b><span>Played</span></div><div><b>${st.pct}%</b><span>Solved</span></div><div><b>${st.cur}</b><span>Streak</span></div><div><b>${st.best}</b><span>Best streak</span></div></div>
    <h3>Tries to solve</h3>
    <div class="dist">${[1, 2, 3, 4].map(n => bar(n, st.dist[n - 1], real && t.st === 'won' && t.g.length === n)).join('')}${bar('✕', st.lost, real && t.st === 'lost', 'Not solved')}</div>
    <p class="small" style="margin-top:14px">Only terms played on their own day count. ${Store.ok ? `Saved ${Shell.saved()} only.` : 'This browser isn’t saving games, so these reset when you leave.'}</p></div>`, { from, name: 'jgstats' });
}
const shareText = () => E.share(PZ, rec(), { practice: practice(), streak: stats().cur });

/* ---------- for the app ---------- */
function act(a, t, e) {
  if (t.dataset.k !== undefined && !a) { type(t.dataset.k); return; }
  if (a === 'guess') submit();
  else if (a === 'sug') pickSug(t.dataset.id);
  else if (a === 'pass') { if (!busy() && rec().g.length < E.TRIES - 1) commit('-'); }
  else if (a === 'copy') Shell.copyText(shareText(), t, 'Your Jargon result');
  else if (a === 'why') Shell.toast(feedback(rec().g[+t.dataset.n]));
  else if (a === 'jghelp') helpSheet(t);
  else if (a === 'jgstats') statsSheet(t);
}
const flash = k => { const b = ctrl && ctrl.querySelector(`.key[data-k="${k}"]`); if (b) { b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 110); } };
function key(e) {
  if (e.key === 'Escape') { if (S.input) { S.input = ''; renderInput(); } return; }
  if (e.ctrlKey || e.metaKey || e.altKey || rec().st !== 'play') return;
  const onBtn = !S.input.trim() && document.activeElement && document.activeElement !== document.body && document.activeElement.matches('button,a,input');
  if (e.key === 'Enter') { if (onBtn) return; e.preventDefault(); submit(); }
  else if (e.key === 'Backspace') { e.preventDefault(); type('del'); flash('del'); }
  else if (e.key === ' ') { if (onBtn) return; e.preventDefault(); type(' '); flash(' '); }
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!S.sugs.length) return;
    e.preventDefault();
    const n = S.sugs.length;
    S.sel = e.key === 'ArrowDown' ? (S.sel + 1) % n : (S.sel - 1 + n) % n;
    renderInput();
  } else if (/^[a-z0-9]$/i.test(e.key)) { type(e.key.toLowerCase()); flash(e.key.toLowerCase()); }
  else if (e.key === '-' || e.key === '’' || e.key === "'") type(e.key);
}
let fitQ = 0;
const onResize = () => { cancelAnimationFrame(fitQ); fitQ = requestAnimationFrame(() => { fitTiles(); fadeLog(); }); };
const onScroll = e => { if (e.target.id === 'log') fadeLog(); };
const noFocusSteal = e => { if (e.target.closest('.key')) e.preventDefault(); };
function mount(el, i) {
  app = el;
  if (S.day !== i) { S.input = ''; S.sel = -1; }
  S.day = i;
  PZ = E.puzzle(i);
  el.innerHTML = `<div class="game" id="jg-game"><section class="board" id="jg-board" aria-label="Today’s term"></section><section class="ctrl" id="jg-ctrl" aria-label="Your guess"></section></div>`;
  game = $('jg-game'); board = $('jg-board'); ctrl = $('jg-ctrl');
  Shell.head(headCfg());
  render();
  addEventListener('resize', onResize);
  board.addEventListener('scroll', onScroll, true);
  ctrl.addEventListener('mousedown', noFocusSteal);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (app) fitTiles(); });
  const n = $('note'); if (n) n.focus({ preventScroll: true });
  if (!Store.seen('jargon')) helpSheet(null, true);
}
function unmount() {
  removeEventListener('resize', onResize);
  if (board) board.removeEventListener('scroll', onScroll, true);
  if (ctrl) ctrl.removeEventListener('mousedown', noFocusSteal);
  document.body.classList.remove('jg-done');
  app = board = ctrl = game = null;
}
function onSetting(k) {
  if (k === 'hard') renderInput();
  if (k === 'review' && rec().st !== 'play') { render(); if (Store.set.review && !Shell.sheetOpen) { const h = $('rv-t'); if (h) { h.scrollIntoView({ behavior: 'smooth', block: 'start' }); } } }
  if (k === 'test') { Shell.head(headCfg()); render(); }
}
const SQ = { win: '🟨', close: '🟧', miss: '⬜', pass: '⬛' };
function status(i) {
  const r = Store.peek(i, 'jargon'), pz = E.puzzle(i);
  if (r && r.st !== 'play') {
    const n = r.g.length, won = r.st === 'won';
    return { state: 'done', done: true, good: won, line: won ? `Solved in ${n}` : 'Not this time', say: won ? `solved in ${n} ${n === 1 ? 'try' : 'tries'}` : 'not solved', share: `Jargon ${r.g.map(x => SQ[E.mark(pz, x)]).join('')} ${won ? n : 'X'}/${E.TRIES}${r.a ? ' (practice)' : ''}` };
  }
  if (r && r.g.length) { const left = E.TRIES - r.g.length; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'try' : 'tries'} left`, say: `${left} tries left` }; }
  const tp = E.TOPIC[pz.e.topic].toLowerCase(), an = /^[aeiou]/.test(tp) ? 'An' : 'A';
  return { state: 'new', done: false, line: `${an} ${tp} term`, say: `${an.toLowerCase()} ${tp} term, not played` };
}
return { id: 'jargon', name: 'Jargon', icon: U.ic('note', 22), mount, unmount, act, key, onSetting, status };
})();
