/* Turnaround: the Today screen. The date, the week, today's case and the four extras, all on one phone screen. */
const Hub = (() => {
  const { esc, ic } = U;
  const EXTRAS = ['jargon', 'shock', 'brk', 'gap'];

  function weekStrip(sel) {
    const mon = sel - (sel % 7), t = Shell.today(), real = Shell.real, out = [];
    for (let i = mon; i < mon + 7; i++) {
      const d = U.dateOf(i), c = Store.peek(i, 'case'), lock = Shell.locked(i), on = i === sel;
      const done = Shell.ORDER.filter(id => Shell.G[id].status(i).done).length;
      const bits = [U.longDate(d)];
      let st;
      if (lock) { st = `<span class="wd-s">${ic('lock', 14)}</span>`; bits.push('opens on the day'); }
      else if (c) { st = `<span class="wd-s sc${c.survived ? '' : ' bad'}${c.prac ? ' prac' : ''}">${c.score}</span>`; bits.push(`${c.prac ? 'practice case' : 'case'} scored ${c.score}`); }
      else st = `<span class="wd-s dots" aria-hidden="true">${done ? '•'.repeat(Math.min(4, done)) : ''}</span>`;
      if (done && !c) bits.push(`${done} of 5 games played`);
      if (i === real) bits.push('today');
      if (i === t && i !== real) bits.push('the day you’re testing');
      out.push(`<li><button type="button" class="wd${on ? ' on' : ''}${i === real ? ' real' : ''}${lock ? ' lock' : ''}" data-act="sel" data-i="${i}" aria-pressed="${on}" ${lock ? 'disabled' : ''} aria-label="${esc(bits.join(', '))}"><span class="wd-n">${U.DAYS[d.getDay()].slice(0, 3)}</span><b>${d.getDate()}</b>${st}</button></li>`);
    }
    const label = mon === real - (real % 7) ? 'This week' : `The week of ${U.longDate(U.dateOf(mon))}`;
    return `<nav class="week" aria-label="${esc(label)}"><ol>${out.join('')}</ol></nav>`;
  }

  function tile(id, i, long) {
    const g = Shell.G[id], s = g.status(i), lock = Shell.locked(i);
    const line = long && g.blurb && !s.done && s.state !== 'play' ? g.blurb : s.line;
    return `<li><button type="button" class="xt ${s.done ? (s.good ? 'done' : 'done meh') : s.state === 'play' ? 'part' : ''}${long ? ' long' : ''}" data-act="open" data-g="${id}" ${lock ? 'disabled' : ''} aria-label="${esc(g.name)}: ${esc(long && g.blurb ? g.blurb + ' ' : '')}${esc(s.say || s.line)}">
      <span class="xt-ic">${g.icon}</span><span class="xt-t"><b>${esc(g.name)}</b><span>${esc(line)}</span></span>${s.done ? `<span class="xt-ok" aria-hidden="true">${ic('check', 16)}</span>` : ''}</button></li>`;
  }

  /* the exclusive slot: this period's featured game, with the days left and how many of its days you've played */
  function exclusive(i) {
    const P = EXCL.period(i), id = P.id, g = Shell.G[id];
    if (!g) return '';
    const s = g.status(i), lock = Shell.locked(i), t = Shell.today();
    let played = 0;
    for (let k = P.from; k <= Math.min(P.to, Math.max(t, i)); k++) if (!Shell.locked(k) && g.status(k).done) played++;
    const nxt = Shell.G[P.next], when = U.dateOf(P.to + 1);
    const left = P.left === 1 ? 'Last day' : `${P.left} days left`;
    const kind = EXCL.noun();
    const line = s.done || s.state === 'play' ? s.line : (g.blurb || s.line);
    const tally = `${played} of ${P.length} days`;
    return `<section class="excl" aria-label="${kind} exclusive">
      <div class="excl-h"><span class="xx-b" aria-hidden="true">${ic('star', 13)}${kind} exclusive</span>${more().length ? `<button type="button" class="ex-more" data-act="more" aria-haspopup="dialog">${ic('plus', 16)}More games</button>` : ''}</div>
      <button type="button" class="xt xx ${s.done ? (s.good ? 'done' : 'done meh') : s.state === 'play' ? 'part' : ''}" data-act="open" data-g="${id}" ${lock ? 'disabled' : ''} aria-label="${kind} exclusive: ${esc(g.name)}. ${esc(g.blurb || '')} ${esc(s.say || s.line)}. ${esc(left)}. You have played ${esc(tally)}.${nxt ? ` Next up: ${esc(nxt.name)} on ${esc(U.longDate(when))}.` : ''}">
        <span class="xt-ic">${g.icon}</span><span class="xt-t"><b>${esc(g.name)}</b><span>${esc(line)}</span></span>
        <span class="xx-r" aria-hidden="true"><b>${esc(left)}</b><span>${esc(tally)}</span></span>${s.done ? `<span class="xt-ok" aria-hidden="true">${ic('check', 16)}</span>` : ''}</button></section>`;
  }

  function render(el) {
    const i = Shell.sel, d = U.dateOf(i), t = Shell.today(), real = Shell.real;
    const all = Shell.ORDER.every(id => Shell.G[id].status(i).done);
    const str = Shell.streak(), past = i < t;
    const sub = [`No. ${i + 1}`, CaseGame.level(i)], testing = t !== real;
    /* test build: one pill, either back to today or on to the same day next week (the weeks of cases take turns) */
    const wk = x => Math.floor(x / 7), dayName = U.DAYS[d.getDay()];
    const pill = !Shell.test() ? ''
      : testing || wk(i) !== wk(real) ? `<button type="button" class="testpill" data-act="sel" data-i="${real}" aria-label="You’re testing ${esc(dayName)}. Back to today, ${esc(U.longDate(U.dateOf(real)))}">${ic('clock', 15)}Today</button>`
        : `<button type="button" class="testpill" data-act="sel" data-i="${i + 7}" aria-label="Testing: try next week, ${esc(U.longDate(U.dateOf(i + 7)))}">${ic('cal', 15)}Next week</button>`;
    el.innerHTML = `<div class="hub">
    <div class="hub-top">
      <div class="hub-date"><h1 tabindex="-1" aria-label="${esc(U.longDate(d))}"><span class="dl">${U.DAYS[d.getDay()]} <span class="nw">${d.getDate()} ${U.MONTHS[d.getMonth()]}</span></span><span class="ds" aria-hidden="true">${U.shortDate(d)}</span></h1><p class="hub-sub"><span>${sub.map(esc).join(' · ')}${past ? ' · <b>Catch-up</b>' : ''}</span>${pill}</p></div>
      ${all ? `<div class="hub-fin"><span class="stamp in hub-done">${ic('check', 18)}Day done</span>${i === real ? `<span class="hub-cd">Next day in <b data-cd>${U.clock()}</b></span>` : ''}</div>` : `<button type="button" class="streak" data-act="fundsheet" aria-label="Streak: ${str} ${str === 1 ? 'day' : 'days'}">${ic('flame', 22)}<b>${str}</b></button>`}
    </div>
    ${weekStrip(i)}
    <div class="hub-grid">
      ${CaseGame.card(i)}
      <section class="extras" aria-labelledby="xh">
        <div class="ex-h"><h2 id="xh">Extras</h2><span class="ex-sub">Optional, about a minute each</span></div>
        <ul class="xgrid">${EXTRAS.map(id => tile(id, i)).join('')}</ul>
        ${exclusive(i)}
        ${more().length ? `<div class="ex-wide"><div class="ex-h"><h2>More games</h2><span class="ex-sub">Optional, each with its own streak</span></div><ul class="xgrid">${more().map(id => tile(id, i)).join('')}</ul></div>` : ''}
        ${past && !Shell.test() && !all ? '<p class="small cdline">Catch-up games are practice: they don’t change your Fund, streak or stats.</p>' : ''}
      </section>
    </div>
    </div>`;
    fitArt();
  }

  /* phones: if the Today screen comes out taller than the screen (a long date, name or hook), the case picture gives
     up height first, then the small picture takes its place, then the hook keeps to two lines. So nothing scrolls. */
  const PHONE = matchMedia('(max-width: 859px)');
  const over = () => document.documentElement.scrollHeight - innerHeight;
  function fitArt() {
    const card = document.querySelector('.hub .cc'), art = card && card.querySelector('.cc-art');
    if (!art) return;
    art.style.height = '';
    card.classList.remove('nopic', 'tight', 'tighter');
    if (!PHONE.matches || over() <= 0) return;
    if (getComputedStyle(art).display !== 'none') {
      const h = Math.floor(art.getBoundingClientRect().height - over());
      if (h >= 90) { art.style.height = `${h}px`; return; }
      card.classList.add('nopic');
      if (over() <= 0) return;
    }
    card.classList.add('tight');
    if (over() > 0) card.classList.add('tighter');
  }
  let fitQ = 0;
  const refit = () => { cancelAnimationFrame(fitQ); fitQ = requestAnimationFrame(() => { if (Shell.view === 'today') fitArt(); }); };
  addEventListener('resize', refit);
  if (document.fonts) { document.fonts.ready.then(refit); document.fonts.addEventListener('loadingdone', refit); }

  /* the newer games: optional, outside the day, each with its own stats and streak */
  /* the exclusive game has its own slot; the other three stay here */
  const more = () => Shell.MORE.filter(id => Shell.G[id] && id !== EXCL.period(Shell.sel).id);
  function nextLine() {
    const P = EXCL.period(Shell.sel), n = Shell.G[P.next];
    return n ? `<p class="small">${EXCL.noun()} exclusive: ${esc(Shell.G[P.id].name)}, ${P.left === 1 ? 'last day' : P.left + ' days left'}. Next up: ${esc(n.name)} from ${esc(U.longDate(U.dateOf(P.to + 1)))}.</p>` : '';
  }
  function moreSheet(from) {
    const i = Shell.sel;
    Shell.sheet(`<h2 id="sheet-t">More games</h2>
    <p>${more().length === 3 ? 'Three' : more().length} more daily games, a new puzzle in each every day. They’re optional: they don’t change your Fund or day streak, but each keeps its own stats and streak.</p>
    ${nextLine()}
    <ul class="xgrid more">${more().map(id => tile(id, i, true)).join('')}</ul>
    <button class="btn alt" type="button" data-act="close">Back to today</button>`, { from, name: 'more' });
  }
  function welcome() {
    Shell.sheet(`<h2 id="sheet-t">Welcome to Turnaround</h2>
    <p>Rescue one made-up business a day, then try four quick extras and a ${EXCL.noun().toLowerCase()} exclusive.</p>
    <ol class="rules">
    <li><span class="ico">${ic('brief', 20)}</span><span><b>The Daily Case</b>, about 5 minutes. Read the brief, find the real problem, pick your moves and stake your Fund. Then watch six months play out.</span></li>
    <li><span class="ico">${ic('note', 20)}</span><span><b>Four extras</b>, about a minute each: Jargon, Shockwave, Breakpoint and Cash Gap. They’re optional.</span></li>
    <li><span class="ico">${ic('star', 20)}</span><span><b>The ${EXCL.noun().toLowerCase()} exclusive</b>: one special game that changes ${EXCL.EVERY === 'week' ? 'every week' : 'every month'}. This one is ${esc(Shell.G[EXCL.period(Shell.sel).id].name)}.</span></li>
    ${more().length ? `<li><span class="ico">${ic('plus', 20)}</span><span><b>More games</b> if you want them: ${more().map(id => esc(Shell.G[id].name)).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</span></li>` : ''}
    <li><span class="ico">${ic('coins', 20)}</span><span><b>Your Fund</b> starts at £100,000. A good case grows it. If the company goes under, your stake is gone.</span></li>
    <li><span class="ico">${ic('flame', 20)}</span><span><b>A new day at midnight.</b> Monday is gentle, Saturday is the hardest, and Sunday brings a bigger case.</span></li>
    </ol>
    <button class="btn" type="button" data-act="close" data-first>Let’s go</button>`, { name: 'welcome', onClose: () => Store.see('welcome') });
  }

  function act(a, t) {
    if (a === 'sel') {
      const i = +t.dataset.i;
      Shell.select(i);
      Shell.render(false);
      const b = document.querySelector(`.wd[data-i="${Shell.sel}"]`); if (b) b.focus({ preventScroll: true });
      Shell.say(`${U.longDate(U.dateOf(Shell.sel))}. ${CaseGame.company(Shell.sel)}.`);
    } else if (a === 'casereplay') { CaseGame.replay(Shell.sel); Shell.open('case'); }
    else if (a === 'more') moreSheet(t);
  }
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const b = document.activeElement;
    if (!b || !b.classList || !b.classList.contains('wd')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const n = b.closest('li')[e.key === 'ArrowRight' ? 'nextElementSibling' : 'previousElementSibling'];
      const nb = n && n.querySelector('.wd:not([disabled])');
      if (nb) { e.preventDefault(); nb.focus(); }
    }
  }
  return { render, act, key, welcome };
})();
