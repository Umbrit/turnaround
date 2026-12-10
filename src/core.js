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
  const fresh = () => ({ v: 1, set: { ...SET0 }, seen: {}, pretend: null, days: {} });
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
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); ok = true; } catch (e) { ok = false; } };
  const peek = (i, k) => (D.days[i] && D.days[i][k]) || null;
  const put = (i, k, rec) => {
    const d = D.days[i] || (D.days[i] = {});
    if (rec == null) delete d[k]; else d[k] = rec;
    if (!Object.keys(d).length) delete D.days[i];
    save();
  };
  return {
    get D() { return D; },
    get set() { return D.set; },
    get ok() { return ok; },
    save, peek, put,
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
  const HASH = { today: '', case: 'case', jargon: 'jargon', shock: 'shockwave', brk: 'breakpoint', gap: 'cash-gap', mix: 'the-mix', rank: 'pecking-order', staff: 'staffroom', path: 'shortcut' };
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
  /* cfg: { title, pill, tools: [[act, icon, label, extra]], fund: bool, steps: [[id, label, state, can]], prog: 0..1 } */
  function head(cfg = {}) {
    document.body.classList.toggle('stepped', !!cfg.steps);
    if (S.view === 'today') {
      tl.innerHTML = `<button class="logo" type="button" data-act="home" aria-label="Turnaround: today">${U.LOGO(26)}Turnaround</button>`;
    } else {
      tl.innerHTML = `<button class="backbtn" type="button" data-act="home" aria-label="Back to today" title="Today">${ic('back', 26)}</button><span class="ttl">${esc(cfg.title || '')}</span>${cfg.pill ? `<span class="ttl-pill">${esc(cfg.pill)}</span>` : ''}`;
    }
    tr.innerHTML = (cfg.tools || []).map(t => toolBtn(...t)).join('') + (cfg.fund ? fundBtn() : '') + gear();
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
    review: ['Detailed review', 'After each game, show the full debrief: what every move or guess did, the clues and the best answer.'],
    anim: ['Animate the six months', 'Watch the case’s bank balance move month by month. Off jumps straight to the end.'],
    hard: ['Jargon hard mode', 'No suggestions while you type. Only real terms still count.'],
    test: ['Open any day (for testing)', 'Tap any day of the week to play it as if it were today. Off plays by the real rules: past days are practice and future days stay locked.']
  };
  let swN = 0;
  const switchRow = (k, desc) => { const id = 'sw' + (++swN); return `<button type="button" class="switchrow" role="switch" aria-checked="${!!Store.set[k]}" data-act="toggle" data-key="${k}" aria-labelledby="${id}l" aria-describedby="${id}d"><span class="sw-txt"><b id="${id}l">${SWITCH[k][0]}</b><span id="${id}d">${desc || SWITCH[k][1]}</span></span><span class="sw" aria-hidden="true"><i></i></span></button>`; };
  const syncSwitches = () => document.querySelectorAll('[data-act=toggle]').forEach(b => b.setAttribute('aria-checked', !!Store.set[b.dataset.key]));
  function settings(from) {
    sheet(`<h2 id="sheet-t">Settings</h2>
    <div class="setlist">${switchRow('review')}${switchRow('anim')}${switchRow('hard')}</div>
    <p class="sethead">For testing</p>
    <div class="setlist">${switchRow('test')}</div>
    ${EXT.settings.map(f => f() || '').join('')}
    <button type="button" class="linkbtn warn" data-act="wipe">Clear my saved games</button>
    <p class="small" style="margin-top:12px">${Store.ok ? `Your games and settings are saved ${EXT.where} only.` : 'This browser isn’t saving games, so they last until you close the page.'} Every company and person in Turnaround is made up.</p>`, { from, name: 'settings' });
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
    <p class="small">This week: ${week.length ? `${week.length} ${week.length === 1 ? 'case' : 'cases'}, ${wk ? sgn(wk) : 'no change'}` : 'no cases yet'}. Streak ${str}, best ${Math.max(str, bestStreak())}.</p>`, { from, name: 'fund' });
  }

  /* ---------- the day's share text ---------- */
  function dayText(i) {
    const d = U.dateOf(i), out = [`Turnaround No. ${i + 1} · ${U.shortDate(d)}`];
    for (const id of [...ORDER, ...MORE]) { const s = G[id] && G[id].status(i); if (s && s.share) out.push(s.share); }
    const c = Store.peek(i, 'case');
    if (c && !c.prac) out.push(`Fund ${c.fund ? U.sgn(c.fund) : 'unchanged'} · Streak ${streak()}`);
    return U.plain(out.join('\n'));
  }
  async function copyText(text, btn, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied. Paste it anywhere.');
      if (btn) { const was = btn.innerHTML; btn.innerHTML = ic('check') + 'Copied'; setTimeout(() => { if (document.body.contains(btn)) btn.innerHTML = was; }, 2000); }
    } catch (e) {
      sheet(`<h2 id="sheet-t">${esc(label || 'Your result')}</h2><pre class="share" id="sharepre">${esc(text)}</pre><p class="small">Copying was blocked here, so the text is selected. Copy it from there.</p>`, { from: btn, name: 'share' });
      const pre = $('sharepre'), rg = document.createRange(), sel = getSelection();
      rg.selectNodeContents(pre); sel.removeAllRanges(); sel.addRange(rg);
    }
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
    if (!G[id]) return;
    if (locked(S.sel)) return;
    S.view = id;
    render();
    try { if (location.hash.slice(1) !== HASH[id]) { S.pushed = true; location.hash = HASH[id]; } } catch (e) { /* no history here */ }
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
    if (v !== S.view && (v === 'today' || !locked(S.sel))) { S.view = v; render(); }
  });
  /* after a game: the next one not yet played today, or back to today */
  function next(from) {
    const i = S.sel, list = MORE.includes(from) ? MORE.filter(id => G[id]) : ORDER, k = list.indexOf(from);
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
    if (v && v !== 'today' && G[v]) { S.view = v; S.pushed = false; }
    render(false);
    if (!Store.seen('welcome') && S.view === 'today') Hub.welcome();
  }
  return {
    boot, render, open, home, next, nextLabel, head, sheet, closeSheet, toast, clearToast, say, copyText, dayText, switchRow, syncSwitches, popFund, syncFund,
    fund, titleOf, nextTitle, streak, bestStreak, counted, today, live, locked, select, test,
    get sel() { return S.sel; }, get real() { return S.real; }, get view() { return S.view; }, get sheetOpen() { return !!S.sheet; },
    G, ORDER, MORE, FUND_START,
    /* for web/platform.js: settings(f) adds f() to the settings sheet, act(name, f) handles data-act="name", where(text) words the save note */
    extend: { settings: f => { EXT.settings.push(f); }, act: (a, f) => { EXT.acts[a] = f; }, where: t => { EXT.where = t; } },
    /* where saved games live, worded for a sentence: "in this browser" on the website, "in this app" on Android */
    saved: () => EXT.where
  };
})();
