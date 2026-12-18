/* Turnaround: the fourth week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js and cases2.js (each case has its numbers and a cash() for the engine; the words live in words4.js),
   but the cash lines are written as plain tables: base lines every plan has, then lines for each move, then the curveballs. */
const CASES4 = (() => {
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

  /* ---------------- Monday: Piper & Pine Pens (a product in decline) ---------------- */
  const MON = build({
    id: 'mon4', start: 8000, limit: -15000, headroom: 12000, best: ['refresh', 'bulk'],
    diag: [{ id: 'lifecycle', pts: 20 }, { id: 'staff', pts: 0 }, { id: 'quality', pts: 0 }, { id: 'rivals', pts: 10 }],
    cb: [{ month: 3 }],
    clashes: [['cheaper', 'refresh']],
    labels: {
      trade: 'Pen sales, less wages and bills', decline: 'Ballpoint sales falling every month', relaunch: 'New colours and refillable bodies: design and moulds', refreshsales: 'Relaunched pens: extra sales',
      samples: 'Free samples for schools and offices', bulksales: 'Schools and offices: sales, less costs', fair: 'Trade fair abroad', abroadsales: 'Sales abroad, less costs', cut: 'Cheaper pens: less money on every sale',
      ads: 'Advertising', adsales: 'Extra sales from the adverts', dropcost: 'Closing the ballpoint line', dropsave: 'Wages saved, less the sales lost', cheapsave: 'Cheaper plastic', flimsy: 'Customers notice the flimsier pens',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', chain: 'The supermarket chain drops Piper & Pine'
    },
    base: [['trade', 1, 6, 1000], ['decline', 1, 6, m => -[0, 2000, 4000, 6000, 8000, 10000][m - 1]]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'refresh', lines: [['relaunch', 1, 1, -6000], ['refreshsales', 3, 6, 6500]] },
      { id: 'bulk', lines: [['samples', 1, 1, -2000], ['bulksales', 3, 6, 3500]] },
      { id: 'abroad', lines: [['fair', 1, 1, -8000], ['abroadsales', 4, 6, 3000]] },
      { id: 'cutprice', lines: [['cut', 1, 6, -2500]] },
      { id: 'ads', lines: [['ads', 1, 1, -4000], ['adsales', 2, 6, 1000]] },
      { id: 'drop', people: 5, lines: [['dropcost', 1, 1, -3000], ['dropsave', 2, 6, -1500]] },
      { id: 'cheaper', lines: [['cheapsave', 2, 6, 1500], ['flimsy', 4, 6, -2500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] }
    ],
    fx(c) { if (c.cb(1)) c.each('chain', c.has('bulk') ? -1500 : -4000, 3, 6); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Tuesday: Wobbleberry Yoghurt (advertising to the wrong people) ---------------- */
  const TUE = build({
    id: 'tue4', start: 6000, limit: -20000, headroom: 12000, best: ['redirect', 'supermarket'],
    diag: [{ id: 'target', pts: 20 }, { id: 'price', pts: 0 }, { id: 'product', pts: 0 }, { id: 'rivals', pts: 10 }],
    cb: [{ month: 3 }],
    clashes: [['redirect', 'sponsor'], ['sponsor', 'tv']],
    labels: {
      trade: 'Yoghurt sales, less ingredients, wages and bills', cartoon: 'Cartoon adverts aimed at children', research: 'Asking parents what they want', researchgain: 'Small fixes from the research',
      listing: 'Supermarket listing fees', supermarket: 'Supermarket sales, less costs', stopped: 'Cartoon adverts stopped', newads: 'New adverts for parents', parents: 'More sales to parents',
      cut: 'Cheaper yoghurt: less money on every pot', multipack: 'Family multipacks', multisales: 'Multipack sales, less costs', sponsor: 'Sponsoring a children’s football team', sponsorsales: 'A few more sales from the team',
      tv: 'Prime-time TV advert', tvsales: 'Sales after the TV advert', flavour: 'New flavour: development', flavoursales: 'New flavour sales, less costs', yumbo: 'Yumbo’s pouches take children’s sales'
    },
    base: [['trade', 1, 6, -2000], ['cartoon', 1, 6, -3000]],
    skip: [],
    moves: [
      { id: 'research', lines: [['research', 1, 1, -3000], ['researchgain', 3, 6, 1500]] },
      { id: 'supermarket', lines: [['listing', 1, 1, -6000], ['supermarket', 3, 6, 5000]] },
      { id: 'redirect', lines: [['stopped', 1, 6, 3000], ['newads', 1, 1, -1500], ['parents', 2, 6, 2500]] },
      { id: 'cutprice', lines: [['cut', 1, 6, -2000]] },
      { id: 'multipack', lines: [['multipack', 1, 1, -2000], ['multisales', 2, 6, 1200]] },
      { id: 'sponsor', lines: [['sponsor', 1, 1, -5000], ['sponsorsales', 2, 6, 500]] },
      { id: 'tv', lines: [['tv', 1, 1, -12000], ['tvsales', 2, 6, 3000]] },
      { id: 'newflavour', lines: [['flavour', 1, 1, -6000], ['flavoursales', 3, 6, 2000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('yumbo', c.has('redirect') ? -500 : -2500, 3, 6); },
    adj(c) { return 0; }
  });

  /* ---------------- Wednesday: Cobbleway Footwear (faults at the end of the line) ---------------- */
  const WED = build({
    id: 'wed4', start: 6000, limit: -20000, headroom: 12000, best: ['qa', 'supplier'],
    diag: [{ id: 'quality', pts: 20 }, { id: 'demand', pts: 0 }, { id: 'price', pts: 0 }, { id: 'costs', pts: 10 }],
    cb: [{ month: 3 }],
    clashes: [['inspect', 'qa'], ['warranty', 'qa']],
    labels: {
      trade: 'Boot sales, less leather, wages and bills', returns: 'Refunds and re-making faulty boots', inspect: 'Inspectors checking every pair', inspectgain: 'Fewer faulty boots reach customers',
      train: 'Training machinists to check their own work', qa: 'Fewer faults made in the first place', supplyc: 'Better leather and glue, costing more', supplier: 'Fewer faults from better materials',
      warranty: 'No more refunds: repairs only', ads: 'Advertising', adsales: 'Extra sales from the adverts', range: 'New range: design and samples', rangesales: 'New range sales, less costs',
      abroad: 'Cheaper factory abroad: savings', abroadreturns: 'More faulty boots from the new factory', loanin: 'Bank loan arrives', repay: 'Loan repayments', reviews: 'A review site gives Cobbleway two stars'
    },
    base: [['trade', 1, 6, 1000], ['returns', 1, 6, m => -[2000, 3000, 4000, 5000, 6000, 7000][m - 1]]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'inspect', lines: [['inspect', 1, 6, -2500], ['inspectgain', 2, 6, 2500]] },
      { id: 'qa', lines: [['train', 1, 1, -4000], ['qa', 3, 6, 5500]] },
      { id: 'supplier', lines: [['supplyc', 1, 6, -1500], ['supplier', 3, 6, 5500]] },
      { id: 'warranty', people: 6, lines: [['warranty', 1, 6, 2000]] },
      { id: 'ads', lines: [['ads', 1, 1, -4000], ['adsales', 2, 6, 1000]] },
      { id: 'range', lines: [['range', 1, 1, -7000], ['rangesales', 3, 6, 2000]] },
      { id: 'abroad', lines: [['abroad', 2, 6, 3000], ['abroadreturns', 3, 6, -3500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] }
    ],
    fx(c) { if (c.cb(1)) c.each('reviews', c.has('qa') || c.has('supplier') ? -1500 : -3000, 3, 6); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Thursday: Rolling Hills Caravans (a dearer loan) ---------------- */
  const THU = build({
    id: 'thu4', start: 5000, limit: -25000, headroom: 14000, best: ['fix', 'finance'],
    diag: [{ id: 'interest', pts: 20 }, { id: 'demand', pts: 0 }, { id: 'staff', pts: 0 }, { id: 'costs', pts: 10 }],
    cb: [{ month: 2 }],
    clashes: [['fix', 'refinance']],
    labels: {
      trade: 'Caravan sales, less wages and bills', interest: 'Interest on the £800,000 bank loan', rise: 'Interest rate rise: dearer repayments', fixfee: 'Fee for fixing the rate', fixed: 'Interest saved by fixing the rate',
      land: 'Spare field sold', landlost: 'Rent from the field lost', refi: 'Moving the loan to a new bank: fees', refisave: 'Cheaper interest at the new bank',
      cut: 'Cheaper caravans: less money on every sale', ads: 'Advertising', adsales: 'Extra sales from the adverts', finance: 'Finance deal for buyers: caravans sold', financecost: 'Cost of the finance deal', cutstock: 'Smaller showroom stock: cash released', cutlost: 'Sales lost without the caravans',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', buyers: 'Buyers delay: dearer finance for them'
    },
    base: [['trade', 1, 6, 2500], ['interest', 1, 6, -3200]],
    skip: ['land', 'cutstock', 'loanin', 'repay'],
    moves: [
      { id: 'fix', lines: [['fixfee', 1, 1, -3000]], fx(c) { if (c.cb(1)) c.each('fixed', 2000, 2, 6); } },
      { id: 'sellland', lines: [['land', 2, 2, 40000], ['landlost', 3, 6, -400]] },
      { id: 'refinance', lines: [['refi', 1, 1, -4000], ['refisave', 2, 6, 700]] },
      { id: 'ads', lines: [['ads', 1, 1, -4000], ['adsales', 2, 6, 1000]] },
      { id: 'finance', lines: [['financecost', 1, 6, -1500], ['finance', 3, 6, 4500]] },
      { id: 'cutstock', lines: [['cutstock', 2, 2, 20000], ['cutlost', 3, 6, -1800]] },
      { id: 'cutprice', lines: [['cut', 1, 6, -2500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 25000], ['repay', 4, 6, -850]] }
    ],
    fx(c) {
      if (c.cb(1)) { c.each('rise', -2000, 2, 6); c.each('buyers', c.has('finance') ? -500 : -4500, 3, 6); }
    },
    adj(c) { return (c.has('loan') ? -800 : 0) - (c.has('cutstock') ? 0 : 0); }
  });

  /* ---------------- Friday: Flapjack Express (franchisees walking away) ---------------- */
  const FRI = build({
    id: 'fri4', start: 10000, limit: -25000, headroom: 20000, best: ['support', 'recruit'],
    diag: [{ id: 'franchisees', pts: 20 }, { id: 'demand', pts: 0 }, { id: 'food', pts: 0 }, { id: 'costs', pts: 10 }],
    cb: [{ month: 3 }],
    clashes: [['cutroyalty', 'supplies'], ['buyback', 'recruit']],
    labels: {
      trade: 'Royalties, less head office costs', leaving: 'Royalties lost as franchisees leave', stayed: 'Franchisees who stay: royalties kept', cutroyalty: 'Royalty cut from 8% to 6%',
      team: 'Support team for franchisees', recruitads: 'Looking for new franchisees', fees: 'Fees from new franchisees', newroyal: 'Royalties from new outlets', buyback: 'Buying back the weakest outlets',
      buybackgain: 'Running the bought-back outlets', supplies: 'Dearer supplies for franchisees', suppliesleave: 'Extra franchisees leaving over the supply prices', waive: 'Royalties waived for struggling outlets',
      ads: 'National advertising campaign', adsales: 'Extra sales for every outlet', loanin: 'Bank loan arrives', repay: 'Loan repayments', mo: 'Mo’s four outlets leave to start a rival'
    },
    base: [['trade', 1, 6, 1000], ['leaving', 1, 6, m => -[0, 1500, 3000, 4500, 6000, 7500][m - 1]]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'cutroyalty', lines: [['cutroyalty', 1, 6, -6000], ['stayed', 1, 6, m => [0, 1500, 3000, 4500, 6000, 7500][m - 1]]] },
      { id: 'support', lines: [['team', 1, 6, -3000], ['stayed', 2, 6, m => [0, 1200, 2400, 3600, 4800, 6000][m - 1]]] },
      { id: 'recruit', lines: [['recruitads', 1, 1, -3000], ['fees', 3, 4, 10000], ['newroyal', 5, 6, 2500]] },
      { id: 'buyback', people: 5, lines: [['buyback', 1, 1, -15000], ['buybackgain', 3, 6, 1000]] },
      { id: 'supplies', lines: [['supplies', 2, 6, 2000], ['suppliesleave', 2, 6, m => -[0, 500, 1000, 1500, 2000, 2500][m - 1]]] },
      { id: 'waive', lines: [['waive', 1, 3, -4000], ['stayed', 2, 6, m => [0, 600, 1200, 1800, 2400, 3000][m - 1]]] },
      { id: 'ads', lines: [['ads', 1, 1, -6000], ['adsales', 2, 6, 1500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 30000], ['repay', 4, 6, -1000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('mo', c.has('support') ? -1500 : -5500, 3, 6); },
    adj(c) { return c.has('loan') ? -900 : 0; }
  });

  /* ---------------- Saturday: Gleamway Car Wash (a wage rise and a rival) ---------------- */
  const SAT = build({
    id: 'sat4', start: 8000, limit: -25000, headroom: 18000, best: ['leasewash', 'membership'],
    diag: [{ id: 'productivity', pts: 20 }, { id: 'demand', pts: 0 }, { id: 'prices', pts: 10 }, { id: 'staff', pts: 0 }],
    cb: [{ month: 4 }],
    clashes: [['automate', 'leasewash'], ['raise', 'membership']],
    labels: {
      trade: 'Washes, less water, wax and bills', wages: 'Wage rise for 12 staff', automate: 'Buying a tunnel wash', autosave: 'Wages saved by the tunnel wash', lease: 'Fitting the leased tunnel wash',
      leasepay: 'Lease payments on the tunnel wash', leasesave: 'Wages saved by the leased tunnel wash', raise: 'Dearer washes, less lost customers', member: 'Monthly memberships, less washes given away',
      hours: 'Closing an hour earlier', ads: 'Advertising', adsales: 'Extra washes from the adverts', detail: 'Hand-polish service: kit and training', detailgain: 'Hand-polish sales, less costs',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', bubbles: 'Bubbles Car Wash opens down the road'
    },
    base: [['trade', 1, 6, 1000], ['wages', 2, 6, -5000]],
    skip: ['automate', 'loanin', 'repay'],
    moves: [
      { id: 'automate', people: 6, lines: [['automate', 1, 1, -30000], ['autosave', 3, 6, 5500]] },
      { id: 'leasewash', lines: [['lease', 1, 1, -4000], ['leasepay', 2, 6, -2000], ['leasesave', 3, 6, 5500]] },
      { id: 'raise', lines: [['raise', 2, 6, 1800]] },
      { id: 'membership', lines: [['member', 2, 6, 2500]] },
      { id: 'cuthours', people: 4, lines: [['hours', 2, 6, 600]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 900]] },
      { id: 'detailing', lines: [['detail', 1, 1, -2000], ['detailgain', 2, 6, 1200]] },
      { id: 'loan', lines: [['loanin', 3, 3, 25000], ['repay', 4, 6, -850]] }
    ],
    fx(c) { if (c.cb(1)) c.each('bubbles', c.has('membership') ? -1500 : -5000, 4, 6); },
    adj(c) { return (c.has('automate') ? -6000 : 0) + (c.has('loan') ? -800 : 0); }
  });

  /* ---------------- Sunday: Mistletoe & Co (big case: up to three of ten moves, two curveballs) ---------------- */
  const SUN = build({
    id: 'sun4', start: 0, limit: -50000, headroom: 20000, maxPicks: 3, best: ['presell', 'sor', 'hosting'],
    diag: [{ id: 'peak', pts: 20 }, { id: 'cashflow', pts: 10 }, { id: 'price', pts: 0 }, { id: 'range', pts: 0 }],
    cb: [{ month: 3 }, { month: 5 }],
    clashes: [['sor', 'extrarange'], ['hosting', 'insure']],
    labels: {
      run: 'Staff, website and rent', stock: 'Buying gift stock for Christmas', sales: 'Gift sales, less delivery', presell: 'Gift boxes paid for in advance', presold: 'Gift box sales already paid for',
      sor: 'Stock on sale or return: paying only for what sells', sorpay: 'Paying for the stock that sold', courier: 'Second courier: set-up and dearer deliveries', couriersales: 'Faster deliveries: fewer lost orders', hosting: 'Stronger web hosting', insure: 'Business interruption insurance',
      insurepay: 'Insurer pays towards the lost sales', temps: 'Temporary packers for the Christmas rush', ads: 'Advertising', adsales: 'Extra sales from the adverts', free: 'Free delivery for everyone', freesales: 'Extra orders from free delivery',
      range: 'Luxury range: stock', rangesales: 'Luxury range sales, less costs', loanin: 'Bank loan arrives', repay: 'Loan repayments', supplier: 'Supplier demands payment up front', crash: 'Website crash on the busiest day'
    },
    base: [['run', 1, 6, -9000], ['stock', 1, 3, m => -[25000, 25000, 20000][m - 1]], ['sales', 1, 6, m => [10000, 12000, 22000, 60000, 75000, 15000][m - 1]]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'presell', lines: [['presell', 2, 3, 12000], ['presold', 5, 5, -21000]] },
      { id: 'sor', lines: [['sor', 1, 2, 12000], ['sorpay', 4, 5, -13000]] },
      { id: 'courier', lines: [['courier', 1, 1, -2000], ['courier', 4, 5, -1500], ['couriersales', 4, 5, 2500]] },
      { id: 'hosting', lines: [['hosting', 1, 1, -3000]] },
      { id: 'insure', lines: [['insure', 1, 1, -4000]] },
      { id: 'temps', people: 5, lines: [['temps', 4, 5, 3000]] },
      { id: 'ads', lines: [['ads', 1, 1, -6000], ['adsales', 4, 5, 6000]] },
      { id: 'freedelivery', lines: [['free', 4, 5, -9000], ['freesales', 4, 5, 6000]] },
      { id: 'extrarange', lines: [['range', 1, 1, -10000], ['rangesales', 4, 5, 8500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 40000], ['repay', 4, 6, -1500]] }
    ],
    fx(c) {
      if (c.cb(1) && !c.has('sor')) { c.add(3, 'supplier', -12000); }
      if (c.cb(2) && !c.has('hosting')) { c.add(5, 'crash', -20000); if (c.has('insure')) c.add(5, 'insurepay', 14000); }
    },
    adj(c) { return c.has('loan') ? -4000 : 0; }
  });

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES4;
