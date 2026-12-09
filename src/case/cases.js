/* Turnaround: one week of Daily Cases. Every company and person here is made up.
   Each case has its numbers and cash() for the engine, and its words for the screens. */
const CASES = (() => {
  const r = Math.round;

  /* ---------------- Monday: Fernhollow Cycles ---------------- */
  const MON = (() => {
    /* Normal month: sales 80,000, variable costs 45% (36,000), fixed 32,000: +12,000 net. */
    const SALE = (() => {
      const sales = 80000, vc = 36000, fixed = 32000, cut = 0.15, ped = -0.8;
      const q = 1 + ped * -cut;
      const net = sales * (1 - cut) * q - vc * q - fixed;
      return { q, revDrop: r(sales - sales * (1 - cut) * q), costRise: r(vc * q - vc), delta: r(net - (sales - vc - fixed)) };
    })();
    /* Bank loan: 60,000 over 3 years at 9%, lands in month 3, repaid monthly from month 4. */
    const LOAN = (() => {
      const amount = 60000, rate = 0.09 / 12, n = 36;
      const pay = r(amount * rate / (1 - Math.pow(1 + rate, -n)));
      let bal = amount, interest = 0;
      for (let m = 4; m <= 6; m++) { const i = r(bal * rate); interest += i; bal -= pay - i; }
      return { amount, pay, interest };
    })();
    return {
      id: 'mon', start: 18000, limit: -40000, headroom: 40000, pool: 54000, best: ['factor'], calc: { SALE, LOAN },
      diag: [{ id: 'demand', pts: 0 }, { id: 'costs', pts: 0 }, { id: 'timing', pts: 20 }, { id: 'overtrading', pts: 10 }],
      moves: [
        { id: 'sale', lost: -3 * SALE.delta },
        { id: 'supplier', lost: 1000, people: 4 },
        { id: 'loan', lost: LOAN.interest },
        { id: 'redund', lost: 16000 - 4 * 9000 + 5 * 3000, people: 10 },
        { id: 'factor', lost: 7200 },
        { id: 'spring', lost: 15000 - 3 * 4000 },
        { id: 'leaseback', lost: 12000 },
        { id: 'cancel', lost: 54000, people: 8 }
      ],
      clashes: [['cancel', 'supplier'], ['cancel', 'factor']],
      cb: [{ month: 4 }],
      labels: {
        trade: 'Normal trading', parts: 'Order: parts and wages', frames: 'Order: frame supplier', framesLate: 'Order: frame supplier, paid late',
        motors: 'Order: motors and batteries', northway: 'Northway pays for the order', factor1: 'Factor pays 80% of the invoice',
        factor2: 'Factor pays the rest, less its fee', sale: 'Winter sale: less cash from trading', redpay: 'Redundancy pay', wages: 'Wages saved',
        morale: 'Lower output as morale falls', sold: 'Machinery sold', lease: 'Lease payments', campaign: 'Spring campaign',
        springsales: 'Extra spring sales', loanin: 'Bank loan arrives', repay: 'Loan repayments'
      },
      cash({ has, cb, add, each }) {
        const pay = 4 + (cb(1) ? 1 : 0);
        each('trade', 12000);
        if (!has('cancel')) {
          add(1, 'parts', -52000);
          if (has('supplier')) add(4, 'framesLate', -49000); else add(2, 'frames', -48000);
          add(3, 'motors', -26000);
          if (has('factor')) { add(1, 'factor1', 144000); add(pay, 'factor2', 28800); } else add(pay, 'northway', 180000);
        }
        if (has('sale')) each('sale', SALE.delta, 1, 3);
        if (has('redund')) { add(1, 'redpay', -16000); each('morale', -3000, 2, 6); each('wages', 9000, 3, 6); }
        if (has('leaseback')) { add(1, 'sold', 50000); each('lease', -2000); }
        if (has('spring')) { add(1, 'campaign', -15000); each('springsales', 4000, 4, 6); }
        if (has('loan')) { add(3, 'loanin', LOAN.amount); each('repay', -LOAN.pay, 4, 6); }
      }
    };
  })();

  /* ---------------- Tuesday: Gullrock Creamery ---------------- */
  const TUE = (() => {
    const TRADE = [0, -4000, -9000, -8000, -6000, 12000, 16000];
    const VAN = 36000;
    /* Winter parlour: sales 15,000 a month, ingredients and cones 30%. A 20% price cut with PED -0.3 sells 6% more. */
    const CUT = (() => {
      const sales = 15000, vc = 0.3 * sales, cut = 0.2, ped = -0.3, q = 1 + ped * -cut;
      const rev = sales * (1 - cut) * q, cost = vc * q;
      return { q, revDrop: r(sales - rev), costRise: r(cost - vc), delta: r(rev - cost - (sales - vc)) };
    })();
    return {
      id: 'tue', start: 20000, limit: -35000, headroom: 30000, pool: 40000, best: ['lease', 'vouchers'], calc: { CUT, VAN },
      diag: [{ id: 'season', pts: 10 }, { id: 'van', pts: 20 }, { id: 'staff', pts: 0 }, { id: 'demand', pts: 0 }],
      moves: [
        { id: 'delay', lost: c => (c.cb(1) ? 3000 : 0) },
        { id: 'lease', lost: 1500 },
        { id: 'overdraft', lost: 1500 },
        { id: 'vouchers', lost: 700 },
        { id: 'menu', lost: -4000 },
        { id: 'weekends', lost: -4500, people: 6 },
        { id: 'pricecut', lost: -4 * CUT.delta },
        { id: 'redund', lost: -10000, people: 10 }
      ],
      clashes: [['delay', 'lease']],
      cb: [{ month: 4 }],
      labels: {
        trade: 'Normal trading', van: 'New freezer van', vanLate: 'New freezer van, bought in a hurry', vanLost: 'Deliveries lost while the van is off the road',
        lease: 'Van lease', odfee: 'Overdraft fee and extra interest', vouchers: 'Christmas vouchers sold', menuKit: 'Waffle and coffee machines',
        menu: 'Hot drinks and waffles', weekends: 'Weekday closing: costs saved, less sales', pricecut: 'Winter price cut: less cash from sales',
        redpay: 'Redundancy pay', wages: 'Wages saved'
      },
      limits({ has, L }) { if (has('overdraft')) for (let m = 1; m <= 5; m++) L[m] = -50000; },
      cash({ has, cb, add, each }) {
        each('trade', m => TRADE[m]);
        if (has('lease')) each('lease', -900, 2, 6);
        else if (has('delay')) { if (cb(1)) { add(4, 'vanLate', -VAN); add(4, 'vanLost', -3000); } else add(6, 'van', -VAN); }
        else add(2, 'van', -VAN);
        if (has('overdraft')) { add(1, 'odfee', -750); each('odfee', -150, 1, 5); }
        if (has('vouchers')) add(1, 'vouchers', 7000);
        if (has('menu')) { add(1, 'menuKit', -6000); each('menu', 1000, 2, 6); }
        if (has('weekends')) each('weekends', 1500, 2, 4);
        if (has('pricecut')) each('pricecut', CUT.delta, 1, 4);
        if (has('redund')) { add(1, 'redpay', -5000); each('wages', 3000, 2, 6); }
      }
    };
  })();

  /* ---------------- Wednesday: Boxfort Games ---------------- */
  const WED = (() => {
    return {
      id: 'wed', start: 2000, limit: -30000, headroom: 30000, pool: 60000, best: ['small', 'clear'],
      diag: [{ id: 'price', pts: 0 }, { id: 'timing', pts: 10 }, { id: 'staff', pts: 0 }, { id: 'stock', pts: 20 }],
      moves: [
        { id: 'small', lost: 5000 },
        { id: 'credit', lost: 1500, people: 3 },
        { id: 'clear', lost: 2500 },
        { id: 'loan', lost: 2900 },
        { id: 'influencer', lost: c => (c.cb(1) ? 6000 : 0) },
        { id: 'cheaper', lost: -4000, people: 5 },
        { id: 'expansion', lost: c => (c.cb(1) ? 12000 : -4000) },
        { id: 'redund', lost: -8500, people: 10 }
      ],
      lostExtra: c => (!c.has('small') && c.cb(1) ? 8000 : 0),
      clashes: [['small', 'credit']],
      cb: [{ month: 3 }],
      labels: {
        sales: 'Pigeon Post sales', fixed: 'Wages, warehouse and website', run1: 'Big print run: deposit', run2: 'Big print run: balance on delivery',
        run2Late: 'Big print run: balance, 90 days late', batch: 'Print run of 6,000 copies', batchSmall: 'Print run of 3,000 copies', clear: 'Moth Mayhem stock sold off',
        loanin: 'Bank loan arrives', repay: 'Loan repayments', influencer: 'Influencer campaign', boost: 'Extra sales from the campaign',
        exprint: 'Expansion pack printing', exsales: 'Expansion pack sales', redpay: 'Redundancy pay', wages: 'Wages saved'
      },
      cash({ has, cb, add, each }) {
        const faded = m => cb(1) && m >= 3;
        each('sales', m => (faded(m) ? 11000 : 30000));
        each('fixed', -10000);
        const unit = has('cheaper') ? 0.4 : 0;
        if (has('small')) {
          const b = 6000 * (4.0 - unit);
          add(1, 'batch', -b);
          if (!cb(1)) { add(3, 'batch', -b); add(5, 'batch', -b); } else add(5, 'batchSmall', -3000 * (4.5 - unit));
        } else {
          const half = 24000 * (3.5 - unit) / 2;
          add(1, 'run1', -half);
          if (has('credit')) add(5, 'run2Late', -half); else add(2, 'run2', -half);
        }
        if (has('clear')) add(1, 'clear', 10000);
        if (has('loan')) { add(3, 'loanin', 30000); each('repay', -1030, 4, 6); }
        if (has('influencer')) { add(1, 'influencer', -12000); each('boost', 4000, 2, 3); if (cb(1)) each('boost', 2000, 4, 6); }
        if (has('expansion')) { add(2, 'exprint', -20000); each('exsales', cb(1) ? 2000 : 6000, 3, 6); }
        if (has('redund')) { add(1, 'redpay', -4000); each('wages', 2500, 2, 6); }
      }
    };
  })();

  /* ---------------- Thursday: Crustworthy Bakery ---------------- */
  const THU = (() => {
    const P = { shops: 7000, fixed: -1600, price: 2.10, newPrice: 2.50, cost: 2.45, cheaper: 0.05, regulars: 4000, vol: 24000, volUp: 36000, oven: 12000 };
    const vol = (c, m) => (c.cb(1) && m >= 4 ? P.volUp : P.vol);
    const contract = (c, m) => !(c.has('end') && m >= 2);
    const unitMargin = (c, m) => (c.has('price') && m >= 3 ? P.newPrice : P.price) - (P.cost - (c.has('cheaper') ? P.cheaper : 0));
    const contrib = (c, m) => (contract(c, m) ? vol(c, m) * unitMargin(c, m) : 0);
    return {
      id: 'thu', start: 6000, limit: -20000, headroom: 15000, best: ['price', 'instal'],
      diag: [{ id: 'contribution', pts: 20 }, { id: 'oven', pts: 0 }, { id: 'costs', pts: 10 }, { id: 'demand', pts: 0 }],
      moves: [
        { id: 'price' },
        { id: 'end', people: 8 },
        { id: 'instal' },
        { id: 'cheaper', people: 5 },
        { id: 'loan' },
        { id: 'shop3' },
        { id: 'marketing' },
        { id: 'redund', people: 10 }
      ],
      clashes: [['price', 'end']],
      cb: [{ month: 4 }],
      labels: {
        shops: 'Shop sales, less their costs', contract: 'Hopwell contract: money in less costs', fixed: 'Contract van and packing machine',
        oven: 'Oven repair', ovenPart: 'Oven repair, one of three payments', endpay: 'Redundancy pay for the contract team',
        cheaper: 'Cheaper fillings in the shops', regulars: 'Regulars notice: fewer shop sales', loanin: 'Bank loan arrives', repay: 'Loan repayments', fitout: 'Third shop fit-out',
        shop3: 'Third shop sales, less its costs', campaign: 'Shop marketing', extra: 'Extra shop sales', redpay: 'Redundancy pay', wages: 'Wages saved'
      },
      cash(c) {
        const { has, add, each } = c;
        each('shops', P.shops);
        each('contract', m => contrib(c, m));
        each('fixed', P.fixed);
        if (has('instal')) each('ovenPart', -(P.oven + 300) / 3, 2, 4); else add(2, 'oven', -P.oven);
        if (has('end')) add(2, 'endpay', -6000);
        if (has('cheaper')) { each('cheaper', 1000); each('regulars', -P.regulars, 3, 6); }
        if (has('loan')) { add(2, 'loanin', 15000); each('repay', -700, 3, 6); }
        if (has('shop3')) { add(1, 'fitout', -15000); each('shop3', 2500, 3, 6); }
        if (has('marketing')) { add(1, 'campaign', -4000); each('extra', 1500, 2, 6); }
        if (has('redund')) { add(1, 'redpay', -3000); each('wages', 2200, 2, 6); }
      },
      profit(c) {
        const { has } = c;
        let p = 0;
        for (let m = 1; m <= 6; m++) p += P.shops + contrib(c, m) + P.fixed;
        p -= P.oven + (has('instal') ? 300 : 0);
        if (has('end')) p -= 6000;
        if (has('cheaper')) p += 6 * 1000 - 4 * P.regulars;
        if (has('loan')) p -= 900;
        if (has('shop3')) p += 4 * 2500 - 1500;
        if (has('marketing')) p += 5 * 1500 - 4000;
        if (has('redund')) p += 5 * 2200 - 3000 - 4000;
        return p;
      }
    };
  })();

  /* ---------------- Friday: Kestrel Coffee Roasters ---------------- */
  const FRI = (() => {
    /* Monthly: sales 64,000; green beans $36,000 (30,000 at $1.20); wages, rent and roasting 36,000. */
    const P = { sales: 64000, beans$: 36000, other: 36000, rate: 1.2, fall: 1.06, roaster: 25000, up: 0.08, cut: 0.10, ped: -0.4, fee: 500 };
    const model = c => {
      const { has, cb } = c, out = [];
      for (let m = 1; m <= 6; m++) {
        const rate = has('lock') ? P.rate : cb(1) && m >= 2 ? P.fall : P.rate;
        let price = 1, q = 1;
        if (m >= 2 && has('priceup')) { price = 1 + P.up; q = 1 + P.ped * P.up; }
        if (m >= 2 && has('pricecut')) { price = 1 - P.cut; q = 1 - P.ped * P.cut; }
        let sales = P.sales * price * q;
        if (has('cheaper') && m >= 3) sales *= 0.96;
        const beans$ = P.beans$ * q * (has('cheaper') ? 0.85 : 1);
        const beans = has('importer') ? beans$ / P.rate * 1.05 : beans$ / rate;
        const exp = has('export') && m >= 4 ? 4500 / (cb(1) ? P.fall : P.rate) : 0;
        const r100 = v => Math.round(v / 100) * 100; /* keep the money in round hundreds */
        out.push({ m, rate, sales: r100(sales), beans$, beans: r100(beans), exp: r100(exp) });
      }
      return out;
    };
    return {
      id: 'fri', start: 6000, limit: -30000, headroom: 12000, floor: 'none', best: ['lock', 'priceup'], calc: P, model,
      diag: [{ id: 'demand', pts: 0 }, { id: 'costs', pts: 10 }, { id: 'fx', pts: 20 }, { id: 'roaster', pts: 0 }],
      moves: [
        { id: 'lock' },
        { id: 'priceup' },
        { id: 'pricecut' },
        { id: 'cheaper', people: 8 },
        { id: 'importer' },
        { id: 'loan' },
        { id: 'delay', people: 2 },
        { id: 'export' }
      ],
      clashes: [['lock', 'importer'], ['priceup', 'pricecut']],
      cb: [{ month: 2 }],
      labels: {
        sales: 'Coffee sales', beans: 'Green beans, paid in dollars', beansGBP: 'Green beans from a UK importer', other: 'Wages, rent, roasting and delivery',
        roaster: 'New roaster: final payment', roasterLate: 'New roaster: final payment, delayed', fee: 'Bank fee to lock the rate',
        delayfee: 'Fee for paying the roaster late', loanin: 'Bank loan arrives', repay: 'Loan repayments', show: 'US trade show and samples', exports: 'Sales to US cafés, less costs'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c)) { add(x.m, 'sales', x.sales); add(x.m, has('importer') ? 'beansGBP' : 'beans', -x.beans); add(x.m, 'exports', x.exp); }
        each('other', -P.other);
        if (has('delay')) { add(3, 'delayfee', -750); add(6, 'roasterLate', -P.roaster); } else add(3, 'roaster', -P.roaster);
        if (has('lock')) add(1, 'fee', -P.fee);
        if (has('loan')) { add(3, 'loanin', 20000); each('repay', -640, 4, 6); }
        if (has('export')) add(1, 'show', -5000);
      },
      profit(c) {
        const { has } = c;
        let p = model(c).reduce((a, x) => a + x.sales - x.beans + x.exp - P.other, 0);
        if (has('lock')) p -= P.fee;
        if (has('delay')) p -= 750;
        if (has('loan')) p -= 450;
        if (has('export')) p -= 5000;
        return p;
      }
    };
  })();

  /* ---------------- Saturday: Stonecrop Brewery ---------------- */
  const SAT = (() => {
    return {
      id: 'sat', start: -55000, limit: -80000, headroom: 25000, pool: 24000, best: ['termloan', 'sellcan'],
      diag: [{ id: 'profit', pts: 0 }, { id: 'finance', pts: 20 }, { id: 'late', pts: 0 }, { id: 'borrowed', pts: 10 }],
      moves: [
        { id: 'factor', lost: 6 * 1600 },
        { id: 'termloan', lost: 1500 },
        { id: 'equity', lost: 4800, people: 3 },
        { id: 'sellcan', lost: 2000 },
        { id: 'leaseback', lost: 12000 },
        { id: 'brewless', lost: 4000 },
        { id: 'taproom', lost: c => 3000 },
        { id: 'redund', lost: -6000, people: 10 }
      ],
      cb: [{ month: 3 }],
      labels: {
        trade: 'Beer sales, less costs', vat: 'Quarterly VAT bill', factor1: 'Factor pays 80% of pub invoices', fee: 'Factoring fees',
        loanin: 'Term loan pays off part of the overdraft', repay: 'Term loan repayments', equity: 'Investor buys 20% of the brewery',
        sellcan: 'Old canning line sold', sold: 'Brewing kit sold', lease: 'Lease payments on the kit', brewless: 'Brewing less: ingredients saved',
        short: 'Sales lost: popular beers run out', fitout: 'Second taproom fit-out', taproom: 'Second taproom sales, less costs',
        redpay: 'Redundancy pay', wages: 'Wages saved'
      },
      limits({ cb, L }) { if (cb(1)) for (let m = 3; m <= 6; m++) L[m] = -30000; },
      cash({ has, add, each }) {
        each('trade', 4000);
        add(2, 'vat', -18000);
        if (has('factor')) { add(1, 'factor1', 32000); each('fee', -1600); }
        if (has('termloan')) { add(3, 'loanin', 50000); each('repay', -1100, 4, 6); }
        if (has('equity')) add(2, 'equity', 60000);
        if (has('sellcan')) add(1, 'sellcan', 18000);
        if (has('leaseback')) { add(1, 'sold', 70000); each('lease', -2500); }
        if (has('brewless')) { each('brewless', 8000, 1, 2); each('short', -6000, 4, 5); }
        if (has('taproom')) { add(1, 'fitout', -20000); add(2, 'fitout', -15000); each('taproom', 3000, 4, 6); }
        if (has('redund')) { add(1, 'redpay', -8000); each('wages', 3500, 2, 6); }
      }
    };
  })();

  /* ---------------- Sunday: Hotfoot Sauce Co. (big case: up to three of ten moves, two curveballs) ---------------- */
  const SUN = (() => {
    /* Greengage deal: 25,000 bottles a month from month 2 at 2.00, paid 60 days after delivery.
       Each bottle costs 1.36 to make: chillies 0.50, bottle and label 0.46, wages and energy 0.40. */
    const P = { base: 6000, bottles: 25000, price: 2.0, vc: 1.36, chilli: 0.5, bottle: 0.46, spike: 0.4, fee: 15000, machine: 45000, lease: 1500, deli: 1000, start: 20000 };
    const deal = c => !c.has('decline');
    const model = c => {
      const { has, cb } = c, M = [];
      for (let m = 1; m <= 6; m++) {
        const x = { m };
        const spike = cb(2) && m >= 4 && !has('fixchilli') && !has('bulkchilli');
        x.base = P.base + (has('deliprice') ? -1200 : 0) - (spike ? P.deli : 0) - (has('fixchilli') ? 100 : 0);
        x.spike = spike;
        if (deal(c) && m >= 2) {
          const vc = P.vc + (has('copacker') ? 0.22 : 0) + (has('fixchilli') ? 0.05 : 0) - (has('bulkchilli') ? P.chilli : 0) + (spike ? P.spike : 0);
          x.cost = -P.bottles * vc;
          x.inv = P.bottles * P.price;
          x.lag = cb(1) ? 3 : 2; /* Greengage pays 60 days after delivery, or 90 after the first curveball */
        } else { x.cost = 0; x.inv = 0; }
        M.push(x);
      }
      return M;
    };
    return {
      id: 'sun', start: P.start, limit: -40000, headroom: 40000, maxPicks: 3, floor: ['decline'], best: ['lease', 'factor', 'fixchilli'], calc: P, model,
      diag: [{ id: 'fad', pts: 0 }, { id: 'power', pts: 10 }, { id: 'costs', pts: 0 }, { id: 'overtrading', pts: 20 }],
      moves: [
        { id: 'lease' },
        { id: 'copacker' },
        { id: 'factor' },
        { id: 'loan' },
        { id: 'crowd' },
        { id: 'fixchilli' },
        { id: 'bulkchilli' },
        { id: 'bottlecredit', people: 3 },
        { id: 'deliprice' },
        { id: 'decline', people: 6 }
      ],
      clashes: [['lease', 'copacker'], ['fixchilli', 'bulkchilli'], ['decline', 'lease'], ['decline', 'copacker'], ['decline', 'factor'], ['decline', 'bottlecredit'], ['decline', 'bulkchilli']],
      cb: [{ month: 2 }, { month: 4 }],
      labels: {
        base: 'Online and deli sales, less costs', fee: 'Greengage listing fee', machine: 'New bottling machine', lease: 'Bottling machine lease',
        cost: 'Greengage bottles: chillies, bottles, wages', paid: 'Greengage pays for an earlier delivery', f80: 'Factor pays 80% of each invoice',
        frest: 'Factor pays the rest, less its 3% fee', loanin: 'Bank loan arrives', repay: 'Loan repayments', crowd: 'Crowdfunding: fans buy 10% of the company',
        crowdcost: 'Crowdfunding video and fees', bulk: 'Six months of chillies bought now', delay: 'Bottle bills, paid 60 days late'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M) add(x.m, 'base', x.base);
        if (deal(c)) {
          add(1, 'fee', -P.fee);
          if (has('lease')) each('lease', -P.lease);
          else if (!has('copacker')) add(1, 'machine', -P.machine);
          for (const x of M) {
            if (!x.cost) continue;
            if (has('bottlecredit')) { const b = P.bottles * P.bottle; add(x.m, 'cost', x.cost + b); add(x.m + 2, 'delay', -b); } else add(x.m, 'cost', x.cost);
            if (has('factor')) { add(x.m, 'f80', 0.8 * x.inv); add(x.m + x.lag, 'frest', 0.17 * x.inv); } else add(x.m + x.lag, 'paid', x.inv);
          }
          if (has('bulkchilli')) add(1, 'bulk', -(P.bottles * P.chilli * 5 + 2500));
        }
        if (has('loan')) { add(3, 'loanin', 50000); each('repay', -1600, 4, 6); }
        if (has('crowd')) { add(1, 'crowdcost', -3000); add(3, 'crowd', 40000); }
      },
      profit(c) {
        const { has } = c, M = model(c);
        let p = M.reduce((a, x) => a + x.base + x.cost + x.inv, 0);
        if (deal(c)) {
          p -= P.fee;
          if (has('lease')) p -= 6 * P.lease; else if (!has('copacker')) p -= 6 * 750; /* the machine wears out: 750 a month */
          if (has('factor')) p -= M.reduce((a, x) => a + 0.03 * x.inv, 0);
          if (has('bulkchilli')) p -= P.bottles * P.chilli * 5 + 2500;
        }
        if (has('loan')) p -= 1600;
        if (has('crowd')) p -= 3000 + 4000;
        return p;
      }
    };
  })();

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES;
