/* Turnaround: the fifth week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js and cases2.js (each case has its numbers and a cash() for the engine; the words live in words5.js),
   but the cash lines are written as plain tables: base lines every plan has, then lines for each move, then the curveballs. */
const CASES5 = (() => {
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

  /* ---------------- Monday: Snippet & Co Salon (empty chairs) ---------------- */
  const MON = build({
    id: 'mon5', start: 6000, limit: -15000, headroom: 12000, best: ['deposit', 'loyalty'],
    diag: [{ id: 'rent', pts: 10 }, { id: 'demand', pts: 0 }, { id: 'noshows', pts: 20 }, { id: 'prices', pts: 0 }],
    cb: [{ month: 3 }],
    clashes: [['deposit', 'reminders'], ['deposit', 'overbook']],
    labels: {
      trade: 'Appointments, less wages, rent and products', deposit: 'Deposits: no-shows turn up or pay', lostbook: 'Bookings lost to the deposit', reminders: 'Text reminder service', remindgain: 'Fewer no-shows after reminders',
      overbook: 'Overbooked appointments: extra income', angry: 'Free cuts for clients kept waiting', discount: 'Half-price weekday appointments', hire: 'New stylist’s wages', hirejobs: 'Appointments for the new stylist',
      loyalty: 'Loyalty cards: every sixth cut free', loyal: 'Clients who stay and book again', retail: 'Hair products sold at the desk', ads: 'Advertising', adsales: 'Extra appointments from the adverts',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', leaves: 'Zoe leaves and takes her clients'
    },
    base: [['trade', 1, 6, -3800]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'overbook', people: 5, lines: [['overbook', 2, 6, 2400], ['angry', 2, 6, -300]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'discount', lines: [['discount', 1, 6, -2500]] },
      { id: 'loyalty', lines: [['loyalty', 1, 6, -800], ['loyal', 3, 6, 2500]] },
      { id: 'retail', lines: [['retail', 2, 6, 700]] },
      { id: 'deposit', lines: [['deposit', 2, 6, 3800], ['lostbook', 2, 6, -900]] },
      { id: 'hire', lines: [['hire', 1, 6, -2400], ['hirejobs', 3, 6, 1000]] },
      { id: 'reminders', lines: [['reminders', 1, 6, -150], ['remindgain', 2, 6, 2000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('leaves', c.has('loyalty') ? -1000 : -3000, 3, 6); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Tuesday: Pennant Printers (spending over budget) ---------------- */
  const TUE = build({
    id: 'tue5', start: 7000, limit: -15000, headroom: 12000, best: ['control', 'digital'],
    diag: [{ id: 'budget', pts: 20 }, { id: 'machines', pts: 10 }, { id: 'demand', pts: 0 }, { id: 'prices', pts: 0 }],
    cb: [{ month: 3 }],
    clashes: [['newpress', 'digital'], ['nootime', 'control']],
    labels: {
      trade: 'Print jobs, less paper, wages and bills, as budgeted', over: 'Spending above budget: paper, overtime and wasted jobs', meeting: 'Weekly cost meetings', saved: 'Overspending brought back to budget',
      bulk: 'Paper bought in bulk', bulksave: 'Cheaper paper', nootime: 'Overtime ban: extra costs saved', newpress: 'New printing press', presssave: 'Faster printing, less waste', digital: 'Digital printing machine and training',
      digitalgain: 'Digital print jobs, less costs', raise: 'Dearer prints, less lost jobs', subcontract: 'Small jobs sent to another printer', loanin: 'Bank loan arrives', repay: 'Loan repayments', council: 'The council moves its printing online'
    },
    base: [['trade', 1, 6, 1500], ['over', 1, 6, m => -[0, 1500, 3000, 4500, 6000, 7500][m - 1]]],
    skip: ['newpress', 'loanin', 'repay'],
    moves: [
      { id: 'digital', lines: [['digital', 1, 1, -5000], ['digitalgain', 3, 6, 2500]] },
      { id: 'raise', lines: [['raise', 2, 6, 1100]] },
      { id: 'bulkpaper', lines: [['bulk', 1, 1, -4000], ['bulksave', 2, 6, 1500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'control', lines: [['meeting', 1, 6, -1000], ['saved', 2, 6, m => [0, 1000, 2100, 3200, 4200, 5200][m - 1]]] },
      { id: 'subcontract', lines: [['subcontract', 2, 6, 600]] },
      { id: 'nootime', people: 5, lines: [['nootime', 2, 6, 1500]] },
      { id: 'newpress', lines: [['newpress', 1, 1, -25000], ['presssave', 3, 6, 3000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('council', c.has('digital') ? -1000 : -3500, 3, 6); },
    adj(c) { return (c.has('newpress') ? -5000 : 0) + (c.has('loan') ? -600 : 0); }
  });

  /* ---------------- Wednesday: Tarragon Takeaway (a delivery app takes a bigger bite) ---------------- */
  const WED = build({
    id: 'wed5', start: 4000, limit: -15000, headroom: 10000, best: ['ownorders', 'passon'],
    diag: [{ id: 'food', pts: 0 }, { id: 'commission', pts: 10 }, { id: 'staff', pts: 0 }, { id: 'channel', pts: 20 }],
    cb: [{ month: 4 }],
    clashes: [['exclusive', 'ownorders']],
    labels: {
      trade: 'Orders, less food, wages and bills', commission: 'DashDrop’s rising commission', ownset: 'Own website and app', own: 'Direct orders, no commission', passon: 'Dearer menu on the apps, less lost orders',
      loyal: 'Regulars who come back for stamps', minorder: 'Minimum order on the apps', exclusive: 'Exclusive deal: lower commission', exclusivelost: 'Orders lost from other apps', cutmenu: 'Smaller menu: less waste', loyalty: 'Loyalty stamps', ads: 'Advertising', adsales: 'Extra orders from the adverts',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', cloud: 'DashDrop opens its own kitchen nearby'
    },
    base: [['trade', 1, 6, 1000], ['commission', 2, 6, m => -[0, 1500, 3000, 3000, 3000, 3000][m - 1]]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'ads', lines: [['ads', 1, 1, -3000], ['adsales', 2, 6, 700]] },
      { id: 'passon', lines: [['passon', 2, 6, 1800]] },
      { id: 'cutmenu', lines: [['cutmenu', 2, 6, 1200]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'exclusive', lines: [['exclusive', 2, 6, 1500], ['exclusivelost', 2, 6, -700]] },
      { id: 'minorder', lines: [['minorder', 2, 6, 1000]] },
      { id: 'loyalty', lines: [['loyalty', 1, 6, -400], ['loyal', 3, 6, 1500]] },
      { id: 'ownorders', lines: [['ownset', 1, 1, -5000], ['own', 3, 6, 3500]] }
    ],
    fx(c) { if (c.cb(1)) c.each('cloud', c.has('ownorders') ? -1500 : c.has('exclusive') ? -6000 : -5000, 4, 6); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Thursday: Little Acorn Nursery (more staff for every child) ---------------- */
  const THU = build({
    id: 'thu5', start: 6000, limit: -20000, headroom: 15000, best: ['apprentices', 'fees'],
    diag: [{ id: 'demand', pts: 0 }, { id: 'ratio', pts: 20 }, { id: 'building', pts: 0 }, { id: 'fees', pts: 10 }],
    cb: [{ month: 3 }],
    clashes: [['agency', 'apprentices'], ['cutplaces', 'fees']],
    labels: {
      trade: 'Fees, less wages, food and bills', ratio: 'Two more staff for the new ratio', apprentices: 'Two apprentices’ training', appsave: 'Apprentices cover the new ratio', fees: 'Higher fees, less lost children',
      payrise: 'Pay rise for nursery staff', agency: 'Agency staff to cover the ratio', agencysave: 'Agency instead of permanent staff', cutplaces: 'Fewer places, fewer staff needed', grant: 'Grant for the new ratio', grantwork: 'Writing the grant bid', club: 'Holiday club',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', leave: 'Two staff leave for the council nursery'
    },
    base: [['trade', 1, 6, 1500], ['ratio', 2, 6, -7500]],
    skip: ['loanin', 'repay'],
    moves: [
      { id: 'agency', people: 4, lines: [['agency', 2, 6, -1500]] },
      { id: 'cutplaces', people: 6, lines: [['cutplaces', 2, 6, -1000]] },
      { id: 'club', lines: [['club', 2, 6, 900]] },
      { id: 'payrise', lines: [['payrise', 1, 6, -2000]] },
      { id: 'fees', lines: [['fees', 2, 6, 3000]] },
      { id: 'loan', lines: [['loanin', 3, 3, 20000], ['repay', 4, 6, -700]] },
      { id: 'grant', lines: [['grantwork', 1, 1, -1500], ['grant', 4, 4, 9000]] },
      { id: 'apprentices', lines: [['apprentices', 1, 1, -1500], ['appsave', 3, 6, 3500]] }
    ],
    fx(c) { if (c.cb(1)) c.each('leave', c.has('payrise') ? -500 : c.has('apprentices') ? -2000 : -3500, 3, 6); },
    adj(c) { return c.has('loan') ? -600 : 0; }
  });

  /* ---------------- Friday: Brightbarrel Cold Store (the energy bill) ---------------- */
  const FRI = build({
    id: 'fri5', start: 8000, limit: -20000, headroom: 15000, best: ['fixenergy', 'insulate'],
    diag: [{ id: 'energy', pts: 20 }, { id: 'demand', pts: 0 }, { id: 'prices', pts: 10 }, { id: 'staff', pts: 0 }],
    cb: [{ month: 4 }],
    clashes: [['fixenergy', 'solar']],
    labels: {
      trade: 'Storage fees, less wages and bills', energy: 'Electricity: a bigger bill every month', fixfee: 'Fixing the electricity price', fixsave: 'Electricity saved by fixing the price', insulate: 'Insulating the cold rooms',
      insulsave: 'Electricity saved by insulation', solar: 'Solar panels on the roof', solarsave: 'Electricity saved by solar panels', raise: 'Dearer storage, less lost customers', nighthours: 'Night-rate electricity: cheaper, extra wages',
      cutroom: 'One cold room switched off: electricity saved', cutlost: 'Storage fees lost from the closed room', ads: 'Advertising', adsales: 'Extra storage customers', loanin: 'Bank loan arrives', repay: 'Loan repayments', spike: 'A second spike in electricity prices'
    },
    base: [['trade', 1, 6, 2000], ['energy', 2, 6, -6000]],
    skip: ['solar', 'loanin', 'repay'],
    moves: [
      { id: 'insulate', lines: [['insulate', 1, 1, -6000], ['insulsave', 2, 6, 3000]] },
      { id: 'raise', lines: [['raise', 2, 6, 1200]] },
      { id: 'fixenergy', lines: [['fixfee', 1, 1, -3000], ['fixsave', 2, 6, 1500]] },
      { id: 'cutroom', lines: [['cutroom', 2, 6, 2000], ['cutlost', 2, 6, -3500]] },
      { id: 'solar', lines: [['solar', 1, 1, -30000], ['solarsave', 3, 6, 3500]] },
      { id: 'nights', people: 4, lines: [['nighthours', 2, 6, 1800]] },
      { id: 'loan', lines: [['loanin', 3, 3, 25000], ['repay', 4, 6, -850]] },
      { id: 'ads', lines: [['ads', 1, 1, -4000], ['adsales', 2, 6, 1000]] }
    ],
    fx(c) { if (c.cb(1)) c.each('spike', c.has('fixenergy') ? 0 : -4000, 4, 6); },
    adj(c) { return (c.has('solar') ? -6000 : 0) + (c.has('loan') ? -800 : 0); }
  });

  /* ---------------- Saturday: Halcyon Robotics (a start-up that needs money) ---------------- */
  const SAT = build({
    id: 'sat5', start: 40000, limit: -10000, headroom: 20000, best: ['loan', 'pilot'],
    diag: [{ id: 'product', pts: 0 }, { id: 'sales', pts: 10 }, { id: 'team', pts: 0 }, { id: 'funding', pts: 20 }],
    cb: [{ month: 3 }],
    clashes: [['investor', 'crowd']],
    labels: {
      burn: 'Developers, workshop and bills', sales: 'First robot sales, less parts', investor: 'Angel investor buys 20% of the company', loanin: 'Bank loan arrives', repay: 'Loan repayments', crowd: 'Crowdfunding, less fees', crowdrewards: 'Rewards for crowdfunding backers',
      grant: 'Innovation grant', grantwork: 'Writing the grant bid', cutdev: 'Smaller development team: wages saved', cutlost: 'Slower development: later sales lost', pilot: 'Pilot customers pay for early robots', pilotcost: 'Making early robots for the pilot',
      license: 'Licensing the software: one-off fee', licenselost: 'Robot sales lost to the licence', sublet: 'Spare workshop space rented out', delay: 'Prototype fails its safety test: first sales delayed'
    },
    base: [['burn', 1, 6, -15000], ['sales', 4, 6, m => [6000, 10000, 14000][m - 4]]],
    skip: ['investor', 'loanin', 'repay', 'crowd', 'license'],
    moves: [
      { id: 'sublet', lines: [['sublet', 2, 6, 1500]] },
      { id: 'investor', lines: [['investor', 2, 2, 60000]] },
      { id: 'cutdev', people: 5, lines: [['cutdev', 2, 6, 5000], ['cutlost', 5, 6, -4000]] },
      { id: 'pilot', lines: [['pilot', 2, 2, 15000], ['pilotcost', 2, 3, -4000]] },
      { id: 'crowd', lines: [['crowd', 3, 3, 22500], ['crowdrewards', 5, 5, -4000]] },
      { id: 'license', lines: [['license', 3, 3, 20000], ['licenselost', 4, 6, -5000]] },
      { id: 'loan', lines: [['loanin', 3, 3, 40000], ['repay', 4, 6, -1500]] },
      { id: 'grant', lines: [['grantwork', 1, 1, -2000], ['grant', 4, 4, 30000]] }
    ],
    fx(c) { if (c.cb(1) && !c.has('pilot')) { c.add(4, 'delay', -8000); c.add(5, 'delay', -12000); } },
    adj(c) { return (c.has('investor') ? -32000 : 0) + (c.has('loan') ? -3000 : 0) - (c.has('crowd') ? 6500 : 0); }
  });

  /* ---------------- Sunday: Marshbank Rovers FC (big case: up to three of ten moves, two curveballs) ---------------- */
  const SUN = build({
    id: 'sun5', start: 0, limit: -10000, headroom: 9000, maxPicks: 3, best: ['season', 'insure', 'sponsor'],
    diag: [{ id: 'wages', pts: 0 }, { id: 'income', pts: 20 }, { id: 'ground', pts: 10 }, { id: 'results', pts: 0 }],
    cb: [{ month: 3 }, { month: 5 }],
    clashes: [['sellplayer', 'insure'], ['cutwages', 'youth']],
    labels: {
      wages: 'Players’ and staff wages', ground: 'Ground, pitch and bills', gate: 'Matchday tickets and bar', shirts: 'Shirt sponsor and advertising boards', season: 'Season tickets sold early', seasonlost: 'Matchday income lost to season tickets',
      insure: 'Squad and ground insurance', insurepay: 'Insurer pays towards the loss', sponsor: 'New shirt sponsor', sponsorrest: 'Sponsor’s monthly payments', sellplayer: 'Young striker sold', sellgate: 'Fewer fans without the striker',
      youth: 'Youth academy: coaches and kit', youthgain: 'Youth players: wages saved', fundraiser: 'Supporters’ fundraiser', cutwages: 'Wage cuts: wages saved', share: 'Ground rented to a rugby club', merch: 'Club shop and merchandise',
      loanin: 'Bank loan arrives', repay: 'Loan repayments', injury: 'Star striker injured: fewer fans', lights: 'Floodlights fail: repair bill'
    },
    base: [['wages', 1, 6, -22000], ['ground', 1, 6, -6000], ['gate', 1, 6, 22500], ['shirts', 1, 6, 4000]],
    skip: ['sellplayer', 'loanin', 'repay'],
    moves: [
      { id: 'sponsor', lines: [['sponsor', 3, 3, 12000], ['sponsorrest', 4, 6, 1500]] },
      { id: 'cutwages', people: 6, lines: [['cutwages', 2, 6, 3000]] },
      { id: 'groundshare', lines: [['share', 2, 6, 2500]] },
      { id: 'merch', lines: [['merch', 2, 6, 800]] },
      { id: 'sellplayer', lines: [['sellplayer', 2, 2, 40000], ['sellgate', 3, 6, -2500]] },
      { id: 'loan', lines: [['loanin', 3, 3, 40000], ['repay', 4, 6, -1500]] },
      { id: 'season', lines: [['season', 1, 2, 9000], ['seasonlost', 3, 6, -4000]] },
      { id: 'fundraiser', lines: [['fundraiser', 2, 2, 6000]] },
      { id: 'youth', lines: [['youth', 1, 6, -1500], ['youthgain', 4, 6, 2500]] },
      { id: 'insure', lines: [['insure', 1, 1, -3000]] }
    ],
    fx(c) {
      if (c.cb(1)) { c.each('injury', -3000, 3, 6); if (c.has('insure')) c.each('insurepay', 2000, 3, 6); }
      if (c.cb(2)) { c.add(5, 'lights', -12000); if (c.has('insure')) c.add(5, 'insurepay', 9000); }
    },
    adj(c) { return (c.has('loan') ? -4000 : 0) - (c.has('sellplayer') ? 20000 : 0); }
  });

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES5;
