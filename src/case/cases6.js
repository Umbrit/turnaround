/* Turnaround: the sixth week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js and cases2.js (each case has its numbers and a cash() for the engine; the words live in words6.js),
   but the cash lines are written as plain tables: base lines every plan has, then lines for each move, then the curveballs. */
const CASES6 = (() => {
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

  /* ---------------- Monday: Petalpost Florists (a recession) ---------------- */
  const MON = build({
    id: 'mon6', start: 6000, limit: -15000, headroom: 12000, best: ['subscribe', 'gifts'],
    diag: [{ id: 'slump', pts: 20 }, { id: 'quality', pts: 0 }, { id: 'prices', pts: 10 }, { id: 'rent', pts: 0 }],
    cb: [{ month: 4 }],
    clashes: [['discount', 'gifts'], ['cutstaff', 'subscribe']],
    labels: {
      trade: 'Flower sales, less stock, wages and rent', slump: 'Fewer weddings, parties and treats in the recession', subscribe: 'Office flower subscriptions: set-up and van', subscribed: 'Office subscribers pay every week', gifts: 'Plants and gifts range: stock and shelves',
      giftsales: 'Plants and gifts sold all year', weddings: 'Wedding fairs: stands and samples', wedsales: 'Wedding orders', discount: 'Cut-price bunches', ads: 'Advertising', adsales: 'Extra orders from the adverts',
      cutstaff: 'Wages saved from fewer staff', cutlost: 'Orders lost from slower service', newshop: 'Second shop: fit-out and deposit', newsales: 'Second shop’s sales, less its costs', loanin: 'Bank loan arrives', repay: 'Loan repayments', hotel: 'The hotel chain ends its flower contract'
    },
    base: [['trade', 1, 6, -300], ['slump', 2, 6, -4000]],
    skip: ['newshop', 'loanin', 'repay'],
    moves: [
      { id: 'gifts', lines: [['gifts', 1, 1, -2000], ['giftsales', 3, 6, 3000]] },
      { id: 'cutstaff', people: 5, lines: [['cutstaff', 2, 6, 2400], ['cutlost', 2, 6, -800]] },
      { id: 'newshop', lines: [['newshop', 1, 1, -20000], ['newsales', 4, 6, 1500]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 900]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'subscribe', lines: [['subscribe', 1, 1, -1500], ['subscribed', 3, 6, 3500]] },
      { id: 'discount', lines: [['discount', 1, 6, -2200]] },
      { id: 'weddings', lines: [['weddings', 1, 1, -3000], ['wedsales', 3, 6, 2400]] }
    ],
    fx(c) { if (c.cb(1)) c.each('hotel', c.has('subscribe') ? -800 : -3000, 4, 6); },
    adj(c) { return (c.has('newshop') ? -4000 : 0) + (c.has('loan') ? -600 : 0); }
  });

  /* ---------------- Tuesday: Tunebox Music Shop (customers go online) ---------------- */
  const TUE = build({
    id: 'tue6', start: 8000, limit: -15000, headroom: 11000, best: ['website', 'lessons'],
    diag: [{ id: 'range', pts: 0 }, { id: 'prices', pts: 10 }, { id: 'online', pts: 20 }, { id: 'rent', pts: 0 }],
    cb: [{ month: 4 }],
    clashes: [['pricematch', 'website'], ['cuthours', 'lessons']],
    labels: {
      trade: 'Instruments and sheet music, less wages and rent', drain: 'Customers who now buy the same things online', website: 'New website: build and photos', websales: 'Online sales to customers everywhere', lessons: 'Practice room fit-out and a teacher',
      lessonfees: 'Music lesson fees', pricematch: 'Matching online prices', clearance: 'Old stock cleared at a discount', clearlost: 'Stock to sell later is gone', rentout: 'Back room rented to a band', ads: 'Advertising', adsales: 'Extra sales from the adverts',
      cuthours: 'Wages saved from shorter opening hours', cutlost: 'Sales lost from the shorter hours', loanin: 'Bank loan arrives', repay: 'Loan repayments', seller: 'A giant online seller starts a price war'
    },
    base: [['trade', 1, 6, 500], ['drain', 2, 6, -5500]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'pricematch', lines: [['pricematch', 1, 6, -2500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 900]] },
      { id: 'clearance', lines: [['clearance', 2, 2, 6000], ['clearlost', 3, 6, -1500]] },
      { id: 'lessons', lines: [['lessons', 1, 1, -2000], ['lessonfees', 3, 6, 2600]] },
      { id: 'cuthours', people: 4, lines: [['cuthours', 2, 6, 1800], ['cutlost', 2, 6, -500]] },
      { id: 'rentout', lines: [['rentout', 2, 6, 1200]] },
      { id: 'website', lines: [['website', 1, 1, -5000], ['websales', 3, 6, 3800]] }
    ],
    fx(c) { if (c.cb(1)) c.each('seller', c.has('website') ? -1000 : -3500, 4, 6); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Wednesday: Foxglove Cafés (the owner does everything) ---------------- */
  const WED = build({
    id: 'wed6', start: 6000, limit: -15000, headroom: 10000, best: ['manager', 'checklists'],
    diag: [{ id: 'staff', pts: 10 }, { id: 'delegate', pts: 20 }, { id: 'prices', pts: 0 }, { id: 'footfall', pts: 0 }],
    cb: [{ month: 3 }],
    clashes: [['workharder', 'manager'], ['closecafe', 'checklists']],
    labels: {
      trade: 'Coffee and food sales, less stock, wages and rent', chaos: 'Waste, mistakes and late orders in three cafés', manager: 'Area manager’s wages', managed: 'Cafés run well while Wendy plans', checklists: 'Opening and closing checklists',
      checkgain: 'Less waste and fewer mistakes', training: 'Staff training courses', traingain: 'Trained staff handle problems themselves', workharder: 'Wendy works every hour: waste saved', workfall: 'Wendy’s tired mistakes', closecafe: 'Smallest café closed: its costs saved',
      closelost: 'Sales lost from the closed café', ads: 'Advertising', adsales: 'Extra customers from the adverts', cutprices: 'Cheaper coffee and cakes', loanin: 'Bank loan arrives', repay: 'Loan repayments', ill: 'Wendy is ill: cafés run without her'
    },
    base: [['trade', 1, 6, 0], ['chaos', 2, 6, -4300]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'workharder', people: 6, lines: [['workharder', 2, 6, 1800], ['workfall', 4, 6, -1200]] },
      { id: 'manager', lines: [['manager', 1, 6, -3000], ['managed', 3, 6, 6500]] },
      { id: 'closecafe', people: 4, lines: [['closecafe', 2, 6, 2200], ['closelost', 2, 6, -1000]] },
      { id: 'cutprices', lines: [['cutprices', 1, 6, -2000]] },
      { id: 'training', lines: [['training', 1, 1, -1500], ['traingain', 3, 6, 2000]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'checklists', lines: [['checklists', 1, 1, -500], ['checkgain', 3, 6, 2500]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 900]] }
    ],
    fx(c) { if (c.cb(1)) c.each('ill', c.has('manager') ? -500 : c.has('checklists') ? -2200 : -4000, 3, 5); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Thursday: Thistle & Thorn Landscaping (a claim and a legal structure) ---------------- */
  const THU = build({
    id: 'thu6', start: 5000, limit: -20000, headroom: 15000, best: ['limited', 'contracts'],
    diag: [{ id: 'demand', pts: 0 }, { id: 'equipment', pts: 10 }, { id: 'pricing', pts: 0 }, { id: 'liability', pts: 20 }],
    cb: [{ month: 3 }],
    clashes: [['limited', 'insure']],
    labels: {
      trade: 'Garden jobs, less wages, fuel and materials', limited: 'Setting up a limited company', ltdfees: 'Accountant and filing fees', insure: 'Public liability insurance', insurepay: 'Insurer pays towards the claim', contracts: 'Garden care contracts: promotion',
      contractpay: 'Garden care contracts paying every month', ads: 'Advertising', adsales: 'Extra jobs from the adverts', newvan: 'New van: deposit', vansave: 'Van repairs saved', helper: 'Extra labourer’s wages', helperjobs: 'More jobs done by the labourer',
      cutprices: 'Cheaper quotes', loanin: 'Bank loan arrives', repay: 'Loan repayments', claim: 'Damages after the garden wall falls'
    },
    base: [['trade', 1, 6, 1200]],
    skip: ['newvan', 'loanin', 'repay'],
    moves: [
      { id: 'contracts', lines: [['contracts', 1, 1, -1000], ['contractpay', 2, 6, 1800]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 900]] },
      { id: 'insure', lines: [['insure', 1, 1, -2500]] },
      { id: 'newvan', lines: [['newvan', 1, 1, -12000], ['vansave', 2, 6, 500]] },
      { id: 'cutprices', lines: [['cutprices', 1, 6, -1500]] },
      { id: 'helper', lines: [['helper', 1, 6, -2000], ['helperjobs', 2, 6, 2400]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'limited', lines: [['limited', 1, 1, -1500], ['ltdfees', 2, 6, -300]] }
    ],
    fx(c) { if (c.cb(1)) { c.add(3, 'claim', c.has('limited') ? -8000 : -32000); if (c.has('insure') && !c.has('limited')) c.add(3, 'insurepay', 22000); } },
    adj(c) { return (c.has('newvan') ? -2500 : 0) + (c.has('loan') ? -600 : 0); }
  });

  /* ---------------- Friday: Crunchwell Crisps (a launch that flopped) ---------------- */
  const FRI = build({
    id: 'fri6', start: 8000, limit: -20000, headroom: 15000, best: ['research', 'recipe'],
    diag: [{ id: 'prices', pts: 10 }, { id: 'demand', pts: 0 }, { id: 'launch', pts: 20 }, { id: 'costs', pts: 0 }],
    cb: [{ month: 4 }],
    clashes: [['tvads', 'research'], ['dropflavour', 'recipe']],
    labels: {
      trade: 'Crisp sales, less ingredients, wages and bills', flop: 'Unsold new flavour: waste, storage and discounts', research: 'Customer taste tests and survey', fixed: 'Fixes found by the survey', recipe: 'New recipe: test batches',
      recipegain: 'New flavour sells at last', tvads: 'Television adverts', tvsales: 'Extra sales from the television adverts', dropflavour: 'New flavour dropped: stock written off', dropsave: 'Waste and storage stopped', raise: 'Dearer packets, fewer sold', clearstock: 'Unsold stock sold off cheaply',
      ads: 'Advertising', adsales: 'Extra sales from the adverts', loanin: 'Bank loan arrives', repay: 'Loan repayments', range: 'A supermarket drops the whole range'
    },
    base: [['trade', 1, 6, 2000], ['flop', 2, 6, -7000]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'dropflavour', lines: [['dropflavour', 2, 2, -3000], ['dropsave', 3, 6, 3000]] },
      { id: 'tvads', lines: [['tvads', 1, 1, -9000], ['tvsales', 2, 6, 2000]] },
      { id: 'raise', lines: [['raise', 2, 6, 1500]] },
      { id: 'discountstock', lines: [['clearstock', 2, 2, 4000]] },
      { id: 'recipe', lines: [['recipe', 1, 1, -4000], ['recipegain', 3, 6, 4200]] },
      { id: 'research', lines: [['research', 1, 1, -3000], ['fixed', 3, 6, 2000]] },
      { id: 'loan', lines: [['loanin', 3, 3, 25000], ['repay', 4, 6, -850]] },
      { id: 'ads', lines: [['ads', 1, 1, -4000], ['adsales', 2, 6, 1000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('range', c.has('research') ? -1500 : -4500, 4, 6); },
    adj(c) { return c.has('loan') ? -800 : 0; }
  });

  /* ---------------- Saturday: Kindred Hospice Shops (a charity's funding) ---------------- */
  const SAT = build({
    id: 'sat6', start: 10000, limit: -15000, headroom: 12000, best: ['giftaid', 'online'],
    diag: [{ id: 'income', pts: 20 }, { id: 'volunteers', pts: 0 }, { id: 'costs', pts: 0 }, { id: 'stock', pts: 10 }],
    cb: [{ month: 4 }],
    clashes: [['bigevent', 'lottery']],
    labels: {
      trade: 'Shop sales, less rent and running costs', fall: 'Donations falling as households cut back', giftaid: 'Claiming Gift Aid on donations: paperwork', giftgain: 'Gift Aid paid by the tax office', online: 'Selling the best donated items online: set-up',
      onlinegain: 'Online sales of the best items', lottery: 'Weekly lottery: prizes and set-up', lotterygain: 'Lottery tickets sold', bigevent: 'Charity ball: venue and food', eventgain: 'Charity ball raises money', paidstaff: 'Paid managers in place of volunteers',
      paidgain: 'Shops open longer with paid managers', cutservices: 'Day-care sessions cut: costs saved', ads: 'Advertising', adsales: 'Extra gifts from the adverts', loanin: 'Bank loan arrives', repay: 'Loan repayments', lease: 'The biggest shop’s landlord ends the lease'
    },
    base: [['trade', 1, 6, 1500], ['fall', 2, 6, -5500]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'cutservices', people: 6, lines: [['cutservices', 2, 6, 2500]] },
      { id: 'online', lines: [['online', 1, 1, -2000], ['onlinegain', 3, 6, 3200]] },
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 900]] },
      { id: 'giftaid', lines: [['giftaid', 1, 1, -500], ['giftgain', 2, 6, 3000]] },
      { id: 'bigevent', lines: [['bigevent', 1, 1, -4000], ['eventgain', 3, 3, 10000]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'lottery', lines: [['lottery', 1, 1, -1500], ['lotterygain', 2, 6, 2200]] },
      { id: 'paidstaff', lines: [['paidstaff', 1, 6, -2500], ['paidgain', 3, 6, 2800]] }
    ],
    fx(c) { if (c.cb(1)) c.each('lease', c.has('online') ? -1500 : -4000, 4, 6); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Sunday: Oakheart Furniture (big case: up to three of ten moves, two curveballs) ---------------- */
  const SUN = build({
    id: 'sun6', start: 6000, limit: -25000, headroom: 15000, maxPicks: 3, best: ['localtimber', 'apprentices', 'export'],
    diag: [{ id: 'exposure', pts: 10 }, { id: 'costs', pts: 0 }, { id: 'prices', pts: 0 }, { id: 'growth', pts: 20 }],
    cb: [{ month: 3 }, { month: 5 }],
    clashes: [['sellshowroom', 'online'], ['cutrange', 'newrange']],
    labels: {
      trade: 'Furniture sales, less timber, wages and rent', stall: 'Sales stuck in one market: rivals’ cheaper imports', localtimber: 'Switching to UK timber: supplier set-up', localsave: 'UK timber saves the import costs', apprentices: 'Apprentice craftspeople: training',
      appgain: 'Apprentices’ work, less their wages', export: 'Showing at a trade fair abroad: stand and samples', exportsales: 'Overseas orders', online: 'Online shop: site and photos', onlinesales: 'Online orders, less delivery', newrange: 'Flat-pack range: design and moulds',
      newsales: 'Flat-pack sales', hirecraft: 'Experienced craftsman’s wages', hiregain: 'Extra pieces made by the craftsman', cutrange: 'Fewer products: costs saved', cutlost: 'Sales lost from the smaller range', sellshowroom: 'Showroom sold', rentlost: 'Showroom sales lost',
      ads: 'Advertising', adsales: 'Extra sales from the adverts', loanin: 'Bank loan arrives', repay: 'Loan repayments', tariff: 'A new tax on imported timber', retire: 'Master craftsman retires: rush orders lost'
    },
    base: [['trade', 1, 6, 1000], ['stall', 2, 6, -3500]],
    skip: ['sellshowroom', 'loanin', 'repay'],
    moves: [
      { id: 'newrange', lines: [['newrange', 1, 1, -8000], ['newsales', 3, 6, 4300]] },
      { id: 'ads', lines: [['ads', 1, 1, -4000], ['adsales', 2, 6, 1000]] },
      { id: 'cutrange', people: 4, lines: [['cutrange', 2, 6, 2000], ['cutlost', 2, 6, -700]] },
      { id: 'export', lines: [['export', 1, 1, -6000], ['exportsales', 3, 6, 4200]] },
      { id: 'localtimber', lines: [['localtimber', 1, 1, -3000], ['localsave', 2, 6, 1500]] },
      { id: 'hirecraft', lines: [['hirecraft', 1, 6, -3500], ['hiregain', 3, 6, 4300]] },
      { id: 'loan', lines: [['loanin', 3, 3, 30000], ['repay', 4, 6, -1100]] },
      { id: 'apprentices', lines: [['apprentices', 1, 1, -2000], ['appgain', 4, 6, 2500]] },
      { id: 'sellshowroom', lines: [['sellshowroom', 2, 2, 30000], ['rentlost', 3, 6, -2500]] },
      { id: 'online', lines: [['online', 1, 1, -4000], ['onlinesales', 3, 6, 2800]] }
    ],
    fx(c) {
      if (c.cb(1)) c.each('tariff', c.has('localtimber') ? -300 : -3500, 3, 6);
      if (c.cb(2)) c.add(5, 'retire', c.has('apprentices') ? -2000 : -9000);
    },
    adj(c) { return (c.has('loan') ? -3000 : 0) - (c.has('sellshowroom') ? 12000 : 0); }
  });

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES6;
