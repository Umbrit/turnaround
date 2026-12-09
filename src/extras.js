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
    <p class="small" style="margin-top:14px">${esc(g.streakRule)} Only games played on their own day count.${soon ? ` Next ${esc(g.noun || 'game')} in <b data-cd>${U.clock()}</b>.` : ''} ${Store.ok ? `Saved ${Shell.saved()} only.` : 'This browser isn’t saving games, so these reset when you leave.'}</p>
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
      <div class="xg-btns"><button class="btn alt" type="button" data-act="xcopy">${ic('copy')}Copy<span class="wide"> result</span></button><button class="btn" type="button" data-act="next" data-from="${g.id}">${esc(Shell.nextLabel(nx))} ${ic('right', 20)}</button></div>
      ${p ? `<p class="xg-prac${g.out ? ' tagged' : ''}">Practice: this one doesn’t count towards your streak.</p>` : ''}
      ${Shell.switchRow('review', o.reviewDesc || 'The full answers, with the reasons behind them.')}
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
