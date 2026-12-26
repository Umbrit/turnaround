/* Turnaround: the app shell. Shared helpers (U), saved games (Store) and the shell itself (Shell):
   the app bar, sheets, toasts, settings, the daily calendar, the Fund and streak, and moving between screens. */
const U = (() => {
  const WJ = '⁠'; /* word joiner: keeps "−£40,000" on one line */
  const MINUS = '−' + WJ;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => Math.abs(Math.round(n)).toLocaleString('en-GB');
  const gbp = v => (Math.round(v) < 0 ? MINUS : '') + '£' + fmt(v);
  const sgn = v => (Math.round(v) > 0 ? '+' + WJ : Math.round(v) < 0 ? MINUS : '') + '£' + fmt(v);
  const kgbp = v => { const r = Math.round(v / 1000); return r ? (r < 0 ? MINUS : '') + '£' + Math.abs(r) + 'k' : '£0'; };
  const plain = t => String(t).replace(/⁠/g, '');
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const longDate = d => `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
  const shortDate = d => `${DAYS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
  /* the calendar: day 0 is Monday 7 December 2026, launch day, counted in the player's own time zone */
  const LAUNCH = [2026, 11, 7];
  const dayIndex = (now = new Date()) => Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(...LAUNCH)) / 864e5);
  const dateOf = i => new Date(LAUNCH[0], LAUNCH[1], LAUNCH[2] + i);
  const msToMidnight = (now = new Date()) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now;
  const clock = () => { const s = Math.floor(msToMidnight() / 1000); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':'); };
  const P = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.9.7c0 1.8-2.5 2.1-2.5 3.7"/><path d="M12 17.3h.01" stroke-width="3"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    bars: '<path d="M5 20v-8M12 20V5M19 20v-5"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4.5V9h4.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.6-8.3.3 1.9 1.2 3 2.3 3.6C11.6 7 13 4.6 15.4 3c-.4 2.9.8 4.6 2 6.3 1 1.5 1.6 3 1.6 5.2 0 3.8-3 6.5-7 6.5Z"/><path d="M12 21c-1.6 0-2.8-1.1-2.8-2.7 0-1.8 1.4-2.6 2.1-4.2 1.4 1 3.5 2.2 3.5 4.3 0 1.5-1.2 2.6-2.8 2.6Z"/>',
    coins: '<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5V12c0 1.7 3.1 3 7 3s7-1.3 7-3V6.5M5 12v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V12"/>',
    share: '<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/>',
    brief: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
    note: '<path d="M5 4h14v10l-6 6H5z"/><path d="M13 20v-6h6"/>',
    bolt: '<path d="M13.5 2.5 5 13.5h6.2L10 21.5l9-11.6h-6.3z"/>',
    cross: '<path d="M3.5 20.5h17M3.5 20.5V3.5"/><path d="M6.5 16.5 19 6.5M6.5 12.5h12.5" /><circle cx="13.7" cy="10.7" r="1.6" fill="currentColor"/>',
    grid: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M15 4.5v15"/><path d="M11.5 11.4h2M11.5 12.6h2" stroke-width="1.4"/>',
    up: '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
    down: '<path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/>',
    dash: '<path d="M5.5 12h13"/>',
    minus: '<path d="M6 12h12"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    del: '<path d="M9 5.5h10.5a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H9L3.5 12z"/><path d="m11.5 9.5 5 5M16.5 9.5l-5 5"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    mix: '<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="3.75"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="3.75"/><rect x="13" y="13" width="7.5" height="7.5" rx="2"/>',
    order: '<path d="M4 6h10M4 12h7M4 18h4"/><path d="M18 5v14M15 16l3 3 3-3"/>',
    chat: '<path d="M4.5 5.5h15v10h-8l-4.5 4v-4h-2.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="3"/>',
    path: '<circle cx="5" cy="12" r="2.5"/><circle cx="12" cy="5.5" r="2.5"/><circle cx="12" cy="18.5" r="2.5"/><circle cx="19" cy="12" r="2.5"/><path d="M7 10.5l3-3M7 13.5l3 3M14 7l3 3M14 17l3-3"/>',
    tap: '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11l4.3.9a2 2 0 0 1 1.6 2.3l-.9 5.3H10l-4-4.5a1.6 1.6 0 0 1 2.3-2.2L9 14"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    gear: (() => {
      let d = '';
      const pt = (a, rad) => (12 + rad * Math.cos(a)).toFixed(2) + ' ' + (12 + rad * Math.sin(a)).toFixed(2);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2; d += (i ? 'L' : 'M') + pt(a - .36, 7.1) + 'L' + pt(a - .2, 9.8) + 'L' + pt(a + .2, 9.8) + 'L' + pt(a + .36, 7.1); }
      return `<path d="${d}Z"/><circle cx="12" cy="12" r="3"/>`;
    })(),
    logo: ''
  };
  const ic = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const LOGO = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><path d="M3 5c0 9 4 14 9 14s8-5 8-12" fill="none" stroke="var(--blue)" stroke-width="3.2" stroke-linecap="round"/><path d="M15.5 9.5 20 4.5l2.5 6" fill="none" stroke="var(--blue)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const shake = el => { if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
  const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  return { WJ, MINUS, esc, fmt, gbp, sgn, kgbp, plain, DAYS, MONTHS, longDate, shortDate, dayIndex, dateOf, msToMidnight, clock, ic, LOGO, shake, NUM };
})();

/* ---------- saved games: this browser only ---------- */
const Store = (() => {
  const KEY = 'turnaround.app.v1';
  const SET0 = { review: false, anim: true, hard: false, test: false };
  const fresh = () => ({ v: 1, set: { ...SET0 }, seen: {}, pretend: null, days: {}, badges: {}, friends: [], name: '', rematch: {} });
  let D = fresh(), ok = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && d.v === 1 && d.days && typeof d.days === 'object') D = { ...fresh(), ...d, set: { ...SET0, ...(d.set || {}) }, seen: { ...(d.seen || {}) } };
    } else {
      /* first run: bring over games and settings from the two earlier prototypes, if this browser has them */
      const j = JSON.parse(localStorage.getItem('turnaround-jargon-v1') || 'null');
      if (j && j.days && typeof j.days === 'object') {
        for (const [k, r] of Object.entries(j.days)) if (r && Array.isArray(r.g) && /^\d+$/.test(k)) (D.days[k] = D.days[k] || {}).jargon = r;
        if (j.help) D.seen.jargon = true;
        if (j.set && typeof j.set.hard === 'boolean') D.set.hard = j.set.hard;
      }
      const c = JSON.parse(localStorage.getItem('turnaround.settings.v1') || 'null');
      if (c && typeof c.anim === 'boolean') D.set.anim = c.anim;
    }
  } catch (e) { ok = false; }

  /* Which puzzle each saved game was played with. A day's puzzle is a place in that game's list, going round again at the end,
     so a list that grows would hand an old day a new puzzle and mark the old answers against it. Every saved game therefore
     keeps its puzzle's place (p). Games saved before that get it from the length each list had then (WAS: never change it).
     New puzzles always go at the END of a list, so a place never changes. */
  const WAS = { case: 42, jargon: 56, shock: 7, brk: 7, gap: 7, mix: 28, rank: 28, staff: 28, path: 28 };
  const DECK = {};                                    /* by game: how long its list is now, and how a fresh day picks from it */
  const gameOf = k => (k === 'cdraft' ? 'case' : k);  /* a half-made plan is for that day's case */
  const mod = (a, n) => ((a % n) + n) % n;
  for (const [i, d] of Object.entries(D.days)) for (const [k, r] of Object.entries(d || {})) {
    const was = WAS[gameOf(k)];
    if (was && r && typeof r === 'object' && !Number.isInteger(r.p)) r.p = i % was;
  }
  /* the place in the list of the puzzle for day i: the saved game's own, or what a fresh day picks */
  const nth = (k, i) => {
    const { n, pick } = DECK[k], r = peek(i, k) || (k === 'case' ? peek(i, 'cdraft') : null);
    return r && r.p >= 0 && r.p < n ? r.p : pick(i);
  };
  /* Each game says how long its list is (n) and gets back its way to find a day's place in it. A fresh day takes its turn
     (i % n), unless the game gives an order (an array of places, played round and round) or its own rule (a function of i). */
  const deck = (k, n, by) => {
    DECK[k] = { n, pick: Array.isArray(by) ? i => by[mod(i, by.length)] : by || (i => mod(i, n)) };
    return i => nth(k, i);
  };

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); ok = true; } catch (e) { ok = false; } };
  const peek = (i, k) => (D.days[i] && D.days[i][k]) || null;
  const put = (i, k, rec) => {
    if (rec != null && DECK[gameOf(k)] && !Number.isInteger(rec.p)) rec.p = nth(gameOf(k), i);
    const d = D.days[i] || (D.days[i] = {});
    if (rec == null) delete d[k]; else d[k] = rec;
    if (!Object.keys(d).length) delete D.days[i];
    save();
    if (typeof Badges !== 'undefined' && rec != null && k !== 'cdraft') Badges.check();
  };
  return {
    get D() { return D; },
    get set() { return D.set; },
    get ok() { return ok; },
    save, peek, put, deck, nth,
    seen: k => !!D.seen[k],
    see: k => { if (!D.seen[k]) { D.seen[k] = true; save(); } },
    /* every game record for one game, by day: { 3: rec, 4: rec } */
    all: k => { const o = {}; for (const [i, d] of Object.entries(D.days)) if (d[k]) o[i] = d[k]; return o; },
    reset() { const set = D.set; D = fresh(); D.set = set; D.seen = { welcome: true }; save(); }
  };
})();

/* ---------- the shell ---------- */
const Shell = (() => {
  const $ = id => document.getElementById(id);
  const view = $('view'), tl = $('tl'), tr = $('tr'), stepsEl = $('steps'), progWrap = $('progwrap'), progEl = $('prog');
  const sheetEl = $('sheet'), sheetIn = $('sheet-in'), scrim = $('scrim'), toastEl = $('toast'), liveEl = $('live');
  const { esc, ic, gbp, sgn } = U;
  const FUND_START = 100000;
  const TITLES = [[0, 'Sole trader'], [115000, 'Partner'], [140000, 'Director'], [175000, 'Managing director'], [250000, 'Chair of a PLC']];
  const ORDER = ['case', 'jargon', 'shock', 'brk', 'gap'];
  const MORE = ['mix', 'rank', 'staff', 'path']; /* the newer games: optional and not needed for a finished day, each with its own stats and streak */
  const HASH = { today: '', case: 'case', jargon: 'jargon', shock: 'shockwave', brk: 'breakpoint', gap: 'cash-gap', mix: 'the-mix', rank: 'pecking-order', staff: 'staffroom', path: 'shortcut', tut: 'tutorial', rematch: 'rematch' };
  const VIEW_OF = Object.fromEntries(Object.entries(HASH).map(([k, v]) => [v, k]));
  const G = {}; /* the games, by id */
  /* what the website and app layer (web/platform.js) adds: a block in settings, its own buttons, where saves live */
  const EXT = { settings: [], acts: {}, where: 'in this browser' };
  const S = { view: 'today', real: Math.max(0, U.dayIndex()), sel: 0, pushed: false, wantHome: false, sheet: null, sheetClose: null, lastFocus: null };

  /* ---------- days ---------- */
  const test = () => !!Store.set.test;
  const today = () => (test() && Number.isInteger(Store.D.pretend) ? Store.D.pretend : S.real);
  const live = i => i === today(); /* a game played on its own day counts towards the Fund, streak and stats */
  const locked = i => !test() && i > S.real;
  /* the four monthly games can only be played in their own month */
  const playable = (id, i) => !MORE.includes(id) || EXCL.period(i).id === id;
  function select(i) {
    i = Math.max(0, i);
    if (test()) { Store.D.pretend = i === S.real ? null : i; Store.save(); }
    else if (i > S.real) return;
    S.sel = i;
  }

  /* ---------- the Fund and the streak ---------- */
  const counted = i => { const c = Store.peek(i, 'case'); return !!c && !c.prac; };
  function fund(excl) {
    let f = FUND_START;
    for (const [k, d] of Object.entries(Store.D.days)) if (+k !== excl && d.case && !d.case.prac && Number.isFinite(d.case.fund)) f += d.case.fund;
    return f;
  }
  const titleOf = f => { let t = TITLES[0]; for (const x of TITLES) if (f >= x[0]) t = x; return t; };
  const nextTitle = f => TITLES.find(x => x[0] > f) || null;
  function streak() {
    let k = today(), n = 0;
    if (!counted(k)) k--;
    while (k >= 0 && counted(k)) { n++; k--; }
    return n;
  }
  function bestStreak() {
    const ks = Object.keys(Store.D.days).map(Number).filter(counted).sort((a, b) => a - b);
    let best = 0, run = 0, prev = null;
    for (const k of ks) { run = prev === k - 1 ? run + 1 : 1; prev = k; best = Math.max(best, run); }
    return best;
  }

  /* ---------- app bar ---------- */
  const fundBtn = () => `<button type="button" class="fund" id="fund" data-act="fundsheet" aria-label="Your Fund: ${esc(U.plain(gbp(fund())))}"><span class="fund-l">Fund</span><b>${gbp(fund())}</b></button>`;
  const toolBtn = (act, icon, label, extra = '') => `<button type="button" class="tool" data-act="${act}" ${extra} aria-label="${label}" title="${label}">${ic(icon)}</button>`;
  const gear = () => toolBtn('settings', 'gear', 'Settings', 'aria-haspopup="dialog"');
  /* cfg: { title, pill, tools: [[act, icon, label, extra]], fund: bool, skip, steps: [[id, label, state, can]], prog: 0..1 }
     skip ('Skip the tutorial') puts a Skip button, back to Today, where the settings gear goes */
  function head(cfg = {}) {
    document.body.classList.toggle('stepped', !!cfg.steps);
    if (S.view === 'today') {
      tl.innerHTML = `<button class="logo" type="button" data-act="home" aria-label="Turnaround: today">${U.LOGO(26)}Turnaround</button>`;
    } else {
      tl.innerHTML = `<button class="backbtn" type="button" data-act="home" aria-label="Back to today" title="Today">${ic('back', 26)}</button><span class="ttl">${esc(cfg.title || '')}</span>${cfg.pill ? `<span class="ttl-pill">${esc(cfg.pill)}</span>` : ''}`;
    }
    tr.innerHTML = (cfg.tools || []).map(t => toolBtn(...t)).join('') + (cfg.fund ? fundBtn() : '') + (cfg.skip ? `<button type="button" class="skip" data-act="home" aria-label="${esc(cfg.skip)}">Skip</button>` : gear());
    stepsEl.innerHTML = cfg.steps ? cfg.steps.map(([id, label, st, can]) => `<li class="${st}">${can ? `<button type="button" data-act="go" data-to="${id}"><i></i>${label}</button>` : `<button type="button" disabled ${st === 'now' ? 'aria-current="step"' : ''}><i></i>${label}</button>`}</li>`).join('') : '';
    progWrap.hidden = cfg.prog == null;
    if (cfg.prog != null) progEl.style.width = (cfg.prog * 100) + '%';
  }
  const popFund = () => { const f = $('fund'); if (f) { f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); } };
  const syncFund = () => { const f = $('fund'); if (f) { f.querySelector('b').textContent = U.plain(gbp(fund())); f.setAttribute('aria-label', 'Your Fund: ' + U.plain(gbp(fund()))); } };

  /* ---------- sheets ---------- */
  function sheet(html, o = {}) {
    if (!sheetEl.hidden && S.lastFocus) o.from = S.lastFocus;
    S.lastFocus = o.from || document.activeElement;
    S.sheet = o.name || 'sheet'; S.sheetClose = o.onClose || null;
    clearToast();
    sheetIn.innerHTML = `<button class="x" type="button" data-act="close" aria-label="Close">${ic('x')}</button>${html}`;
    sheetEl.hidden = false; scrim.hidden = false;
    sheetIn.scrollTop = 0;
    const f = sheetIn.querySelector('[data-first]') || sheetIn.querySelector('.x');
    f.focus({ preventScroll: true });
  }
  function closeSheet() {
    if (!S.sheet) return;
    const cb = S.sheetClose;
    S.sheet = null; S.sheetClose = null;
    sheetEl.hidden = true; scrim.hidden = true;
    if (S.lastFocus && document.body.contains(S.lastFocus) && S.lastFocus !== document.body) S.lastFocus.focus({ preventScroll: true });
    S.lastFocus = null;
    if (cb) cb();
  }

  /* ---------- toasts and the screen reader line ---------- */
  let toastT = 0;
  function toast(html, ms) {
    toastEl.innerHTML = html;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(clearToast, ms || Math.min(7500, Math.max(2600, toastEl.textContent.length * 58)));
  }
  function clearToast() { clearTimeout(toastT); toastEl.classList.remove('on'); }
  const say = t => { liveEl.textContent = ''; setTimeout(() => { liveEl.textContent = U.plain(t); }, 40); };

  /* ---------- settings ---------- */
  const SWITCH = {
    review: ['Show answers', ''],
    anim: ['Animate the six months', 'Watch the case’s bank balance move month by month. Off jumps straight to the end.'],
    test: ['Open any day', 'Play any day as if it were today.']
  };
  let swN = 0;
  const switchRow = (k, desc) => { const id = 'sw' + (++swN); return `<button type="button" class="switchrow" role="switch" aria-checked="${!!Store.set[k]}" data-act="toggle" data-key="${k}" aria-labelledby="${id}l" aria-describedby="${id}d"><span class="sw-txt"><b id="${id}l">${SWITCH[k][0]}</b><span id="${id}d">${desc || SWITCH[k][1]}</span></span><span class="sw" aria-hidden="true"><i></i></span></button>`; };
  const syncSwitches = () => document.querySelectorAll('[data-act=toggle]').forEach(b => b.setAttribute('aria-checked', !!Store.set[b.dataset.key]));
  function settings(from) {
    sheet(`<h2 id="sheet-t">Settings</h2>
    <p class="sethead">How to play</p>
    <div class="setlist"><button type="button" class="switchrow" data-act="tut"><span class="sw-txt"><b>Play the tutorial</b><span>One small case with a guide, about 2 minutes.</span></span><span class="tut-go" aria-hidden="true">${ic('right', 20)}</span></button></div>
    <p class="sethead">For testing</p>
    <div class="setlist">${switchRow('test')}</div>
    ${EXT.settings.map(f => f() || '').join('')}
    <button type="button" class="linkbtn warn" data-act="wipe">Clear my saved games</button>
    <p class="small">${Store.ok ? `Saved ${EXT.where} only.` : 'Games aren’t saved in this browser.'}</p>`, { from, name: 'settings' });
  }
  let wipeArmed = 0;
  function wipe(btn) {
    if (!wipeArmed) {
      btn.textContent = 'Tap again to clear every game';
      wipeArmed = setTimeout(() => { wipeArmed = 0; if (document.body.contains(btn)) btn.textContent = 'Clear my saved games'; }, 4000);
      return;
    }
    clearTimeout(wipeArmed); wipeArmed = 0;
    Store.reset();
    for (const g of Object.values(G)) if (g.reset) g.reset();
    S.sel = today();
    closeSheet();
    render();
    toast('Cleared. Every day is unplayed again, and your Fund is back to £100,000.');
  }
  function toggle(k) {
    Store.set[k] = !Store.set[k];
    let moved = false;
    if (k === 'test') {
      /* test on: the day on screen becomes "today"; test off: back to the real calendar */
      if (Store.set.test) Store.D.pretend = S.sel === S.real ? null : S.sel;
      else { Store.D.pretend = null; if (S.sel > S.real) { S.sel = S.real; moved = true; } }
    }
    Store.save(); syncSwitches();
    if (k === 'test') {
      if (S.view === 'today') { head({ fund: true }); Hub.render(view); }
      else if (moved) { closeSheet(); render(); toast('Open any day is off, so you’re back on today’s game.'); return; }
    }
    const g = cur(); if (g && g.onSetting) g.onSetting(k);
  }

  /* ---------- the Fund sheet ---------- */
  function fundSheet(from) {
    const f = fund(), t = titleOf(f), nx = nextTitle(f), str = streak();
    const lo = t[0], hi = nx ? nx[0] : t[0], pc = nx ? Math.max(4, Math.min(100, (f - Math.max(FUND_START, lo)) / (hi - Math.max(FUND_START, lo)) * 100)) : 100;
    const week = [], mon = today() - (today() % 7);
    for (let i = mon; i < mon + 7; i++) { const c = Store.peek(i, 'case'); if (c && !c.prac) week.push(c.fund); }
    const wk = week.reduce((a, b) => a + b, 0);
    sheet(`<h2 id="sheet-t">Your Fund</h2>
    <div class="fs-top"><b class="fs-big">${gbp(f)}</b><span class="stamp" style="--rot:-3deg;font-size:18px">${esc(t[1])}</span></div>
    ${nx ? `<div class="fs-track" aria-hidden="true"><i style="width:${pc}%"></i></div><p class="small" style="margin:6px 0 12px">${gbp(nx[0] - f)} more to become <b>${esc(nx[1])}</b>.</p>` : '<p class="small" style="margin:6px 0 12px">You’ve reached the top of the ladder.</p>'}
    <p>Stake up to £30,000 of it on each day’s case. If the company survives, you get the stake back plus <span class="nw">(score − 50)%</span>. If it goes under, the stake is gone.</p>
    <ol class="ladder">${TITLES.map(x => `<li class="${x === t ? 'on' : f >= x[0] ? 'past' : ''}"><span>${esc(x[1])}</span><b>${x[0] ? 'from ' + U.kgbp(x[0]) : 'to start'}</b></li>`).join('')}</ol>
    <p class="small">This week: ${week.length ? `${week.length} ${week.length === 1 ? 'case' : 'cases'}, ${wk ? sgn(wk) : 'no change'}` : 'no cases yet'}. Streak ${str}, best ${Math.max(str, bestStreak())}.</p>
    <button class="btn alt" type="button" data-act="recap">${ic('share')}Weekly recap</button>
    <button class="btn alt" type="button" data-act="friends" style="margin-top:8px">${ic('star')}Friends leaderboard</button>
    <button class="btn alt" type="button" data-act="badges">${ic('star')}Badges <span class="nw">(${Badges.count()}/${Badges.total})</span></button>`, { from, name: 'fund' });
  }

  /* ---------- the weekly recap: the week's case scores, Fund change and streak, shared as the same picture card ---------- */
  function recapData(i) {
    const mon = i - (i % 7), days = [];
    let n = 0, sum = 0, fnd = 0;
    for (let k = mon; k < mon + 7; k++) {
      const c = Store.peek(k, 'case'), ok = c && !c.prac && Number.isFinite(c.score);
      days.push({ d: U.DAYS[U.dateOf(k).getDay()].slice(0, 3), score: ok ? c.score : null, bad: !!(ok && !c.survived) });
      if (ok) { n++; sum += c.score; fnd += Number.isFinite(c.fund) ? c.fund : 0; }
    }
    return { mon, days, n, avg: n ? Math.round(sum / n) : 0, fund: fnd, streak: streak() };
  }
  function recapText(i) {
    const r = recapData(i);
    const out = [`Turnaround: Weekly recap · ${U.shortDate(U.dateOf(r.mon))} to ${U.shortDate(U.dateOf(r.mon + 6))}`];
    out.push(r.n ? `${r.n} ${r.n === 1 ? 'case' : 'cases'}, average ${r.avg}/100` : 'No cases this week');
    out.push(r.days.map(x => `${x.d} ${x.score == null ? '-' : x.score}`).join(' · '));
    out.push(`Fund ${r.fund ? U.sgn(r.fund) : 'unchanged'} · Streak ${r.streak}`);
    return U.plain(out.join('\n'));
  }
  function recapSheet(from, i) {
    const r = recapData(i == null ? today() : i), t = recapText(i == null ? today() : i);
    sheet(`<h2 id="sheet-t">Your week</h2>
    <p class="small" style="margin:0 0 10px">${esc(U.shortDate(U.dateOf(r.mon)))} to ${esc(U.shortDate(U.dateOf(r.mon + 6)))}</p>
    <ol class="ladder recap">${r.days.map(x => `<li><span>${esc(x.d)}</span><b>${x.score == null ? '–' : x.score + (x.bad ? ' (went under)' : '')}</b></li>`).join('')}</ol>
    <p>${r.n ? `<b>${r.n} ${r.n === 1 ? 'case' : 'cases'}</b>, average <b>${r.avg}</b>. ` : 'No cases played yet this week. '}Fund <b class="nw">${r.fund ? sgn(r.fund) : 'unchanged'}</b>. Streak <b>${r.streak}</b>.</p>
    <button class="btn" type="button" data-act="sharerecap" data-first>${ic('share')}Share my week</button>`, { from, name: 'recap' });
  }

  /* ---------- the day's share text ---------- */
  function dayText(i) {
    const d = U.dateOf(i), out = [`Turnaround No. ${i + 1} · ${U.shortDate(d)}`];
    for (const id of [...ORDER, ...MORE]) { const s = G[id] && G[id].status(i); if (s && s.share) out.push(s.share); }
    const c = Store.peek(i, 'case');
    if (c && !c.prac) out.push(`Fund ${c.fund ? U.sgn(c.fund) : 'unchanged'} · Streak ${streak()}`);
    return U.plain(out.join('\n'));
  }
  /* ---------- the picture scorecard ----------
     Every share button hands its plain result text to copyText, which draws it as a PNG card and opens the share sheet. */
  const SQ = { '🟨': '#ffd84d', '🟧': '#ff9d2e', '⬜': '#ffffff', '⬛': '#111111', '🟥': '#cf2a17', '🟩': '#2fa84f', '🟦': '#2448ff', '🟪': '#8a4dff', '🟫': '#8a5a2b' };
  const SQRE = /([🟥🟧🟨🟩🟦🟪🟫⬛⬜]+)/u;
  function cardParse(text, dateStr) {
    const lines = String(text).split('\n').map(l => l.trim()).filter(Boolean);
    const m = /^Turnaround:?\s*(.*?)\s*(?:No\.\s*(\d+))?\s*(\(practice\))?\s*(?:·\s*(.*))?$/.exec(lines.shift() || '') || [];
    let streak = 0;
    const body = [];
    for (const l of lines) {
      const parts = l.split(' · ').filter(x => {
        const k = /^Streak (\d+)$/.exec(x);
        if (k) { streak = +k[1]; return false; }
        return true;
      });
      if (parts.length) body.push(parts.join(' · '));
    }
    return { game: (m[1] || '').replace(/^The /, 'The ') || 'Your day', no: m[2] || '', practice: !!m[3], date: m[4] || dateStr || '', body, streak };
  }
  async function cardBlob(text) {
    const d = cardParse(text, U.shortDate(U.dateOf(S.sel)));
    try { await Promise.all([document.fonts.load('800 40px Rubik'), document.fonts.load('500 30px Rubik')]); } catch (e) { /* system font */ }
    const W = 1080, PAD = 64, IN = 56, F = 'Rubik, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    const meas = document.createElement('canvas').getContext('2d');
    const wrap = (t, font, max) => {
      meas.font = font;
      const out = []; let cur = '';
      for (const w of t.split(' ')) { const tr = cur ? cur + ' ' + w : w; if (meas.measureText(tr).width > max && cur) { out.push(cur); cur = w; } else cur = tr; }
      if (cur) out.push(cur);
      return out;
    };
    const maxW = W - 2 * PAD - 2 * IN;
    /* lay everything out first so the card is as tall as it needs to be */
    const items = [];
    let y = PAD + IN;
    const head = wrap(d.game, `800 84px ${F}`, maxW);
    y += 54 + 28;                               /* brand row */
    const gameY = y + 70; y += head.length * 92 + 8;
    const sub = [d.no ? `No. ${d.no}` : '', d.date].filter(Boolean).join(' · ');
    const subY = y + 30; y += 56;
    y += 18; const ruleY = y; y += 34;
    d.body.forEach((line, k) => {
      const segs = line.split(SQRE).filter(Boolean).map(t => (SQRE.test(t) ? { sq: [...t] } : { t }));
      const hero = k === 0 && !segs.some(x => x.sq);
      const size = hero ? 50 : 40, wt = hero ? 800 : 600, font = `${wt} ${size}px ${F}`;
      if (segs.length === 1 && segs[0].t) {
        const ls = wrap(segs[0].t, font, maxW);
        ls.forEach(t => { items.push({ k: 't', t, font, y: y + size, hero }); y += size * 1.3; });
        y += hero ? 22 : 14;
      } else {
        const sqs = 52, gap = 10; let x = 0; const row = [];
        segs.forEach(sg => {
          if (sg.sq) { row.push({ sq: sg.sq, x }); x += sg.sq.length * (sqs + gap) + 10; }
          else { meas.font = font; row.push({ t: sg.t.trim(), x }); x += meas.measureText(sg.t.trim()).width + 24; }
        });
        items.push({ k: 'r', row, font, size, sqs, gap, y: y + sqs / 2 });
        y += sqs + 22;
      }
    });
    const chipY = d.streak ? y + 8 : 0;
    if (d.streak) y += 92;
    y += 22; const footY = y + 28; y += 52;
    const H = Math.round(y + IN + PAD);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.textBaseline = 'alphabetic';
    /* the yellow desk, the white index card with its thick ink edge and hard shadow */
    g.fillStyle = '#ffd84d'; g.fillRect(0, 0, W, H);
    const rr = (x, y2, w, h, r) => { g.beginPath(); g.roundRect(x, y2, w, h, r); };
    const cx = PAD, cy = PAD, cw = W - 2 * PAD, ch = H - 2 * PAD;
    g.fillStyle = '#111'; rr(cx + 14, cy + 14, cw, ch, 28); g.fill();
    g.fillStyle = '#fffbe6'; rr(cx, cy, cw, ch, 28); g.fill();
    g.lineWidth = 6; g.strokeStyle = '#111'; rr(cx, cy, cw, ch, 28); g.stroke();
    const L = cx + IN;
    /* brand */
    g.save(); g.translate(L, cy + IN - 2); g.scale(2.2, 2.2);
    g.lineWidth = 3.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#2448ff';
    g.stroke(new Path2D('M3 5c0 9 4 14 9 14s8-5 8-12')); g.stroke(new Path2D('M15.5 9.5 20 4.5l2.5 6')); g.restore();
    g.fillStyle = '#111'; g.font = `800 44px ${F}`; g.fillText('Turnaround', L + 72, cy + IN + 36);
    if (d.practice) {
      g.font = `700 28px ${F}`; const tw = g.measureText('Practice').width;
      g.fillStyle = '#111'; rr(cx + cw - IN - tw - 36, cy + IN - 2, tw + 36, 50, 25); g.fill();
      g.fillStyle = '#ffd84d'; g.fillText('Practice', cx + cw - IN - tw - 18, cy + IN + 33);
    }
    g.fillStyle = '#111'; g.font = `800 84px ${F}`;
    head.forEach((t, k) => g.fillText(t, L, gameY + k * 92));
    g.fillStyle = '#56595f'; g.font = `500 32px ${F}`; g.fillText(sub, L, subY + 6);
    g.fillStyle = '#111'; g.fillRect(L, ruleY, cw - 2 * IN, 5);
    for (const it of items) {
      if (it.k === 't') { g.font = it.font; g.fillStyle = it.hero ? '#2448ff' : '#111'; g.fillText(it.t, L, it.y); }
      else {
        for (const r of it.row) {
          if (r.sq) r.sq.forEach((e, n) => {
            const sx = L + r.x + n * (it.sqs + it.gap), sy = it.y - it.sqs / 2;
            if (SQ[e]) { g.fillStyle = SQ[e]; rr(sx, sy, it.sqs, it.sqs, 11); g.fill(); g.lineWidth = 4; g.strokeStyle = '#111'; rr(sx, sy, it.sqs, it.sqs, 11); g.stroke(); }
            else { g.font = `${it.sqs - 8}px ${F}`; g.fillStyle = '#111'; g.fillText(e, sx, sy + it.sqs - 10); }
          });
          else { g.font = it.font; g.fillStyle = '#111'; g.fillText(r.t, L + r.x, it.y + it.size * 0.35); }
        }
      }
    }
    if (d.streak) {
      g.font = `800 40px ${F}`; const t = `${d.streak} day streak`, tw = g.measureText(t).width;
      g.fillStyle = '#ff9d2e'; rr(L, chipY, tw + 100, 76, 38); g.fill(); g.lineWidth = 5; g.strokeStyle = '#111'; rr(L, chipY, tw + 100, 76, 38); g.stroke();
      g.save(); g.translate(L + 22, chipY + 14); g.scale(2, 2); g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#111'; g.fillStyle = '#fff4c4';
      for (const pth of ['M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.6-8.3.3 1.9 1.2 3 2.3 3.6C11.6 7 13 4.6 15.4 3c-.4 2.9.8 4.6 2 6.3 1 1.5 1.6 3 1.6 5.2 0 3.8-3 6.5-7 6.5Z']) { const q = new Path2D(pth); g.fill(q); g.stroke(q); }
      g.restore();
      g.fillStyle = '#111'; g.fillText(t, L + 76, chipY + 52);
    }
    const site = String((window.TURNAROUND_BUILD || {}).site || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    g.fillStyle = '#56595f'; g.font = `500 28px ${F}`; g.fillText(site ? `Play today's case: ${site}` : 'A daily business puzzle game', L, footY);
    return { blob: await new Promise(r => c.toBlob(r, 'image/png')), canvas: c, data: d };
  }
  const fileName = d => `turnaround-${(d.game || 'result').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}${d.no ? '-' + d.no : ''}.png`;
  let nativeShare = null, shareNote = '';
  async function copyOnly(text, btn, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied the text. Paste it anywhere.');
      if (btn) { const was = btn.innerHTML; btn.innerHTML = ic('check') + 'Copied'; setTimeout(() => { if (document.body.contains(btn)) btn.innerHTML = was; }, 2000); }
    } catch (e) {
      sheet(`<h2 id="sheet-t">${esc(label || 'Your result')}</h2><pre class="share" id="sharepre">${esc(text)}</pre><p class="small">Copying was blocked here, so the text is selected. Copy it from there.</p>`, { from: btn, name: 'share' });
      const pre = $('sharepre'), rg = document.createRange(), sel = getSelection();
      rg.selectNodeContents(pre); sel.removeAllRanges(); sel.addRange(rg);
    }
  }
  /* draws the card, then: the phone's own share sheet with the picture (the app's native bridge, else the browser's
     Web Share with files). Where files can't be shared (an older app, a desktop browser) the card is shown in a sheet
     with Save picture and Copy text, so the picture is always there to take. */
  async function copyText(text, btn, label) {
    let made = null;
    try { made = await cardBlob(text); } catch (e) { made = null; }
    if (!made || !made.blob) return copyOnly(text, btn, label);
    const name = fileName(made.data), title = label || 'Your result';
    const file = new File([made.blob], name, { type: 'image/png' });
    /* the words that travel with the picture: a short friendly line and the link, not the whole text scorecard */
    const link = String((window.TURNAROUND_BUILD || {}).site || '').replace(/\/?$/, '');
    const g = made.data.game, what = /^(Your day|)$/.test(g) ? 'score' : g.replace(/^The /, '') + ' score';
    const caption = `Look at my Turnaround ${/^Weekly recap/.test(g) ? 'week' : what + ' today'}!${link ? ' Try it: ' + link : ''}`;
    const canWeb = () => { try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) { return false; } };
    const go = async () => {
      if (nativeShare) await nativeShare({ blob: made.blob, name, text: caption, title });
      else await navigator.share({ files: [file], text: caption, title });
    };
    if (nativeShare || canWeb()) {
      try { await go(); return; } catch (e) {
        if (e && e.name === 'AbortError') return;   /* they closed the share sheet */
      }
    }
    const url = URL.createObjectURL(made.blob);
    sheet(`<h2 id="sheet-t">${esc(title)}</h2>
      <img class="sharecard" src="${url}" alt="Your scorecard: ${esc(U.plain(text).replace(/\n/g, '. '))}">
      <div class="sharebtns">${canWeb() || nativeShare ? `<button class="btn" type="button" id="sc-share" data-first>${ic('share')}Share</button>` : ''}<a class="btn${canWeb() || nativeShare ? ' alt' : ''}" id="sc-save" href="${url}" download="${esc(name)}">Save picture</a><button class="btn alt" type="button" id="sc-copy">${ic('copy')}Copy text</button></div>
      ${shareNote ? `<p class="small">${shareNote}</p>` : ''}`, { from: btn, name: 'share' });
    const sh = $('sc-share'), cp = $('sc-copy');
    if (sh) sh.onclick = () => go().catch(() => {});
    if (cp) cp.onclick = () => copyOnly(text, cp, label);
  }

  /* ---------- moving between screens ---------- */
  const cur = () => (S.view === 'today' ? null : G[S.view]);
  let mounted = null;
  function render(focus = true) {
    closeSheet(); clearToast();
    if (mounted && mounted.unmount) mounted.unmount();
    mounted = null;
    document.body.dataset.view = S.view;
    view.className = 'view v-' + S.view;
    if (S.view === 'today') { head({ fund: true }); Hub.render(view); }
    else { mounted = G[S.view]; mounted.mount(view, S.sel); }
    if (focus) { window.scrollTo(0, 0); const h = view.querySelector('h1, [data-focus]'); if (h) h.focus({ preventScroll: true }); }
  }
  function open(id) {
    if (!G[id] || !playable(id, S.sel)) return;
    if (locked(S.sel)) return;
    const from = S.view;
    S.view = id;
    render();
    try {
      if (location.hash.slice(1) === HASH[id]) return;
      /* from inside another game (the tutorial can be opened anywhere) it takes that game's place, so Back still goes to Today */
      if (from !== 'today') location.replace('#' + HASH[id]);
      else { S.pushed = true; location.hash = HASH[id]; }
    } catch (e) { /* no history here */ }
  }
  function home() {
    if (S.view === 'today') return;
    if (S.pushed) {
      S.pushed = false; S.wantHome = true;
      try { history.back(); } catch (e) { /* fall through */ }
      setTimeout(() => { if (S.wantHome) { S.wantHome = false; S.view = 'today'; render(); } }, 300);
      return;
    }
    S.view = 'today';
    render();
    try { if (location.hash) history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* no history here */ }
  }
  addEventListener('hashchange', () => {
    const v = VIEW_OF[location.hash.slice(1)] || 'today';
    if (v === 'today') { S.wantHome = false; S.pushed = false; }
    if (v !== S.view && (v === 'today' || (!locked(S.sel) && playable(v, S.sel)))) { S.view = v; render(); }
  });
  /* after a game: the next one not yet played today, or back to today */
  function next(from) {
    const i = S.sel, list = MORE.includes(from) ? MORE.filter(id => G[id] && playable(id, i)) : ORDER, k = list.indexOf(from);
    for (const id of [...list.slice(k + 1), ...list.slice(0, k)]) { const s = G[id].status(i); if (!s.done) return id; }
    return null;
  }
  const nextLabel = id => (id ? `Next: ${G[id].name}` : 'See your day');
  const goNext = from => { const n = next(from); if (n) { S.view = n; render(); try { location.replace('#' + HASH[n]); } catch (e) { /* no history here */ } } else home(); };

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act],[data-term],[data-k]');
    if (!t || t.disabled) return;
    const a = t.dataset.act;
    if (a === 'home') { closeSheet(); home(); }
    else if (a === 'close') closeSheet();
    else if (a === 'settings') settings(t);
    else if (a === 'toggle') toggle(t.dataset.key);
    else if (a === 'wipe') wipe(t);
    else if (a === 'fundsheet') fundSheet(t);
    else if (a === 'untoast') clearToast();
    else if (a === 'open') { closeSheet(); open(t.dataset.g); }
    else if (a === 'next') { closeSheet(); goNext(t.dataset.from); }
    else if (a === 'recap') { clearToast(); recapSheet(t); }
    else if (a === 'badges') { clearToast(); Badges.sheet(t); }
    else if (a === 'sharerecap') copyText(recapText(today()), t, 'Your week');
    else if (a === 'shareday') copyText(dayText(S.sel), t, 'Your day');
    else if (EXT.acts[a]) EXT.acts[a](t, e);
    else if (S.view === 'today') Hub.act(a, t, e);
    else if (cur() && cur().act) cur().act(a, t, e);
  });
  document.addEventListener('keydown', e => {
    if (S.sheet) {
      if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
      if (e.key === 'Tab') {
        const f = [...sheetIn.querySelectorAll('button:not([disabled]),[href],input,[tabindex="0"]')];
        if (!f.length) return;
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
      return;
    }
    if (e.key === 'Escape' && toastEl.classList.contains('on')) { clearToast(); return; }
    const g = cur();
    if (g && g.key) g.key(e);
    else if (S.view === 'today' && Hub.key) Hub.key(e);
  });
  /* the clock: countdowns, and a new day at midnight */
  setInterval(() => {
    const r = Math.max(0, U.dayIndex());
    if (r !== S.real) {
      const was = S.sel === today();
      S.real = r;
      if (was && !Number.isInteger(Store.D.pretend)) { S.sel = r; if (S.view === 'today') { render(false); toast('A new day is ready.'); } }
      return;
    }
    document.querySelectorAll('[data-cd]').forEach(el => { el.textContent = U.clock(); });
  }, 1000);

  function boot(games) {
    Object.assign(G, games);
    S.sel = today();
    const v = VIEW_OF[location.hash.slice(1)];
    if (v && v !== 'today' && G[v] && playable(v, S.sel)) { S.view = v; S.pushed = false; }
    render(false);
    if (S.view === 'today' && !Hub.greet()) nudge();
  }
  /* a gentle reminder, once a day: a streak is running and today's case isn't played yet */
  function nudge() {
    const t = today(), n = streak();
    /* Sundays: the week's recap, once, if any case was played in it */
    if (t % 7 === 6 && S.sel === t && Store.D.seen.recap !== t && recapData(t).n) {
      Store.D.seen.recap = t; Store.save();
      toast('Your week is ready. <button type="button" class="btn alt" data-act="recap" style="margin-left:8px;padding:4px 12px;min-height:0">See recap</button>', 7000);
      return;
    }
    /* once a week: the new Rematch is ready */
    const w = Math.floor(t / 7), re = S.sel === t && Store.D.seen.rematchWeek !== w && G.rematch ? G.rematch.status() : null;
    if (re && re.state === 'new') {
      Store.D.seen.rematchWeek = w; Store.save();
      toast(`${re.n === 1 ? 'A question' : `${re.n} questions`} you got wrong ${re.n === 1 ? 'is' : 'are'} back for a Rematch. <button type="button" class="btn alt" data-act="open" data-g="rematch" style="margin-left:8px;padding:4px 12px;min-height:0">Play</button>`, 7000);
      return;
    }
    if (n < 1 || S.sel !== t || counted(t) || Store.D.seen.nudge === t) return;
    Store.D.seen.nudge = t; Store.save();
    toast(`Your ${n}-day streak is alive. Play today’s case to keep it going.`, 5200);
  }
  return {
    boot, render, open, home, next, nextLabel, head, sheet, closeSheet, toast, clearToast, say, copyText, cardBlob, dayText, switchRow, syncSwitches, popFund, syncFund,
    fund, titleOf, nextTitle, streak, bestStreak, counted, today, live, locked, select, test,
    get sel() { return S.sel; }, get real() { return S.real; }, get view() { return S.view; }, get sheetOpen() { return !!S.sheet; },
    G, ORDER, MORE, FUND_START, playable,
    /* for web/platform.js: settings(f) adds f() to the settings sheet, act(name, f) handles data-act="name", where(text) words the save note */
    setShare: (f, note) => { nativeShare = f; shareNote = note || ''; },
    extend: { settings: f => { EXT.settings.push(f); }, act: (a, f) => { EXT.acts[a] = f; }, where: t => { EXT.where = t; } },
    /* where saved games live, worded for a sentence: "in this browser" on the website, "in this app" on Android */
    saved: () => EXT.where
  };
})();
