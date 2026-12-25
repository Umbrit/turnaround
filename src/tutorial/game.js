/* Turnaround: the tutorial. One small case (tutorial/case.js) on the real Daily Case screens, with a guide who says what to
   look at and answers every choice as you make it. The welcome sheet offers it to new players, and Settings and a case's
   help open it at any time. It has no day, so it never touches saved games, the Fund, the streak or badges.
   CaseGame draws the screens; GUIDE below is what it asks for along the way (see GUIDE in case/game.js). */
const Tutorial = (() => {
  const { ic } = U, { SAY } = TUT;
  const day = { id: 'tut', K: TUT.K, E: CASEMOD.ENGINE.make(TUT.K), W: TUT.W(U) };
  const best = day.E.BEST[0], right = day.K.diag.find(d => d.pts === 20).id;
  let finished = false;

  /* the guide: a sticky note whose smile is the U-turn from the logo. It has a face for asking, for yes and for not quite */
  const face = `<svg viewBox="0 0 48 48"><rect x="2.5" y="2.5" width="43" height="43" rx="12" fill="#ffd84d" stroke="#111" stroke-width="3"/>
<g class="f-eyes" fill="#111"><ellipse cx="17" cy="18.5" rx="2.9" ry="4.2"/><ellipse cx="31" cy="18.5" rx="2.9" ry="4.2"/></g>
<path class="f-glad" d="M12.5 20c1.5-4.6 7.5-4.6 9 0M26.5 20c1.5-4.6 7.5-4.6 9 0" fill="none" stroke="#111" stroke-width="3.2" stroke-linecap="round"/>
<g class="f-smile" fill="none" stroke="#2448ff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 27.5C13 34.5 18 38 23.5 38S34 34.5 34.7 28.5"/><path d="m30.3 31.2 4.7-4.7 3.3 5.6"/></g>
<path class="f-hmm" d="M17 34.5c3-2.6 9-2.6 13 .5" fill="none" stroke="#2448ff" stroke-width="3.6" stroke-linecap="round"/></svg>`;

  /* the welcome sheet's picture: the bank balance slides towards the limit, then turns round */
  const picture = `<svg viewBox="0 0 320 128" aria-hidden="true"><defs><pattern id="wz" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#ffd6cc"/><rect width="3" height="9" fill="#e8402a" opacity=".4"/></pattern></defs>
<circle cx="236" cy="50" r="58" fill="#fff7cf"/><rect y="98" width="320" height="30" fill="url(#wz)"/>
<path d="M0 98h320" stroke="#ffd84d" stroke-width="10"/><path d="M0 98h320" stroke="#111" stroke-width="10" stroke-dasharray="13 13"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M154 76C166 92 190 88 203 70L250 27" stroke="#111" stroke-width="17"/><path d="M226 22l28 1.5-2 28" stroke="#111" stroke-width="17"/><path d="M34 26 74 38l40 14 40 24" stroke="#111" stroke-width="8"/><path d="M154 76C166 92 190 88 203 70L250 27" stroke="#2448ff" stroke-width="9"/><path d="M226 22l28 1.5-2 28" stroke="#2448ff" stroke-width="9"/></g>
<g fill="#fff" stroke="#111" stroke-width="4.5"><circle cx="34" cy="26" r="7.5"/><circle cx="74" cy="38" r="7.5"/><circle cx="114" cy="52" r="7.5"/><circle cx="154" cy="76" r="7.5"/></g></svg>`;

  /* what the guide says now, and its mood: '' asking, 'yes' or 'no'. S is the case's own state */
  function line(S) {
    const id = S.picks[0], r = S.r;
    switch (S.step) {
      case 'brief': return [SAY.brief[S.slide]];
      case 'diag': return S.diag ? [SAY.diag[S.diag], S.diag === right ? 'yes' : 'no'] : [SAY.diag.ask];
      case 'moves': return id ? [SAY.moves[id], id === best ? 'yes' : 'no'] : [matchMedia('(min-width: 860px)').matches ? SAY.moves.ask : SAY.moves.tap];   /* wide screens show each move's words already */
      case 'stake': return [SAY.stake];
      case 'sim': return !S.simDone ? [SAY.sim.go] : r.survived ? [SAY.sim.ok, 'yes'] : [SAY.sim.bad, 'no'];
    }
    finished = true;
    return !r.survived ? [SAY.end.bad, 'no'] : r.saved ? [SAY.end.saved, 'no'] : id === best ? [SAY.end.best, 'yes'] : [SAY.end[id], 'no'];
  }

  /* under the score: on to the real thing, or another go if there's a better move to find */
  function end(r) {
    const t = Shell.today(), played = Store.peek(t, 'case'), won = r.score === 100;
    const btn = (act, label, main) => `<button type="button" class="btn${main ? '' : ' alt'}" data-act="${act}">${label}</button>`;
    const on = (main, icon = '') => (played ? btn('home', 'Back to Today' + icon, main) : btn('tutplay', (Store.peek(t, 'cdraft') ? 'Back to your case' : 'Play today’s case') + icon, main));
    /* cases get harder from Monday to Sunday, so someone who turns up later in the week can start on Monday's */
    const easy = won && !played && t % 7 > 1 && !Store.peek(t - t % 7, 'case');
    return `<div class="tut-end">
      <p>There’s a new case every day, with more moves and no hints.${easy ? ' Monday’s is the gentlest.' : ''}</p>
      <div class="r-acts">${!won ? on() + btn('redo', 'Try another move', true) : easy ? btn('tutmon', 'Start with Monday’s') + on(true) : on(true, ' ' + ic('right', 20))}</div>
    </div>`;
  }

  const play = i => { Shell.select(i); Shell.open('case'); };
  Shell.extend.act('tut', () => Shell.open('tut'));

  const GUIDE = { day, face, line, end };
  return {
    id: 'tut', name: 'Tutorial', picture, _day: day,
    mount(el) { finished = false; el.classList.add('v-case'); CaseGame.mount(el, -1, GUIDE); },
    /* leaving early counts as skipping: the welcome doesn't come back. After a whole run, the first real case skips its rules */
    unmount() { CaseGame.unmount(); Store.see('welcome'); if (finished) Store.see('case'); },
    act(a, t, e) {
      const d = Shell.today();
      if (a === 'tutplay') play(d);
      else if (a === 'tutmon') play(d - d % 7);
      else CaseGame.act(a, t, e);
    },
    key: e => CaseGame.key(e)
  };
})();
