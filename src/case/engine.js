/* Turnaround: The Daily Case engine. Pure, deterministic, money in whole pounds.
   A case (see cases.js) supplies its numbers and a cash() function that lists every cash line for a plan.
   The engine plays any plan through six months, checks the overdraft limit and scores it out of 100. */
const ENGINE = (() => {
  /* rescueCap: the most a plan can score when only your stake keeps the company alive (it pays your stake back, with nothing on top) */
  const FUND = { start: 100000, stakeMax: 30000, stakeStep: 1000, rescueCap: 50 };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sum = a => a.reduce((s, x) => s + x, 0);

  function make(K) {
    const N = K.months || 6;
    const MOVES = K.moves, ids = MOVES.map(m => m.id);
    const byId = Object.fromEntries(MOVES.map(m => [m.id, m]));
    const maxPicks = K.maxPicks || 2;
    const order = p => ids.filter(id => p.includes(id));
    const clash = (a, b) => (K.clashes || []).find(c => (c[0] === a && c[1] === b) || (c[0] === b && c[1] === a)) || null;
    const conflict = (a, b) => !!clash(a, b);
    /* curve: true = every curveball happens, false = none, a number = the first n of them */
    const nCurve = curve => (curve === true ? 99 : curve === false || curve == null ? 0 : +curve || 0);
    const ctx = (picks, curve) => { const p = order(picks), n = nCurve(curve); return { picks: p, has: id => p.includes(id), cb: k => n >= (k || 1), n }; };
    const val = (v, c) => (typeof v === 'function' ? v(c) : v || 0);
    const LABEL = Object.assign({ stake: 'Your stake' }, K.labels);

    function lines(picks, stake = 0, curve = true) {
      const c = ctx(picks, curve), out = [];
      const add = (m, key, amt) => { amt = Math.round(amt); if (amt && m >= 1 && m <= N) out.push({ m, key, amt, label: LABEL[key] || key }); };
      const each = (key, amt, from = 1, to = N) => { for (let m = from; m <= to; m++) add(m, key, typeof amt === 'function' ? amt(m) : amt); };
      if (stake > 0) add(1, 'stake', stake);
      K.cash(Object.assign({ add, each }, c));
      return out;
    }
    function limits(picks, curve = true) {
      const L = Array(N + 1).fill(K.limit);
      if (K.limits) K.limits(Object.assign({ L }, ctx(picks, curve)));
      return L;
    }
    /* Profit the plan keeps over the period. Either the case works it out, or it is a pool less what each move gives up. */
    function profitOf(picks, curve = true) {
      const c = ctx(picks, curve);
      if (K.profit) return Math.round(K.profit(c));
      return K.pool - sum(c.picks.map(id => val(byId[id].lost, c))) - (K.lostExtra ? val(K.lostExtra, c) : 0);
    }
    const peopleOf = (picks, curve = true) => { const c = ctx(picks, curve); return sum(c.picks.map(id => val(byId[id].people, c))) + (K.peopleExtra ? val(K.peopleExtra, c) : 0); };
    const BEST = order(K.best);
    const BEST_PROFIT = profitOf(BEST, true);
    /* Profit points run from the floor (0) to the best line (30). The floor is 0 unless the case says otherwise:
       'none' means the profit of doing nothing, for cases that start out losing money. */
    const FLOOR = K.floor === 'none' ? profitOf([], true) : Array.isArray(K.floor) ? profitOf(K.floor, true) : K.floor || 0;
    /* For cases scored against a pool, PAR is the profit the best line gives up. */
    const PAR = K.pool != null ? K.pool - BEST_PROFIT : null;

    function run(picks, stake = 0, diag = null, curve = true) {
      picks = order(picks);
      const L = lines(picks, stake, curve), lim = limits(picks, curve);
      const bal = [K.start];
      for (let m = 1; m <= N; m++) bal.push(bal[m - 1] + sum(L.filter(l => l.m === m).map(l => l.amt)));
      const own = bal.map((b, i) => (i ? b - stake : b));
      const bi = bal.findIndex((b, i) => i > 0 && b < lim[i]);
      const survived = bi < 0;
      const shown = survived ? bal.slice(1) : bal.slice(1, bi + 1);
      const low = Math.min(...shown), lowM = bal.indexOf(low, 1);
      const lowOwn = Math.min(...own.slice(1));
      /* headroom: how far the balance stays above that month's limit, without your stake */
      const room = own.map((b, i) => b - lim[i]);
      const lowRoom = Math.min(...room.slice(1)), roomM = room.indexOf(lowRoom, 1);
      const ownBreach = own.findIndex((b, i) => i > 0 && b < lim[i]);
      const profit = profitOf(picks, curve), hits = peopleOf(picks, curve);
      const lost = K.pool != null ? K.pool - profit : null;
      const d = K.diag.find(x => x.id === diag);
      const parts = {
        cash: clamp(Math.round(30 * lowRoom / K.headroom), 0, 30),
        profit: clamp(Math.round(30 * (profit - FLOOR) / (BEST_PROFIT - FLOOR)), 0, 30),
        people: Math.max(0, 20 - hits),
        judge: d ? d.pts : 0
      };
      const total = parts.cash + parts.profit + parts.people + parts.judge, saved = survived && ownBreach > 0;
      const score = !survived ? 5 * (bi - 1) : saved ? Math.min(FUND.rescueCap, total) : total;
      const fund = survived ? Math.round(stake * (score - 50) / 100) : -stake;
      return {
        picks, stake, diag, curve, lines: L, bal, own, lim, room, survived,
        breach: survived ? 0 : bi, ownBreach: ownBreach < 0 ? 0 : ownBreach,
        low, lowM, lowOwn, lowRoom, roomM, profit, lost, hits, parts, total, score, fund,
        saved, capped: saved && total > FUND.rescueCap
      };
    }

    function plans() {
      const out = [[]];
      const grow = (cur, from) => {
        for (let i = from; i < ids.length; i++) {
          const id = ids[i];
          if (cur.some(x => conflict(x, id))) continue;
          const next = cur.concat(id);
          out.push(next);
          if (next.length < maxPicks) grow(next, i + 1);
        }
      };
      grow([], 0);
      return out.sort((a, b) => a.length - b.length);
    }
    function ranked(stake, diag) {
      return plans().map(p => run(p, stake, diag)).sort((a, b) => b.score - a.score || b.fund - a.fund || a.picks.length - b.picks.length);
    }
    const forecast = () => run([], 0, null, false);

    return { K, N, MOVES, byId, maxPicks, BEST, BEST_PROFIT, FLOOR, PAR, LABEL, clash, conflict, order, lines, limits, run, plans, ranked, forecast, profitOf, peopleOf };
  }
  return { FUND, make };
})();
if (typeof module !== 'undefined') module.exports = ENGINE;
