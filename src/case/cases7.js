/* Turnaround: the seventh week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js: each case has its numbers and cash() for the engine; the words live in words7.js,
   which reads calc, model() and the other helpers here, so the text always matches the sums. */
const CASES7 = (() => {
  const r = Math.round;
  /* Profit for cases scored on everything they earn and spend: the sum of every cash line,
     leaving out money that only moves (loans, tax from last year, stock swaps: listed in skip). */
  const sumLines = (K, c, skip = []) => {
    let s = 0;
    const add = (m, key, amt) => { if (m >= 1 && m <= 6 && !skip.includes(key)) s += r(amt); };
    const each = (key, amt, from = 1, to = 6) => { for (let m = from; m <= to; m++) add(m, key, typeof amt === 'function' ? amt(m) : amt); };
    K.cash(Object.assign({ add, each }, c));
    return s;
  };

  /* ---------------- Monday: Sparrowgate Signs (customers pay late, and later) ---------------- */
  const MON = (() => {
    /* 44,000 of jobs a month for about 70 local firms. Wages 22,500, vinyl and metal 12,500, rent, power and vans 7,000: a profit of 2,000 a month.
       Its bills say 30 days. Customers take 75 (2.5 months), so they owe 110,000, and nobody chases, so it gets three days worse every month.
       owed(m) = a month of jobs x the months customers take. Cash in = the month's jobs, plus any fall in what's owed, less bills never paid. */
    const P = { jobs: 44000, wages: 22500, film: 12500, rent: 7000, owed: 110000, tax: 9000, taxM: 4,
      chase: 650, deposit: 0.3, adv: 0.85, fee: 0.03, court: 1200, big: 30000, bigCost: [0, 15000, 11000], bigM: 5,
      raise: 0.05, ped: -1.2, fitter: 2900, redund: 4500 };
    const TAKE = {                                        /* months customers take to pay */
      none: [2.5, 2.6, 2.7, 2.8, 2.9, 3, 3.1],
      chase: [2.5, 2.35, 2.15, 1.95, 1.8, 1.7, 1.6],
      legal: [2.5, 2.35, 2.2, 2.1, 2.1, 2.1, 2.1],
      both: [2.5, 2.25, 2, 1.8, 1.7, 1.6, 1.55],
      factor: [2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5]
    };
    const OPEN = [1, 0.9, 0.8, 0.72, 0.7, 0.7, 0.7];      /* with deposits: the share of what's owed that is left, as new jobs replace old ones */
    const SOLD = [1, 0.7, 0.42, 0.22, 0.15, 0.15, 0.15];  /* with a factor: the same, once the factor has paid most of each new bill */
    const model = c => {
      const { has } = c, M = [{ m: 0, jobs: P.jobs, take: 2.5, owed: P.owed }];
      const T = has('factor') ? TAKE.factor : has('chase') ? (has('legal') ? TAKE.both : TAKE.chase) : has('legal') ? TAKE.legal : TAKE.none;
      for (let m = 1; m <= 6; m++) {
        let jobs = P.jobs, film = P.film, wages = P.wages;
        if (has('prices')) { const vol = 1 + P.ped * P.raise; jobs = P.jobs * (1 + P.raise) * vol; film = P.film * vol; }
        if (has('fitter') && m >= 2) { jobs *= 0.86; film *= 0.86; wages -= P.fitter; }
        if (has('legal') && m >= 2) { const k = m === 2 ? 0.95 : 0.9; jobs *= k; film *= k; }
        const bad = has('factor') ? 800 : has('chase') ? (has('deposit') ? 250 : 600) : has('legal') ? 700 : has('deposit') ? 1200 : 1500;
        let owed = jobs * T[m] * (has('deposit') ? OPEN[m] : 1) * (has('factor') ? SOLD[m] : 1);
        const cashIn = jobs + M[m - 1].owed - owed - bad;
        M.push({ m, jobs, film, wages, bad, take: T[m], owed, cashIn });
      }
      return M;
    };
    return {
      id: 'mon7', start: 6000, limit: -20000, headroom: 33000, floor: 'none', best: ['chase', 'deposit'], calc: P, model,
      diag: [{ id: 'price', pts: 0 }, { id: 'tax', pts: 10 }, { id: 'late', pts: 20 }, { id: 'orders', pts: 0 }],
      moves: [
        { id: 'stretch', people: 4 },
        { id: 'prices' },
        { id: 'chase' },
        { id: 'factor' },
        { id: 'legal', people: 6 },
        { id: 'bigjob' },
        { id: 'deposit' },
        { id: 'fitter', people: 6 }
      ],
      clashes: [['chase', 'factor'], ['legal', 'factor']],
      cb: [{ month: 3 }],
      labels: {
        bills: 'Customers pay their bills', deposits: 'Deposits on new jobs', f85: 'Factor pays 85% of each new bill', ffee: 'The factor’s 3% fee',
        wages: 'Wages', film: 'Vinyl and metal', rent: 'Rent, power and vans', tax: 'Last year’s tax bill', upfront: 'Folio Films wants its money now',
        stretch: 'Paying Folio Films a month later', chase: 'Two mornings a week of chasing', court: 'Court fees and letters', bigcost: 'Petrol station job: metal and overtime', bigin: 'Petrol station pays for its signs',
        redund: 'Redundancy pay for one fitter'
      },
      cash(c) {
        const { has, cb, add, each } = c, M = model(c);
        for (const x of M.slice(1)) {
          const dep = has('deposit') ? P.deposit * x.jobs : 0, fac = has('factor') ? P.adv * x.jobs * (has('deposit') ? 1 - P.deposit : 1) : 0;
          add(x.m, 'bills', x.cashIn - dep - fac);
          add(x.m, 'deposits', dep);
          add(x.m, 'f85', fac);
          if (has('factor')) add(x.m, 'ffee', -P.fee * x.jobs);
          add(x.m, 'wages', -x.wages);
          add(x.m, 'film', -x.film);
        }
        each('rent', -P.rent);
        add(P.taxM, 'tax', -P.tax);
        if (has('stretch')) add(1, 'stretch', P.film);
        if (cb(1)) add(3, 'upfront', -P.film * (has('stretch') ? 2 : 1));
        if (has('chase')) each('chase', -P.chase);
        if (has('legal')) each('court', -P.court, 1, 2);
        if (has('bigjob')) { for (const m of [1, 2]) add(m, 'bigcost', -P.bigCost[m]); if (has('deposit')) add(1, 'bigin', P.deposit * P.big); add(P.bigM, 'bigin', P.big * (has('deposit') ? 1 - P.deposit : 1)); }
        if (has('fitter')) add(1, 'redund', -P.redund);
      },
      /* profit counts a job when it's done, not when it's paid for, less bills that are never paid; last year's tax isn't part of it */
      profit(c) {
        const { has } = c;
        let p = 0;
        for (const x of model(c).slice(1)) p += x.jobs - x.film - x.wages - P.rent - x.bad - (has('factor') ? P.fee * x.jobs : 0);
        if (has('chase')) p -= 6 * P.chase;
        if (has('legal')) p -= 2 * P.court;
        if (has('bigjob')) p += P.big - P.bigCost[1] - P.bigCost[2];
        if (has('fitter')) p -= P.redund;
        return r(p);
      }
    };
  })();

  /* ---------------- Tuesday: Ringlet Doughnuts (its second shop takes the first one's customers) ---------------- */
  const TUE = (() => {
    /* The first shop used to sell 38,000 a month. The second, 300 metres away, sells 19,000, but 13,000 of that came from the first,
       which is down to 25,000. Ingredients and boxes cost 30p in every pound. The first shop costs 22,000 a month to run, the second 13,000. */
    const P = { one0: 38000, one: 25000, two: 19000, ing: 0.3, fixed1: 22000, fixed2: 13000, rival: 4000,
      bakeSet: 5000, bakeRun: 11000, back: 12000, dz: [0, 0, 8000, 13000, 16000, 16000, 16000], dPrice: 1.1, dCost: 0.4,
      preSet: 1500, pre: [0, 2500, 4500, 5500, 5500, 5500, 5500], leaseEnd: 10500, notice: 4000,
      fit: 26000, ads: 2500, adSales: 3500, hoursSave: 3400, hoursLost: 6500, hoursBack: 3900, coffeeSet: 9000, coffee: 4500, coffeeCost: 0.25, raise: 0.125, ped: -1.4 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let one = P.one, two = P.two, run2 = P.fixed2, whole = 0;
        const riv = cb(1) && m >= 3;
        if (has('bakehouse') && m >= 2) { one += P.back; two = 0; run2 = P.bakeRun; whole = P.dz[m]; }
        if (has('close') && m >= 2) { one += P.back; two = 0; run2 = 0; }
        if (has('hours')) { two -= P.hoursLost; one += P.hoursBack; run2 -= P.hoursSave; }
        if (has('move') && m >= 3) { one += P.back; two = [0, 0, 0, 14000, 18000, 21000, 23000][m]; }
        if (has('ads')) { one += P.adSales / 2; if (two) two += P.adSales / 2; }
        if (riv) one -= P.rival;
        let ing = P.ing;
        if (has('prices')) { const vol = 1 + P.ped * P.raise; one *= (1 + P.raise) * vol; two *= (1 + P.raise) * vol; ing = P.ing / (1 + P.raise); }
        const pre = has('preorder') ? P.pre[m] : 0;
        const coffee = has('coffee') && m >= 2 ? P.coffee * (riv ? 0.3 : 1) : 0;
        M.push({ m, one, two, run2, whole, ing, pre, coffee });
      }
      return M;
    };
    return {
      id: 'tue7', start: 4000, limit: -20000, headroom: 15000, floor: 'none', best: ['bakehouse', 'preorder'], calc: P, model,
      diag: [{ id: 'cannibal', pts: 20 }, { id: 'fad', pts: 0 }, { id: 'rent', pts: 10 }, { id: 'cheap', pts: 0 }],
      moves: [
        { id: 'ads' },
        { id: 'close', people: 6 },
        { id: 'coffee' },
        { id: 'preorder' },
        { id: 'move' },
        { id: 'bakehouse' },
        { id: 'prices' },
        { id: 'hours', people: 3 }
      ],
      clashes: [['close', 'move'], ['close', 'bakehouse'], ['move', 'bakehouse'], ['close', 'hours'], ['bakehouse', 'hours']],
      cb: [{ month: 3 }],
      labels: {
        one: 'Castle Street shop sales', two: 'Station Road shop sales', ing: 'Ingredients and boxes', run1: 'Castle Street wages, rent and bills', run2: 'Station Road wages, rent and bills',
        bakeset: 'Trays, labels and a second-hand van', whole: 'Doughnuts for cafés and offices, less ingredients', preset: 'Online ordering set-up', pre: 'Party boxes ordered ahead, less ingredients',
        leaseend: 'Three months’ rent to end the lease', notice: 'Redundancy pay at Station Road', fit: 'Fitting out the retail park shop', ads: 'Adverts and leaflets',
        coffeeset: 'Coffee machine, tables and chairs', coffee: 'Coffees, less beans and milk'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) {
          add(x.m, 'one', x.one);
          add(x.m, 'two', x.two);
          add(x.m, 'ing', -x.ing * (x.one + x.two));
          add(x.m, 'run2', -x.run2);
          add(x.m, 'whole', x.whole * (P.dPrice - P.dCost));
          add(x.m, 'pre', x.pre * (1 - P.ing));
          add(x.m, 'coffee', x.coffee * (1 - P.coffeeCost));
        }
        each('run1', -P.fixed1);
        if (has('bakehouse')) add(1, 'bakeset', -P.bakeSet);
        if (has('preorder')) add(1, 'preset', -P.preSet);
        if (has('close')) { add(1, 'leaseend', -P.leaseEnd); add(1, 'notice', -P.notice); }
        if (has('move')) each('fit', -P.fit / 2, 1, 2);
        if (has('ads')) each('ads', -P.ads);
        if (has('coffee')) add(1, 'coffeeset', -P.coffeeSet);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Wednesday: Marigold Lane (two dresses in five come back) ---------------- */
  const WED = (() => {
    /* 1,000 dresses ordered a month at 48 (after VAT). Each costs 18 to buy in and 3.40 to pack and post. 42% come back:
       each return costs 5.80 for the free label, checking and steaming, and 15% of returned dresses can't be sold again.
       Refunds go out the month after the order. Resold dresses cut the next month's buying. Fixed costs 13,500 a month. */
    const P = { orders: 1000, price: 48, dress: 18, post: 3.4, back: 5.8, ret: 0.42, spoil: 0.15, fixed: 13500,
      guideSet: 6000, guideOrd: 0.96, guideRet: 0.64, fee: 2.95, feeOrd: 0.9, feeOrdGuide: 0.95, feeRet: 0.88,
      ads: 3000, adOrd: 1.2, next: 2.2, nextOrd: 1.08, ban: 90, banRet: 85, banFee: 0.4, cheap: 4, cheapRet: 0.1, cheapSpoil: 0.2, cheapOrd: 0.92,
      refuseOrd: 0.75, refuseRet: 0.33, refuseCost: 1500, credit: 0.3, bonus: 1.1,
      haul: 500, haulRet: 0.85, haulSpoil: 0.25, haulFee: 120, haulFeeRet: 0.7, haulFrom: 3, haulTo: 5, temps: 1500 };
    /* one month's orders: n dresses go out, back of them come home, lost can't be sold again */
    const batch = (c, m) => {
      const { has, cb } = c, g = has('guide') && m >= 2;
      if (m === 0) return { n: P.orders, back: r(P.orders * P.ret), lost: r(P.orders * P.ret * P.spoil), fee: 0 };
      let n = P.orders * (g ? P.guideOrd : 1) * (has('fee') ? (g ? P.feeOrdGuide : P.feeOrd) : 1) * (has('ads') ? P.adOrd : 1) * (has('nextday') ? P.nextOrd : 1) * (has('refuse') ? P.refuseOrd : 1) * (has('cheaper') && m >= 3 ? P.cheapOrd : 1);
      let ret = has('refuse') ? P.refuseRet : P.ret;
      if (has('cheaper')) ret += P.cheapRet;
      ret *= (g ? P.guideRet : 1) * (has('fee') ? P.feeRet : 1);
      let back = n * ret, lost = back * (has('cheaper') ? P.cheapSpoil : P.spoil);
      if (has('ban')) { const k = has('fee') ? P.banFee : 1; n -= P.ban * k; back -= P.banRet * k; lost -= P.banRet * k * P.spoil; }
      if (cb(1) && m >= P.haulFrom && m <= P.haulTo) {
        const hn = has('fee') ? P.haulFee : P.haul, hr = has('fee') ? P.haulFeeRet : P.haulRet;
        n += hn; back += hn * hr; lost += hn * hr * P.haulSpoil;
      }
      return { n: r(n), back: r(back), lost: r(lost), fee: has('fee') ? P.fee : 0 };
    };
    const model = c => {
      const M = [batch(c, 0)];
      for (let m = 1; m <= 6; m++) M.push(Object.assign({ m }, batch(c, m)));
      return M;
    };
    const dress = c => P.dress - (c.has('cheaper') ? P.cheap : 0);
    return {
      id: 'wed7', start: 5000, limit: -15000, headroom: 7000, floor: 'none', best: ['guide', 'fee'], calc: P, model,
      diag: [{ id: 'dear', pts: 0 }, { id: 'post', pts: 10 }, { id: 'ads', pts: 0 }, { id: 'returns', pts: 20 }],
      moves: [
        { id: 'nextday' },
        { id: 'fee' },
        { id: 'ads' },
        { id: 'ban', people: 2 },
        { id: 'guide' },
        { id: 'refuse', people: 10 },
        { id: 'credit' },
        { id: 'cheaper' }
      ],
      clashes: [['fee', 'refuse'], ['refuse', 'credit']],
      cb: [{ month: 3 }],
      labels: {
        sales: 'Dresses ordered', refunds: 'Refunds for dresses sent back', stock: 'Buying dresses', post: 'Packing and posting', back: 'Return labels, checking and steaming',
        feein: 'Return fees', fixed: 'Wages, website, adverts and rent', guide: 'Measuring and filming every dress', ads: 'Extra adverts', next: 'Free next-day delivery',
        disputes: 'Card disputes and complaints', temps: 'Extra packers for the video orders', creditused: 'Orders paid for with store credit'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) {
          const y = M[x.m - 1], cr = has('credit') ? P.credit : 0;
          add(x.m, 'sales', x.n * P.price);
          add(x.m, 'refunds', -y.back * P.price * (1 - cr));
          if (cr && x.m >= 2) add(x.m, 'creditused', -M[x.m - 2].back * cr * P.price * P.bonus);
          add(x.m, 'stock', -Math.max(0, x.n - (y.back - y.lost)) * dress(c));
          add(x.m, 'post', -x.n * P.post);
          add(x.m, 'back', -y.back * P.back);
          add(x.m, 'feein', y.back * y.fee);
          if (has('nextday')) add(x.m, 'next', -x.n * P.next);
          if (c.cb(1) && !has('fee') && x.m >= P.haulFrom && x.m <= P.haulTo) add(x.m, 'temps', -P.temps);
        }
        each('fixed', -P.fixed);
        if (has('guide')) add(1, 'guide', -P.guideSet);
        if (has('ads')) each('ads', -P.ads);
        if (has('refuse')) each('disputes', -P.refuseCost, 2, 6);
      },
      /* profit counts only the dresses that stay sold, whenever the refunds go out */
      profit(c) {
        const { has } = c;
        let p = 0;
        for (const x of model(c).slice(1)) p += (x.n - x.back) * P.price - (x.n - x.back + x.lost) * dress(c) - x.n * (P.post + (has('nextday') ? P.next : 0)) - x.back * (P.back - x.fee) - P.fixed
          - (has('credit') ? x.back * P.credit * P.price * (P.bonus - 1) : 0);
        if (has('guide')) p -= P.guideSet;
        if (has('ads')) p -= 6 * P.ads;
        if (has('refuse')) p -= 5 * P.refuseCost;
        if (c.cb(1) && !has('fee')) p -= (P.haulTo - P.haulFrom + 1) * P.temps;
        return r(p);
      }
    };
  })();

  /* ---------------- Thursday: Clearpane Windows (reps paid to get a signature, not a customer) ---------------- */
  const THU = (() => {
    /* Five sales reps sign up 45 homes a month at about 3,600 each and earn 10% the week each order is signed. A third cancel in the 14 days
       Clearpane allows. Orders are fitted the month after: windows and fitting cost 2,200. A survey visit costs 90 an order.
       Three cancelled orders a month have already been cut to size: 1,300 of scrap each. Rent, vans, office and adverts 24,500 a month. */
    const P = { price: 3600, cost: 2200, signed: 45, cancel: 1 / 3, reps: 5, comm: 0.1, survey: 90, scrap: 1300, scraps: 3, fixed: 24500,
      salary: 2300, bonus: 120, callCost: 1000, online: 9000, crew: 5500, off: 500, fee: 300, bigger: 0.15,
      lend: 12, lendMax: 0.2 };
    const book = (c, m) => {                              /* the orders signed in month m, and how many of them stick */
      const { has, cb } = c;
      let n = P.signed, cancel = P.cancel, scraps = P.scraps;
      if (m === 0) return { n, lost: 15, stick: 30, scraps, strict: false };
      if (has('salary')) { n = m === 1 ? 36 : 38; cancel = m === 1 ? 0.2 : 0.1; scraps = 1; }
      if (has('bigger')) { n = 54; cancel = 0.43; scraps = 4; }
      if (has('discount')) { n += 7; cancel += 0.05; }
      if (has('clawback')) { n = m === 1 ? 45 : 29; cancel = m === 1 ? 0.3 : 0.24; scraps = 2; }
      if (has('calls')) { cancel -= has('salary') ? 0.04 : 0.03; scraps = 0; }
      if (has('charge')) { n -= m >= 2 ? 5 : 0; cancel -= 0.05; }
      const strict = cancel > P.lendMax;                  /* too many cancel for Homelend, so from month 3 the customers who needed its loans can't buy */
      if (cb(1) && m >= 3 && strict) n -= r(n * P.lend / P.signed);
      const lost = r(n * cancel);
      return { n, lost, stick: n - lost, scraps, strict };
    };
    const model = c => {
      const { has } = c, M = [book(c, 0)];
      for (let m = 1; m <= 6; m++) M.push(Object.assign({ m }, book(c, m), { web: has('online') && m >= 3 ? [0, 0, 0, 2, 3, 4, 4][m] : 0 }));
      return M;
    };
    return {
      id: 'thu7', start: 14000, limit: -30000, headroom: 38000, floor: 'none', best: ['salary', 'calls'], calc: P, model,
      diag: [{ id: 'demand', pts: 0 }, { id: 'scheme', pts: 20 }, { id: 'cancel', pts: 10 }, { id: 'fitters', pts: 0 }],
      moves: [
        { id: 'bigger' },
        { id: 'calls' },
        { id: 'discount' },
        { id: 'charge', people: 8 },
        { id: 'online' },
        { id: 'crew' },
        { id: 'salary' },
        { id: 'clawback', people: 6 }
      ],
      clashes: [['salary', 'bigger'], ['salary', 'clawback'], ['bigger', 'clawback']],
      cb: [{ month: 3 }],
      labels: {
        fitted: 'Jobs fitted and paid for', jobcost: 'Windows and fitting', comm: 'Commission to the sales reps', salary: 'Salaries for the sales reps', bonus: 'Bonus for each job fitted',
        survey: 'Survey visits', scrap: 'Windows cut for customers who cancelled', fixed: 'Rent, vans, office and adverts', calls: 'Someone to ring every customer', online: 'Building online quotes',
        crew: 'A third fitting crew', charge: 'Cancellation charges', refund: 'Cancellation charges handed back'
      },
      cash(c) {
        const { has, cb, add, each } = c, M = model(c);
        const price = P.price - (has('discount') ? P.off : 0);
        for (const x of M.slice(1)) {
          const y = M[x.m - 1], jobs = y.stick, web = x.web;
          add(x.m, 'fitted', jobs * (y.m ? price : P.price) + web * P.price);
          add(x.m, 'jobcost', -(jobs + web) * P.cost);
          if (has('salary')) { add(x.m, 'salary', -P.reps * P.salary); add(x.m, 'bonus', -jobs * P.bonus); }
          else add(x.m, 'comm', -(has('clawback') ? x.stick : x.n) * price * (has('bigger') ? P.bigger : P.comm));
          add(x.m, 'survey', -(has('calls') ? x.stick : x.n) * P.survey);
          add(x.m, 'scrap', -x.scraps * P.scrap);
          if (has('charge')) { if (x.m <= 3) add(x.m, 'charge', x.lost * P.fee); }
        }
        if (has('charge')) add(4, 'refund', -M.slice(1, 4).reduce((a, x) => a + x.lost * P.fee, 0));
        each('fixed', -P.fixed);
        if (has('calls')) each('calls', -P.callCost);
        if (has('online')) add(1, 'online', -P.online);
        if (has('crew')) each('crew', -P.crew);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Friday: Glenbrora Shortbread (a new tax at the US border) ---------------- */
  const FRI = (() => {
    /* 9,000 tins a month went to a US importer at 6.00, costing 3.80 to bake and pack. UK shops and the visitor centre add 26,000 a month of contribution.
       Fixed costs are 42,000 a month. A new 20% US tariff makes each tin 20% dearer there, and American shoppers are price sensitive (PED -2).
       In month 3 the pound jumps 10% against the dollar, which makes every tin another 10% dearer. */
    const P = { tins: 9000, price: 6, cost: 3.8, uk: 26000, fixed: 42000, tariff: 0.2, pound: 0.1, ped: -2,
      cut: 0.15, giftSet: 9000, giftPrice: 12, giftCost: 5.8, gift: [0, 0, 0, 1000, 1500, 2000, 2200], giftPed: -0.4,
      newSet: 7000, fresh: [0, 0, 0, 1000, 2000, 3000, 3500], usSet: 12000, usTins: 6000, usRoyalty: 0.9,
      rate: 600, half: 0.5, shift: 5000, redund: 10000, butter: 0.5, butterLoss: 0.25, ukTins: 14000, ads: 6000, adLift: 0.12 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const strong = cb(1) && m >= 3 ? P.pound * (has('fixrate') ? P.half : 1) : 0;
        const price = P.price * (has('absorb') ? 1 - P.cut : 1);
        const dearer = price * (1 + P.tariff) * (1 + strong) / P.price - 1;    /* how much more each tin costs in the US than before the tax */
        let us = P.tins * (1 + P.ped * dearer), cost = P.cost, uk = P.uk, royalty = 0;
        if (has('cheaper') && m >= 2) { const kept = 1 - P.butterLoss; cost -= P.butter; us *= kept; uk = (P.uk + P.ukTins * P.butter) * kept; }
        if (has('ads')) us *= 1 + P.adLift;
        if (has('usbakery') && m >= 3) { us = 0; royalty = P.usTins * P.usRoyalty; }
        const gift = has('gift') ? r(P.gift[m] * (1 + P.giftPed * strong)) : 0, fresh = has('fresh') ? P.fresh[m] : 0;
        M.push({ m, us: r(us), price, cost, uk, royalty, gift, fresh, dearer });
      }
      return M;
    };
    return {
      id: 'fri7', start: 8000, limit: -25000, headroom: 8000, floor: 'none', best: ['gift', 'fresh'], calc: P, model,
      diag: [{ id: 'taste', pts: 0 }, { id: 'costs', pts: 0 }, { id: 'oneland', pts: 10 }, { id: 'tariff', pts: 20 }],
      moves: [
        { id: 'cheaper' },
        { id: 'absorb' },
        { id: 'cutshift', people: 8 },
        { id: 'fresh' },
        { id: 'fixrate' },
        { id: 'usbakery' },
        { id: 'gift' },
        { id: 'ads' }
      ],
      clashes: [['usbakery', 'absorb'], ['cutshift', 'fresh'], ['cheaper', 'gift']],
      cb: [{ month: 3 }],
      labels: {
        us: 'Tins sold to the US, less costs', uk: 'UK shops and visitor centre, less costs', fixed: 'Wages, ovens, rent and bills', royalty: 'Royalty from the US bakery',
        giftset: 'Tin design and first gift tins', gift: 'Gift tins for the US, less costs', freshset: 'Trade fairs and new labels', fresh: 'Tins for Canada and Japan, less costs',
        usset: 'Setting up the US bakery deal', rate: 'Bank’s charge for fixing the rate', redund: 'Redundancy pay for the evening shift', shift: 'Evening shift wages saved', ads: 'Adverts in US food magazines'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) {
          add(x.m, 'us', x.us * (x.price - x.cost));
          add(x.m, 'uk', x.uk);
          add(x.m, 'royalty', x.royalty);
          add(x.m, 'gift', x.gift * (P.giftPrice - P.giftCost));
          add(x.m, 'fresh', x.fresh * (P.price - x.cost));
        }
        each('fixed', -P.fixed);
        if (has('gift')) add(1, 'giftset', -P.giftSet);
        if (has('fresh')) add(1, 'freshset', -P.newSet);
        if (has('usbakery')) add(1, 'usset', -P.usSet);
        if (has('fixrate')) each('rate', -P.rate);
        if (has('cutshift')) { add(1, 'redund', -P.redund); each('shift', P.shift, 2, 6); }
        if (has('ads')) add(1, 'ads', -P.ads);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Saturday: Saltwood Grill (the VAT money has been spent) ---------------- */
  const SAT = (() => {
    /* 90,000 a month goes through the tills, and 15,000 of it is VAT. It claims back about 2,500 on what it buys, so it owes HMRC 12,500 a month,
       paid every three months: 37,500 in month 1 and again in month 4. Everything else it pays out comes to 75,500 a month,
       so 14,500 a month looks spare, but only 2,000 of that is its own. The owners take 6,000 a month. */
    const P = { till: 90000, vat: 12500, bill: 37500, food: 22000, wages: 31000, rest: 22500, own: 2000, div: 6000,
      ttpLong: 12, ttpShort: 6, rate: 0.08, mistake: 9000, penalty: 1500, months: [1, 4],
      advIn: 35000, advBack: 7600, late: 0.06, lateM: 3, tips: 4000, tipsBack: 3,
      raise: 0.08, ped: -1.1, days: { till: 9000, saved: 8000 }, terrace: 9000, terr: 2200 };
    P.look = P.till - P.food - P.wages - P.rest;                                  /* what seems to be spare each month */
    P.long = r(P.bill / P.ttpLong * (1 + P.rate / 2));                             /* one month of a 12-month plan, with interest */
    P.short = r(P.bill / P.ttpShort * (1 + P.rate / 4));
    /* dearer menu: volume falls with PED -1.1, food falls with it, and a sixth of any extra takings is VAT */
    P.menu = (() => { const vol = 1 + P.ped * P.raise, till = P.till * (1 + P.raise) * vol; return { till: r(till), cash: r(till - P.till + P.food * (1 - vol)), vat: r((till - P.till) / 6) }; })();
    /* extra VAT each month from what a move adds to or takes off the takings */
    const vatShift = c => (c.has('prices') ? P.menu.vat : 0) - (c.has('close') ? r(P.days.till / 6) : 0);
    return {
      id: 'sat7', start: 14000, limit: -20000, headroom: 38000, floor: 'none', best: ['ttp', 'nodiv'], calc: P,
      diag: [{ id: 'quiet', pts: 0 }, { id: 'taxman', pts: 20 }, { id: 'costs', pts: 0 }, { id: 'owners', pts: 10 }],
      moves: [
        { id: 'advance' },
        { id: 'prices' },
        { id: 'ttp' },
        { id: 'tips', people: 10 },
        { id: 'close', people: 3 },
        { id: 'late' },
        { id: 'terrace' },
        { id: 'nodiv' }
      ],
      clashes: [['ttp', 'late']],
      cb: [{ month: 3 }],
      labels: {
        till: 'Takings, including VAT', food: 'Food and drink', wages: 'Wages', rest: 'Rent, energy and the terrace loan', vat: 'VAT bill for the last three months', plan: 'VAT payment plan', late: 'VAT bill paid late, with penalties',
        div: 'Dividends to the owners', extra: 'VAT claimed by mistake, and a penalty', extraplan: 'The mistake, added to the plan', advin: 'Cash advance arrives', advback: 'Cash advance taken from card sales',
        tips: 'Tips kept by the restaurant', tipsback: 'Tips paid back to staff', menu: 'Dearer menu: takings, less food', close: 'Closed Mondays and Tuesdays: costs saved, less sales', terrace: 'Heaters and awnings', terr: 'Winter terrace sales, less costs'
      },
      cash(c) {
        const { has, cb, add, each } = c;
        each('till', P.till);
        each('food', -P.food);
        each('wages', -P.wages);
        each('rest', -P.rest);
        if (!has('nodiv')) each('div', -P.div);
        if (has('ttp')) each('plan', -(has('nodiv') ? P.long : P.short));
        else if (has('late')) add(P.lateM, 'late', -P.bill * (1 + P.late));
        else add(1, 'vat', -P.bill);
        add(4, 'vat', -(P.bill + 3 * vatShift(c)));
        if (cb(1)) {
          if (has('ttp')) { const left = has('nodiv') ? P.ttpLong - 2 : P.ttpShort - 2; each('extraplan', -P.mistake / left, 3, 6); }
          else add(3, 'extra', -(P.mistake + P.penalty * (has('late') ? 2 : 1)));
        }
        if (has('advance')) { add(1, 'advin', P.advIn); each('advback', -P.advBack); }
        if (has('tips')) { each('tips', P.tips, 1, 3); add(4, 'tipsback', -3 * P.tips); }
        if (has('prices')) each('menu', P.menu.cash);
        if (has('close')) each('close', P.days.saved - P.days.till);
        if (has('terrace')) { add(1, 'terrace', -P.terrace); each('terr', P.terr, 2, 6); }
      },
      /* what the restaurant keeps for itself: takings less VAT, costs, interest, penalties and dividends (retained profit) */
      profit(c) {
        const { has, cb } = c;
        let p = 6 * (P.look - P.vat);
        if (!has('nodiv')) p -= 6 * P.div;
        if (has('ttp')) p -= has('nodiv') ? 6 * P.long - P.bill / 2 : 6 * P.short - P.bill;
        if (has('late')) p -= P.bill * P.late;
        if (cb(1)) p -= P.mistake + (has('ttp') ? 0 : P.penalty * (has('late') ? 2 : 1));
        if (has('advance')) p -= 6 * P.advBack - P.advIn;
        if (has('prices')) p += 6 * (P.menu.cash - P.menu.vat);
        if (has('close')) p += 6 * (P.days.saved - P.days.till + P.days.till / 6);
        if (has('terrace')) p += 5 * P.terr * 0.85 - P.terrace;
        return r(p);
      }
    };
  })();

  /* ---------------- Sunday: Pawsworth Vets (big case: two practices that merged but never joined up) ---------------- */
  const SUN = (() => {
    /* Elmbank Vets and Harbour Pets merged a year ago. Between them, fees and medicines less wages, rent and bills bring in 9,000 a month.
       Running two of everything costs 8,500 a month: two booking systems (1,900), two sets of night cover (3,600) and buying medicines separately (3,000).
       Missed appointments and lost records cost 2,500 a month, and 700 more each month. The merger loan takes 6,000 a month. */
    const P = { trade: 9000, systems: 1900, nights: 3600, buying: 3000, mix: 2500, mixUp: 700, loan: 6000,
      sysSet: 11000, sysRun: 900, buyBoth: 500, mixOne: 500, team: 1800, nightsBoth: 1200, mixTeam: 500,
      club: 16, clubCost: 9.5, clubSet: 2500, members: [0, 0, 250, 450, 650, 800, 900],
      meds: 4500, medsClub: 2000, locum: 7500, ops: 3000, nurse: 8800, redund: 8000, nurseFees: 5000, nurseMix: 1000,
      brand: 22000, brandGain: 800, fees: 2200, feesAfter: 400, third: 30000, thirdRun: 3000, nightClinic: 1000, nightFees: 2200,
      interest: 1500, refiFee: 3000, refi: 4500, refiCost: 1500, legal: 12000, sale: 40000, saleM: 5, saleTrade: 5000, saleLoan: 3000 };
    const leavers = c => (!c.cb(2) || c.has('oneteam') ? 0 : c.has('nights') ? 0.5 : 1);
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const joined = has('onesystem') && m >= 3, sold = has('sell') && m >= P.saleM;
        const x = { m, trade: P.trade, systems: joined ? P.sysRun : P.systems, buying: joined ? P.buyBoth : P.buying, nights: P.nights, mix: P.mix + P.mixUp * (m - 1), loan: P.loan, meds: 0, club: 0, locum: 0, ops: 0 };
        if (has('oneteam') && m >= 2) { x.nights = P.nightsBoth; x.mix -= P.mixTeam; }
        if (has('nights')) { x.nights = P.nightClinic; x.trade -= P.nightFees; }
        if (has('cutnurses') && m >= 2) x.mix += P.nurseMix;
        if (joined) x.mix = P.mixOne;
        if (cb(1) && m >= 2) x.meds = has('club') ? P.medsClub : P.meds;
        if (has('club')) x.club = P.members[m] * (P.club - P.clubCost);
        if (cb(2) && m >= 4) { x.locum = P.locum * leavers(c); x.ops = P.ops * leavers(c); }
        if (has('refinance')) x.loan = P.refi;
        if (sold) { x.trade -= P.saleTrade; x.systems = P.sysRun; x.buying = 0; x.nights = P.nights / 2; x.mix = 0; x.loan = has('refinance') ? P.refi / 2 : P.saleLoan; x.locum = 0; x.ops = 0; x.meds /= 2; }
        M.push(x);
      }
      return M;
    };
    return {
      id: 'sun7', start: 18000, limit: -40000, headroom: 25000, maxPicks: 3, floor: 'none', best: ['onesystem', 'oneteam', 'club'], calc: P, model,
      diag: [{ id: 'demand', pts: 0 }, { id: 'loan', pts: 10 }, { id: 'joined', pts: 20 }, { id: 'pay', pts: 0 }],
      moves: [
        { id: 'rebrand' },
        { id: 'oneteam' },
        { id: 'third' },
        { id: 'fees', people: 2 },
        { id: 'onesystem' },
        { id: 'cutnurses', people: 8 },
        { id: 'refinance' },
        { id: 'club' },
        { id: 'nights', people: 3 },
        { id: 'sell', people: 8 }
      ],
      clashes: [['onesystem', 'sell'], ['oneteam', 'sell'], ['third', 'sell']],
      cb: [{ month: 2 }, { month: 4 }],
      labels: {
        trade: 'Fees and medicines, less wages, rent and bills', systems: 'Booking and records systems', buying: 'Extra cost of buying medicines separately', nights: 'Night cover', mix: 'Missed appointments and lost records',
        loan: 'Repayments on the merger loan', sysset: 'New system, moving records and training', team: 'Joint training and team days', clubset: 'Pet club set-up', club: 'Pet club fees, less treatments',
        meds: 'Owners buying medicines online', locum: 'Locum vets', ops: 'Operations turned away', redund: 'Redundancy pay for four nurses', nurse: 'Nurses’ wages saved', nursefees: 'Fewer appointments without the nurses',
        rebrand: 'New name, signs and uniforms', brandgain: 'New clients after the rebrand', fees: 'Dearer check-ups', third: 'Deposit on a third practice', thirdrun: 'Third practice: costs, less fees', refifee: 'Bank’s fee for the new loan',
        legal: 'Lawyers and valuers', sale: 'Harbour Pets sold, less half the loan paid off'
      },
      cash(c) {
        const { has, cb, add, each } = c, M = model(c);
        for (const x of M.slice(1)) {
          add(x.m, 'trade', x.trade);
          for (const k of ['systems', 'buying', 'nights', 'mix', 'loan', 'meds', 'locum', 'ops']) add(x.m, k, -x[k]);
          add(x.m, 'club', x.club);
          if (has('fees')) add(x.m, 'fees', cb(1) && x.m >= 2 ? P.feesAfter : P.fees);
        }
        if (has('onesystem')) add(1, 'sysset', -P.sysSet);
        if (has('oneteam')) each('team', -P.team);
        if (has('club')) add(1, 'clubset', -P.clubSet);
        if (has('cutnurses')) { add(1, 'redund', -P.redund); each('nurse', P.nurse, 2, 6); each('nursefees', -P.nurseFees, 2, 6); }
        if (has('rebrand')) { add(1, 'rebrand', -P.brand); each('brandgain', P.brandGain, 3, 6); }
        if (has('third')) { add(2, 'third', -P.third); each('thirdrun', -P.thirdRun, 3, 6); }
        if (has('refinance')) add(1, 'refifee', -P.refiFee);
        if (has('sell')) { add(1, 'legal', -P.legal); add(P.saleM, 'sale', P.sale); }
      },
      /* paying back a loan isn't a cost, but its interest is; the deposit on a third practice buys something; money from selling Harbour isn't profit */
      profit(c) { return sumLines(this, c, ['third', 'sale', 'loan']) - 6 * P.interest - (c.has('refinance') ? P.refiCost : 0); }
    };
  })();

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES7;
