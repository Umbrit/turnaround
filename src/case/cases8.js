/* Turnaround: the eighth week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js: each case has its numbers and cash() for the engine; the words live in words8.js,
   which reads calc, model() and the other helpers here, so the text always matches the sums. */
const CASES8 = (() => {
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

  /* ---------------- Monday: Barleymow Tavern (stock that never reaches the till) ---------------- */
  const MON = (() => {
    /* A pub that takes 44,000 a month after VAT (drinks 31,000, food 13,000). Those sales should use 15,500 of stock (10,700 of it drink). It buys 19,500: 4,000 of drink goes missing.
       Wages 16,000; rent, energy and bills 10,500. It loses 2,000 a month, and would make 2,000 if nothing vanished. */
    const P = { sales: 44000, drinks: 31000, used: 15500, drinkStock: 10700, gone: 4000, wages: 16000, run: 10500, rise: 0.08,
      count: 475, countLeft: 0.45, logSet: 900, logRun: 80, logLeft: 0.6, bothLeft: 0.1, cam: 3600, camLeft: 0.7,
      quiz: 1800, quizStock: 630, quizCost: 600, happy: 2200, happyStock: 2300, happyGone: 1.1, up: 0.058, ped: -1.1,
      beerSales: 0.94, beerCost: 0.93, claim: 7500, cover: 600 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let sales = P.sales, drink = P.drinkStock, food = P.used - P.drinkStock, gone = P.gone;
        gone *= has('count') && has('logins') ? P.bothLeft : has('count') ? P.countLeft : has('logins') ? P.logLeft : 1;
        if (has('cctv')) gone *= P.camLeft;
        if (has('quiz')) { sales += P.quiz; drink += P.quizStock; }
        if (has('happy')) { sales += P.happy; drink += P.happyStock; gone *= P.happyGone; }
        if (has('prices')) { const vol = 1 + P.ped * P.up; sales += P.drinks * ((1 + P.up) * vol - 1); drink += P.drinkStock * (vol - 1); }
        if (has('beer')) { sales *= P.beerSales; drink *= P.beerSales; food *= P.beerSales; }
        /* what the drink costs: the brewery's prices go up in month 3, unless you've switched to one with fixed prices */
        const price = has('beer') ? P.beerCost : cb(1) && m >= 3 ? 1 + P.rise : 1;
        M.push({ m, sales, gone, price, extra: (drink + gone) * (price - 1), stock: food + (drink + gone) * price });
      }
      return M;
    };
    return {
      id: 'mon8', start: 3500, limit: -8000, headroom: 11000, floor: 'none', best: ['count', 'logins'], calc: P, model,
      diag: [{ id: 'quiet', pts: 0 }, { id: 'vanish', pts: 20 }, { id: 'dear', pts: 10 }, { id: 'staff', pts: 0 }],
      moves: [
        { id: 'happy' },
        { id: 'cctv', people: 4 },
        { id: 'count' },
        { id: 'beer' },
        { id: 'sack', people: 10 },
        { id: 'quiz' },
        { id: 'logins' },
        { id: 'prices' }
      ],
      clashes: [['happy', 'prices']],
      cb: [{ month: 3 }],
      labels: {
        sales: 'Food and drink sales', stock: 'Food and drink bought in', wages: 'Wages', run: 'Rent, energy and bills', count: 'Weekly stock counts', logset: 'New tills and staff cards', logrun: 'Till software',
        cam: 'Cameras over the bar and cellar', quiz: 'Quiz host, prizes and extra bar staff', claim: 'Unfair dismissal claim', cover: 'Covering for the bar manager'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'sales', x.sales); add(x.m, 'stock', -x.stock); }
        each('wages', -P.wages);
        each('run', -P.run);
        if (has('count')) each('count', -P.count);
        if (has('logins')) { add(1, 'logset', -P.logSet); each('logrun', -P.logRun); }
        if (has('cctv')) add(1, 'cam', -P.cam);
        if (has('quiz')) each('quiz', -P.quizCost);
        if (has('sack')) { each('cover', -P.cover); add(4, 'claim', -P.claim); }
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Tuesday: Thimblewick Fabrics (tram works outside the door) ---------------- */
  const TUE = (() => {
    /* Fabric, thread and patterns: 24,000 a month before the works, 13,000 since. 45p in every pound goes on stock.
       Wages 5,600, rent 2,800, business rates 900, other bills 1,100: 10,400 a month.
       The council says the works end in month 3. The curveball: they don't, and the pavement shuts too. */
    const P = { before: 24000, now: 13000, margin: 0.55, fixed: 10400, back: [0, 0, 0, 0, 19000, 22500, 24000], shut: 9000,
      stall: [0, 4000, 5500, 6500, 6500, 6500, 6500], stallRent: 900, stallSet: 1200, fee: 800, pct: 0.6, cap: 17000,
      sale: 3500, saleAfter: 1200, wages: 5000, bills: 700, redund: 3800, reopen: 2000, reopenAt: 0.6,
      webSet: 4000, web: [0, 0, 600, 1200, 1900, 2500, 3000], webMargin: 0.4, signs: 500, signSales: 900, signShut: 500, classSet: 1500, classes: 900, classShut: 400, court: 3000 };
    const model = c => {
      const { has, cb } = c, M = [{ lost: 0 }];
      let paid = 0;
      for (let m = 1; m <= 6; m++) {
        const shut = cb(1) && m >= 3, works = m <= 3 || shut;
        let shop = shut ? P.shut : works ? P.now : P.back[m];
        const lost = works ? P.before - shop : 0;
        if (has('signs') && works) shop += shut ? P.signShut : P.signSales;
        if (has('sale') && (m === 2 || m === 3)) shop -= P.saleAfter;
        const closed = has('close') && m >= 2 && works;
        if (closed) shop = 0;
        else if (has('close') && m >= 2) shop *= P.reopenAt;
        let claim = 0;
        if (has('claim') && m >= 3) { claim = Math.min(P.cap - paid, r(M[m - 2].lost * P.margin * P.pct)); paid += claim; }
        M.push({ m, shop, lost, works, shut, closed, claim, stall: has('stall') ? P.stall[m] : 0, web: has('online') ? P.web[m] : 0, classes: has('classes') && !closed ? (shut ? P.classShut : P.classes) : 0 });
      }
      return M;
    };
    return {
      id: 'tue8', start: 5000, limit: -10000, headroom: 9000, floor: 'none', best: ['stall', 'claim'], calc: P, model,
      diag: [{ id: 'sew', pts: 0 }, { id: 'rent', pts: 0 }, { id: 'place', pts: 10 }, { id: 'works', pts: 20 }],
      moves: [
        { id: 'sale' },
        { id: 'claim' },
        { id: 'close', people: 8 },
        { id: 'court' },
        { id: 'classes' },
        { id: 'stall' },
        { id: 'online' },
        { id: 'signs' }
      ],
      clashes: [['close', 'stall'], ['close', 'sale'], ['close', 'signs'], ['close', 'classes']],
      cb: [{ month: 3 }],
      labels: {
        shop: 'Shop sales, less fabric and thread', fixed: 'Wages, rent, rates and bills', stall: 'Market stall sales, less stock', stallrent: 'Rent for the market stall', stallset: 'Shelves, sign and card machine', fee: 'Accountant’s fee for the claim', claim: 'Paid by the tram works fund',
        sale: 'Old stock sold at half price', saved: 'Wages and bills saved while shut', redund: 'Redundancy pay', reopen: 'Reopening the shop', webset: 'Building the online shop', web: 'Online sales, less stock and postage', signs: 'Banners, boards and flyers', classset: 'Sewing machines and tables', classes: 'Sewing classes, less the teacher', court: 'Solicitor’s bills'
      },
      cash(c) {
        const { has, add, each } = c, M = model(c);
        for (const x of M.slice(1)) {
          add(x.m, 'shop', x.shop * P.margin);
          add(x.m, 'stall', x.stall * P.margin);
          add(x.m, 'claim', x.claim);
          add(x.m, 'web', x.web * P.webMargin);
          add(x.m, 'classes', x.classes);
          if (x.closed) add(x.m, 'saved', P.wages + P.bills);
          if (has('close') && x.m > 1 && !x.closed && M[x.m - 1].closed) add(x.m, 'reopen', -P.reopen);
        }
        each('fixed', -P.fixed);
        if (has('stall')) { add(1, 'stallset', -P.stallSet); each('stallrent', -P.stallRent); }
        if (has('claim')) add(1, 'fee', -P.fee);
        if (has('sale')) add(1, 'sale', P.sale);
        if (has('close')) add(1, 'redund', -P.redund);
        if (has('online')) add(1, 'webset', -P.webSet);
        if (has('signs')) add(1, 'signs', -P.signs);
        if (has('classes')) add(1, 'classset', -P.classSet);
        if (has('court')) each('court', -P.court, 1, 2);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Wednesday: Whiskerbox (customers cost more to win than they bring in) ---------------- */
  const WED = (() => {
    /* A box of cat toys and treats: 15.80 a month after VAT, 8.40 to fill, pack and post, so 7.40 is left. 920 subscribers.
       Each month 240 join and 26% leave. Winning each one costs 26.67 of adverts and 7.90 for the half-price first box: 34.57.
       The average customer stays 1 / 0.26 = 3.8 months and brings in 28.46. Wages, storage and website cost 3,000 a month. */
    const P = { price: 15.8, box: 8.4, subs: 920, join: 240, churn: 0.26, ads: 6400, half: 7.9, fixed: 3000, adUp: 0.4,
      trimAds: 2400, trimJoin: 130, keepSet: 1500, keepChurn: 0.12, keepSkip: 0.05, keepBox: 0.2, dblAds: 12800, dblJoin: 400,
      freeJoin: 1.3, freeChurn: 0.33, trapChurn: 0.19, trapLater: 0.24, trapJoin: 0.8, trapCost: 900, toys: 1.6, toyChurn: 0.33,
      up: 2.5, upChurn: 0.34, upJoin: 0.85, shopSet: 2500, shop: [0, 0, 150, 250, 350, 400, 450], shopMargin: 2.8 };
    const model = c => {
      const { has, cb } = c, M = [{ subs: P.subs }];
      for (let m = 1; m <= 6; m++) {
        let join = has('trim') ? P.trimJoin : has('double') ? P.dblJoin : P.join, ads = has('trim') ? P.trimAds : has('double') ? P.dblAds : P.ads, churn = P.churn;
        if (cb(1) && m >= 3) ads *= 1 + P.adUp;
        if (has('free')) { join *= P.freeJoin; churn = P.freeChurn; }
        if (has('cheaper')) churn = Math.max(churn, P.toyChurn);
        if (has('price')) { churn = Math.max(churn, P.upChurn); join *= P.upJoin; }
        if (has('trap')) { churn -= P.churn - (m <= 3 ? P.trapChurn : P.trapLater); if (m >= 3) join *= P.trapJoin; }
        if (has('keep')) churn *= P.keepChurn / P.churn;
        join = r(join);
        const subs = r(M[m - 1].subs * (1 - churn) + join);
        M.push({ m, subs, join, churn, ads, boxes: r(subs * (has('keep') ? 1 - P.keepSkip : 1)), first: has('trim') ? 0 : has('free') ? P.price : P.half, shop: has('shops') ? P.shop[m] : 0 });
      }
      return M;
    };
    return {
      id: 'wed8', start: 10000, limit: -15000, headroom: 24000, floor: 'none', best: ['trim', 'keep'], calc: P, model,
      diag: [{ id: 'winning', pts: 20 }, { id: 'bored', pts: 0 }, { id: 'leaving', pts: 10 }, { id: 'post', pts: 0 }],
      moves: [
        { id: 'free' },
        { id: 'double' },
        { id: 'keep' },
        { id: 'trap', people: 8 },
        { id: 'cheaper' },
        { id: 'trim' },
        { id: 'price' },
        { id: 'shops' }
      ],
      clashes: [['double', 'trim'], ['free', 'trim']],
      cb: [{ month: 3 }],
      labels: {
        boxes: 'Boxes sold', fill: 'Toys, treats, packing and postage', first: 'Money off first boxes', ads: 'Online adverts', fixed: 'Wages, storage and website', keepset: 'Changing the website', trap: 'Complaints and refunds',
        shopset: 'Stands and samples for pet shops', shop: 'Boxes sold to pet shops, less costs'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) {
          add(x.m, 'boxes', x.boxes * (P.price + (has('price') ? P.up : 0)));
          add(x.m, 'fill', -x.boxes * (P.box - (has('cheaper') ? P.toys : 0) + (has('keep') ? P.keepBox : 0)));
          add(x.m, 'first', -x.join * x.first);
          add(x.m, 'ads', -x.ads);
          add(x.m, 'shop', x.shop * P.shopMargin);
          if (has('trap') && x.m >= 3) add(x.m, 'trap', -P.trapCost);
        }
        each('fixed', -P.fixed);
        if (has('keep')) add(1, 'keepset', -P.keepSet);
        if (has('shops')) add(1, 'shopset', -P.shopSet);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Thursday: Hartshill Tiles (a strike vote after two years without a pay rise) ---------------- */
  const THU = (() => {
    /* A tile factory: 232,000 of tiles a month; clay, glaze and gas 84,000; 40 factory staff 110,000; everything else 33,000. That should leave 5,000 a month.
       Since the pay row began nobody works overtime, so late orders cost 3,500 a month, and 500 more each month.
       The curveball: a strike in month 3. Two weeks of it stops half a month's tiles (116,000), saves 42,000 of clay and gas and 55,000 of wages, and costs 19,000.
       Customers it lets down go elsewhere, and it has to settle at 6% in the end. */
    const P = { sales: 232000, mats: 84000, wages: 110000, other: 33000, staff: 40, late: 3500, lateUp: 500, weeks: 2, lostPer: 3000, settle: 0.06,
      refuseWeeks: 3, talkWeeks: 1, dealWeeks: 1, bonusCut: 0.5, agencyMore: 0.5, talks: 700, talkLate: 1000, deal: 0.05, flex: 4200, bonus: 400,
      agency: 5000, pile: 8000, pileCut: 0.35, pileBack: 6000, up: 0.04, ped: -1.6, share: 1500 };
    /* weeks on strike in month 3 */
    const strike = c => {
      const { has, cb } = c;
      if (!cb(1) || (has('deal') && has('talks'))) return 0;
      let w = has('refuse') ? P.refuseWeeks : has('talks') ? P.talkWeeks : has('deal') ? P.dealWeeks : P.weeks;
      if (has('bonus')) w *= P.bonusCut;
      if (has('agency')) w += P.agencyMore;
      return w;
    };
    const model = c => {
      const { has, cb } = c, w = strike(c), M = [null];
      for (let m = 1; m <= 6; m++) {
        const out = m === 3 ? w / 4 : 0, settled = cb(1) && m >= 4 && !has('deal');
        let late = P.late + P.lateUp * (m - 1);
        if (has('talks') && m >= 2) late = has('deal') ? 0 : P.talkLate;
        else if (has('deal') && m >= 2) late = cb(1) && m >= 4 ? 0 : late / 2;
        if (settled) late = 0;
        M.push({ m, out, late, lost: m >= 4 ? w * P.lostPer : 0, rise: has('deal') ? P.deal * P.wages : settled ? P.settle * P.wages : 0, flex: has('deal') && has('talks') && m >= 3 ? P.flex : 0 });
      }
      return M;
    };
    return {
      id: 'thu8', start: 12000, limit: -25000, headroom: 30000, floor: 'none', best: ['deal', 'talks'], calc: P, model, strike,
      diag: [{ id: 'imports', pts: 0 }, { id: 'late', pts: 10 }, { id: 'ignored', pts: 20 }, { id: 'kilns', pts: 0 }],
      moves: [
        { id: 'refuse', people: 8 },
        { id: 'talks' },
        { id: 'agency', people: 10 },
        { id: 'stockpile' },
        { id: 'bonus' },
        { id: 'prices' },
        { id: 'share' },
        { id: 'deal' }
      ],
      clashes: [['refuse', 'talks'], ['refuse', 'deal'], ['refuse', 'bonus']],
      cb: [{ month: 3 }],
      labels: {
        base: 'Tiles sold, less clay, gas, wages and bills', late: 'Late orders while nobody works overtime', strike: 'Tiles not made during the strike', lost: 'Customers who bought elsewhere', rise: 'Pay rise', flex: 'Saved by the new shift pattern',
        talks: 'Monthly meetings in work time', bonus: 'One-off payment to every worker', agency: 'Deposit to the staffing agency', pile: 'Clay and gas for extra tiles', pileback: 'Extra tiles sold', prices: 'Dearer tiles', share: 'Setting up the profit share'
      },
      cash(c) {
        const { has, add, each } = c;
        const month = P.sales - P.mats - P.wages - P.other, vol = 1 + P.ped * P.up;
        for (const x of model(c).slice(1)) {
          add(x.m, 'base', month);
          add(x.m, 'late', -x.late);
          add(x.m, 'strike', -x.out * (P.sales - P.mats - P.wages) * (has('stockpile') ? 1 - P.pileCut : 1));
          add(x.m, 'lost', -x.lost * (has('stockpile') ? 1 - P.pileCut : 1));
          add(x.m, 'rise', -x.rise);
          add(x.m, 'flex', x.flex);
        }
        if (has('talks')) each('talks', -P.talks);
        if (has('bonus')) add(1, 'bonus', -P.bonus * P.staff);
        if (has('agency')) add(2, 'agency', -P.agency);
        if (has('stockpile')) { each('pile', -P.pile, 1, 2); add(5, 'pileback', P.pileBack); }
        if (has('prices')) each('prices', P.sales * ((1 + P.up) * vol - 1) - P.mats * (vol - 1));
        if (has('share')) add(1, 'share', -P.share);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Friday: Babelbrook Translations (cheap AI does most of what it sells) ---------------- */
  const FRI = (() => {
    /* Everyday translation (websites, brochures, manuals): 480,000 words a month at 11p, 6.5p of it to freelancers.
       Certified work (courts, hospitals): 60,000 words at 19p, costing 11p. Nine staff, office and software: 27,000 a month.
       Every month 8% of the everyday words go to AI. The curveball: the biggest customer, with 110,000 words a month, goes in one go. */
    const P = { gen: 480000, gPrice: 0.11, gCost: 0.065, spec: 60000, sPrice: 0.19, sCost: 0.11, fixed: 27000, fall: 0.08, big: 110000,
      matchPrice: 0.08, matchFall: 0.05, hyb: [0, 0, 470000, 540000, 610000, 670000, 720000], hPrice: 0.075, hCost: 0.034, hSet: 6000, hRun: 800, hBig: 50000,
      cert: [0, 0, 0, 25000, 55000, 85000, 110000], certSet: 5500, promise: 1500, promiseFall: 0.065, redund: 8000, jobs: 5000, jobsFall: 0.04,
      build: 16000, buildRun: 1500, conOff: 0.15, conShare: 0.6, conFall: 0.04, exit: 6000, office: 2400 };
    const model = c => {
      const { has, cb } = c, M = [{ gen: P.gen }];
      let gen = P.gen;
      for (let m = 1; m <= 6; m++) {
        const hyb = has('hybrid') && m >= 2, gone = cb(1) && m >= 3 && !has('contract');
        let fall = has('match') ? P.matchFall : has('contract') ? P.conFall : has('promise') ? P.promiseFall : P.fall;
        if (has('cut') && m >= 3) fall += P.jobsFall;
        gen *= 1 - fall;
        if (gone && m === 3) gen -= P.big;
        let words = gen, price = P.gPrice, cost = P.gCost;
        if (has('match')) price = P.matchPrice;
        if (has('contract')) price *= 1 - P.conOff * P.conShare;
        if (hyb) { words = P.hyb[m] - (gone ? P.hBig : 0) - (has('cut') && m >= 3 ? P.jobsFall * P.gen * (m - 2) : 0); price = P.hPrice * (has('contract') ? 1 - P.conOff * P.conShare : 1); cost = P.hCost; }
        M.push({ m, words: r(words), price, cost, cert: has('certify') ? P.cert[m] : 0 });
      }
      return M;
    };
    return {
      id: 'fri8', start: 22000, limit: -20000, headroom: 23000, floor: 'none', best: ['hybrid', 'certify'], calc: P, model,
      diag: [{ id: 'abroad', pts: 0 }, { id: 'ai', pts: 20 }, { id: 'dear', pts: 10 }, { id: 'slow', pts: 0 }],
      moves: [
        { id: 'match' },
        { id: 'promise' },
        { id: 'certify' },
        { id: 'build' },
        { id: 'cut', people: 8 },
        { id: 'contract' },
        { id: 'hybrid' },
        { id: 'office' }
      ],
      clashes: [['match', 'hybrid'], ['promise', 'hybrid'], ['promise', 'build'], ['match', 'contract']],
      cb: [{ month: 3 }],
      labels: {
        gen: 'Everyday translation', free: 'Freelance translators and checkers', spec: 'Certified work, less translators', cert: 'New certified work, less translators', fixed: 'Wages, office and software', hset: 'Training and new software', hrun: 'AI software',
        certset: 'Getting accredited and a sales push', promise: 'Campaign: no AI, ever', redund: 'Redundancy pay', jobs: 'Wages saved', build: 'Building an AI translator', buildrun: 'Running the AI translator', exit: 'Leaving the office early', office: 'Rent saved'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) {
          add(x.m, 'gen', x.words * x.price);
          add(x.m, 'free', -x.words * x.cost);
          add(x.m, 'spec', P.spec * (P.sPrice - P.sCost));
          add(x.m, 'cert', x.cert * (P.sPrice - P.sCost));
        }
        each('fixed', -P.fixed);
        if (has('hybrid')) { add(1, 'hset', -P.hSet); each('hrun', -P.hRun, 2, 6); }
        if (has('certify')) add(1, 'certset', -P.certSet);
        if (has('promise')) add(1, 'promise', -P.promise);
        if (has('cut')) { add(1, 'redund', -P.redund); each('jobs', P.jobs, 2, 6); }
        if (has('build')) { each('build', -P.build, 1, 2); each('buildrun', -P.buildRun, 3, 6); }
        if (has('office')) { add(1, 'exit', -P.exit); each('office', P.office, 3, 6); }
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Saturday: Emberfold Pottery (one full kiln, used for the wrong pots) ---------------- */
  const SAT = (() => {
    /* One kiln: 24 firings a month of 90 spaces, 2,160 in all, always full. After clay, glaze and gas:
       a mug makes 9 and takes 1 space (9 a space); a bowl makes 18 and takes 3 (6 a space); a planter makes 40 and takes 11 (3.60 a space).
       Shops would take 1,200 mugs, 520 bowls and 110 planters a month. It fills 46% of the kiln with planters, 32% with bowls and 22% with mugs.
       Wages, rent and bills cost 17,500 a month. The curveball: the kiln's elements burn out in month 3 and it stands cold for ten days. */
    const P = { fire: 24, space: 90, mug: { earn: 9, takes: 1, want: 1200, price: 14 }, bowl: { earn: 18, takes: 3, want: 520, price: 28 }, planter: { earn: 40, takes: 11, want: 110, price: 68 },
      share: [0.46, 0.32, 0.22], bigShare: [0.62, 0.24, 0.14], fixed: 17500, down: 8, repair: 2800, more: 7, moreCost: 190,
      potter: 2200, kiln: 13000, service: 1600, up: 0.05, upWant: 0.85, shopSet: 1200, shopRun: 300, shopMugs: 300, shopBowls: 60 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let fire = P.fire + (has('night') ? P.more : 0) + (has('kiln') && m >= 5 ? P.fire : 0);
        const broke = cb(1) && m === 3 && !has('service');
        if (broke) fire -= P.down;
        if (has('service') && m === 1) fire -= 1;
        const spaces = fire * P.space, k = has('prices') ? P.upWant : 1;
        const want = { mug: (P.mug.want + (has('shops') ? P.shopMugs : 0)) * k, bowl: (P.bowl.want + (has('shops') ? P.shopBowls : 0)) * k, planter: P.planter.want * k };
        const made = { mug: 0, bowl: 0, planter: 0 };
        let left = spaces;
        const put = (id, room) => { const n = Math.floor(Math.min(want[id] - made[id], Math.min(room, left) / P[id].takes)); if (n > 0) { made[id] += n; left -= n * P[id].takes; } };
        if (has('mugs')) for (const id of ['mug', 'bowl', 'planter']) put(id, left);
        else { const s = has('bigger') ? P.bigShare : P.share; put('planter', spaces * s[0]); put('bowl', spaces * s[1]); put('mug', spaces * s[2]); for (const id of ['planter', 'bowl', 'mug']) put(id, left); }
        const earn = ['mug', 'bowl', 'planter'].reduce((a, id) => a + made[id] * (P[id].earn + (has('prices') ? P[id].price * P.up : 0)), 0);
        M.push({ m, fire, spaces, broke, made, earn: r(earn) });
      }
      return M;
    };
    return {
      id: 'sat8', start: 14000, limit: -20000, headroom: 30000, floor: 'none', best: ['mugs', 'night'], calc: P, model,
      diag: [{ id: 'few', pts: 0 }, { id: 'clay', pts: 0 }, { id: 'small', pts: 10 }, { id: 'wrong', pts: 20 }],
      moves: [
        { id: 'bigger' },
        { id: 'potter' },
        { id: 'service' },
        { id: 'mugs' },
        { id: 'shops' },
        { id: 'kiln' },
        { id: 'prices' },
        { id: 'night' }
      ],
      clashes: [['bigger', 'mugs']],
      cb: [{ month: 3 }],
      labels: {
        earn: 'Pots sold, less clay, glaze and firing', fixed: 'Wages, rent and bills', repair: 'New elements for the kiln', night: 'Power and overtime for extra firings', potter: 'Another potter’s wages', kiln: 'A second kiln', service: 'Kiln service', shopset: 'Samples and a sales trip', shoprun: 'Sales agent'
      },
      cash(c) {
        const { has, cb, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'earn', x.earn); if (x.broke) add(x.m, 'repair', -P.repair); }
        each('fixed', -P.fixed);
        if (has('night')) each('night', m => -P.more * P.moreCost * (cb(1) && m === 3 && !has('service') ? 1 - P.down / P.fire : 1));
        if (has('potter')) each('potter', -P.potter);
        if (has('kiln')) { add(1, 'kiln', -P.kiln); add(4, 'kiln', -P.kiln); }
        if (has('service')) add(1, 'service', -P.service);
        if (has('shops')) { add(1, 'shopset', -P.shopSet); each('shoprun', -P.shopRun); }
      },
      profit(c) { return sumLines(this, c, []); }
    };
  })();

  /* ---------------- Sunday: Hollowmere Estate (six sidelines, and only two that pay) ---------------- */
  const SUN = (() => {
    /* A country house with six sidelines. Weddings make 9,000 a month and eight glamping pods 8,000. The farm shop loses 2,600, the gin 3,900,
       the petting farm 2,300 and the paintball 1,700. The house and grounds cost 13,500. In all it loses 7,000 a month.
       Its few managers run between six jobs, so weddings slip by 400 more each month. */
    const P = { wed: 9000, slip: 400, pods: 8000, shop: 2600, gin: 3900, farm: 2300, paint: 1700, house: 13500,
      close: 9000, kit: 8000, saves: 5000, midSet: 2500, mid: 4500, midThin: 2000, podSet: 7000, podLease: 1500, podIn: 6000, podThin: 3500, podFrom: 2,
      rentFee: 2500, rent: 1000, park: 1100, parkLost: 700, boss: 5500, bossGain: 600, trim: 2600, trimLost: 900, borrow: 25000, legal: 2000, repay: 700, interest: 200,
      art: 14000, golf: 19000, golfIn: 1200, flu: 1900, rival: 4000, rivalMid: 2000 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const shut = has('focus') && m >= 2, let_ = has('rent') && m >= 4;
        const x = { m, wed: P.wed - (has('focus') ? 0 : P.slip * (m - 1)), pods: P.pods, side: -(P.shop + P.gin + P.farm + P.paint), flu: 0, rival: 0, mid: 0, more: 0 };
        if (shut) x.side += P.saves;
        if (let_) x.side += P.shop + P.gin + P.rent;
        if (cb(1) && m >= 2 && !has('focus')) x.flu = P.flu;
        if (cb(2) && m >= 4) x.rival = has('midweek') ? P.rivalMid : P.rival;
        if (has('midweek') && m >= 3) x.mid = has('focus') ? P.mid : P.midThin;
        if (has('pods') && m >= P.podFrom) x.more = has('focus') ? P.podIn : P.podThin;
        if (has('trim') && m >= 3) x.wed -= P.trimLost * Math.min(3, m - 2);
        M.push(x);
      }
      return M;
    };
    return {
      id: 'sun8', start: 18000, limit: -18000, headroom: 10000, maxPicks: 3, floor: 'none', best: ['focus', 'midweek', 'pods'], calc: P, model,
      diag: [{ id: 'spread', pts: 20 }, { id: 'house', pts: 10 }, { id: 'trips', pts: 0 }, { id: 'weddings', pts: 0 }],
      moves: [
        { id: 'golf' },
        { id: 'trim', people: 5 },
        { id: 'midweek' },
        { id: 'borrow' },
        { id: 'boss' },
        { id: 'focus' },
        { id: 'parking', people: 3 },
        { id: 'painting' },
        { id: 'pods' },
        { id: 'rent' }
      ],
      clashes: [['focus', 'rent'], ['focus', 'golf']],
      cb: [{ month: 2 }, { month: 4 }],
      labels: {
        wed: 'Weddings, less costs', pods: 'Glamping pods, less costs', side: 'Farm shop, gin, petting farm and paintball', house: 'The house and grounds', flu: 'Petting farm shut by bird flu', rival: 'Weddings lost to the hotel', mid: 'Midweek and winter weddings', midset: 'Photos, brochure and wedding fairs',
        more: 'Six more pods', podset: 'Pitches, paths and drains', podlease: 'Lease on six pods', close: 'Ending contracts and leases', kit: 'Stock and equipment sold', rentfee: 'Solicitor’s fees', parking: 'Parking charges, less lost visitors', boss: 'A commercial director', bossgain: 'New ideas', trim: 'Budgets cut by 15%',
        borrow: 'Loan against the lake field', borrowfee: 'Valuer and solicitor for the loan', repay: 'Loan repayments', painting: 'Portrait sold at auction', golf: 'Building the adventure golf', golfin: 'Adventure golf, less costs'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'wed', x.wed); add(x.m, 'pods', x.pods); add(x.m, 'side', x.side); add(x.m, 'flu', -x.flu); add(x.m, 'rival', -x.rival); add(x.m, 'mid', x.mid); add(x.m, 'more', x.more); }
        each('house', -P.house);
        if (has('focus')) { add(1, 'close', -P.close); add(3, 'kit', P.kit); }
        if (has('midweek')) add(1, 'midset', -P.midSet);
        if (has('pods')) { add(1, 'podset', -P.podSet); each('podlease', -P.podLease, 2, 6); }
        if (has('rent')) add(1, 'rentfee', -P.rentFee);
        if (has('parking')) each('parking', P.park - (has('focus') ? 0 : P.parkLost));
        if (has('boss')) { each('boss', -P.boss, 2, 6); each('bossgain', P.bossGain, 5, 6); }
        if (has('trim')) each('trim', P.trim);
        if (has('borrow')) { add(1, 'borrow', P.borrow); add(1, 'borrowfee', -P.legal); each('repay', -P.repay, 2, 6); }
        if (has('painting')) add(3, 'painting', P.art);
        if (has('golf')) { each('golf', -P.golf, 1, 2); each('golfin', P.golfIn, 4, 6); }
      },
      /* borrowing, repaying and selling things off only move money around; the interest is a cost */
      profit(c) { return sumLines(this, c, ['borrow', 'repay', 'painting', 'kit']) - (c.has('borrow') ? 5 * P.interest : 0); }
    };
  })();

  return [MON, TUE, WED, THU, FRI, SAT, SUN];
})();
if (typeof module !== 'undefined') module.exports = CASES8;
