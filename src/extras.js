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
  function head(g, i, tools = []) {
    Shell.head({ title: g.name, pill: `No. ${i + 1}`, tools: [...tools, ['xhelp', 'help', `How to play ${g.name}`, 'aria-haspopup="dialog"']] });
  }
  function help(g, from, first) {
    Shell.sheet(`<div class="xg-sheet"><h2 id="sheet-t">How to play ${esc(g.name)}</h2>
    ${g.intro ? `<p>${g.intro}</p>` : ''}
    <ol class="rules">${g.rules.map(([n, t]) => `<li><span class="ico">${ic(n, 20)}</span><span>${t}</span></li>`).join('')}</ol>
    ${g.preview ? '<p class="small">This is a starting version, built so you can get a feel for the game.</p>' : ''}
    <button class="btn" type="button" data-act="close" data-first>${first ? esc(g.go || 'Play') : 'Back to the game'}</button></div>`, { from, name: 'xhelp', onClose: () => Store.see(g.id) });
  }
  /* squares: y solved or right, o close, w miss, b pass, r wrong way */
  const SQ = { y: '🟨', o: '🟧', w: '⬜', b: '⬛', r: '🟥' };
  const sqText = m => m.map(k => SQ[k] || '⬜').join('');
  const sqHTML = (m, label) => `<span class="xsq"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"'}>${m.map(k => `<i class="q-${k}"></i>`).join('')}</span>`;
  function shareText(g, i, lines) {
    const p = practice(g.id, i);
    return [`Turnaround ${g.name} No. ${i + 1}${p ? ' (practice)' : ''}`, ...lines].join('\n');
  }
  /* the result block that replaces the controls when a game ends.
     o: { stamp, bad, line, marks, marksLabel, extra } */
  function result(g, i, o) {
    const nx = Shell.next(g.id), p = practice(g.id, i);
    return `<div class="xg-res">
      <div class="xg-rh"><span class="stamp${o.bad ? ' bad' : ''}${o.fresh ? ' in' : ''}">${o.stamp}</span>${o.marks ? sqHTML(o.marks, o.marksLabel) : ''}</div>
      ${o.line ? `<p class="xg-line">${o.line}</p>` : ''}
      <div class="xg-btns"><button class="btn alt" type="button" data-act="xcopy">${ic('copy')}Copy<span class="wide"> result</span></button><button class="btn" type="button" data-act="next" data-from="${g.id}">${esc(Shell.nextLabel(nx))} ${ic('right', 20)}</button></div>
      ${p ? '<p class="xg-prac">Practice: this one doesn’t count towards your streak.</p>' : ''}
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
  return { save, practice, head, help, sqText, sqHTML, shareText, result, toReview, reviewWrap, num, money };
})();
