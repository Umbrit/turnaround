/* Turnaround: the tenth week of Daily Cases. Every company and person here is made up.
   Same shape as cases.js: each case has its numbers and cash() for the engine; the words live in words10.js,
   which reads calc, model() and the other helpers here, so the text always matches the sums. */
const CASES10 = (() => {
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

  /* ---------------- Monday: Slurpsmith Noodles (a kitchen that failed its inspection) ---------------- */
  const MON = (() => {
    /* A noodle bar with nine staff. The council's inspector gave it a food hygiene rating of 1 out of 5 two months ago.
       It used to sell 38,000 a month. Two delivery apps dropped it the same week, and regulars looked it up: now it sells 29,000, and 1,000 less each month.
       36p in every pound goes on ingredients and boxes. Wages 13,200 and rent, energy and bills 6,900: 20,100 a month.
       The curveball: the local paper prints every low score in town in month 3. */
    const P = { before: 38000, now: 29000, slide: 1000, margin: 0.64, wages: 13200, bills: 6900,
      clean: 6000, tidy: 1000, visit: 220, back: [0, 33000, 36000, 38000, 39000], paper: 2500, story: 1500,
      hide: 1200, caught: 3000, hoursLost: 3400, hoursSave: 3000, paint: 4500, paintMore: 1200,
      chefPay: 2600, chefMore: 700, bikes: 1800, own: [0, 2500, 4500, 5500, 6000, 6300, 6500], ownPassed: 0.4, riders: 1700, dealSales: 5800, dealMore: 0.25, dealPay: 0.72 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        /* asked for, the inspector is back before month 3; otherwise the council comes round again in its own time, before month 5 */
        const from = has('visit') ? 3 : 5, passed = has('clean') && m >= from;
        let sales = passed ? P.back[m - from + 1] : P.now - P.slide * (has('clean') ? Math.min(m - 1, 1) : m - 1) + (has('clean') && m >= 2 ? P.tidy : 0);
        const hidden = has('hide') && !passed;
        if (hidden) sales += P.hide;
        if (has('paint') && m >= 2) sales += P.paintMore;
        if (has('bikes')) sales += P.own[m] * (passed ? P.ownPassed : 1);
        if (has('hours')) sales -= P.hoursLost;
        if (cb(1) && m >= 3) sales += passed ? P.story : -(P.paper + (hidden ? P.caught : 0));
        /* two for one: a quarter more diners on two quiet days, who pay 72p in the pound and still eat the same noodles */
        const deal = has('deal') ? P.dealSales * ((1 + P.dealMore) * (P.dealPay - 1 + P.margin) - P.margin) : 0;
        M.push({ m, sales, passed, deal });
      }
      return M;
    };
    return {
      id: 'mon10', start: 6000, limit: -12000, headroom: 8000, floor: 'none', best: ['clean', 'visit'], calc: P, model,
      diag: [{ id: 'kitchen', pts: 20 }, { id: 'rivals', pts: 0 }, { id: 'sticker', pts: 10 }, { id: 'dear', pts: 0 }],
      moves: [
        { id: 'hide', people: 6 },
        { id: 'hours' },
        { id: 'visit' },
        { id: 'paint' },
        { id: 'chef', people: 6 },
        { id: 'clean' },
        { id: 'bikes' },
        { id: 'deal' }
      ],
      clashes: [['hours', 'deal']],
      cb: [{ month: 3 }],
      labels: {
        sales: 'Sales, less ingredients', wages: 'Wages', bills: 'Rent, energy and bills', clean: 'Deep clean, new fridge and training', visit: 'Fee for a new inspection', paint: 'New sign and paint', chefpay: 'Notice pay for the chef', chef: 'Agency chef',
        bikes: 'Website and two bikes', riders: 'Riders’ wages', hours: 'Wages and energy saved', deal: 'Cost of two for one'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'sales', x.sales * P.margin); if (has('deal')) add(x.m, 'deal', x.deal); }
        each('wages', -P.wages); each('bills', -P.bills);
        if (has('clean')) add(1, 'clean', -P.clean);
        if (has('visit')) add(1, 'visit', -P.visit);
        if (has('paint')) add(1, 'paint', -P.paint);
        if (has('chef')) { add(1, 'chefpay', -P.chefPay); each('chef', -P.chefMore); }
        if (has('bikes')) { add(1, 'bikes', -P.bikes); each('riders', -P.riders); }
        if (has('hours')) each('hours', P.hoursSave);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  /* ---------------- Tuesday: Swotosaurus Revision (free users who cost money) ---------------- */
  const TUE = (() => {
    /* A revision app with a dinosaur. 60,000 pupils use it for free and 900 pay 6.99 a month: 1.5%. After VAT and the app store's share, each one is worth 4.95.
       A free user has 12 practice answers marked a month, and every answer costs 1p to mark: 12p a month each, or 7,200.
       Two founders and a part-time teacher cost 6,900, and servers, phones and insurance 1,100. It loses about 10,700 a month, and 3,000 more free users join every month.
       The curveball: the company whose AI marks the answers puts its price up by 60% in month 3. */
    const P = { free: 60000, join: 2000, paying: 900, worth: 4.95, answers: 12, each: 0.01, wages: 6900, servers: 1100, rise: 0.5,
      cap: 4, capLeave: 0.12, capPay: [0, 1100, 1400, 1650, 1850, 2000, 2100],
      schools: [0, 0, 3, 5, 7, 8, 9], schoolFee: 900, seller: 1400,
      growth: 8000, growthFree: 20000, growthPay: 250,
      pricePay: 0.66, priceWorth: 7.08, adsEach: 0.02, adsLeave: 0.1, adsPay: 1.05,
      wallPay: [0, 1350, 1200, 1000, 850, 730, 650], wallAnswers: 30,
      least: 7000, invest: 25000, lawyers: 2500 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const cap = has('cap'), wall = has('wall');
        let free = wall ? 0 : P.free + P.join * (m - 1);
        if (has('growth') && !wall) free += P.growthFree * (m === 1 ? 0.5 : 1);
        if (cap) free *= 1 - P.capLeave;
        if (has('ads')) free *= 1 - P.adsLeave;
        let pay = wall ? P.wallPay[m] : cap ? P.capPay[m] : P.paying + 30 * (m - 1);
        if (has('growth')) pay += P.growthPay * (m === 1 ? 0.5 : 1) * (cap ? 1.8 : 1);
        if (has('ads') && !wall) pay *= P.adsPay;
        if (has('dearer')) pay *= P.pricePay;
        /* the cap and the free answers only change what free users cost; people who pay can have as many as they like */
        const answers = free * (cap ? P.cap : P.answers) + pay * P.wallAnswers;
        const each = P.each * (cb(1) && m >= 3 && !has('fix') ? 1 + P.rise : 1);
        const marking = Math.max(answers * each, has('fix') ? P.least : 0);
        M.push({ m, free: r(free), pay: r(pay), answers: r(answers), marking, income: pay * (has('dearer') ? P.priceWorth : P.worth), ads: has('ads') ? free * P.adsEach : 0, schools: has('schools') ? P.schools[m] : 0 });
      }
      return M;
    };
    return {
      id: 'tue10', start: 32000, limit: -15000, headroom: 34000, floor: 'none', best: ['cap', 'schools'], calc: P, model,
      diag: [{ id: 'users', pts: 0 }, { id: 'marking', pts: 10 }, { id: 'free', pts: 20 }, { id: 'cheap', pts: 0 }],
      moves: [
        { id: 'growth' },
        { id: 'invest' },
        { id: 'cap' },
        { id: 'dearer' },
        { id: 'ads', people: 2 },
        { id: 'wall', people: 6 },
        { id: 'schools' },
        { id: 'fix' }
      ],
      clashes: [['cap', 'wall'], ['growth', 'wall'], ['ads', 'wall']],
      cb: [{ month: 3 }],
      labels: {
        income: 'Subscriptions, after the app store’s share', marking: 'Marking practice answers', wages: 'Wages', servers: 'Servers, phones and insurance', schools: 'School licences', seller: 'Someone to sell to schools', growth: 'Adverts to find more users', ads: 'Paid by advertisers', invest: 'Paid by the investor', lawyers: 'Lawyers'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'income', x.income); add(x.m, 'marking', -x.marking); add(x.m, 'ads', x.ads); add(x.m, 'schools', x.schools * P.schoolFee); }
        each('wages', -P.wages); each('servers', -P.servers);
        if (has('schools')) each('seller', -P.seller);
        if (has('growth')) add(1, 'growth', -P.growth);
        if (has('invest')) { add(1, 'invest', P.invest); add(1, 'lawyers', -P.lawyers); }
      },
      /* an investor's money buys part of the company, so it isn't profit */
      profit(c) { return sumLines(this, c, ['invest']); }
    };
  })();

  /* ---------------- Wednesday: Inkling & Oak (a design studio that never says no to one more change) ---------------- */
  const WED = (() => {
    /* Six designers have 720 hours a month between them for paid work. A website is a fixed 5,400 and was planned to take 90 hours,
       but clients can have as many changes as they like, so it really takes 144 hours, and 4 more each month as word gets round. That's 5 websites a month: 27,000.
       Wages are 23,400 and the studio, computers and software 5,300. One job in ten is dropped halfway and never paid for.
       Clients would order about six a month. The curveball: the biggest client gets a new boss in month 3, who wants to start again from scratch: 240 hours. */
    const P = { hours: 720, planned: 90, real: 144, drift: 4, price: 5400, orders: 6, wages: 23400, studio: 5300, dropped: 0.1, saved: 0.7,
      after: [0, 142, 132, 124, 118, 114, 112], extra: [0, 0, 3, 6, 8, 8, 8], rate: 55,
      redo: [0, 0, 0, 120, 120, 0, 0], again: [0, 0, 0, 80, 40, 0, 0], stage: [0, 6000, 4000, 2000, 0, 0, 0],
      up: 0.15, upLost: 0.2, hire: 3900, hireHours: [0, 70, 100, 120, 120, 120, 120],
      weekend: [0, 90, 90, 40, -60, -90, -90], free: 100, freeRate: 42,
      kitPrice: 3200, kitHours: 80, kitDrift: 3, kitSet: 2500, kitOrders: 9,
      bigHours: 150, bigPay: 30000, bigMonth: 5 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        let hours = P.hours;
        if (has('hire')) hours += P.hireHours[m];
        if (has('weekend')) hours += P.weekend[m];
        if (has('freelance')) hours += P.free;
        const rounds = has('rounds');
        /* with an agreement, the client who starts again is buying a second website; without one, it's 240 hours of free changes */
        const redo = cb(1) ? (rounds ? P.again : P.redo)[m] : 0;
        hours -= redo;
        if (has('big') && m <= P.bigMonth) hours -= P.bigHours;
        const kit = has('kit') && m >= 2;
        const each = kit ? (rounds ? P.kitHours - 12 : P.kitHours + P.kitDrift * (m - 2)) : rounds ? P.after[m] : P.real + P.drift * (m - 1);
        let price = kit ? P.kitPrice : P.price, orders = kit ? P.kitOrders : P.orders;
        if (has('dearer')) { price *= 1 + P.up; orders *= 1 - P.upLost; }
        const done = Math.min(orders, hours / each);
        const lost = done * price * P.dropped * (has('stages') ? 1 - P.saved : 1);
        M.push({ m, hours: r(hours), each, done, orders, price, take: done * price, lost, extra: rounds ? done * P.extra[m] * P.rate : 0, redo: rounds && cb(1) && m === 4 ? P.price : 0 });
      }
      return M;
    };
    return {
      id: 'wed10', start: 9000, limit: -18000, headroom: 30000, floor: 'none', best: ['rounds', 'stages'], calc: P, model,
      diag: [{ id: 'slow', pts: 0 }, { id: 'extras', pts: 20 }, { id: 'cheap', pts: 10 }, { id: 'clients', pts: 0 }],
      moves: [
        { id: 'dearer' },
        { id: 'stages' },
        { id: 'weekend', people: 7 },
        { id: 'big' },
        { id: 'freelance' },
        { id: 'rounds' },
        { id: 'kit' },
        { id: 'hire' }
      ],
      clashes: [['big', 'kit']],
      cb: [{ month: 3 }],
      labels: {
        take: 'Websites finished', lost: 'Jobs dropped halfway, never paid for', extra: 'Extra changes, by the hour', redo: 'A second website for the same client', wages: 'Designers’ wages', studio: 'Studio, computers and software', stage: 'Deposits from new clients', hire: 'A seventh designer', free: 'Freelancers',
        kitset: 'Building the ready-made designs', big: 'The big contract, paid at the end'
      },
      cash(c) {
        const { has, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'take', x.take); add(x.m, 'lost', -x.lost); add(x.m, 'extra', x.extra); add(x.m, 'redo', x.redo); if (has('stages')) add(x.m, 'stage', P.stage[x.m]); }
        each('wages', -P.wages); each('studio', -P.studio);
        if (has('hire')) each('hire', -P.hire);
        if (has('freelance')) each('free', -P.free * P.freeRate);
        if (has('kit')) add(1, 'kitset', -P.kitSet);
        if (has('big')) add(P.bigMonth, 'big', P.bigPay);
      },
      /* a deposit is money for work that's still to be done, so it only arrives sooner: it isn't extra profit */
      profit(c) { return sumLines(this, c, ['stage']); }
    };
  })();

  /* ---------------- Thursday: Meadowsuds (an honest green brand next to a rival that only looks green) ---------------- */
  const THU = (() => {
    /* Washing-up liquid and laundry liquid made from plants, in recycled bottles. It sold 80,000 a month until Planet Sparkle turned up next to it
       eight months ago, with leaves all over the label and no proof of anything. Now it sells 62,000, and 1,500 less each month.
       58p in every pound goes on ingredients, bottles and delivery. Eight staff cost 21,500, and the unit, power and vans 8,500: 30,000 a month.
       The curveball: in month 3 the regulator bans green claims without proof, and shops clear out everything that hasn't got any. */
    const P = { before: 80000, now: 62000, slide: 1500, margin: 0.42, wages: 21500, unit: 8500,
      proofSet: 7500, proof: [0, 0, 2000, 3500, 4500, 5500, 6000], cleared: 9000, gained: 8000,
      vagueSet: 2000, vague: [0, 5000, 6500, 7000, 7000, 7000, 7000], banned: 13000, relabel: 4500,
      refillSet: 8000, refill: [0, 0, 3500, 6500, 8500, 10000, 11000], refillMargin: 0.52, refillProof: 0.3,
      cut: 0.12, ped: -1.3, cheapSave: 0.06, cheapLost: 2500, adSales: [0, 4500, 5500, 6000, 6000, 6000, 6000], ads: 4500,
      trade: [0, 2000, 4500, 6500, 8000, 9000, 9500], tradeMargin: 0.23, tradeSet: 1800, tradeVan: 700, report: 600 };
    const model = c => {
      const { has, cb } = c, M = [null];
      for (let m = 1; m <= 6; m++) {
        const proof = has('proof'), seen = proof && m >= 2, ban = cb(1) && m >= 3;
        let sales = P.now - P.slide * (seen ? 1 : m - 1) + (proof ? P.proof[m] : 0);
        if (has('vague')) sales += ban ? 0 : P.vague[m];
        if (has('adverts')) sales += P.adSales[m];
        if (has('swap')) sales -= P.cheapLost;
        if (ban) sales += proof ? P.gained * (m === 3 ? 0.6 : 1) : has('vague') ? -P.banned : -P.cleared;
        let margin = P.margin + (has('swap') ? P.cheapSave : 0), take = sales * margin;
        if (has('cheaper')) take = sales * (1 - P.ped * P.cut) * (margin - P.cut);
        const refill = has('refill') ? P.refill[m] * (seen ? 1 + P.refillProof : 1) : 0;
        M.push({ m, sales: r(sales), take, refill, trade: has('trade') ? P.trade[m] : 0 });
      }
      return M;
    };
    return {
      id: 'thu10', start: 12000, limit: -24000, headroom: 14000, floor: 'none', best: ['proof', 'refill'], calc: P, model,
      diag: [{ id: 'dear', pts: 0 }, { id: 'rival', pts: 10 }, { id: 'care', pts: 0 }, { id: 'tell', pts: 20 }],
      moves: [
        { id: 'vague', people: 6 },
        { id: 'refill' },
        { id: 'cheaper' },
        { id: 'adverts' },
        { id: 'proof' },
        { id: 'swap', people: 4 },
        { id: 'trade' },
        { id: 'report' }
      ],
      clashes: [['vague', 'proof'], ['proof', 'swap']],
      cb: [{ month: 3 }],
      labels: {
        take: 'Sales in shops, less costs', wages: 'Wages', unit: 'Unit, power and vans', proofset: 'Tests, eco-label and new labels', vagueset: 'New labels', relabel: 'Taking the banned labels off', refillset: 'Refill machines for 20 shops', refill: 'Refills sold, less costs', ads: 'Adverts',
        tradeset: 'Samples and big bottles', trade: 'Sold to offices and schools, less costs', tradevan: 'Extra deliveries', report: 'Time spent on the complaint'
      },
      cash(c) {
        const { has, cb, add, each } = c;
        for (const x of model(c).slice(1)) { add(x.m, 'take', x.take); add(x.m, 'refill', x.refill * P.refillMargin); add(x.m, 'trade', x.trade * P.tradeMargin); }
        each('wages', -P.wages); each('unit', -P.unit);
        if (has('proof')) add(1, 'proofset', -P.proofSet);
        if (has('vague')) { add(1, 'vagueset', -P.vagueSet); if (cb(1)) add(3, 'relabel', -P.relabel); }
        if (has('refill')) add(1, 'refillset', -P.refillSet);
        if (has('adverts')) each('ads', -P.ads);
        if (has('trade')) { add(1, 'tradeset', -P.tradeSet); each('tradevan', -P.tradeVan); }
        if (has('report')) add(1, 'report', -P.report);
      },
      profit(c) { return sumLines(this, c); }
    };
  })();

  return [MON, TUE, WED, THU];
})();
if (typeof module !== 'undefined') module.exports = CASES10;
