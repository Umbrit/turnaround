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

  /* the exclusive slot: this period's featured game, with the days left and how many of its days you've played.
     half: it shares its row with Rematch, so it keeps to a name and one line */
  function exclusive(i, half) {
    const P = EXCL.period(i), id = P.id, g = Shell.G[id];
    if (!g) return '';
    const s = g.status(i), lock = Shell.locked(i);
    const nxt = Shell.G[P.next], when = U.dateOf(P.to + 1);
    const left = P.left === 1 ? 'Last day' : `${P.left} days left`;
    const teaser = nxt ? `<span class="xx-next" aria-label="Next, ${esc(nxt.name)} in ${esc(U.MONTHS[when.getMonth()])}">${esc(U.MONTHS[when.getMonth()].slice(0, 3))}: ${esc(nxt.name)}</span>` : '';
    const kind = EXCL.noun();
    const line = s.done || s.state === 'play' ? s.line : half ? left : (g.blurb || s.line);
    return `<section class="excl" aria-label="${kind} exclusive">
      <div class="excl-h"><span class="xx-b" aria-hidden="true">${ic('star', 13)}${kind} exclusive</span>${half ? '' : teaser}</div>
      <button type="button" class="xt xx ${s.done ? (s.good ? 'done' : 'done meh') : s.state === 'play' ? 'part' : ''}" data-act="open" data-g="${id}" ${lock ? 'disabled' : ''} aria-label="${kind} exclusive: ${esc(g.name)}. ${esc(s.say || s.line)}. ${esc(left)}.">
        <span class="xt-ic">${g.icon}</span><span class="xt-t"><b>${esc(g.name)}</b><span>${esc(line)}</span></span>
        ${half ? '' : `<span class="xx-r" aria-hidden="true"><b>${esc(left)}</b></span>`}${s.done ? `<span class="xt-ok" aria-hidden="true">${ic('check', 16)}</span>` : ''}</button></section>`;
  }

  /* the week's Rematch, beside the exclusive: only on today's screen, and only when there's something to put right */
  function rematch(i) {
    const g = Shell.G.rematch, s = g && i === Shell.today() ? g.status() : null;
    return !s ? '' : `<section class="excl wk" aria-label="Weekly practice">
      <div class="excl-h"><span class="xx-b" aria-hidden="true">${ic('replay', 13)}Weekly practice</span></div>
      <button type="button" class="xt xx ${s.done ? 'done' : s.state === 'play' ? 'part' : ''}" data-act="open" data-g="rematch" aria-label="Weekly practice: ${esc(g.name)}. ${esc(s.say)}.">
        <span class="xt-ic">${g.icon}</span><span class="xt-t"><b>${esc(g.name)}</b><span>${esc(s.line)}</span></span>${s.done ? `<span class="xt-ok" aria-hidden="true">${ic('check', 16)}</span>` : ''}</button></section>`;
  }

  function render(el) {
    const i = Shell.sel, re = rematch(i), d = U.dateOf(i), t = Shell.today(), real = Shell.real;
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
        <div class="ex-h"><h2 id="xh">Extras</h2></div>
        <ul class="xgrid">${EXTRAS.map(id => tile(id, i)).join('')}</ul>
        ${re ? `<div class="hub-duo">${exclusive(i, true)}${re}</div>` : exclusive(i)}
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

  /* the first visit: what the game is, and the offer of a tutorial (src/tutorial). Closing it any other way counts as a no */
  function welcome() {
    Shell.sheet(`<div class="wel"><h2 id="sheet-t">Welcome to Turnaround</h2>
    <div class="wel-art">${Tutorial.picture}</div>
    <p>Every day, a made-up company is running out of money. You get six months to turn it around.</p>
    <button class="btn" type="button" data-act="tut" data-first>Show me how to play <span class="tut-t">2 min</span></button>
    <button class="btn alt" type="button" data-act="close">Skip the tutorial</button></div>`, { name: 'welcome', onClose: () => { if (Shell.view !== 'tut') Store.see('welcome'); } });
  }
  /* shows the welcome to someone new; never to anyone who has already played, even if they have not seen it */
  function greet() {
    if (Store.seen('welcome') || Shell.view !== 'today') return false;
    if (Object.keys(Store.D.days).length) { Store.see('welcome'); return false; }
    welcome();
    return true;
  }

  function act(a, t) {
    if (a === 'sel') {
      const i = +t.dataset.i;
      Shell.select(i);
      Shell.render(false);
      const b = document.querySelector(`.wd[data-i="${Shell.sel}"]`); if (b) b.focus({ preventScroll: true });
      Shell.say(`${U.longDate(U.dateOf(Shell.sel))}. ${CaseGame.company(Shell.sel)}.`);
    } else if (a === 'casereplay') { CaseGame.replay(Shell.sel); Shell.open('case'); }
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
  return { render, act, key, greet };
})();
