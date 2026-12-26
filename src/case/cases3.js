/* Turnaround: the third week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js and cases2.js (each case has its numbers and a cash() for the engine; the words live in words3.js),
   but the cash lines are written as plain tables: base lines every plan has, then lines for each move, then the curveballs. */
const CASES3 = (() => {
  const r = Math.round;
  /* A table line is [label key, first month, last month, amount a month]. */
  const sumLines = (K, c, skip = []) => {
    let s = 0;
    const add = (m, key, amt) => { if (m >= 1 && m <= 6 && !skip.includes(key)) s += r(amt); };
    const each = (key, amt, from = 1, to = 6) => { for (let m = from; m <= to; m++) add(m, key, typeof amt === 'function' ? amt(m) : amt); };
    K.cash(Object.assign({ add, each }, c));
    return s;
  };
  const put = (c, rows) => { for (const [key, from, to, amt] of rows) c.each(key, amt, from, to); };
  /* Build a case from its tables. fx(c) adds anything a plain table can't say; skip lists money that only moves (loans, asset sales);
     adj(c) is anything the profit should count that the cash lines don't (interest, wear and tear). */
  const build = S => {
    const K = Object.assign({ months: 6, floor: 'none', calc: {} }, S);
    K.moves = S.moves.map(m => (m.people ? { id: m.id, people: m.people } : { id: m.id }));
    K.cash = function (c) {
      put(c, S.base);
      for (const m of S.moves) if (c.has(m.id)) { put(c, m.lines || []); if (m.fx) m.fx(c); }
      if (S.fx) S.fx(c);
    };
    K.profit = function (c) { return sumLines(K, c, S.skip || []) + (S.adj ? S.adj(c) : 0); };
    delete K.lines;
    return K;
  };

  /* ---------------- Monday: Plumbline Plumbers (prices that never kept up) ---------------- */
  const MON = build({
    id: 'mon3', start: 6000, limit: -15000, headroom: 12000, best: ['raise', 'minimum'],
    diag: [{ id: 'demand', pts: 0 }, { id: 'pricing', pts: 20 }, { id: 'staff', pts: 0 }, { id: 'costs', pts: 10 }],
    cb: [{ month: 3 }],
    clashes: [['raise', 'discount'], ['minimum', 'discount']],
    labels: {
      trade: 'Jobs: sales less wages, vans and bills', parts: 'Pipes and parts costing more every month', raise: 'Higher call-out fee and hourly rate', minimum: 'Minimum charge on small jobs',
      cheap: 'Cheaper parts supplier', callback: 'Free call-backs for faulty parts', ads: 'Advertising the discount', disc: 'Discount on every job', hire: 'New plumber’s wages',
      hirejobs: 'Extra jobs, less parts', vans: 'Two vans sold', novans: 'Jobs lost without the vans', loanin: 'Bank loan arrives', repay: 'Loan repayments', late: 'Evening and weekend call-outs',
      pipes: 'Copper pipe maker raises its prices'
    },
    base: [['trade', 1, 6, -1500], ['parts', 1, 6, m => -[0, 1000, 2000, 3000, 4000, 4000][m - 1]]],
    skip: ['vans', 'loanin', 'repay'],
    moves: [
      { id: 'hire', lines: [['hire', 1, 6, -3200], ['hirejobs', 3, 6, 1200]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'discount', lines: [['ads', 1, 1, -2000], ['disc', 1, 6, -3000]] },
      { id: 'minimum', lines: [['minimum', 2, 6, 2800]] },
      { id: 'vans', lines: [['vans', 1, 1, 14000], ['novans', 2, 6, -2500]] },
      { id: 'cheapparts', lines: [['cheap', 2, 6, 2000], ['callback', 3, 6, -1500]] },
      { id: 'evenings', people: 5, lines: [['late', 1, 6, 1500]] },
      { id: 'raise', lines: [['raise', 2, 6, 5200]] }
    ],
    fx(c) { if (c.cb(1)) c.each('pipes', c.has('cheapparts') ? -1000 : -2000, 3, 6); },
    adj(c) { return (c.has('loan') ? -600 : 0) - (c.has('vans') ? 3000 : 0); }
  });

  /* ---------------- Tuesday: Hobbledon Coach Tours (trips that never break even) ---------------- */
  const TUE = build({
    id: 'tue3', start: 5000, limit: -20000, headroom: 12000, best: ['fewer', 'groups'],
    diag: [{ id: 'price', pts: 0 }, { id: 'costs', pts: 10 }, { id: 'demand', pts: 0 }, { id: 'breakeven', pts: 20 }],
    cb: [{ month: 3 }],
    clashes: [['fewer', 'minibus'], ['price', 'cutprice']],
    labels: {
      trips: 'Tickets, less lunches and entry fees', coach: 'Coach hire, drivers and fuel', office: 'Office, wages and booking system', fewer: 'Four loss-making trips cancelled',
      groups: 'School and club groups on spare seats', big: 'Bigger coaches', mini: 'Minibus on small trips, less lost tickets', cutprice: 'Cheaper tickets: fewer pounds per seat',
      price: 'Dearer tickets, less lost passengers', ads: 'Advertising', adsales: 'New passengers from the adverts', lunch: 'No more included lunch, less lost passengers',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', fuel: 'Fuel prices jump'
    },
    base: [['trips', 1, 6, 12768], ['coach', 1, 6, -13200], ['office', 1, 6, -3000]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'groups', lines: [['groups', 2, 6, 3300]] },
      { id: 'cutprice', lines: [['cutprice', 1, 6, -2900]] },
      { id: 'bigcoach', lines: [['big', 1, 6, -3600]] },
      { id: 'ads', lines: [['ads', 1, 1, -5000], ['adsales', 2, 6, 1500]] },
      { id: 'fewer', lines: [['fewer', 2, 6, 1970]] },
      { id: 'lunch', lines: [['lunch', 2, 6, 1800]] },
      { id: 'minibus', lines: [['mini', 2, 6, -700]] },
      { id: 'price', lines: [['price', 2, 6, 1100]] }
    ],
    fx(c) { if (c.cb(1)) c.each('fuel', c.has('fewer') ? -1200 : -1800, 3, 6); },
    adj(c) { return 0; }
  });

  /* ---------------- Wednesday: Calderbeck Fabrication (one customer is most of the business) ---------------- */
  const WED = build({
    id: 'wed3', start: 4000, limit: -20000, headroom: 12000, best: ['contract', 'newwork'],
    diag: [{ id: 'dependence', pts: 20 }, { id: 'price', pts: 0 }, { id: 'size', pts: 10 }, { id: 'costs', pts: 0 }],
    cb: [{ month: 3 }],
    clashes: [['contract', 'cutprice']],
    labels: {
      trade: 'Welding and fabrication: sales less steel and wages', contract: 'Contract discount for Hallmark', sales: 'Salesperson’s wages', newwork: 'Work from new customers, less costs',
      cutprice: 'Hallmark’s price cut', laser: 'Laser cutter', lasergain: 'Laser cutter jobs, less costs', redpay: 'Redundancy pay for six welders', wages: 'Wages saved',
      sublet: 'Half the workshop let out', stock: 'Paying for steel in bulk', steelsave: 'Cheaper steel from the bulk order', loanin: 'Bank loan arrives', repay: 'Loan repayments', hallmark: 'Hallmark cuts its orders by two thirds'
    },
    base: [['trade', 1, 6, 4000]],
    skip: ['laser', 'stock', 'loanin', 'repay'],
    moves: [
      { id: 'cutprice', lines: [['cutprice', 1, 6, -5100]] },
      { id: 'laser', lines: [['laser', 1, 1, -30000], ['lasergain', 3, 6, 3500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 30000], ['repay', 4, 6, -1000]] },
      { id: 'redund', people: 8, lines: [['redpay', 1, 1, -12000], ['wages', 2, 6, 3500]] },
      { id: 'steel', lines: [['stock', 1, 1, -10000], ['steelsave', 2, 6, 1500]] },
      { id: 'newwork', lines: [['sales', 1, 6, -3000], ['newwork', 3, 3, 3000], ['newwork', 4, 6, 9000]] },
      { id: 'sublet', lines: [['sublet', 2, 6, 1800]] },
      { id: 'contract', lines: [['contract', 1, 6, -2000]] }
    ],
    fx(c) { if (c.cb(1) && !c.has('contract')) c.each('hallmark', -12800, 3, 6); },
    adj(c) { return (c.has('laser') ? -3000 : 0) + (c.has('loan') ? -900 : 0); }
  });

  /* ---------------- Thursday: Bramblecote Farm Shop (one supplier, then none) ---------------- */
  const THU = build({
    id: 'thu3', start: 3000, limit: -20000, headroom: 12000, best: ['local', 'passon'],
    diag: [{ id: 'demand', pts: 0 }, { id: 'prices', pts: 10 }, { id: 'supplier', pts: 20 }, { id: 'staff', pts: 0 }],
    cb: [{ month: 4 }],
    clashes: [['prepay', 'local']],
    labels: {
      trade: 'Shop sales, less stock, wages and bills', rise: 'Greenfield’s 25% price rise', hours: 'Shorter opening hours: wages saved, less sales', local: 'Local growers: cheaper, less the set-up', localset: 'Setting up with local growers', passon: 'Dearer shelves, less lost shoppers',
      prepay: 'Prepaying Greenfield for six months of stock', prepaygain: 'Stock bought at the old price', cafe: 'New café: sales, less costs', cafeset: 'Fitting out the café', ownlabel: 'Own-label jars and baking, less costs', ads: 'Advertising', adsales: 'Extra shoppers from the adverts',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', gone: 'Greenfield goes under: empty shelves', lostcredit: 'Prepaid credit lost with Greenfield'
    },
    base: [['trade', 1, 6, 2500], ['rise', 2, 6, -6500]],
    skip: ['prepay', 'loanin', 'repay'],
    moves: [
      { id: 'cafe', lines: [['cafeset', 1, 1, -9000], ['cafe', 3, 6, 2200]] },
      { id: 'local', lines: [['localset', 1, 1, -2000], ['local', 2, 6, 3000]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 700]] },
      { id: 'prepay', lines: [['prepay', 1, 1, -24000], ['prepaygain', 2, 6, 3300]] },
      { id: 'passon', lines: [['passon', 2, 6, 2900]] },
      { id: 'loan', lines: [['loanin', 3, 3, 25000], ['repay', 4, 6, -850]] },
      { id: 'ownlabel', lines: [['ownlabel', 3, 6, 1800]] },
      { id: 'hours', people: 5, lines: [['hours', 2, 6, 1200]] }
    ],
    fx(c) {
      if (c.cb(1)) {
        c.each('gone', c.has('local') ? -1500 : -7000, 4, 6);
        if (c.has('prepay')) c.add(4, 'lostcredit', -9000);
      }
    },
    adj(c) { return (c.has('loan') ? -800 : 0) - (c.has('prepay') ? 0 : 0); }
  });

  /* ---------------- Friday: Quickmend Phone Repairs (the shop that looks like a loser) ---------------- */
  const FRI = build({
    id: 'fri3', start: 8000, limit: -30000, headroom: 20000, best: ['overhead', 'mailin'],
    diag: [{ id: 'staff', pts: 0 }, { id: 'branch', pts: 0 }, { id: 'overhead', pts: 20 }, { id: 'demand', pts: 10 }],
    cb: [{ month: 3 }],
    clashes: [['close', 'newshop'], ['close', 'mailin']],
    labels: {
      shops: 'Three shops: repairs, less parts and staff', head: 'Head office, rent and systems', close: 'Eastgate shop closed: repair income lost', closecost: 'Lease exit and redundancy pay',
      overhead: 'Smaller head office', mailin: 'Mail-in repairs, less postage and parts', mailset: 'Mail-in website and packaging', newshop: 'Fourth shop, less rent and staff', newset: 'Fitting out the fourth shop',
      cases: 'Phone cases and accessories', price: 'Dearer repairs, less lost customers', ads: 'Advertising', adsales: 'Extra repairs from the adverts', loanin: 'Bank loan arrives', repay: 'Loan repayments',
      screens: 'Faulty screens: free re-repairs'
    },
    base: [['shops', 1, 6, 21000], ['head', 1, 6, -26000]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'mailin', lines: [['mailset', 1, 1, -5000], ['mailin', 3, 6, 5500]] },
      { id: 'newshop', lines: [['newset', 1, 1, -15000], ['newshop', 3, 6, -1500]] },
      { id: 'price', lines: [['price', 2, 6, 1500]] },
      { id: 'ads', lines: [['ads', 1, 1, -4000], ['adsales', 2, 6, 1300]] },
      { id: 'close', people: 6, lines: [['close', 2, 6, -2500], ['closecost', 1, 1, -6000]] },
      { id: 'cases', lines: [['cases', 2, 6, 1200]] },
      { id: 'overhead', lines: [['overhead', 2, 6, 4500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 30000], ['repay', 4, 6, -1000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('screens', -2500, 3, 6); },
    adj(c) { return c.has('loan') ? -900 : 0; }
  });

  /* ---------------- Saturday: Corbel & Stone Builders (fixed prices and dearer bricks) ---------------- */
  const SAT = build({
    id: 'sat3', start: 5000, limit: -30000, headroom: 19000, best: ['clause', 'buyahead'],
    diag: [{ id: 'fixedprice', pts: 20 }, { id: 'staff', pts: 0 }, { id: 'late', pts: 10 }, { id: 'demand', pts: 0 }],
    cb: [{ month: 3 }],
    clashes: [['clause', 'walk'], ['buyahead', 'walk']],
    labels: {
      jobs: 'Building jobs: payments, less wages', mats: 'Bricks, timber and cement costing 20% more', clause: 'Dearer bricks passed on to the customer', buyahead: 'Materials bought now, at the old price', stock: 'Paying for materials early',
      saved: 'Dearer materials avoided', walk: 'Contract B abandoned: penalty and lost payments', walkgain: 'Wages and materials saved', subs: 'Cheaper subcontractors', redo: 'Re-doing poor work', loanin: 'Bank loan arrives', repay: 'Loan repayments',
      factor: 'Money held back by customers, paid early', factorback: 'Paying the factor back, with its fee', ads: 'Advertising for new work', adsales: 'Deposit on new jobs', late: 'Overtime to finish early', hold: 'Mr Pell holds back his payments'
    },
    base: [['jobs', 1, 6, 13000], ['mats', 1, 1, -12500], ['mats', 2, 6, -15600]],
    skip: ['stock', 'loanin', 'repay'],
    moves: [
      { id: 'overtime', people: 6, lines: [['late', 2, 6, 1500]] },
      { id: 'subs', lines: [['subs', 2, 6, 2500], ['redo', 3, 6, -3000]] },
      { id: 'factor', lines: [['factor', 1, 1, 8000], ['factorback', 4, 4, -8300]] },
      { id: 'buyahead', lines: [['stock', 1, 1, -12000], ['saved', 2, 5, 3100]] },
      { id: 'walk', people: 8, lines: [['walk', 1, 1, -15000], ['walkgain', 2, 6, 4000]] },
      { id: 'clause', lines: [['clause', 2, 6, 7000]] },
      { id: 'loan', lines: [['loanin', 3, 3, 30000], ['repay', 4, 6, -1000]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 1000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('hold', c.has('clause') ? -2500 : -6000, 3, 6); },
    adj(c) { return c.has('loan') ? -900 : 0; }
  });

  /* ---------------- Sunday: Skylark Festival (big case: up to three of ten moves, two curveballs) ---------------- */
  const SUN = build({
    id: 'sun3', start: 0, limit: -50000, headroom: 9000, maxPicks: 3, best: ['presale', 'insure', 'sponsors'],
    diag: [{ id: 'cashflow', pts: 10 }, { id: 'risk', pts: 20 }, { id: 'price', pts: 0 }, { id: 'costs', pts: 0 }],
    cb: [{ month: 3 }, { month: 5 }],
    clashes: [['presale', 'discount'], ['insure', 'cheapstage']],
    labels: {
      run: 'Office and running costs', bands: 'Deposits for bands and the stage hire', gate: 'Festival: tickets and bars', presale: 'Early-bird tickets: cash before the festival',
      insure: 'Event insurance', payout: 'Insurer pays for the rained-off day', payout2: 'Insurer pays for the cancelled band', sponsors: 'Local sponsors', discount: 'Half-price tickets to fill the field', cheapstage: 'Cheaper stage and fewer bands',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', merch: 'Festival merchandise', ads: 'Advertising', adsales: 'Tickets from the adverts', second: 'Second festival day: stage, security and bars', secondgate: 'Second day: tickets and bars', rain: 'Rain: fewer walk-up tickets', lost: 'Headline band cancels: replacement and refunds'
    },
    base: [['run', 1, 6, -9000], ['bands', 1, 4, -10000], ['gate', 6, 6, 120000]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'discount', lines: [['discount', 6, 6, -12000]] },
      { id: 'second', lines: [['second', 3, 5, -4000], ['secondgate', 6, 6, 30000]] },
      { id: 'merch', lines: [['merch', 6, 6, 8000]] },
      { id: 'sponsors', lines: [['sponsors', 3, 3, 20000]] },
      { id: 'loan', lines: [['loanin', 3, 3, 40000], ['repay', 4, 6, -1500]] },
      { id: 'staff', people: 6, lines: [['run', 2, 6, 2000]] },
      { id: 'insure', lines: [['insure', 1, 1, -7000]] },
      { id: 'ads', lines: [['ads', 1, 1, -5000], ['adsales', 6, 6, 9000]] },
      { id: 'cheapstage', lines: [['cheapstage', 1, 4, 3000], ['gate', 6, 6, -18000]] },
      { id: 'presale', lines: [['presale', 2, 3, 18000], ['gate', 6, 6, -30000]] }
    ],
    fx(c) {
      if (c.cb(1)) { c.add(6, 'rain', c.has('presale') ? -22000 : -30000); if (c.has('insure')) c.add(6, 'payout', 24000); }
      if (c.cb(2)) { c.add(5, 'lost', c.has('presale') ? -27000 : -15000); if (c.has('insure')) c.add(5, 'payout2', 22000); }
    },
    adj(c) { return (c.has('loan') ? -4000 : 0); }
  });

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES3;
