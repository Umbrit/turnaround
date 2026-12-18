/* Turnaround: achievement badges. Each badge is worked out from the saved games (live play only, never practice),
   so nothing extra needs saving except when each one was first earned (Store.D.badges). Earning one shows a toast;
   the Badges sheet (from the Fund sheet) lists them all, with how far along each locked one is. */
const Badges = (() => {
  const { esc, ic } = U;
  const EXTRAS = ['jargon', 'shock', 'brk', 'gap'];
  /* every finished game record played on its own day: [day, game id, status] */
  function played() {
    const out = [];
    for (const [k, d] of Object.entries(Store.D.days)) {
      const i = +k;
      for (const id of [...Shell.ORDER, ...Shell.MORE]) {
        const r = d[id], g = Shell.G[id];
        if (!r || !g || (id === 'case' ? r.prac : r.a)) continue;
        const s = g.status(i);
        if (s && s.done) out.push([i, id, s]);
      }
    }
    return out;
  }
  const cases = () => Object.values(Store.D.days).map(d => d.case).filter(c => c && !c.prac && Number.isFinite(c.score));
  const distinct = (P, ids) => ids.filter(id => P.some(p => p[1] === id)).length;
  const clean = P => { const by = {}; for (const [i, id, s] of P) if (Shell.ORDER.includes(id) && s.good) (by[i] = by[i] || new Set()).add(id); return Object.values(by).filter(s => s.size === Shell.ORDER.length).length; };
  const jargonWins = (n) => Object.values(Store.all('jargon')).filter(r => !r.a && r.st === 'won' && r.g.length <= n).length;
  /* id, name, icon, how to earn it, progress () -> [have, need] */
  const LIST = [
    ['first', 'First rescue', 'check', 'Finish a Daily Case on its own day.', () => [cases().length, 1]],
    ['ten', 'Ten cases', 'brief', 'Finish 10 Daily Cases.', () => [cases().length, 10]],
    ['survivor', 'Survivor', 'lock', 'Keep 10 companies out of the red.', () => [cases().filter(c => c.survived).length, 10]],
    ['perfect', 'Perfect score', 'target', 'Score 100 out of 100 on a Daily Case.', () => [cases().some(c => c.score >= 100) ? 1 : 0, 1]],
    ['streak3', 'On a roll', 'flame', 'A 3-day case streak.', () => [Shell.bestStreak(), 3]],
    ['streak7', 'Full week', 'flame', 'A 7-day case streak.', () => [Shell.bestStreak(), 7]],
    ['streak14', 'Fortnight', 'flame', 'A 14-day case streak.', () => [Shell.bestStreak(), 14]],
    ['streak30', 'Habit', 'flame', 'A 30-day case streak.', () => [Shell.bestStreak(), 30]],
    ['partner', 'Partner', 'coins', 'Grow your Fund to £115,000.', () => [Math.max(0, Shell.fund() - Shell.FUND_START), 15000]],
    ['director', 'Director', 'coins', 'Grow your Fund to £140,000.', () => [Math.max(0, Shell.fund() - Shell.FUND_START), 40000]],
    ['pitch', 'Pitch perfect', 'chat', 'Lock in a diagnosis with Pitch mode.', () => [cases().some(c => c.pitch) ? 1 : 0, 1]],
    ['hole', 'Hole in one', 'note', 'Solve Jargon on the first guess.', () => [jargonWins(1) ? 1 : 0, 1]],
    ['full', 'Full set', 'star', 'Finish Jargon, Shockwave, Breakpoint and Cash Gap.', P => [distinct(P, EXTRAS), 4]],
    ['library', 'Whole library', 'star', 'Finish The Mix, Pecking Order, Staffroom and Shortcut.', P => [distinct(P, Shell.MORE), 4]],
    ['sweep', 'Clean sweep', 'bolt', 'Play all five daily games well on one day.', P => [clean(P) ? 1 : 0, 1]]
  ].map(([id, name, icon, how, prog]) => ({ id, name, icon, how, prog }));
  const status = P => LIST.map(b => { const [have, need] = b.prog(P); return { b, have: Math.min(have, need), need, done: have >= need }; });
  let queue = [], timer = 0;
  /* works out what is newly earned, remembers it, and (unless quiet) shows a toast shortly after the game's own screen settles */
  function check(quiet) {
    const got = Store.D.badges || (Store.D.badges = {});
    const fresh = status(played()).filter(s => s.done && !got[s.b.id]);
    if (!fresh.length) return;
    for (const s of fresh) got[s.b.id] = Math.max(0, Shell.today());
    Store.save();
    if (quiet) return;
    queue.push(...fresh.map(s => s.b));
    clearTimeout(timer);
    timer = setTimeout(announce, 1100);
  }
  function announce() {
    if (!queue.length) return;
    /* never push another notice (Promoted, the streak reminder) off the screen: wait for it to finish */
    if (document.getElementById('toast').classList.contains('on')) { timer = setTimeout(announce, 900); return; }
    const q = queue; queue = [];
    const what = q.length === 1 ? `<b>${esc(q[0].name)}</b>` : `<b>${q.length} badges</b>`;
    Shell.toast(`${ic(q[0].icon, 18)} Badge unlocked: ${what}. <button type="button" class="btn alt tbtn" data-act="badges">See badges</button>`, 6500);
    Shell.say(`Badge unlocked: ${q.map(b => b.name).join(', ')}`);
  }
  function sheet(from) {
    check(true);
    const S = status(played()), n = S.filter(s => s.done).length, got = Store.D.badges || {};
    Shell.sheet(`<h2 id="sheet-t">Badges</h2>
    <p class="small bd-count" style="margin:0 0 10px"><b>${n}</b> of ${S.length} earned</p>
    <ul class="bd-list">${S.map(s => `<li class="bd${s.done ? ' on' : ''}" aria-label="${esc(s.b.name)}, ${s.done ? 'earned' : `locked, ${s.have} of ${s.need}`}. ${esc(s.b.how)}">
      <span class="bd-i" aria-hidden="true">${ic(s.done ? s.b.icon : 'lock', 22)}</span>
      <span class="bd-t"><b>${esc(s.b.name)}</b><span>${esc(s.b.how)}</span>${s.done ? '' : s.need > 1 ? `<span class="bd-p" aria-hidden="true"><i style="width:${Math.round(s.have / s.need * 100)}%"></i></span>` : ''}</span>
      <span class="bd-n" aria-hidden="true">${s.done ? (got[s.b.id] != null ? esc(U.shortDate(U.dateOf(got[s.b.id]))) : '') : s.need > 1 ? `${s.have}/${s.need}` : ''}</span></li>`).join('')}</ul>
    <button class="btn" type="button" data-act="close" data-first>Done</button>`, { from, name: 'badges' });
  }
  const count = () => status(played()).filter(s => s.done).length;
  return { LIST, check, sheet, count, total: LIST.length, _status: () => status(played()) };
})();
