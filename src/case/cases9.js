/* Turnaround: the ninth week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js: each case has its numbers and cash() for the engine; the words live in words9.js,
   which reads calc, model() and the other helpers here, so the text always matches the sums. */
const CASES9 = (() => {
  const r = Math.round;
  /* Profit for cases scored on everything they earn and spend: the sum of every cash line,
     leaving out money that only moves (loans, things sold off: listed in skip). */
  const sumLines = (K, c, skip = []) => {
    let s = 0;
    const add = (m, key, amt) => { if (m >= 1 && m <= 6 && !skip.includes(key)) s += r(amt); };
    const each = (key, amt, from = 1, to = 6) => { for (let m = from; m <= to; m++) add(m, key, typeof amt === 'function' ? amt(m) : amt); };
    K.cash(Object.assign({ add, each }, c));
    return s;
  };

  /* ---------------- Monday: Buttercup Custard (a new look nobody recognises) ---------------- */
  const MON = (() => {
    /* Custard powder in a yellow tin since 1931. It sold 62,000 a month until the new grey pouch came in; now it's 43,000, and 1,000 less each month.
       45p in every pound goes on ingredients, packets and delivery. Wages 19,000 and the factory 9,000: 28,000 a month.
       The curveball: the biggest supermarket gives it half the shelf in month 3, unless the yellow tin is back and selling. */
    const P = { before: 62000, now: 43000, slide: 1000, margin: 0.55, fixed: 28000, shelf: 7000,
      tinSet: 9000, tin: [0, 0, 5000, 9500, 12000, 13500, 14500], story: 2500, storyTin: [0, 500, 4500, 7000, 8500, 9500, 10000], storyOnly: 1000,
      ads: 5000, adSales: [0, 2500, 3500, 4000, 4000, 4000, 4000], flavSet: 8000, flav: [0, 0, 1500, 3000, 3500, 3500, 3500], cut: 0.1, ped: -0.6,
      redund: 5000, jobs: 4200, most: 47000, kitchens: [0, 1000, 2500, 4000, 5000, 5500, 6000], kitchenMargin: 0.25, kitchenSet: 1500, own: [0, 0, 9000, 9000, 9000, 9000, 9000], ownMargin: 0.2, ownLost: 2500 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const tin = has('tin'), back = tin && m >= 2;
        let shop = P.now - (back ? 0 : P.slide * (m - 1)) + (tin ? P.tin[m] : 0);
        if (has('sorry')) shop += tin ? P.storyTin[m] : P.storyOnly;
        if (has('ads')) shop += P.adSales[m];
        if (has('flavours')) shop += P.flav[m];
        if (has('own') && m >= 2) shop -= P.ownLost;
        const shelf = cb(1) && m >= 3 && !tin ? P.shelf : 0;
        shop -= shelf;
        /* two fewer people on the packing line can't keep up once the orders come back */
        if (has('jobs') && m >= 2) shop = Math.min(shop, P.most);
        let take = shop * P.margin;
        if (has('cheaper')) take = shop * (1 - P.ped * P.cut) * (1 - P.cut - (1 - P.margin));
        M.push({ m, shop, take, shelf, kitchen: has('kitchens') ? P.kitchens[m] : 0, own: has('own') ? P.own[m] : 0 });
      }
      return M;
    };
    return {
      id: 'mon9', start: 9000, limit: -25000, headroom: 18000, floor: 'none', best: ['tin', 'sorry'], calc: P, model,
      diag: [{ id: 'puddings', pts: 0 }, { id: 'making', pts: 0 }, { id: 'spent', pts: 10 }, { id: 'look', pts: 20 }],
      moves: [
        { id: 'ads' },
        { id: 'jobs', people: 8 },
        { id: 'sorry' },
        { id: 'cheaper' },
        { id: 'flavours' },
        { id: 'tin' },
        { id: 'own' },
        { id: 'kitchens' }
      ],
      clashes: [['ads', 'tin']],
      cb: [{ month: 3 }],
      labels: {
        shop: 'Custard sold in shops, less costs', fixed: 'Wages and the factory', tinset: 'New tins, and scrapping the pouches', story: 'Letters, stickers and recipe cards', ads: 'Adverts for the new look', flavset: 'Two new flavours', redund: 'Redundancy pay', jobs: 'Wages saved',
        kitchen: 'Custard sold to kitchens, less costs', kitchenset: 'Samples for hotels and schools', own: 'Own-brand custard, less costs'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'shop', x.take); add(x.m, 'kitchen', x.kitchen * P.kitchenMargin); add(x.m, 'own', x.own * P.ownMargin); }
        each('fixed', -P.fixed);
        if (has('tin')) add(1, 'tinset', -P.tinSet);
        if (has('sorry')) add(1, 'story', -P.story);
        if (has('ads')) each('ads', -P.ads);
        if (has('flavours')) add(1, 'flavset', -P.flavSet);
        if (has('jobs')) { add(1, 'redund', -P.redund); each('jobs', P.jobs, 2, 6); }
        if (has('kitchens')) add(1, 'kitchenset', -P.kitchenSet);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Tuesday: Orpheum Picture House (one price for full nights and empty ones) ---------------- */
  const TUE = (() => {
    /* Two screens, 240 seats. A ticket is 9 pounds, 7.50 after VAT; the film company takes 40% of that, and snacks leave 2.10 a head.
       So each person is worth 4.50 + 2.10 = 6.60. From Monday to Thursday 1,100 come in a month, and at weekends 2,900: 26,400.
       Wages, rent and power cost 29,500. It loses 3,100 a month, and is counting on a big film, Starfall 3, in month 3.
       The curveball: Starfall 3 is put back six months, and weekends go quiet without it. */
    const P = { ticket: 7.5, film: 0.4, snack: 2.1, week: 1100, end: 2900, fixed: 29500, seats: 240,
      star: [0, 0, 0, 2000, 1400, 700, 300], starFilm: 0.5, gap: 0.08,
      cheapTicket: 5.5 / 1.2, dearTicket: 10.5 / 1.2, cheapWeek: [0, 1500, 1800, 2000, 2100, 2150, 2200], dearEnd: 0.95,
      upTicket: 10 / 1.2, upWeek: 0.87, upEnd: 0.955, evSet: 1800, ev: [0, 800, 1500, 2100, 2500, 2800, 3000],
      shutLost: 0.75, shutSave: 3000, snackUp: 0.25, betPay: 6000, betMore: 0.5, seatPay: 14000, seatMore: 0.04, seatUp: 0.4, clubSet: 500, club: [0, 4000, 2000, 500, 500, 500, 500], clubLost: 900 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let wt = P.ticket, et = P.ticket, week = P.week, end = P.end;
        if (has('offpeak')) { wt = P.cheapTicket; et = P.dearTicket; week = P.cheapWeek[m]; end *= P.dearEnd; }
        if (has('rise')) { wt = P.upTicket; et = P.upTicket; week *= P.upWeek; end *= P.upEnd; }
        if (has('seats') && m >= 3) { end *= 1 + P.seatMore; week *= 1 + P.seatMore; et += P.seatUp; wt += P.seatUp; }
        const late = cb(1) && m >= 3, star = late ? 0 : P.star[m] * (has('bet') ? 1 + P.betMore : 1);
        if (late) end *= 1 - P.gap;
        if (has('shut')) week *= 1 - P.shutLost;
        const snack = P.snack + (has('snacks') ? P.snackUp : 0);
        const take = week * (wt * (1 - P.film) + snack) + end * (et * (1 - P.film) + snack), extra = star * (et * (1 - P.starFilm) + snack);
        M.push({ m, week: r(week), end: r(end), star: r(star), take, extra });
      }
      return M;
    };
    return {
      id: 'tue9', start: 9000, limit: -10000, headroom: 12000, floor: 'none', best: ['offpeak', 'events'], calc: P, model,
      diag: [{ id: 'home', pts: 0 }, { id: 'oneprice', pts: 20 }, { id: 'empty', pts: 10 }, { id: 'share', pts: 0 }],
      moves: [
        { id: 'bet' },
        { id: 'offpeak' },
        { id: 'shut', people: 6 },
        { id: 'snacks', people: 2 },
        { id: 'club' },
        { id: 'events' },
        { id: 'rise' },
        { id: 'seats' }
      ],
      clashes: [['offpeak', 'rise'], ['offpeak', 'shut'], ['events', 'shut']],
      cb: [{ month: 3 }],
      labels: {
        take: 'Tickets and snacks, less the film’s share', star: 'Extra crowds for Starfall 3', fixed: 'Wages, rent and power', evset: 'Stage lights and posters', ev: 'Events, less costs', shut: 'Wages and power saved', bet: 'Paid up front for Starfall 3',
        seats: 'Forty reclining seats', clubset: 'Membership cards and website', club: 'Film club memberships', clublost: 'Money off members’ tickets'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'take', x.take); add(x.m, 'star', x.extra); if (has('events')) add(x.m, 'ev', P.ev[x.m]); if (has('club')) add(x.m, 'club', P.club[x.m]); }
        each('fixed', -P.fixed);
        if (has('events')) add(1, 'evset', -P.evSet);
        if (has('shut')) each('shut', P.shutSave);
        if (has('bet')) add(1, 'bet', -P.betPay);
        if (has('seats')) each('seats', -P.seatPay, 1, 2);
        if (has('club')) { add(1, 'clubset', -P.clubSet); each('clublost', -P.clubLost); }
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Wednesday: Slumberwold Mattresses (a sale that never ends) ---------------- */
  const WED = (() => {
    /* 200 mattresses a month at "half price": 449, or 374 after VAT. Buying and delivering one costs 254, so 120 is left.
       Each sale has to beat the last one, so the price slips by 6 (5 after VAT) a month just to sell the same number.
       Three showrooms, wages and website 19,000; adverts 8,000. It loses 3,000 this month and 1,000 more each month.
       The curveball: the watchdog rules that its "was" prices were never real. */
    const P = { sales: 200, price: 374, cost: 254, slip: 5, fixed: 19000, ads: 8000, fine: 14000, fineBig: 8000, news: [0, 0, 0, 0.3, 0.25, 0.15, 0.1], newsTrial: 0.7,
      honest: [0, 150, 160, 172, 184, 194, 200], honestAds: 2500, honestTrial: [0, 0.04, 0.12, 0.2, 0.24, 0.26, 0.26], trialSet: 2500, trial: 0.08, back: 0.06, backCost: 130,
      bigger: 0.1, biggerCut: 15, foam: 24, foamLost: 0.055, redund: 9000, shutSaves: 6000, shutLost: 0.2, monthly: 0.11, monthlyShare: 0.5, monthlyFee: 32, duvet: 24, duvetMore: 0.09, lawyer: 4000 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let n = has('honest') ? P.honest[m] : P.sales, price = has('honest') ? P.price : P.price - P.slip * (m - 1), cost = P.cost;
        const caught = cb(1) && m >= 3 && !has('honest');
        if (caught) n *= 1 - P.news[m] * (has('trial') ? P.newsTrial : 1);
        if (has('trial')) n *= 1 + (has('honest') ? P.honestTrial[m] : P.trial);
        if (has('bigger')) { n *= 1 + P.bigger; price -= P.biggerCut; }
        if (has('foam')) { cost -= P.foam; n *= 1 - P.foamLost * (m - 1); }
        if (has('shut')) n *= 1 - P.shutLost;
        if (has('monthly')) n *= 1 + P.monthly;
        if (has('duvet')) n *= 1 + P.duvetMore;
        n = r(n);
        M.push({ m, n, price, caught, fine: caught && m === 3 ? P.fine + (has('bigger') ? P.fineBig : 0) : 0, left: n * (price - cost), back: has('trial') ? n * P.back * P.backCost : 0 });
      }
      return M;
    };
    return {
      id: 'wed9', start: 20000, limit: -20000, headroom: 20000, floor: 'none', best: ['honest', 'trial'], calc: P, model,
      diag: [{ id: 'crowd', pts: 0 }, { id: 'thin', pts: 10 }, { id: 'trust', pts: 20 }, { id: 'make', pts: 0 }],
      moves: [
        { id: 'bigger' },
        { id: 'shut', people: 6 },
        { id: 'trial' },
        { id: 'monthly' },
        { id: 'honest' },
        { id: 'lawyer' },
        { id: 'duvet' },
        { id: 'foam' }
      ],
      clashes: [['bigger', 'honest'], ['honest', 'lawyer']],
      cb: [{ month: 3 }],
      labels: {
        left: 'Mattresses sold, less buying and delivery', fixed: 'Showrooms, wages and website', ads: 'Adverts', fine: 'Penalty and refunds', back: 'Mattresses sent back', trialset: 'Setting up the trial', redund: 'Leaving two showrooms', saved: 'Showroom costs saved',
        fee: 'The lender’s share', duvet: 'Free duvets', lawyer: 'Lawyer’s bill'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) {
          add(x.m, 'left', x.left); add(x.m, 'fine', -x.fine); add(x.m, 'back', -x.back);
          if (has('monthly')) add(x.m, 'fee', -x.n * P.monthlyShare * P.monthlyFee);
          if (has('duvet')) add(x.m, 'duvet', -x.n * P.duvet);
        }
        each('fixed', -P.fixed);
        each('ads', -(P.ads - (has('honest') ? P.honestAds : 0)));
        if (has('trial')) add(1, 'trialset', -P.trialSet);
        if (has('shut')) { add(1, 'redund', -P.redund); each('saved', P.shutSaves, 2, 6); }
        if (has('lawyer')) add(1, 'lawyer', -P.lawyer);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Thursday: Zipwheel Couriers (riders who work like staff but are paid like strangers) ---------------- */
  const THU = (() => {
    /* 60 riders take 20,000 orders a month from restaurants to front doors. Zipwheel charges 5.90 a drop and pays riders 4.10.
       They manage 2.2 drops an hour once waiting is counted, so 4.10 a drop is about 9 an hour: under the minimum wage.
       The office, app and insurance cost 31,500. 15 riders leave every month and finding each new one costs 300.
       Late food loses 300 drops a month. A worker's hour costs 15: just over the minimum wage plus holiday pay, which is
       14.24 until April 2027 and 14.80 after it.
       The curveball: a tribunal rules that the riders are workers. Zipwheel owes back pay and must pay by the hour from month 3. */
    const P = { drops: 20000, lost: 300, fee: 5.9, pay: 4.1, hour: 15, dph: 2.2, office: 31500, riders: 60, leave: 15, find: 300,
      ruled: 2.85, planned: 3.2, back: 24000, legal: 4000, contractSet: 6000, conLeave: 5, conDrops: [0, 0, 0, 200, 500, 800, 1100],
      batchSet: 5000, batchRun: 900, batchPay: 0.35, batchDph: 0.7, more: 0.5, moreLost: 0.1, bonus: 200, bonusSet: 1500, bonusFull: 200,
      letter: 1500, bikes: 5400, bikeDph: 0.3, bikeLeave: 5, bikePay: 0, cut: 0.4, cutLeave: 8, cutLost: 500, tips: 2000, tipLeave: 3 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const con = has('contracts') && m >= 2, ruled = cb(1) && m >= 3 && !has('contracts');
        const leave = P.leave - (con ? P.leave - P.conLeave : 0) - (has('bikes') && !con ? P.bikeLeave : 0) + (has('cut') && !con ? P.cutLeave : 0) - (has('tips') && !con ? P.tipLeave : 0);
        let drops = P.drops - (con || (has('contracts') && m === 1) ? 0 : P.lost * (m - 1)) + (has('contracts') ? P.conDrops[m] : 0);
        if (has('cut') && m >= 2 && !con) drops -= P.cutLost * (m - 1);
        if (has('joining')) drops += P.bonusFull * (m - 1);
        if (has('fee')) drops *= 1 - P.moreLost;
        const hourly = con || ruled, batch = has('batch') && m >= 2;
        const dph = (con ? P.planned : ruled ? P.ruled : P.dph) + (batch ? P.batchDph : 0) + (has('bikes') ? P.bikeDph : 0);
        const hours = drops / dph;
        const rate = P.pay - (batch ? P.batchPay : 0) - (has('cut') ? P.cut : 0);
        const pay = hourly ? hours * P.hour : drops * rate;
        M.push({ m, drops: r(drops), leave, hourly, ruled, dph, hours: r(hours), pay: r(pay), perHour: pay / hours, fees: r(drops * (P.fee + (has('fee') ? P.more : 0))) });
      }
      return M;
    };
    return {
      id: 'thu9', start: 24000, limit: -30000, headroom: 30000, floor: 'none', best: ['contracts', 'batch'], calc: P, model,
      diag: [{ id: 'rights', pts: 20 }, { id: 'fees', pts: 0 }, { id: 'leaving', pts: 10 }, { id: 'slow', pts: 0 }],
      moves: [
        { id: 'fee' },
        { id: 'joining' },
        { id: 'batch' },
        { id: 'letter' },
        { id: 'cut', people: 8 },
        { id: 'contracts' },
        { id: 'bikes' },
        { id: 'tips' }
      ],
      clashes: [['cut', 'contracts'], ['letter', 'contracts']],
      cb: [{ month: 3 }],
      labels: {
        fees: 'Delivery fees from restaurants', pay: 'Riders’ pay', office: 'Office, app and insurance', find: 'Finding and training new riders', back: 'Back pay and legal costs', conset: 'Contracts and shift planning', batchset: 'New route software', batchrun: 'Route software, monthly',
        joining: 'Joining bonuses', joinset: 'Rider adverts', letter: 'Solicitor’s letters', bikes: 'Leasing e-bikes', tips: 'Adding tips to the app'
      },
      cash(c) {
        const { has, cb, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'fees', x.fees); add(x.m, 'pay', -x.pay); add(x.m, 'find', -x.leave * P.find); if (has('joining')) add(x.m, 'joining', -x.leave * P.bonus); }
        each('office', -P.office);
        if (cb(1) && !has('contracts')) add(3, 'back', -(P.back + P.legal));
        if (has('contracts')) add(1, 'conset', -P.contractSet);
        if (has('batch')) { add(1, 'batchset', -P.batchSet); each('batchrun', -P.batchRun, 2, 6); }
        if (has('joining')) add(1, 'joinset', -P.bonusSet);
        if (has('letter')) add(1, 'letter', -P.letter);
        if (has('bikes')) each('bikes', -P.bikes);
        if (has('tips')) add(1, 'tips', -P.tips);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Friday: Tollgate Haulage (everything on one computer, and no copies) ---------------- */
  const FRI = (() => {
    /* 20 lorries bring in 9,800 each a month: 196,000. Diesel, tolls and tyres take 32% of that. Drivers 76,000, lorry leases, insurance and repairs 39,000,
       yard and office 13,300: 128,300. So it makes about 5,000 a month and the forecast looks safe.
       The curveball: criminals lock the one computer that holds every job, driver and invoice, using a password from a fake email.
       With no copies the lorries stand still for three weeks and customers drift away; a specialist has to rebuild everything.
       Copies get it moving again in days, but the criminals still write to customers and have invoices paid to themselves.
       Two-step sign-in and training stop the stolen password, but an old program lets them in, and with no copies the rebuild takes ten days.
       With both, it loses half a day. */
    const P = { lorries: 20, each: 9800, road: 0.32, drivers: 76000, leases: 39000, yard: 13300,
      stop: { none: [0, 0, 0, 0.7, 0.3, 0.15, 0.1], backup: [0, 0, 0, 0.18, 0.05, 0, 0], signin: [0, 0, 0, 0.35, 0.1, 0.05, 0], both: [0, 0, 0, 0.02, 0, 0, 0] },
      rescue: { none: 16000, backup: 3000, signin: 9000, both: 0 }, fraud: 12000,
      backupSet: 2200, backupRun: 350, signSet: 800, signRun: 150, insure: 950, payout: 0, payoutCare: 0.5,
      server: 15000, serverMore: 700, loadSet: 3000, load: [0, 500, 1500, 2500, 3000, 3500, 3500], newLorry: 3, newCost: 6400, newFill: [0, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9],
      fuel: 0.02, fuelLost: 0.006, office: 3900, officeFrom: 2, officeSave: 900 };
    const level = has => (has('backup') && has('signin') ? 'both' : has('backup') ? 'backup' : has('signin') ? 'signin' : 'none');
    const model = c => {
      const { has, cb } = c, M = [null], lv = level(has);
      for (let m = 1; m <= 6; m++) {
        const off = cb(1) ? P.stop[lv][m] : 0;
        let sales = P.lorries * P.each;
        if (has('lorries')) sales += P.newLorry * P.each * P.newFill[m];
        const kept = sales * (1 - off) * (1 - P.road);
        let fuel = 0;
        if (has('fuel')) fuel = sales * (1 - off) * (P.fuel - P.fuelLost * Math.min(3, m - 1));
        const loads = has('loads') ? P.load[m] * (1 - off) : 0;
        M.push({ m, lv, off, sales: r(sales * (1 - off)), kept: r(kept), fuel: r(fuel), loads: r(loads), lost: r(sales * off * (1 - P.road)) });
      }
      return M;
    };
    return {
      id: 'fri9', start: 24000, limit: -30000, headroom: 40000, floor: 'none', best: ['backup', 'signin'], calc: P, model, level,
      diag: [{ id: 'empty', pts: 0 }, { id: 'slow', pts: 10 }, { id: 'copies', pts: 20 }, { id: 'diesel', pts: 0 }],
      moves: [
        { id: 'loads' },
        { id: 'server' },
        { id: 'backup' },
        { id: 'lorries' },
        { id: 'insure' },
        { id: 'fuel' },
        { id: 'signin' },
        { id: 'office' }
      ],
      clashes: [],
      cb: [{ month: 3 }],
      labels: {
        kept: 'Loads carried, less diesel and tyres', drivers: 'Drivers’ wages', leases: 'Lorry leases, insurance and repairs', yard: 'Yard and office', rescue: 'Computer rescue firm', fraud: 'Invoices paid to the criminals', backupset: 'Setting up safe copies', backuprun: 'Safe copies, tested monthly',
        signset: 'Two-step sign-in and training', signrun: 'Sign-in app and refreshers', insure: 'Cyber insurance', payout: 'Insurance payout', server: 'A faster office computer', servermore: 'Quicker planning', loadset: 'Load-matching website', loads: 'Return loads, less diesel', newcost: 'Three more lorries and drivers',
        fuel: 'Fuel surcharge', office: 'Office manager', officesave: 'Fewer invoicing mistakes'
      },
      cash(c) {
        const { has, cb, add, each } = c, lv = level(has);
        for (const x of model(c).slice(1)) { add(x.m, 'kept', x.kept); add(x.m, 'fuel', x.fuel); add(x.m, 'loads', x.loads); }
        each('drivers', -P.drivers); each('leases', -P.leases); each('yard', -P.yard);
        if (cb(1)) {
          add(3, 'rescue', -P.rescue[lv]);
          if (lv === 'none' || lv === 'backup') add(3, 'fraud', -P.fraud);
          if (has('insure') && (lv === 'backup' || lv === 'signin')) add(5, 'payout', P.payoutCare * (P.rescue[lv] + (lv === 'backup' ? P.fraud : 0)));
        }
        if (has('backup')) { add(1, 'backupset', -P.backupSet); each('backuprun', -P.backupRun, 2, 6); }
        if (has('signin')) { add(1, 'signset', -P.signSet); each('signrun', -P.signRun, 2, 6); }
        if (has('insure')) each('insure', -P.insure);
        if (has('server')) { add(1, 'server', -P.server); each('servermore', m => (cb(1) && m >= 3 && lv === 'none' ? 0 : P.serverMore), 2, 6); }
        if (has('loads')) add(1, 'loadset', -P.loadSet);
        if (has('lorries')) each('newcost', -P.newLorry * P.newCost);
        if (has('office')) { each('office', -P.office, P.officeFrom, 6); each('officesave', P.officeSave, 3, 6); }
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Saturday: Wildroam Campers (cash stuck in half-built vans) ---------------- */
  const SAT = (() => {
    /* A camper sells for 48,000: 5,000 when the van is bought and 43,000 when it's finished. The van costs 23,000 and the parts 9,000, so each one leaves 16,000.
       Starting one takes 22,000 of cash (van 23,000, first parts 4,000, less the deposit). Finishing one brings 38,000 (43,000, less the last 5,000 of parts).
       It buys a van for every order the day it comes in, 3 or 4 a month, but finishes 3. Fitters hop between 11 vans in the yard, waiting for parts.
       14 people cost 41,000 and the workshop 12,000: 53,000 a month, so 3 campers a month lose 5,000 and swallow more cash each month.
       The curveball: the only factory that makes its pop-up roofs moves, and no roofs come for ten weeks. */
    const P = { price: 48000, deposit: 5000, van: 23000, first: 4000, last: 5000, fixed: 53000, yard: 11, orders: [0, 4, 3, 4, 3, 4, 3], done: 3, flowDone: 4, flowYard: 5, roofed: 2, plain: 1,
      roofSet: 3000, roofMore: 500, fitters: 5800, unit: 6000, unitStart: 1, stock: 6, fits: 4, roof: 2400, up: 0.05, wait: 4, waitFlow: 2, sell: 4, sellAt: 22000, loan: 50000, repay: 850, interest: 440 };
    const model = c => {
      const { has, cb } = c, M = [null];
      let yard = P.yard - (has('sell') ? P.sell : 0), roofs = has('stock') ? P.fits : 0, late = 0;
      for (let m = 1; m <= 6; m++) {
        const flow = has('flow'), crisis = cb(1) && m >= 3 && m <= 5;
        let can = (flow && m >= 2 ? P.flowDone : P.done) + (has('fitters') && m >= 2 && m % 2 === 0 ? 1 : 0), done = can, used = 0;
        if (crisis && !has('second')) {
          /* only vans whose roof is already here can be finished: with flow, every van in the yard has all its parts */
          const ready = flow ? (m === 3 ? yard : late) : (m === 3 ? P.roofed : P.plain);
          done = Math.min(can, ready);
          used = Math.min(can - done, roofs); roofs -= used; done += used;
          if (flow) late = Math.max(0, ready - Math.min(can, ready));
        } else if (crisis && m === 3) done = can - 1;
        done = Math.min(done, yard);
        let start;
        if (flow) { start = Math.max(0, P.flowYard - (yard - done)); if (crisis && !has('second')) start = Math.min(start, m === 5 ? 2 : roofs > 0 ? Math.min(roofs, start) : 0); start = m === 1 ? 0 : Math.min(start, P.flowDone); }
        else start = P.orders[m] + (has('unit') && m >= 2 ? P.unitStart : 0);
        yard += start - done;
        const dear = has('dearer') && m > (flow ? P.waitFlow : P.wait) ? done : 0;
        M.push({ m, start, done, yard, used, dear, crisis });
      }
      return M;
    };
    return {
      id: 'sat9', start: 28000, limit: -40000, headroom: 90000, floor: 'none', best: ['flow', 'second'], calc: P, model,
      diag: [{ id: 'stuck', pts: 20 }, { id: 'orders', pts: 0 }, { id: 'roof', pts: 10 }, { id: 'cheap', pts: 0 }],
      moves: [
        { id: 'unit' },
        { id: 'fitters' },
        { id: 'loan' },
        { id: 'second' },
        { id: 'dearer' },
        { id: 'stock' },
        { id: 'flow' },
        { id: 'sell', people: 4 }
      ],
      clashes: [['second', 'stock'], ['unit', 'flow']],
      cb: [{ month: 3 }],
      labels: {
        done: 'Campers finished, less last parts', begin: 'Vans and first parts, less deposits', fixed: 'Wages and workshop', roofset: 'Moulds for the second roof maker', roofmore: 'Dearer British roofs', fitters: 'Two more fitters', unit: 'Rent on a bigger workshop', stock: 'Six spare roofs', stockused: 'Roofs already paid for',
        dear: 'Higher prices', sell: 'Half-built vans sold, less refunds', loan: 'Bank loan', repay: 'Loan repayments'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) {
          add(x.m, 'done', x.done * (P.price - P.deposit - P.last));
          add(x.m, 'begin', -x.start * (P.van + P.first - P.deposit));
          add(x.m, 'dear', x.dear * P.price * P.up);
          if (has('second') && x.m >= 2) add(x.m, 'roofmore', -x.done * P.roofMore);
          if (has('stock') && x.used) add(x.m, 'stockused', x.used * P.roof);
        }
        each('fixed', -P.fixed);
        if (has('second')) add(1, 'roofset', -P.roofSet);
        if (has('fitters')) each('fitters', -P.fitters);
        if (has('unit')) each('unit', -P.unit);
        if (has('stock')) add(1, 'stock', -P.stock * P.roof);
        if (has('sell')) add(1, 'sell', P.sell * (P.sellAt - P.deposit));
        if (has('loan')) { add(1, 'loan', P.loan); each('repay', -(P.repay + P.interest)); }
      },
      /* A van in the yard is money that will come back, so profit counts only campers that are finished, less the month's bills. */
      profit(c) {
        const { has } = c, M = model(c).slice(1), done = M.reduce((s, x) => s + x.done, 0);
        return done * (P.price - P.van - P.first - P.last) + M.reduce((s, x) => s + x.dear, 0) * P.price * P.up - 6 * P.fixed
          - (has('second') ? P.roofSet + M.slice(1).reduce((s, x) => s + x.done, 0) * P.roofMore : 0) - (has('fitters') ? 6 * P.fitters : 0) - (has('unit') ? 6 * P.unit : 0)
          - (has('sell') ? P.sell * (P.van + P.first - P.sellAt) : 0) - (has('loan') ? 6 * P.interest : 0);
      }
    };
  })();

  /* ---------------- Sunday: Butterwick Tea Rooms (English tea rooms in a city that wants brunch) ---------------- */
  const SUN = (() => {
    /* Nine tea rooms in England make 14,000 a month, slipping by 700 more each month because their managers are up at night running Melbourne.
       Four in Melbourne sell the same menu. Each takes 20,000 a month: 32% goes on food, 12,100 on wages and bills, and 6,000 on rent, so it loses 4,500, or 18,000 for the four.
       An Australian bank lent the money to open them: 6,000 a month, paid in Australian dollars. In all it loses 10,000 a month and rising.
       Two curveballs: the pound falls 12% against the Australian dollar in month 2, and the Melbourne manager resigns in month 4 unless there is a local partner to share the work. */
    const P = { home: 14000, slip: 700, cafes: 4, sales: 20000, food: 0.32, run: 12100, rent: 6000, loan: 6000, fall: 0.12,
      localSet: 12000, local: [0, 0, 0.14, 0.28, 0.38, 0.45, 0.5], partnerPays: 8000, partnerShare: 0.5, partnerMore: 0.04, share: 0.2, rentSites: 2, rentSet: 1500,
      closeAll: 24000, closeTwo: 18000, weak: 5400, sydney: 32000, sydneyRun: 3000, ads: 6000, adMore: [0, 0.05, 0.1, 0.1, 0.1, 0.1, 0.1], boss: 4500, bossHome: 1500, bossMore: 0.07,
      hedge: 2000, homeSales: 234000, up: 0.04, upLost: [0, 0.025, 0.035, 0.04, 0.04, 0.04, 0.04], gone: [0, 0, 0, 0, 0.25, 0.25, 0.15], goneBoss: 0.4, agency: 6000 };
    const each1 = P.sales * (1 - P.food) - P.run - P.rent;
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const none = has('closeall') && m >= 2, joined = has('partner') && m >= 2;
        const rate = cb(1) && m >= 2 && !has('hedge') ? 1 + P.fall : 1;
        const rested = (has('partner') || has('closeall')) && m >= 3;
        const home = P.home - P.slip * (rested ? 1 : m - 1);
        let up = 0;
        if (has('local')) up += P.local[m];
        if (joined && m >= 3) up += P.partnerMore;
        if (has('adverts')) up += P.adMore[m];
        if (has('boss') && m >= 2) up += P.bossMore;
        const quit = cb(2) && m >= 4 && !has('partner') && !has('closeall');
        if (quit) up -= P.gone[m] * (has('boss') ? P.goneBoss : 1);
        const n = none ? 0 : P.cafes - (has('closetwo') && m >= 2 ? 2 : 0);
        /* the two weakest lose more than the average, so closing them saves more than half */
        const base = none ? 0 : n === 2 ? P.cafes * each1 + 2 * P.weak : P.cafes * each1;
        const sales = P.sales * (1 + up);
        const more = n * P.sales * up * (1 - P.food), rentCut = has('rent') && m >= 2 ? Math.min(n, P.rentSites) * (P.rent - sales * P.share) : 0;
        const away = (base + more + rentCut) * (joined ? 1 - P.partnerShare : 1);
        M.push({ m, home, n, up, quit, sales: r(sales * n), rate, away: r(away * rate), loan: r(P.loan * rate), rentCut: r(rentCut), fx: r((away - P.loan) * (rate - 1)) });
      }
      return M;
    };
    return {
      id: 'sun9', start: 28000, limit: -20000, headroom: 30000, maxPicks: 3, floor: 'none', best: ['local', 'partner', 'prices'], calc: P, model,
      diag: [{ id: 'far', pts: 10 }, { id: 'same', pts: 20 }, { id: 'pound', pts: 0 }, { id: 'small', pts: 0 }],
      moves: [
        { id: 'adverts' },
        { id: 'local' },
        { id: 'closeall', people: 8 },
        { id: 'sydney' },
        { id: 'hedge' },
        { id: 'partner' },
        { id: 'boss' },
        { id: 'closetwo', people: 4 },
        { id: 'prices' },
        { id: 'rent' }
      ],
      clashes: [['adverts', 'closeall'], ['local', 'closeall'], ['closeall', 'sydney'], ['closeall', 'partner'], ['closeall', 'boss'], ['closeall', 'closetwo'], ['closeall', 'rent'], ['sydney', 'closetwo']],
      cb: [{ month: 2 }, { month: 4 }],
      labels: {
        home: 'Nine English tea rooms, less costs', away: 'Melbourne, Butterwick’s share', loan: 'Loan repaid in Australian dollars', agency: 'Finding a new Melbourne manager', localset: 'New menus, coffee machines and outdoor tables', paid: 'Partner buys half of Melbourne', closeall: 'Ending leases and paying off staff', closetwo: 'Ending two leases',
        sydney: 'Opening in Sydney', sydneyrun: 'Sydney, less costs', adverts: 'Adverts in Melbourne', boss: 'Manager’s pay, flat and flights', bosshome: 'Quieter without its manager', hedge: 'Fee to fix the exchange rate', prices: 'Higher prices in England', rentset: 'Lawyers for the rent deal'
      },
      cash(c) {
        const { has, cb, add, each } = c;
        for (const x of model(c).slice(1)) {
          add(x.m, 'home', x.home); add(x.m, 'away', x.away); add(x.m, 'loan', -x.loan);
          if (has('prices')) add(x.m, 'prices', P.homeSales * (P.up - P.upLost[x.m] * (1 - P.food)));
        }
        if (cb(2) && !has('partner') && !has('closeall')) add(4, 'agency', -P.agency);
        if (has('local')) add(1, 'localset', -P.localSet);
        if (has('partner')) add(2, 'paid', P.partnerPays);
        if (has('closeall')) each('closeall', -P.closeAll, 1, 2);
        if (has('closetwo')) add(1, 'closetwo', -P.closeTwo);
        if (has('sydney')) { each('sydney', -P.sydney, 1, 2); each('sydneyrun', -P.sydneyRun, 3, 6); }
        if (has('adverts')) each('adverts', -P.ads);
        if (has('boss')) { each('boss', -P.boss); each('bosshome', -P.bossHome); }
        if (has('hedge')) add(1, 'hedge', -P.hedge);
        if (has('rent')) add(1, 'rentset', -P.rentSet);
      },
      /* selling half of Melbourne only swaps one thing it owns for cash, so it isn't profit */
      profit(c) { return sumLines(this, c, ['paid']); }
    };
  })();

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES9;
