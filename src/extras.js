/* Turnaround: shared parts for the quick extra games: the app bar, the how-to sheet, saving,
   share squares and the result block, so every extra looks and behaves the same. */
const XG = (() => {
  const { esc, ic } = U;
  /* a day's record for a game, with the practice flag fixed on its first save */
  function save(id, i, rec) {
    const old = Store.peek(i, id);
    rec.a = old ? !!old.a : !Shell.live(i);
    Store.put(i, id, rec);
    return rec;
  }
  const practice = (id, i) => { const r = Store.peek(i, id); return r ? !!r.a : !Shell.live(i); };
  /* the app bar: the game's name and number, then stats (for games that keep them) and how to play */
  function head(g, i, tools = []) {
    const st = g.out ? [['xstats', 'bars', `Your ${g.short || g.name} stats`, 'aria-haspopup="dialog"']] : [];
    Shell.head({ title: g.name, pill: `No. ${i + 1}`, tools: [...tools, ...st, ['xhelp', 'help', `How to play ${g.name}`, 'aria-haspopup="dialog"']] });
  }
  function help(g, from, first) {
    Shell.sheet(`<div class="xg-sheet"><h2 id="sheet-t">How to play ${esc(g.name)}</h2>
    ${g.intro ? `<p>${g.intro}</p>` : ''}
    <ol class="rules">${g.rules.map(([n, t]) => `<li><span class="ico">${ic(n, 20)}</span><span>${t}</span></li>`).join('')}</ol>
    ${g.helpNote ? `<p class="small">${g.helpNote}</p>` : ''}
    <button class="btn" type="button" data-act="close" data-first>${first ? esc(g.go || 'Play') : 'Back to the game'}</button></div>`, { from, name: 'xhelp', onClose: () => Store.see(g.id) });
  }
  /* squares: y solved or right, o close, w miss, b pass, r wrong way */
  const SQ = { y: '🟨', o: '🟧', w: '⬜', b: '⬛', r: '🟥' };
  const sqText = m => m.map(k => SQ[k] || '⬜').join('');
  const sqHTML = (m, label) => `<span class="xsq"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"'}>${m.map(k => `<i class="q-${k}"></i>`).join('')}</span>`;
  /* stats for a game that keeps them, from games played on their own day (practice never counts).
     g.out(rec, i) says how a finished game went: { win, b } (b is its bar in the chart), or null while unfinished. */
  function stats(g) {
    const all = Store.all(g.id), out = k => { const r = all[k]; return r && !r.a ? g.out(r, +k) : null; };
    const rows = Object.keys(all).map(Number).filter(k => out(k)).sort((a, b) => a - b);
    const dist = g.bars.map(() => 0);
    let won = 0, best = 0, run = 0, prev = null;
    for (const k of rows) {
      const o = out(k);
      dist[o.b]++;
      if (o.win) { won++; run = prev === k - 1 ? run + 1 : 1; prev = k; } else { run = 0; prev = null; }
      best = Math.max(best, run);
    }
    /* the streak runs back from today, or from yesterday while today is still to play */
    let cur = 0, k = Shell.today();
    if (!out(k)) k--;
    while (k >= 0 && out(k) && out(k).win) { cur++; k--; }
    return { played: rows.length, won, pct: rows.length ? Math.round((won / rows.length) * 100) : 0, cur, best, dist };
  }
  function statsSheet(g, from) {
    const st = stats(g), i = Shell.today(), r = Store.peek(i, g.id), mine = r && !r.a ? g.out(r, i) : null;
    const max = Math.max(1, ...st.dist);
    const bars = g.bars.map(([lab, aria], k) => `<div class="${mine && mine.b === k ? 'me' : ''}"><span${aria ? ` aria-label="${esc(aria)}"` : ''}>${lab}</span><i style="width:${Math.max(10, (st.dist[k] / max) * 100)}%">${st.dist[k]}</i></div>`).join('');
    const soon = Shell.live(i) && i === Shell.real;
    Shell.sheet(`<div class="xg-sheet"><h2 id="sheet-t">Your ${esc(g.short || g.name)} stats</h2>
    <div class="figs"><div><b>${st.played}</b><span>Played</span></div><div><b>${st.pct}%</b><span>${esc(g.winWord || 'Solved')}</span></div><div><b>${st.cur}</b><span>Streak</span></div><div><b>${st.best}</b><span>Best streak</span></div></div>
    <h3>${esc(g.barsTitle)}</h3>
    <div class="dist">${bars}</div>
    <p class="small" style="margin-top:14px">${esc(g.streakRule)}${soon ? ` Next ${esc(g.noun || 'game')} in <b data-cd>${U.clock()}</b>.` : ''}</p>
    <button class="btn" type="button" data-act="close" data-first>Back to the game</button></div>`, { from, name: 'xstats' });
  }
  /* the games with their own stats show the streak beside the result, or a Practice tag in its place */
  const streakTag = (g, i) => (!g.out ? '' : practice(g.id, i) ? '<span class="xg-sk pr">Practice</span>' : `<span class="xg-sk" role="img" aria-label="${esc(g.short || g.name)} streak ${stats(g).cur}">${ic('flame', 18)}<b>${stats(g).cur}</b></span>`);
  function shareText(g, i, lines) {
    const p = practice(g.id, i), st = g.out && !p ? stats(g).cur : 0;
    return [`Turnaround ${g.name} No. ${i + 1}${p ? ' (practice)' : ''}`, ...lines, ...(st ? [`Streak ${st}`] : [])].join('\n');
  }
  /* the result block that replaces the controls when a game ends.
     o: { stamp, bad, line, marks, marksLabel, extra } */
  function result(g, i, o) {
    const nx = Shell.next(g.id), p = practice(g.id, i);
    return `<div class="xg-res">
      <div class="xg-rh${p && g.out ? ' pr' : ''}"><span class="stamp${o.bad ? ' bad' : ''}${o.fresh ? ' in' : ''}">${o.stamp}</span>${o.marks ? sqHTML(o.marks, o.marksLabel) : ''}${streakTag(g, i)}</div>
      ${o.line ? `<p class="xg-line">${o.line}</p>` : ''}
      <div class="xg-btns"><button class="btn alt" type="button" data-act="xcopy">${ic('share')}Share<span class="wide"> result</span></button><button class="btn" type="button" data-act="next" data-from="${g.id}">${esc(Shell.nextLabel(nx))} ${ic('right', 20)}</button></div>
      ${p ? `<p class="xg-prac${g.out ? ' tagged' : ''}">Practice: doesn’t count.</p>` : ''}
      ${Shell.switchRow('review', o.reviewDesc)}
    </div>`;
  }
  /* turn the detailed review on: scroll down to it */
  function toReview() {
    if (Shell.sheetOpen) return;
    const h = document.getElementById('xg-rv');
    if (h) { h.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); h.focus({ preventScroll: true }); }
  }
  const reviewWrap = (title, html) => `<section class="xg-review" aria-labelledby="xg-rv"><h2 id="xg-rv" tabindex="-1">${esc(title)}</h2>${html}</section>`;
  /* a number with thousands commas and a real minus sign */
  const num = v => (v < 0 ? U.MINUS : '') + Math.abs(v).toLocaleString('en-GB');
  const money = v => (v < 0 ? U.MINUS : '') + '£' + Math.abs(v).toLocaleString('en-GB', { maximumFractionDigits: 2, minimumFractionDigits: Math.round(v) === v ? 0 : 2 });
  /* the level pips shown on each game's card */
  const lvl = n => `<span class="xlvl" role="img" aria-label="Level ${n} of 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= n ? 'f' : ''}"></i>`).join('')}</span>`;
  return { save, practice, head, help, stats, statsSheet, sqText, sqHTML, shareText, result, toReview, reviewWrap, num, money, lvl };
})();

/* A pocket calculator for the games that need sums (Breakpoint, Cash Gap): a tab docked on the right edge of the screen
   that opens a small keypad over the game and closes again with a second tap. It floats, so it never makes the page scroll. */
const CALC = (() => {
  const { ic } = U;
  let root = null, open = false, expr = '', shown = '0', fresh = false, keyFn = null, hang = false;
  const OPS = { '+': '+', '−': '−', '×': '×', '÷': '÷' };
  const KEYS = [['C', 'clr', 'fn'], ['⌫', 'del', 'fn'], ['%', '%', 'fn'], ['÷', '÷', 'op'],
    ['7'], ['8'], ['9'], ['×', '×', 'op'], ['4'], ['5'], ['6'], ['−', '−', 'op'], ['1'], ['2'], ['3'], ['+', '+', 'op'], ['0'], ['.'], ['=', '=', 'eq']];
  /* + − × ÷ with the usual order, and a trailing % meaning "divide by 100" */
  function evaluate(s) {
    const t = s.replace(/,/g, '').match(/\d*\.?\d+|[+−×÷%()]/g) || [];
    let i = 0;
    const prim = () => {
      let v;
      if (t[i] === '(') { i++; v = sum(); if (t[i] === ')') i++; }
      else if (t[i] === '−') { i++; return -prim(); }
      else v = parseFloat(t[i++]);
      while (t[i] === '%') { i++; v /= 100; }
      return v;
    };
    const prod = () => { let v = prim(); while (t[i] === '×' || t[i] === '÷') { const o = t[i++], r = prim(); v = o === '×' ? v * r : v / r; } return v; };
    const sum = () => { let v = prod(); while (t[i] === '+' || t[i] === '−') { const o = t[i++], r = prod(); v = o === '+' ? v + r : v - r; } return v; };
    const v = sum();
    if (i < t.length || !Number.isFinite(v)) throw new Error('bad');
    return v;
  }
  const fmt = v => {
    if (Math.abs(v) >= 1e15) return 'Too big';
    const r = Math.round(v * 1e6) / 1e6, [a, b] = String(r).split('.');
    return (a.startsWith('-') ? '−' : '') + Number(a.replace('-', '')).toLocaleString('en-GB') + (b ? '.' + b : '');
  };
  function paint() {
    if (!root) return;
    root.querySelector('.cl-ex').textContent = expr || ' ';
    root.querySelector('.cl-out').textContent = shown;
  }
  function press(k) {
    if (k === 'clr') { expr = ''; shown = '0'; fresh = false; }
    else if (k === 'del') { if (fresh) { expr = ''; shown = '0'; fresh = false; } else { expr = expr.slice(0, -1); shown = expr ? live() : '0'; } }
    else if (k === '=') {
      if (!expr) return;
      try { const v = evaluate(expr); shown = fmt(v); expr = String(Math.round(v * 1e9) / 1e9).replace('-', '−'); fresh = true; } catch (e) { shown = 'Check the sum'; fresh = false; }
    } else {
      const isOp = k in OPS || k === '%';
      if (fresh && !isOp) expr = '';
      fresh = false;
      if (k === '.') { const last = expr.split(/[+−×÷]/).pop(); if (last.includes('.')) return; expr += last === '' ? '0.' : '.'; }
      else if (k in OPS && /[+−×÷]$/.test(expr)) expr = expr.slice(0, -1) + k;
      else if (k in OPS && !expr && k !== '−') return;
      else if (expr.length < 32) expr += k;
      shown = expr ? live() : '0';
    }
    paint();
  }
  /* what the sum comes to so far, shown while typing */
  function live() {
    try { return fmt(evaluate(expr.replace(/[+−×÷]$/, ''))); } catch (e) { return shown; }
  }
  function toggle(force) {
    open = force === undefined ? !open : force;
    root.classList.toggle('open', open);
    const tab = root.querySelector('.cl-tab');
    tab.setAttribute('aria-expanded', open);
    tab.setAttribute('aria-label', open ? 'Close the calculator' : 'Open the calculator');
    root.querySelector('.cl-pad').hidden = !open;
    place();
  }
  /* the pad is centred on its tab, or hangs down from it (as far as the screen allows) to leave what's above in view */
  function place() {
    const pad = root.querySelector('.cl-pad');
    if (hang && open) { pad.style.transform = 'none'; pad.style.top = Math.min(0, innerHeight - 10 - pad.offsetHeight - root.offsetTop) + 'px'; }
  }
  function mount(top = 50, down = false) {
    const at = `calc(${top}% - 26px)`;
    hang = down;
    if (root) { root.style.top = at; place(); return; }
    root = document.createElement('div');
    root.className = 'calc';
    root.style.top = at;
    root.innerHTML = `<button type="button" class="cl-tab" aria-expanded="false" aria-controls="cl-pad" aria-label="Open the calculator">${ic('calc', 24)}</button>
    <div class="cl-pad" id="cl-pad" role="group" aria-label="Calculator" hidden>
      <div class="cl-scr" aria-live="polite"><span class="cl-ex"> </span><b class="cl-out">0</b></div>
      <div class="cl-keys">${KEYS.map(([l, k, c]) => `<button type="button" class="cl-k ${c || ''}${l === '0' ? ' z' : ''}" data-ck="${k || l}" ${l === '⌫' ? 'aria-label="Delete"' : l === 'C' ? 'aria-label="Clear"' : ''}>${l}</button>`).join('')}</div>
    </div>`;
    root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('cl-tab')) toggle(); else press(b.dataset.ck);
    });
    root.addEventListener('mousedown', e => { if (e.target.closest('.cl-k')) e.preventDefault(); });
    document.body.appendChild(root);
    keyFn = e => {
      if (!open || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (k === 'Escape') { toggle(false); return; }
      const map = { '*': '×', x: '×', '/': '÷', '-': '−', Enter: '=', '=': '=', Backspace: 'del', Delete: 'clr', '%': '%', '+': '+', '.': '.' };
      const c = /^\d$/.test(k) ? k : map[k];
      if (c && !(e.target.closest && e.target.closest('input,textarea'))) { e.preventDefault(); e.stopPropagation(); press(c); }
    };
    addEventListener('keydown', keyFn, true);
  }
  function unmount() {
    if (keyFn) removeEventListener('keydown', keyFn, true);
    if (root) root.remove();
    root = null; open = false; keyFn = null;
  }
  return { mount, unmount, evaluate, fmt };
})();
