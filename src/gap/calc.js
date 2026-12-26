/* Cash Gap: the maths of a cash flow forecast, kept apart from the screens so the tests can run it.
   Rows are named in0, in1 (cash in), tin (total cash in), out0.. (cash out), tout (total cash out),
   net (net cash flow), open and close (opening and closing balance). A cell is [row, month]. */
const GAPCALC = (() => {
  const MONTHS = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' };
  const key = (r, m) => r + '@' + m;
  /* every cell of the forecast */
  function table(p) {
    const n = p.months.length, t = {};
    p.ins.forEach(([, v], k) => { t['in' + k] = v.slice(); });
    p.outs.forEach(([, v], k) => { t['out' + k] = v.slice(); });
    t.tin = p.months.map((_, m) => p.ins.reduce((a, [, v]) => a + v[m], 0));
    t.tout = p.months.map((_, m) => p.outs.reduce((a, [, v]) => a + v[m], 0));
    t.net = t.tin.map((v, m) => v - t.tout[m]);
    t.open = []; t.close = [];
    for (let m = 0; m < n; m++) { t.open[m] = m ? t.close[m - 1] : p.open; t.close[m] = t.open[m] + t.net[m]; }
    return t;
  }
  /* the rows in the order they're shown, with their labels */
  const rows = p => [
    ...p.ins.map(([l], k) => ({ r: 'in' + k, label: l, kind: 'item' })),
    { r: 'tin', label: 'Total cash in', kind: 'tot' },
    ...p.outs.map(([l], k) => ({ r: 'out' + k, label: l, kind: 'item' })),
    { r: 'tout', label: 'Total cash out', kind: 'tot' },
    { r: 'net', label: 'Net cash flow', kind: 'net' },
    { r: 'open', label: 'Opening balance', kind: 'bal' },
    { r: 'close', label: 'Closing balance', kind: 'close' }
  ];
  const labelOf = (p, r) => rows(p).find(x => x.r === r).label;
  const lc = s => (/^[A-Z]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1)); /* VAT stays VAT */
  /* what a cell is called in a sentence: "April net cash flow" */
  const cellName = (p, [r, m]) => `${MONTHS[p.months[m]] || p.months[m]} ${lc(labelOf(p, r))}`;
  /* the links between cells. Each says: the first cell equals the others, added (+1) or taken away (-1). */
  function relations(p) {
    const R = [];
    p.months.forEach((_, m) => {
      R.push({ kind: 'tin', m, lhs: ['tin', m], rhs: p.ins.map((_, k) => ['in' + k, m, 1]) });
      R.push({ kind: 'tout', m, lhs: ['tout', m], rhs: p.outs.map((_, k) => ['out' + k, m, 1]) });
      R.push({ kind: 'net', m, lhs: ['net', m], rhs: [['tin', m, 1], ['tout', m, -1]] });
      R.push({ kind: 'close', m, lhs: ['close', m], rhs: [['open', m, 1], ['net', m, 1]] });
      if (m) R.push({ kind: 'carry', m, lhs: ['open', m], rhs: [['close', m - 1, 1]] });
    });
    return R;
  }
  const has = (rel, c) => (rel.lhs[0] === c[0] && rel.lhs[1] === c[1]) || rel.rhs.some(([r, m]) => r === c[0] && m === c[1]);
  /* the same link rearranged so that cell c is on its own: c = sum of [cell, sign] */
  function solveFor(rel, c) {
    if (rel.lhs[0] === c[0] && rel.lhs[1] === c[1]) return { terms: rel.rhs.map(([r, m, s]) => [[r, m], s]), forward: true };
    const me = rel.rhs.find(([r, m]) => r === c[0] && m === c[1]), s0 = me[2];
    /* lhs = s0*c + rest  =>  c = (lhs - rest) / s0; the added terms go first so it reads "a − b" */
    const terms = [[rel.lhs, 1 / s0], ...rel.rhs.filter(x => x !== me).map(([r, m, s]) => [[r, m], -s / s0])];
    terms.sort((a, b) => (b[1] > 0) - (a[1] > 0));
    return { terms, forward: false };
  }
  /* work the blanks out from the shown cells, as a player would; returns the order they come out in */
  function solve(p) {
    const blanks = p.blanks.map(([r, m]) => key(r, m));
    const unknown = new Set(blanks), order = [];
    const R = relations(p);
    for (let go = true; go;) {
      go = false;
      for (const rel of R) {
        const cells = [rel.lhs, ...rel.rhs.map(([r, m]) => [r, m])];
        const unk = cells.filter(([r, m]) => unknown.has(key(r, m)));
        if (unk.length === 1) { unknown.delete(key(...unk[0])); order.push(key(...unk[0])); go = true; }
      }
    }
    return { ok: unknown.size === 0, order, left: [...unknown] };
  }
  /* the best rule to explain a blank: one that needs no other blank first, the usual way round if possible */
  function route(p, k, solved = []) {
    const c = p.blanks[k], R = relations(p).filter(rel => has(rel, c));
    /* a blank can only lean on blanks that come out before it, or the explanation would go round in circles */
    const order = solve(p).order, at = x => order.indexOf(key(...x));
    const isBlank = ([r, m]) => p.blanks.some((b, j) => j !== k && b[0] === r && b[1] === m && !solved[j]);
    const opts = R.map(rel => {
      const s = solveFor(rel, c), wait = s.terms.map(t => t[0]).filter(isBlank);
      const loop = wait.some(x => at(x) > at(c));
      /* prefer: nothing to wait for, then the usual direction, then fewer terms; carry before close for opening balances */
      const rank = (loop ? 1000 : 0) + wait.length * 100 + (s.forward ? 0 : 10) + s.terms.length + (rel.kind === 'carry' && !s.forward ? 5 : 0);
      return { rel, ...s, wait, rank };
    }).sort((a, b) => a.rank - b.rank);
    return opts[0];
  }
  /* the rule in words: "Net cash flow = total cash in − total cash out" */
  function words(p, k, rt) {
    const c = p.blanks[k], kind = rt.rel.kind;
    if (kind === 'carry') return rt.forward ? 'Opening balance = last month’s closing balance' : 'Closing balance = next month’s opening balance';
    const nm = ([r]) => labelOf(p, r);
    const parts = rt.terms.map(([cell, s], j) => (j ? (s > 0 ? ' + ' : ' − ') : (s > 0 ? '' : '−')) + lc(nm(cell)));
    return `${nm(c)} = ${parts.join('')}`;
  }
  /* the rule with numbers in: "3,500 − 5,600" */
  function sums(p, k, rt, t = table(p)) {
    const f = v => Math.abs(v).toLocaleString('en-GB');
    return rt.terms.map(([[r, m], s], j) => {
      const v = s * t[r][m];
      return j ? (v >= 0 ? ' + ' : ' − ') + f(v) : (v < 0 ? '−' : '') + f(v);
    }).join('');
  }
  /* the lowest closing balance and its month */
  function lowest(p, t = table(p)) {
    let m = 0;
    t.close.forEach((v, j) => { if (v < t.close[m]) m = j; });
    return { m, v: t.close[m] };
  }
  return { MONTHS, table, rows, relations, solve, route, words, sums, cellName, labelOf, lowest, key };
})();
if (typeof module !== 'undefined') module.exports = GAPCALC;
