/* Turnaround: the second week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js: each case has its numbers and cash() for the engine; the words live in words2.js. */
const CASES2 = (() => {
  const r = Math.round;
  /* Profit for cases scored on everything they earn and spend: the sum of every cash line,
     leaving out money that only moves (loans, asset sales, deposits: listed in skip). */
  const sumLines = (K, c, skip = []) => {
    let s = 0;
    const add = (m, key, amt) => { if (m >= 1 && m <= 6 && !skip.includes(key)) s += r(amt); };
    const each = (key, amt, from = 1, to = 6) => { for (let m = from; m <= to; m++) add(m, key, typeof amt === 'function' ? amt(m) : amt); };
    K.cash(Object.assign({ add, each }, c));
    return s;
  };

  /* ---------------- Monday: Tumbledough Pizza (staff keep leaving) ---------------- */
  const MON = (() => {
    /* Normal trading: sales 95,000 a month less food, wages, rent and bills: +10,000.
       Empty jobs are covered by agency staff at about 2,000 a month each, and every leaver costs money to replace. */
    const P = { trade: 10000, pay: 4000, hire: 4000, drive: 6000, perks: 1200, career: 5000, poach: 5000, poachHire: 3000, deal: 0.75, dealMin: 6000, bonus: 10000,
      sales: 95000, food: 0.28, rise: 0.1, ped: -1.6 };
    /* a dearer menu: prices up 10%, but with PED -1.6 about 16% fewer meals are sold */
    const MENU = (() => {
      const vol = 1 + P.ped * P.rise, sales = P.sales * (1 + P.rise) * vol, food = P.sales * P.food * vol;
      return { vol, sales: r(sales), food: r(food), delta: r(sales - food - P.sales * (1 - P.food)) };
    })();
    P.MENU = MENU;
    const BASE = [0, 7000, 9000, 11000, 13000, 15000, 17000];   /* agency staff if nothing changes: more gaps every month */
    const PAID = [0, 7000, 4000, 2000, 1500, 1500, 1500];       /* after a pay rise, the gaps close */
    const need = c => {
      const { has, cb } = c, out = [0];
      for (let m = 1; m <= 6; m++) {
        let v = has('pay') ? PAID[m] : BASE[m];
        if (has('drive') && !has('pay')) v = [0, 7000, 3000, 5000, 7000, 9000, 11000][m];
        if (has('bonus') && !has('pay')) v = [0, 7000, 7500, 8000, 8500, 9000, 9500][m];
        if (has('overtime') && m >= 2) v += 1500 * (m - 1);      /* tired staff leave faster */
        if (cb(1) && m >= 3 && !has('pay')) v += has('bonus') ? 4000 : P.poach;
        if (has('perks') && m >= 2) v *= 0.9;
        if (has('career') && m >= 4) v *= 0.7;
        out.push(v);
      }
      return out;
    };
    return {
      id: 'mon2', start: 2000, limit: -20000, headroom: 15000, floor: 'none', best: ['pay'], calc: P,
      diag: [{ id: 'agency', pts: 10 }, { id: 'demand', pts: 0 }, { id: 'turnover', pts: 20 }, { id: 'price', pts: 0 }],
      moves: [
        { id: 'drive' },
        { id: 'agency' },
        { id: 'overtime', people: 6 },
        { id: 'pay' },
        { id: 'prices' },
        { id: 'perks' },
        { id: 'bonus' },
        { id: 'career' }
      ],
      clashes: [['agency', 'overtime']],
      cb: [{ month: 3 }],
      labels: {
        trade: 'Normal trading', agency: 'Agency staff for empty shifts', agencyDeal: 'Agency staff, booked in advance', overtime: 'Overtime to cover empty shifts',
        hire: 'Recruiting and training new starters', poached: 'Replacing the staff the hotel hired', pay: 'Pay rise for all 30 staff', drive: 'Recruitment drive',
        prices: 'Dearer menu: fewer diners', perks: 'Staff meals and team nights', bonus: 'Stay bonus', career: 'Supervisor training'
      },
      cash(c) {
        const { has, cb, add, each } = c, N = need(c);
        each('trade', P.trade);
        if (has('agency')) each('agencyDeal', m => -Math.max(P.dealMin, P.deal * N[m]));
        else if (has('overtime')) each('overtime', m => -0.6 * N[m]);
        else each('agency', m => -N[m]);
        each('hire', m => -(has('pay') ? (m === 1 ? P.hire : 1000) : P.hire) * (has('career') && m >= 4 ? 0.5 : 1) - (has('overtime') && m >= 2 ? 1500 : 0));
        if (cb(1) && !has('pay')) add(3, 'poached', -P.poachHire);
        if (has('pay')) each('pay', -P.pay);
        if (has('drive')) add(1, 'drive', -P.drive);
        if (has('prices')) each('prices', MENU.delta);
        if (has('perks')) each('perks', -P.perks);
        if (has('bonus')) add(6, 'bonus', -P.bonus);
        if (has('career')) add(1, 'career', -P.career);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Tuesday: Larkwater Leisure (a budget gym opens) ---------------- */
  const TUE = (() => {
    /* 1,500 members at 40 a month: 1,000 come for classes and the pool, 500 only use the gym floor. Costs 56,000 a month.
       FitBarn, a budget gym at 16 a month, opens in month 1: gym-floor members drift away. */
    const P = { fee: 40, cp: 1000, gf: 500, costs: 56000, leave: [0, 90, 180, 270, 270, 270, 270], launch: 60, cut: 28, raise: 4, pedCP: -0.3 };
    /* members on each kind of membership, month by month */
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let gf = P.gf - P.leave[m], cp = P.cp;
        if (cb(1) && m >= 2) gf -= P.launch;                              /* FitBarn's launch offer */
        let gfFee = P.fee, cpFee = P.fee, extra = 0;
        if (has('cut')) { gf = P.gf - [0, 25, 50, 75, 75, 75, 75][m] - (cb(1) && m >= 2 ? P.launch : 0); gfFee = cpFee = P.cut; }
        if (has('offpeak')) { const stay = [0, 30, 60, 90, 90, 90, 90][m]; gf += stay; extra -= 200 * 18 + 0; extra -= stay * 18; extra -= (cb(1) && m >= 2 ? 30 * 22 : 0); }
        if (has('raise') && m >= 2) { cpFee += P.raise; cp = r(cp * (1 + P.pedCP * P.raise / P.fee)); }
        if (has('pool') && m >= 2) cp -= 250;
        if (has('machines')) gf += [0, 20, 40, 60, 60, 60, 60][m];
        M.push({ m, gf, cp, gfFee, cpFee, extra });
      }
      return M;
    };
    return {
      id: 'tue2', start: 2000, limit: -20000, headroom: 12000, floor: 'none', best: ['classes', 'raise'], calc: P, model,
      diag: [{ id: 'price', pts: 0 }, { id: 'members', pts: 10 }, { id: 'pool', pts: 0 }, { id: 'rival', pts: 20 }],
      moves: [
        { id: 'cut' },
        { id: 'machines' },
        { id: 'classes' },
        { id: 'pool', people: 8 },
        { id: 'offpeak' },
        { id: 'raise' },
        { id: 'ads' },
        { id: 'gates', people: 6 }
      ],
      clashes: [['cut', 'raise'], ['cut', 'offpeak'], ['pool', 'classes']],
      cb: [{ month: 2 }],
      labels: {
        fees: 'Membership fees', costs: 'Staff, pool, rent and bills', setup: 'Instructor courses and swim kit', classes: 'Swim school and new classes, less instructors',
        fitting: 'Fitting the new machines', machines: 'Lease on forty new machines', pool: 'Pool closed: heating and lifeguards saved', ads: 'Advertising', newm: 'New members from the adverts',
        gatespay: 'Redundancy pay for two receptionists', gates: 'Reception wages saved, less the gates'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) add(x.m, 'fees', x.gf * x.gfFee + x.cp * x.cpFee + x.extra);
        each('costs', -P.costs);
        if (has('classes')) { add(1, 'setup', -6000); each('classes', 7500, 2, 6); }
        if (has('machines')) { add(1, 'fitting', -5000); each('machines', -4000); }
        if (has('pool')) each('pool', 8000, 2, 4);
        if (has('ads')) { add(1, 'ads', -6000); each('newm', m => 900 * (m - 1), 2, 6); }
        if (has('gates')) { add(1, 'gatespay', -5000); each('gates', 3000, 2, 6); }
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Wednesday: Heelstone Socks (half the mill stands idle) ---------------- */
  const WED = (() => {
    /* 36 machines can knit 90,000 pairs a month; the own brand uses 45,000. Each pair costs 1.60 in yarn (1.00), energy and piece rates.
       Fixed costs 72,000 a month. Foodfare offers 40,000 own-label pairs a month at 2.10, from month 2, paid within 14 days. */
    const P = { own: 45000, price: 3.0, vc: 1.6, yarn: 1.0, fixed: 72000, ff: 40000, ffPrice: 2.1, drop: 6000, disc: 0.04, discAt: 75000, cut: 0.10, ped: -0.5, cheap: 0.15 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let own = P.own, price = P.price;
        if (has('pricecut')) { price = P.price * (1 - P.cut); own = r(own * (1 + P.ped * -P.cut)); }
        if (cb(1) && m >= 3) own -= P.drop;                         /* Hallam's orders fewer */
        if (has('cheapyarn') && m >= 4) own -= 6000;                 /* stockists notice the cheaper yarn */
        const ff = has('accept') && m >= 2 ? P.ff : 0;
        const total = own + ff;
        let yarn = P.yarn;
        const disc = has('discount') && total >= P.discAt;
        const ownVc = P.vc - (has('cheapyarn') ? P.cheap : 0) - (disc ? P.disc * P.yarn : 0);
        const ffVc = P.vc - (disc ? P.disc * P.yarn : 0);
        M.push({ m, own, price, ff, total, disc, ownC: own * (price - ownVc), ffC: ff * (P.ffPrice - ffVc) });
      }
      return M;
    };
    return {
      id: 'wed2', start: 6000, limit: -30000, headroom: 20000, floor: 'none', best: ['accept', 'discount'], calc: P, model,
      diag: [{ id: 'capacity', pts: 20 }, { id: 'price', pts: 0 }, { id: 'costs', pts: 10 }, { id: 'demand', pts: 0 }],
      moves: [
        { id: 'sell' },
        { id: 'pricecut' },
        { id: 'online' },
        { id: 'accept' },
        { id: 'redund', people: 10 },
        { id: 'loan' },
        { id: 'discount' },
        { id: 'cheapyarn', people: 5 }
      ],
      clashes: [['sell', 'accept'], ['redund', 'accept']],
      cb: [{ month: 3 }],
      labels: {
        own: 'Heelstone socks: sales less yarn and making', ff: 'Foodfare socks: sales less yarn and making', fixed: 'Wages, rent and machine servicing',
        sell: 'Ten knitting machines sold', service: 'Servicing saved on the sold machines', redpay: 'Redundancy pay', wages: 'Wages saved',
        site: 'Online shop: website and launch', web: 'Online shop sales, less costs', loanin: 'Bank loan arrives', repay: 'Loan repayments'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) { add(x.m, 'own', x.ownC); add(x.m, 'ff', x.ffC); }
        each('fixed', -P.fixed);
        if (has('sell')) { add(1, 'sell', 20000); each('service', 1500, 2, 6); }
        if (has('redund')) { add(1, 'redpay', -25000); each('wages', 7000, 2, 6); }
        if (has('online')) { add(1, 'site', -12000); each('web', 2500, 3, 6); }
        if (has('loan')) { add(3, 'loanin', 30000); each('repay', -970, 4, 6); }
      },
      profit(c) { return sumLines(this, c, ['sell', 'loanin', 'repay']) - (c.has('loan') ? 750 : 0) - (c.has('sell') ? 4000 : 0); }
    };
  })();

  /* ---------------- Thursday: Crispwell (a faulty batch of air fryers) ---------------- */
  const THU = (() => {
    /* Normal trading +15,000 a month. Batch 7 (6,000 fryers sold in the autumn) has a thermostat that can stick: refunds grow every month.
       A voluntary recall costs 65,000 over two months. The thermostat maker pays 80% of a recall you start now, a month after you pay. */
    const P = { trade: 15000, returns: [0, 3000, 5000, 7000, 9000, 11000, 13000], recall: [0, 40000, 25000], dip: 3000, share: 0.8,
      forced: 70000, fine: 25000, hidden: 40000, hartley: 8000, rep: 3000, praise: 2000 };
    return {
      id: 'thu2', start: 15000, limit: -40000, headroom: 25000, floor: 'none', best: ['recall', 'claim'], calc: P,
      /* leaving 6,000 owners with a fryer that can overheat costs goodwill, whatever else you do */
      peopleExtra: c => (c.has('recall') ? 0 : 12),
      diag: [{ id: 'rivals', pts: 0 }, { id: 'danger', pts: 20 }, { id: 'costs', pts: 0 }, { id: 'reviews', pts: 10 }],
      moves: [
        { id: 'quiet', people: 5 },
        { id: 'claim' },
        { id: 'warning' },
        { id: 'newmodel' },
        { id: 'recall' },
        { id: 'pr', people: 5 },
        { id: 'cutads' },
        { id: 'loan' }
      ],
      clashes: [['recall', 'quiet'], ['recall', 'warning'], ['quiet', 'warning']],
      cb: [{ month: 3 }],
      labels: {
        trade: 'Normal trading', returns: 'Refunds for batch 7 fryers', recall: 'Recall: repair kits, couriers and adverts', dip: 'Fewer sales while the recall runs',
        claimin: 'The thermostat maker pays its share', forced: 'Recall ordered by Trading Standards', fine: 'Fine and legal costs', hartley: 'Hartley’s stops selling Crispwell',
        rep: 'Fewer online sales after the TV show', praise: 'More sales after the TV show', parts: 'Better thermostats in new fryers', email: 'Safety emails to owners',
        pr: 'Reputation firm', reviews: 'Online sales while reviews are hidden', tooling: 'New model: tooling', newmodel: 'New model sales, less costs',
        ads: 'Marketing budget halved', adsales: 'Fewer sales without the adverts', loanin: 'Bank loan arrives', repay: 'Loan repayments'
      },
      cash(c) {
        const { has, cb, add, each } = c, vol = has('recall');
        const forced = cb(1) && !vol;
        each('trade', P.trade);
        /* refunds: stop once fryers are recalled; safety emails cut them by a third */
        each('returns', m => (vol ? (m === 1 ? -P.returns[1] / 2 : 0) : forced && m >= 4 ? 0 : -P.returns[m] * (has('warning') ? 0.7 : 1)));
        if (vol) { add(1, 'recall', -P.recall[1]); add(2, 'recall', -P.recall[2]); each('dip', -P.dip, 1, 2); if (cb(1)) each('praise', P.praise, 4, 6); }
        if (has('claim')) { if (vol) { add(2, 'claimin', P.share * P.recall[1]); add(3, 'claimin', P.share * P.recall[2]); } else if (forced) add(5, 'claimin', 0.25 * P.forced); }
        if (forced) {
          add(3, 'forced', -P.forced);
          add(5, 'fine', -(has('quiet') || has('pr') ? P.hidden : P.fine));
          each('hartley', -P.hartley, 3, has('pr') ? 6 : 5);
          each('rep', -P.rep, 3, 6);
        }
        if (has('quiet')) each('parts', -1000);
        if (has('warning')) add(1, 'email', -2000);
        if (has('pr')) { add(1, 'pr', -8000); each('reviews', 1500, 1, 2); }
        if (has('newmodel')) { add(1, 'tooling', -25000); each('newmodel', 5000, 4, 6); }
        if (has('cutads')) { each('ads', 5000); each('adsales', -6000, 2, 6); }
        if (has('loan')) { add(3, 'loanin', 40000); each('repay', -1250, 4, 6); }
      },
      profit(c) { return sumLines(this, c, ['loanin', 'repay']) - (c.has('loan') ? 900 : 0); }
    };
  })();

  /* ---------------- Friday: Gingerbeck Drinks (a sugar tax is coming) ---------------- */
  const FRI = (() => {
    /* 150,000 litres a month at 1.20 a litre to shops; 0.70 a litre to make; fixed costs 65,000 a month.
       Every drink has 10g of sugar per 100ml, so from month 4 each litre pays a 24p tax. A new lorry is due in month 2. */
    const P = { litres: 150000, price: 1.2, vc: 0.7, fixed: 65000, tax: 0.24, start: 4, early: 3, lorry: 40000, ped: -1.6, dev: 10000,
      dip: 0.04, sweet: 0.02, low: 0.5 };
    const model = c => {
      const { has, cb } = c, M = [null];
      const taxFrom = cb(1) ? P.early : P.start;
      for (let m = 1; m <= 6; m++) {
        const taxed = m >= taxFrom;
        let litres = P.litres, price = P.price, vc = P.vc, tax = 0;
        const newRecipe = has('reformulate') && m >= 3;
        if (newRecipe) { litres *= 1 - P.dip; vc -= P.sweet; }
        if (taxed && !newRecipe) {
          let share = has('lowsugar') && m >= 4 ? 1 - P.low : 1;
          if (has('passon')) { price += P.tax; litres *= 1 + P.ped * P.tax / P.price; }
          tax = P.tax * share;
        }
        let extra = 0;
        if (has('stockpile')) { if (m === 3) extra = P.litres; if (m === 4) extra = -P.litres; }
        const sold = litres + extra;
        const disc = has('stockpile') && m === 3 ? P.litres * P.price * 0.05 : 0;
        const taxBill = tax * litres + (has('stockpile') && m === 3 && taxed ? P.tax * P.litres : 0) - (has('stockpile') && m === 4 ? tax * P.litres : 0);
        M.push({ m, litres, sold, price, vc, tax, contrib: r(sold * (price - vc) - disc), taxBill: r(taxBill) });
      }
      return M;
    };
    return {
      id: 'fri2', start: 10000, limit: -40000, headroom: 30000, floor: 'none', best: ['lorry', 'reformulate'], calc: P, model,
      diag: [{ id: 'demand', pts: 0 }, { id: 'costs', pts: 10 }, { id: 'lorry', pts: 0 }, { id: 'tax', pts: 20 }],
      moves: [
        { id: 'lobby' },
        { id: 'passon' },
        { id: 'lorry' },
        { id: 'stockpile' },
        { id: 'loan' },
        { id: 'lowsugar' },
        { id: 'reformulate' },
        { id: 'export' }
      ],
      clashes: [['reformulate', 'lowsugar'], ['reformulate', 'passon']],
      cb: [{ month: 3 }],
      labels: {
        sales: 'Drinks sales, less ingredients and bottles', fixed: 'Wages, rent and running costs', tax: 'Sugar tax', lorry: 'New delivery lorry', repairs: 'Extra repairs on the old lorry',
        dev: 'New recipes: development and taste tests', lowdev: 'Low-sugar range: development', lobby: 'Campaign against the tax',
        loanin: 'Bank loan arrives', repay: 'Loan repayments', fair: 'Trade fair abroad', exports: 'Sales abroad, less costs'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) { add(x.m, 'sales', x.contrib); add(x.m, 'tax', -x.taxBill); }
        each('fixed', -P.fixed);
        if (has('lorry')) each('repairs', -500); else add(2, 'lorry', -P.lorry);
        if (has('reformulate')) each('dev', -P.dev, 1, 2);
        if (has('lowsugar')) each('lowdev', -7500, 1, 2);
        if (has('lobby')) add(1, 'lobby', -5000);
        if (has('loan')) { add(3, 'loanin', 40000); each('repay', -1300, 4, 6); }
        if (has('export')) { add(1, 'fair', -12000); each('exports', 3500, 4, 6); }
      },
      profit(c) { return sumLines(this, c, ['lorry', 'loanin', 'repay']) - (c.has('loan') ? 1000 : 0) - (c.has('lorry') ? 0 : 3000); }
    };
  })();

  /* ---------------- Saturday: Paperlark Cards (a big customer that may never pay) ---------------- */
  const SAT = (() => {
    /* Independent shops buy 60,000 of cards a month and pay at once; printing is 45% of sales; fixed costs 36,000 a month.
       Wrenfield's, a card chain, orders 30,000 a month on 90-day terms, and owes 120,000 for its Christmas cards, due in month 3. */
    const P = { indie: 60000, vc: 0.45, fixed: 36000, w: 30000, wCash: 20000, xmas: 120000, lag: 3, adv: 0.8, fee: 0.03, prem: 7200, cover: 0.9, payLag: 2,
      early: 30000, earlyOff: 0.05, fair: 8000, fairSales: 8000 };
    /* Wrenfield's orders each month, and when each is paid; after the collapse in month 3 it orders nothing and pays nothing */
    const orders = c => {
      const { has, cb } = c, out = [];
      for (let m = 1; m <= 6; m++) {
        if (has('stop') || (cb(1) && m >= 3)) continue;
        const v = has('cashorder') ? P.wCash : P.w;
        out.push({ m, v, paid: has('cashorder') ? m : m + P.lag });
      }
      return out;
    };
    const lost = c => {   /* invoices Wrenfield's never pays, inside the six months and after */
      if (!c.cb(1)) return 0;
      const xmas = P.xmas - (c.has('early') ? P.early : 0);
      return xmas + orders(c).filter(o => o.paid >= 3).reduce((a, o) => a + o.v, 0);
    };
    return {
      id: 'sat2', start: -10000, limit: -40000, headroom: 30000, floor: 'none', best: ['cashorder', 'insure'], calc: P, orders,
      diag: [{ id: 'baddebt', pts: 20 }, { id: 'costs', pts: 0 }, { id: 'timing', pts: 10 }, { id: 'demand', pts: 0 }],
      moves: [
        { id: 'stop' },
        { id: 'printer', people: 4 },
        { id: 'cashorder' },
        { id: 'factor' },
        { id: 'loan' },
        { id: 'fair' },
        { id: 'early' },
        { id: 'insure' }
      ],
      clashes: [['stop', 'cashorder']],
      cb: [{ month: 3 }],
      labels: {
        indie: 'Independent shops: sales less printing', wprint: 'Printing Wrenfield’s cards', wpay: 'Wrenfield’s pays for its cards', xmas: 'Wrenfield’s pays for its Christmas cards',
        fixed: 'Wages, studio and rent', f80: 'Factor pays 80% of the Christmas invoice', frest: 'Factor pays the rest, less its fee', fback: 'Paying the factor back',
        prem: 'Credit insurance', payout: 'Insurer pays 90% of what Wrenfield’s owed', early: 'Wrenfield’s pays part of its invoice early',
        printLate: 'Printing bills, paid two months late', loanin: 'Bank loan arrives', repay: 'Loan repayments', fair: 'Trade fair', fairsales: 'New shops: sales less printing'
      },
      cash(c) {
        const { has, cb, add, each } = c, O = orders(c), dead = m => cb(1) && m >= 3;
        /* printing for the independents is inside their line; with the printer's 60 days, months 1 and 2 are paid in months 3 and 4 */
        const indieVc = P.indie * P.vc;
        each('indie', m => P.indie - (has('printer') && m <= 2 ? 0 : indieVc));
        for (const o of O) { if (has('printer') && o.m <= 2) add(o.m + 2, 'printLate', -o.v * P.vc * 1.02); else add(o.m, 'wprint', -o.v * P.vc); if (!dead(o.paid)) add(o.paid, 'wpay', o.v); }
        if (has('printer')) each('printLate', -indieVc * 1.02, 3, 4);
        each('fixed', -P.fixed);
        const xmas = P.xmas - (has('early') ? P.early : 0);
        if (has('early')) add(1, 'early', P.early * (1 - P.earlyOff));
        if (has('factor')) {
          add(1, 'f80', P.adv * xmas);
          if (dead(3)) add(3, 'fback', -P.adv * xmas - P.fee * xmas); else add(3, 'frest', (1 - P.adv - P.fee) * xmas);
        } else if (!dead(3)) add(3, 'xmas', xmas);
        if (has('insure')) { add(1, 'prem', -P.prem); if (cb(1)) add(3 + P.payLag, 'payout', P.cover * lost(c)); }
        if (has('loan')) { add(3, 'loanin', 40000); each('repay', -1300, 4, 6); }
        if (has('fair')) { add(1, 'fair', -P.fair); each('fairsales', P.fairSales * (1 - P.vc), 3, 6); }
      },
      /* profit: what the six months earn, less what Wrenfield's will never pay (the Christmas money was earned last year) */
      profit(c) {
        const { has } = c;
        let p = 6 * (P.indie * (1 - P.vc) - P.fixed);
        p += orders(c).reduce((a, o) => a + o.v * (1 - P.vc), 0);
        p -= lost(c);
        if (has('insure')) p += (c.cb(1) ? P.cover * lost(c) : 0) - P.prem;
        if (has('factor')) p -= P.fee * (P.xmas - (has('early') ? P.early : 0));
        if (has('early')) p -= P.early * P.earlyOff;
        if (has('printer')) p -= 0.02 * (2 * P.indie * P.vc + orders(c).filter(o => o.m <= 2).reduce((a, o) => a + o.v * P.vc, 0));
        if (has('loan')) p -= 1000;
        if (has('fair')) p += 4 * P.fairSales * (1 - P.vc) - P.fair;
        return r(p);
      }
    };
  })();

  /* ---------------- Sunday: Sablewood Hotel (big case: up to three of ten moves, two curveballs) ---------------- */
  const SUN = (() => {
    /* 60 rooms, so 1,800 room-nights a month; about 1,000 are sold at 90 a night. Each night sold costs 22 (cleaning, laundry, breakfast).
       Fixed costs 76,000 a month. Housekeepers keep leaving: agency cleaners fill the gaps, replacements cost 3,000 a month to hire and train,
       and some rooms can't be sold because no one cleaned them in time.
       Corvel Events holds 20,000 of conferences a month (food and staff 40%). It owes 40,000 for the last two months, due in months 1 and 2,
       and from now on it pays 90 days after each conference. */
    const P = { sold: 1000, rate: 90, vc: 22, fixed: 76000, hire: 3000, kip: 80, cut: 0.2, ped: -0.8,
      ev: 20000, evCost: 0.4, owed: 20000, lag: 3, upKeep: 0.75, adv: 0.8, fee: 0.03,
      crew: 600, crewRate: 60, crewSet: 8000, pay: 4000, deal: 0.75, dealMin: 5000,
      rh: 150, rhKip: 50, rhCut: 0.18, rhSwitch: 150, refurb: 40000, refurbGain: 4000, rest: 2000, loan: 50000 };
    const AGENCY = [0, 5000, 7000, 9000, 11000, 13000, 15000];  /* agency cleaners if nothing changes: more gaps every month */
    const PAIDA = [0, 5000, 3000, 1500, 1000, 1000, 1000];      /* after the pay rise the gaps fill */
    const UNREADY = [0, 10, 40, 70, 100, 130, 160];             /* room-nights lost because no one could clean the room in time */
    const UNREADY_PAID = [0, 10, 20, 0, 0, 0, 0];
    const CREWX = [0, 0, 2000, 3000, 4000, 5000, 6000];         /* more agency cleaning for the crew rooms, without the pay rise */
    const dead = (c, m) => c.cb(2) && m >= 4;                   /* Corvel Events goes into administration in month 4 */
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let sold = P.sold - (has('pay') ? UNREADY_PAID[m] : UNREADY[m]), rate = P.rate;
        if (has('refurb') && m === 1) sold -= 100;                                  /* 20 rooms closed for the refurb */
        if (cb(1) && m >= 2) sold -= P.kip;                                         /* Kipzone's launch offer */
        if (has('cutrates')) { rate = P.rate * (1 - P.cut); sold = r(sold * (1 + P.ped * -P.cut)); }
        if (has('closerest') && m >= 2) sold -= 40;                                 /* guests who wanted dinner go elsewhere */
        let need = has('pay') ? PAIDA[m] : AGENCY[m];
        if (has('crew') && !has('pay')) need += CREWX[m];
        if (has('cutrates') && !has('pay')) need *= 1.15;
        const ev = dead(c, m) ? 0 : has('upfront') ? P.ev * P.upKeep : P.ev;
        const rh = has('roomhop') ? (cb(1) && m >= 2 ? P.rhKip : P.rh) : 0;
        const hire = has('pay') ? (m === 1 ? 1000 : 500) : P.hire;
        M.push({ m, sold, rate, rooms: sold * (rate - P.vc), need, hire, ev, rh });
      }
      return M;
    };
    /* Corvel invoices that will never be paid: conferences held before the collapse but due after it */
    const unpaid = c => (c.has('upfront') ? 0 : model(c).slice(1).filter(x => x.ev && dead(c, x.m + P.lag)).reduce((a, x) => a + x.ev, 0));
    const agencyCost = (c, x) => (c.has('agency') ? Math.max(P.dealMin, P.deal * x.need) : x.need);
    return {
      id: 'sun2', start: 0, limit: -50000, headroom: 50000, maxPicks: 3, floor: 'none', best: ['crew', 'pay', 'upfront'], calc: P, model, unpaid,
      peopleExtra: c => (c.has('crew') && !c.has('pay') ? 4 : 0),
      diag: [{ id: 'prices', pts: 0 }, { id: 'empty', pts: 20 }, { id: 'tired', pts: 0 }, { id: 'staff', pts: 10 }],
      moves: [
        { id: 'crew' },
        { id: 'roomhop' },
        { id: 'cutrates' },
        { id: 'pay' },
        { id: 'agency', people: 3 },
        { id: 'upfront' },
        { id: 'factor' },
        { id: 'refurb' },
        { id: 'closerest', people: 6 },
        { id: 'loan' }
      ],
      clashes: [['upfront', 'factor'], ['crew', 'closerest'], ['pay', 'agency']],
      cb: [{ month: 2 }, { month: 4 }],
      labels: {
        rooms: 'Guest rooms, less cleaning and breakfasts', fixed: 'Wages, business rates, energy and repairs', hire: 'Hiring and training new housekeepers',
        agency: 'Agency cleaners for empty shifts', agencyDeal: 'Agency cleaners, block-booked', pay: 'Pay rise for 24 housekeepers',
        crew: 'Northbound Air crew rooms, less costs', crewset: 'Blackout blinds and late meals for the crew',
        evcost: 'Corvel conferences: food and staff', owed: 'Corvel pays for last year’s conferences', corvel: 'Corvel pays for earlier conferences', corvelnow: 'Corvel pays before each conference',
        f80: 'Factor pays 80% of each Corvel invoice', frest: 'Factor pays the rest, less its 3% fee', fback: 'Repaying the factor for Corvel’s unpaid bills',
        rh: 'Roomhopper guests, less commission and costs', rhfee: 'Roomhopper commission on regular guests',
        refurb: 'Refurbishing 20 rooms', refurbgain: 'Higher prices for the refurbished rooms', rest: 'No weekday dinners: wages saved, less sales',
        loanin: 'Bank loan arrives', repay: 'Loan repayments'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) {
          add(x.m, 'rooms', x.rooms);
          add(x.m, has('agency') ? 'agencyDeal' : 'agency', -agencyCost(c, x));
          add(x.m, 'hire', -x.hire);
          if (x.ev) add(x.m, 'evcost', -P.evCost * x.ev);
          if (has('upfront')) add(x.m, 'corvelnow', x.ev);
          else if (has('factor')) { add(x.m, 'f80', P.adv * x.ev); if (!dead(c, x.m + P.lag)) add(x.m + P.lag, 'frest', (1 - P.adv - P.fee) * x.ev); }
          else if (!dead(c, x.m + P.lag)) add(x.m + P.lag, 'corvel', x.ev);
          if (x.rh) add(x.m + 1, 'rh', x.rh * (P.rate * (1 - P.rhCut) - P.vc));
        }
        each('owed', P.owed, 1, 2);
        each('fixed', -P.fixed);
        if (has('factor') && c.cb(2)) add(4, 'fback', -(P.adv + P.fee) * unpaid(c));
        if (has('pay')) each('pay', -P.pay);
        if (has('crew')) { add(1, 'crewset', -P.crewSet); each('crew', P.crew * (P.crewRate - P.vc), 2, 6); }
        if (has('roomhop')) each('rhfee', -P.rhSwitch * P.rate * P.rhCut);
        if (has('refurb')) { add(1, 'refurb', -P.refurb); each('refurbgain', P.refurbGain, 3, 6); }
        if (has('closerest')) each('rest', P.rest);
        if (has('loan')) { add(3, 'loanin', P.loan); each('repay', -1600, 4, 6); }
      },
      /* profit: what the six months earn. Conferences count when they are held; invoices Corvel never pays count as a loss;
         last year's money is left out; the refurb is an asset that wears out at 700 a month. */
      profit(c) {
        const { has } = c, M = model(c);
        let p = 0;
        for (const x of M.slice(1)) {
          p += x.rooms - P.fixed - agencyCost(c, x) - x.hire + x.ev * (1 - P.evCost);
          p += x.rh * (P.rate * (1 - P.rhCut) - P.vc) - (has('roomhop') ? P.rhSwitch * P.rate * P.rhCut : 0);
        }
        p -= unpaid(c);
        if (has('factor')) p -= M.slice(1).reduce((a, x) => a + P.fee * x.ev, 0);
        if (has('pay')) p -= 6 * P.pay;
        if (has('crew')) p += 5 * P.crew * (P.crewRate - P.vc) - P.crewSet;
        if (has('refurb')) p += 4 * P.refurbGain - 6 * 700;
        if (has('closerest')) p += 6 * P.rest;
        if (has('loan')) p -= 1500;
        return r(p);
      }
    };
  })();

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES2;
