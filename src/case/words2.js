/* Turnaround: the words for the second week of Daily Cases. Every company and person here is made up.
   Same shape as words.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. */
const WORDS2 = (f, CASES) => {
  const { gbp } = f;
  const C = Object.fromEntries(CASES.map(K => [K.id, K]));
  const at = r => `${gbp(r.own[r.roomM])} in month ${r.roomM}`;
  const room = r => gbp(r.lowRoom);

  /* glossary words used on more than one day this week (week 1's shared words work here too) */
  const terms = {
    turnover: ['Labour turnover', 'The share of staff who leave in a year. High turnover costs money: adverts, interviews, training, and cover while jobs stand empty.'],
    capacity: ['Capacity utilisation', 'How much a business makes, or sells, compared with the most it could. Idle machines or empty rooms still have to be paid for.'],
    contribution: ['Contribution', 'The selling price less the variable cost of each sale. It’s what each sale adds towards paying the fixed costs, and then to profit.'],
    variable: ['Variable costs', 'Costs that rise with each item made or sold, like yarn or laundry. Fixed costs, like rent, stay the same however much you sell.'],
    baddebt: ['Bad debt', 'Money a customer owes that will never be paid, usually because the customer has gone bust. It’s written off as a loss.'],
    special: ['Special order', 'An extra order at a lower price than usual. It’s worth taking if the price covers the variable cost and there’s spare capacity to make it.'],
    competition: ['Competition', 'Other businesses chasing the same customers. A cheaper rival hits hardest where customers see the two as the same.'],
    creditcontrol: ['Credit control', 'Managing the money customers owe you: checking they can pay, setting limits and payment terms, and chasing late payers.']
  };

  /* ================= Monday ================= */
  const mon = (() => {
    const { MENU } = C.mon2.calc;
    return {
      day: 'Monday', dd: 'Mon', num: 14, level: 'Gentle', pips: 1, wk: '', mins: 5,
      company: 'Tumbledough Pizza', name: 'Tumbledough', art: 'pizza', chart: { lo: -40000, hi: 20000 },
      pills: ['Pizza restaurant', '30 staff', 'Trading 7 years', 'Always busy'],
      hook: 'Full every night, but its staff keep walking out. Can you stop the leak before it sinks the business?',
      lede: 'Tumbledough runs a busy pizza restaurant and takeaway in a city centre. The ovens are full every night, but the faces behind them keep changing.',
      feature: { h: 'The leaking team', p: 'Eighteen of Tumbledough’s 30 staff left last year, and people are leaving faster now. Empty shifts are covered by agency staff, who cost about twice as much, and every new starter has to be found, interviewed and trained.',
        rows: [['Month 1', 'Agency staff for empty shifts', '−£7,000'], ['Each month', 'More gaps: the agency bill grows by', '−£2,000'], ['Each month', 'Recruiting and training new starters', '−£4,000']] },
      numbers: [['Cash in the bank', '£2,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Normal trading', '+£10,000 a month', 'Sales £95,000, less food, wages, rent and bills'], ['{{turnover|Labour turnover}}', '60% a year', 'Up from 35% two years ago'], ['Pay', 'The legal minimum', 'Most kitchens nearby pay more'], ['{{ped|Price elasticity}} of diners', '−1.6', 'Three pizza places on the same street']],
      fcNote: 'Month-end bank balance if staff keep leaving at today’s rate. On this forecast, Tumbledough goes past its limit in month 5.',
      notes: [['Two of my best waiters have had interviews at the new Larchmont Hotel. It opens in February and pays £1 an hour more than us.', 'Gino, head chef']],
      rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Tumbledough goes into {{administration|administration}}.',
      job: 'Keep Tumbledough going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£2,000'], ['Overdraft limit', '−£20,000'], ['Normal trading', '+£10,000 a month'], ['Agency staff', '£7,000, up £2,000 a month'], ['Recruiting and training', '£4,000 a month'], ['Labour turnover', '60% a year'], ['The Larchmont Hotel', 'Opens in February, pays £1 more'], ['Diners’ price elasticity', '−1.6']],
      diag: {
        agency: ['The agency chefs cost too much to hire', 'High agency costs', 'meh', 'Half right', 'The agency bills are what’s draining the cash. But they’re a symptom: they keep growing because staff keep leaving.'],
        demand: ['Fewer people want pizza these days', 'Falling demand', 'bad', 'Not this', 'Sales are steady at £95,000 a month, and the tables are full most nights. Customers aren’t the problem.'],
        turnover: ['Staff keep leaving for better pay', 'Labour turnover', 'good', 'Spot on', 'Tumbledough pays less than the kitchens around it, so its staff keep leaving. Every leaver means agency shifts at twice the cost and another new starter to train.'],
        price: ['Its pizzas are priced too cheaply', 'Pricing', 'bad', 'Not this', 'Prices match the other pizza places, and diners have plenty of choice (PED −1.6). Charging more would lose a lot of them.']
      },
      judge: { turnover: 'You named the real problem: staff keep leaving.', agency: 'Half right. Agency bills hurt, but staff leaving was the real problem.', demand: 'The real problem was staff leaving, not demand.', price: 'The real problem was staff leaving, not prices.' },
      moves: {
        drive: { t: 'Run a big recruitment drive', short: 'Recruitment drive', d: 'Spend £6,000 on adverts and a jobs fair now, to fill every empty job by month 2. New starters get the same pay as everyone else.', w: 'Now', term: ['recruit', 'What does recruiting cost?'] },
        agency: { t: 'Book agency staff six months ahead', short: 'Agency deal', d: 'A six-month deal with one agency: shifts 25% cheaper, but you pay for at least £6,000 of shifts every month.', w: 'Months 1 to 6' },
        overtime: { t: 'Cover empty shifts with overtime', short: 'Overtime', d: 'Ask your own staff to work the empty shifts. Overtime costs about 40% less than agency staff, but people are already tired.', w: 'Now', who: 'your staff' },
        pay: { t: 'Give everyone £1 an hour more', short: 'Pay rise', d: 'All 30 staff get £1 an hour more, matching the new hotel: £4,000 a month on the wage bill.', w: 'From month 1', term: ['hygiene', 'What are hygiene factors?'] },
        prices: { t: 'Put menu prices up 10%', short: 'Dearer menu', d: 'Raise prices to help pay the agency bills.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        perks: { t: 'Free staff meals and team nights', short: 'Staff perks', d: 'A free meal every shift and a team night out each month: £1,200 a month, to make Tumbledough a nicer place to work.', w: 'From month 1' },
        bonus: { t: 'Promise a stay bonus', short: 'Stay bonus', d: '£1,000 each for ten key staff who are still here in month 6: £10,000, paid in month 6.', w: 'Month 6' },
        career: { t: 'Train five shift supervisors', short: 'Supervisor training', d: 'A £5,000 course now, so your best people can step up and earn more. It makes a difference from month 4.', w: 'Now', term: ['motivators', 'What motivates people?'] }
      },
      clash: { 'agency|overtime': 'you only need one way to fill the empty shifts' },
      cb: [{
        text: 'The Larchmont Hotel has opened, and four of your staff have left to work there.', status: 'Month 3: the new hotel opens', past: 'The Larchmont Hotel hired four of your staff in month 3.',
        line(h, past) {
          if (h('pay')) return past ? 'Your pay rise had matched its rates, so your team stayed put.' : 'Your pay rise matches its rates, so your team stays put.';
          if (h('bonus')) return past ? 'The stay bonus kept some of them, but replacing the rest cost £3,000, and you needed about £4,000 a month more agency shifts.' : 'The stay bonus keeps some of them, but replacing the rest costs £3,000, and you need about £4,000 a month more agency shifts.';
          return past ? 'Replacing them cost £3,000, and you needed about £5,000 a month more agency shifts.' : 'Replacing them costs £3,000, and you need about £5,000 a month more agency shifts.';
        }
      }],
      marks({ seen, has }) {
        const out = [{ at: 3, label: seen && !has('pay') ? 'Four staff leave' : 'Larchmont opens' }];
        if (has('career')) out.push({ at: 4, label: 'Supervisors ready' });
        else if (has('bonus')) out.push({ at: 6, label: 'Stay bonus' });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived;
        switch (id) {
          case 'pay':
            if (!ok) return ['good', 'Right idea', 'The pay rise stopped people leaving, but your other move dug a hole the savings couldn’t fill.'];
            return ['good', r.picks.length === 1 ? 'Fixed it' : 'The key move', 'Matching the going rate stopped people leaving. The agency bill fell from £7,000 to £1,500 a month and hiring from £4,000 to £1,000, much more than the £4,000 the rise cost. When the Larchmont opened, your team stayed.'];
          case 'drive':
            if (has('pay')) return ['meh', 'Not needed', 'Once the pay rise stopped people leaving, the gaps filled on their own. The £6,000 drive added nothing.'];
            return ['bad', ok ? 'Short-lived' : 'Didn’t last', 'The drive filled the gaps for a month, but the new starters were paid the same as everyone who had left, so they left too. By month 3 the gaps were back.'];
          case 'agency':
            return has('pay') ? ['meh', 'Not needed', 'Once the pay rise stopped people leaving, you hardly needed agency staff, but the deal still made you pay for £6,000 of shifts a month.']
              : ['meh', ok ? 'Cheaper leak' : 'Not enough', 'Cheaper shifts cut the agency bill by a quarter, but the gaps kept growing, because nothing stopped people leaving.'];
          case 'overtime': return ['bad', 'Made it worse', `Overtime was cheaper than agency staff, but tired people left even faster, so the gaps grew by £1,500 a month on top.${has('pay') ? ' The pay rise couldn’t outrun that.' : ''}`];
          case 'prices': return ['bad', 'Made it worse', `Diners have plenty of choice (PED −1.6), so the 10% rise lost about 16% of meals. Sales fell from £95,000 to ${gbp(MENU.sales)} a month, and even after the food saved, that’s ${gbp(-MENU.delta)} less cash every month.`];
          case 'perks':
            return has('pay') ? ['meh', 'Nice, not needed', 'Free meals and team nights made shifts nicer, but once pay matched the going rate, they cost £1,200 a month and saved much less.']
              : ['meh', ok ? 'Helped a little' : 'Not enough', 'Free meals and team nights cut the gaps by about a tenth, but they can’t make up for pay below the going rate. They cost about as much as they saved.'];
          case 'bonus':
            return has('pay') ? ['meh', 'Not needed', 'With pay matching the going rate, people were staying anyway. The bonus added £10,000 in month 6.']
              : ['meh', ok ? 'Slowed it' : 'Not enough', 'The bonus slowed the leaving, but it cost £10,000 in month 6 to keep ten people, and did nothing for the other twenty.'];
          case 'career':
            return has('pay') ? ['meh', 'Long-term extra', 'Training supervisors gives people a reason to stay and grow: a good long-term move. But inside six months it cost £5,000 and saved less than that.']
              : ['meh', 'Too slow', 'Training supervisors gives people a reason to stay, and from month 4 the gaps shrank by almost a third. But it came too late to stop the leak.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, more staff left every month, and once the Larchmont opened, the agency bills took the balance past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the Larchmont Hotel opened in month 3 and hired four of your staff, just as Gino warned. Every plan that left pay below the going rate lost people, and paid for it in agency shifts and hiring.',
      lesson: ['Pay the going rate', ['Tumbledough’s big cost wasn’t its wage bill: it was {{turnover|labour turnover}}. Every leaver meant agency shifts at twice the cost and another new starter to recruit and train, and it got worse every month.', 'Pay below the going rate is a {{hygiene|hygiene factor}}: it makes people unhappy enough to leave, and perks or bonuses can’t make up for it. Fix it first. {{motivators|Motivators}} like training and promotion then help people stay for the long run.']],
      best: ideal => `Give everyone £1 an hour more, and nothing else. It costs £4,000 a month, but people stop leaving, so the agency and hiring bills fall by much more, and when the Larchmont opens, your team stays. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the pay rise',
      words: ['turnover', 'hygiene', 'motivators', 'recruit', 'ped', 'overdraft'],
      terms: {
        turnover: ['Labour turnover', 'The share of staff who leave in a year. Tumbledough’s is 60%: 18 of its 30 staff. Each leaver costs money in cover, hiring and training.'],
        hygiene: ['Hygiene factors', 'In Herzberg’s theory, things like pay, conditions and job security. Get them wrong and people are unhappy and leave. Get them right and people stop complaining, but they aren’t motivated by them.'],
        motivators: ['Motivators', 'In Herzberg’s theory, things like recognition, responsibility and the chance to get on. They’re what really motivate people, once the hygiene factors are right.'],
        recruit: ['Recruitment', 'Finding and hiring new staff: adverts, interviews and training. A business pays it again every time someone leaves.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.6, a 10% price rise cuts sales by about 16%, so revenue falls. Demand is price elastic.']
      },
      profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
      everyone: 'staff, diners and suppliers'
    };
  })();

  /* ================= Tuesday ================= */
  const tue = {
    day: 'Tuesday', dd: 'Tue', num: 15, level: 'Steady', pips: 2, wk: '', mins: 5,
    company: 'Larkwater Leisure', name: 'Larkwater', art: 'pool', chart: { lo: -40000, hi: 20000 },
    pills: ['Gym and pool', '26 staff', 'Trading 15 years', 'New rival'],
    hook: 'A budget gym has opened across town at £16 a month. How do you fight a rival you can’t beat on price?',
    lede: 'Larkwater is a leisure club with a gym, a pool and a studio full of classes. It has 1,500 members, each paying £40 a month.',
    feature: { h: 'The budget gym', p: 'FitBarn opened a 24-hour gym across town last month, at £16 a month. Since then, members who only use Larkwater’s gym floor have been leaving: 90 so far, and more each month. Larkwater’s costs don’t shrink when members leave.',
      rows: [['Month 1', 'Fees from 1,410 members', '£56,400', 'in'], ['Month 3', 'Fees, if 270 have left by then', '£49,200', 'in'], ['Each month', 'Staff, pool, rent and bills', '−£56,000']] },
    numbers: [['Cash in the bank', '£2,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Members', '1,500 at £40 a month', '1,000 for classes and the pool, 500 for the gym floor only'], ['Running costs', '£56,000 a month', 'Staff, pool heating, rent and bills'], ['{{ped|Price elasticity}}, class and pool members', '−0.3', 'There’s no other pool in town'], ['Gym-floor members', 'Very price sensitive', 'FitBarn is a bus ride away']],
    fcNote: 'Month-end bank balance if gym-floor members keep drifting to FitBarn. On this forecast, Larkwater goes past its limit in month 5.',
    notes: [['FitBarn has opened 20 gyms. At every one, it ran a big launch offer a month or two after opening.', 'Kat, front desk']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Larkwater goes into {{administration|administration}}.',
    job: 'Keep Larkwater going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£2,000'], ['Overdraft limit', '−£20,000'], ['Fees', '1,500 members at £40'], ['Running costs', '£56,000 a month'], ['Gym-floor members lost', '90 so far, 270 by month 3'], ['FitBarn', '£16 a month, gym floor only'], ['Class and pool price elasticity', '−0.3']],
    diag: {
      price: ['Its memberships cost too much for locals', 'Pricing', 'bad', 'Not this', 'Most members come for the classes and the pool, which FitBarn doesn’t have. For them, £40 is fair: only gym-floor members are leaving.'],
      members: ['It’s losing members every single month', 'Falling sales', 'meh', 'Half right', 'Members are leaving, but which ones, and why? It’s the ones who only use the gym floor, which they can get at FitBarn for £16.'],
      pool: ['The pool costs far too much to run', 'High costs', 'bad', 'Not this', 'The pool is dear to run, but it’s why two-thirds of the members join. Without it, Larkwater is just a dearer FitBarn.'],
      rival: ['A cheap rival is taking gym-only members', 'Competition', 'good', 'Spot on', 'FitBarn sells a gym floor for £16, and Larkwater can’t win on price. But it has what FitBarn hasn’t: classes and a pool.']
    },
    judge: { rival: 'You named the real problem: a cheaper rival for the gym floor.', members: 'Half right. Members were leaving, but only to the cheaper rival.', price: 'The real problem was a cheaper rival, not the price.', pool: 'The real problem was a cheaper rival, not the pool.' },
    moves: {
      cut: { t: 'Cut every membership to £28', short: 'Cut prices', d: 'A price cut for all 1,500 members, so fewer leave for FitBarn.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
      machines: { t: 'Lease 40 new gym machines', short: 'New machines', d: 'A shinier gym floor to keep gym-floor members: £5,000 to fit them, then £4,000 a month.', w: 'Now', term: ['lease', 'What’s leasing?'] },
      classes: { t: 'Start a swim school and new classes', short: 'Swim school', d: 'Train instructors and buy kit for £6,000 now. Children’s swimming lessons and new classes bring in about £7,500 a month after instructors’ pay, from month 2.', w: 'From month 2', term: ['usp', 'What’s a USP?'] },
      pool: { t: 'Close the pool for three months', short: 'Close the pool', d: 'Save £8,000 a month on heating and lifeguards in months 2 to 4. Swimmers won’t be happy.', w: 'Months 2 to 4', who: 'your swimmers' },
      offpeak: { t: 'Offer a £22 off-peak gym membership', short: 'Off-peak deal', d: 'A cheaper gym-floor membership for quiet hours, so fewer people leave for FitBarn.', w: 'Now' },
      raise: { t: 'Raise class and pool memberships to £44', short: 'Raise class prices', d: 'Members who use the classes and pool pay £4 more from month 2. Gym-floor memberships stay at £40.', w: 'From month 2', term: ['ped', 'What’s price elasticity?'] },
      ads: { t: 'Advertise in the local paper and online', short: 'Advertising', d: '£6,000 on a campaign now. New members should add about £900 more each month, from month 2.', w: 'Now' },
      gates: { t: 'Swap reception for entry gates', short: 'Entry gates', d: 'Make two receptionists redundant: £5,000 of redundancy pay now, then £3,000 a month saved, after paying for the gates.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' }
    },
    clash: { 'cut|raise': 'you can’t cut and raise prices at once', 'cut|offpeak': 'with every membership at £28, an off-peak deal makes no sense', 'pool|classes': 'the swim school needs the pool open' },
    cb: [{
      text: 'FitBarn has launched a £9.99 offer for its first three months. Another 60 gym-floor members have left.', status: 'Month 2: FitBarn’s launch offer', past: 'FitBarn’s £9.99 launch offer took 60 more gym-floor members in month 2.',
      line(h, past) {
        if (h('cut')) return past ? 'Even at £28 you couldn’t match £9.99, so they went anyway: about £1,700 a month less in fees.' : 'Even at £28 you can’t match £9.99, so they’re going anyway: about £1,700 a month less in fees.';
        if (h('machines') || h('offpeak')) return `${h('machines') ? 'New machines' : 'Your off-peak deal'} ${past ? 'couldn’t' : 'can’t'} compete with £9.99: about £2,400 a month less in fees.`;
        return past ? 'That was about £2,400 a month less in fees. But your class and pool members stayed: FitBarn has neither.' : 'That’s about £2,400 a month less in fees. But your class and pool members are staying: FitBarn has neither.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 2, label: 'FitBarn’s offer' }, ...(has('pool') ? [{ at: 5, label: 'Pool reopens' }] : [])];
      if (has('classes')) return [{ at: 2, label: 'Swim school opens' }];
      if (has('pool')) return [{ at: 2, label: 'Pool shuts' }, { at: 5, label: 'Pool reopens' }];
      return [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'classes':
          if (!ok) return ['good', 'Right idea', 'Selling what FitBarn can’t was the answer, but your other move cost more than the classes brought in.'];
          if (has('raise')) return ['good', 'Fixed it', 'Larkwater stopped fighting FitBarn on price and sold what FitBarn can’t: swimming lessons and classes. £7,500 a month from month 2, for £6,000 of training and kit.'];
          return ['good', 'The key move', `Selling what FitBarn can’t turned the pool and studio into £7,500 a month.${r.parts.cash < 30 ? ` On its own, though, the balance still drifted down to ${at(r)}.` : ''}`];
        case 'raise':
          if (has('classes')) return ['good', 'Fixed it', 'Class and pool members have nowhere else to go (PED −0.3), so £4 more lost only 30 of 1,000. That’s £2,680 a month more in fees.'];
          return [ok ? 'meh' : 'bad', 'Half the fix', 'Class and pool members barely noticed the £4 rise: only 30 of 1,000 left, and fees rose £2,680 a month. But nothing new replaced the gym-floor members FitBarn took.'];
        case 'cut': return ['bad', 'Made it worse', 'Only the 500 gym-floor members were price sensitive, but the cut hit all 1,500. Fees fell by about £15,000 a month, and FitBarn was still cheaper.'];
        case 'machines': return ['bad', ok ? 'Wrong battle' : 'Made it worse', 'New machines kept about 60 gym-floor members, worth £2,400 a month, but the lease and fitting cost more. It fought FitBarn on FitBarn’s ground.'];
        case 'pool': return ['bad', 'Made it worse', 'Closing the pool saved £24,000 in heating and lifeguards, but 250 swimmers left and didn’t come back: £10,000 a month in fees. It cut the one thing FitBarn can’t offer.'];
        case 'offpeak': return ['bad', 'Made it worse', 'The off-peak deal kept a few gym-floor members, but 200 more traded down from £40 to £22. Fees fell by £2,000 to £3,000 a month.'];
        case 'ads':
          if (has('classes')) return ['meh', 'Slow money', 'The adverts brought in new members slowly: £13,500 by month 6, for £6,000 spent in month 1, when cash was tightest.'];
          return ['meh', ok ? 'Slow money' : 'Not enough', 'The adverts brought in new members slowly, £13,500 by month 6 for £6,000, but did nothing about why gym-floor members were leaving.'];
        case 'gates': return ['meh', ok ? 'Trimmed costs' : 'Not enough', 'The gates saved £3,000 a month after £5,000 of redundancy pay, but two staff lost their jobs and members lost a friendly face at the door. It didn’t touch the real problem.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, gym-floor members kept leaving for FitBarn, and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: FitBarn’s launch offer, just as Kat expected from its other gyms. £9.99 took 60 more gym-floor members in month 2. It hit every plan, but hardest the ones that tried to win gym-floor members back on price.',
    lesson: ['Compete where you’re different', ['Larkwater can’t beat FitBarn on price: FitBarn is built to be cheap. But two-thirds of Larkwater’s members come for the classes and the pool, which FitBarn doesn’t have. Their demand is price {{ped|inelastic}}: they have nowhere else to go.', 'So the answer is {{differentiation|differentiation}}: put more into what makes you different, like swimming lessons and classes, and charge a fair price for it. Price cuts and new machines just fight a cheaper {{competition|rival}} on its own ground.']],
    best: ideal => `Start the swim school and raise class and pool memberships to £44. The classes earn £7,500 a month from what FitBarn can’t offer, and the £4 rise loses only 30 members, so the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the swim school and the class price rise',
    words: ['competition', 'differentiation', 'usp', 'ped', 'lease', 'redundancy'],
    terms: {
      differentiation: ['Differentiation', 'Making your product different from your rivals’ in ways customers value, so you don’t have to compete on price alone.'],
      usp: ['Unique selling point (USP)', 'Something a business offers that its rivals don’t, which gives customers a reason to choose it. Larkwater’s is its pool and classes.'],
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. Larkwater’s class and pool members are at −0.3: a 10% rise loses only 3% of them, because there’s no other pool nearby. Gym-floor members are far more price sensitive.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'members, staff and the town'
  };

  /* ================= Wednesday ================= */
  const wed = {
    day: 'Wednesday', dd: 'Wed', num: 16, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Heelstone Socks', name: 'Heelstone', art: 'socks', chart: { lo: -50000, hi: 40000 },
    pills: ['Sock mill', '40 staff', 'Trading 60 years', 'Half the machines idle'],
    hook: 'A supermarket wants 40,000 pairs a month, at a price below what each pair costs. Should you say yes?',
    lede: 'Heelstone knits socks in an old mill in the Pennines, and sells them to department stores and outdoor shops. It has 36 knitting machines, and half of them stand idle.',
    feature: { h: 'The Foodfare offer', p: 'Foodfare, a supermarket chain, wants 40,000 pairs of plain own-label socks a month from month 2, paid within 14 days, at £2.10 a pair. Heelstone’s socks cost £3.20 a pair on average, so the finance team wants to say no.',
      rows: [['Each pair', 'Foodfare would pay', '£2.10', 'in'], ['Each pair', 'Yarn, energy and piece rates', '−£1.60'], ['Each pair', 'Fixed costs, shared over 45,000 pairs', '−£1.60']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['Machines', '36, able to knit 90,000 pairs a month', 'Making 45,000 now: {{capacity|capacity utilisation}} 50%'], ['Heelstone socks', '45,000 pairs at £3.00', 'Yarn, energy and piece rates: £1.60 a pair'], ['Fixed costs', '£72,000 a month', 'Wages, rent and machine servicing'], ['Yarn supplier', '4% off yarn', 'For 75,000 pairs a month or more']],
    fcNote: 'Month-end bank balance if nothing changes: the mill loses £9,000 a month. On this forecast, Heelstone goes past its limit in month 5.',
    notes: [['Hallam’s buyer rang. They’re “reviewing the sock range” for February.', 'Meg, sales']],
    rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Heelstone goes into {{administration|administration}}.',
    job: 'Keep Heelstone going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£30,000'], ['Own socks', '45,000 pairs at £3.00'], ['Cost of a pair', '£1.60, plus fixed costs'], ['Fixed costs', '£72,000 a month'], ['Foodfare offer', '40,000 pairs at £2.10'], ['Machines in use', 'Half of 36'], ['Hallam’s', '“Reviewing the sock range”']],
    diag: {
      capacity: ['Half its machines sit idle, costs run on', 'Spare capacity', 'good', 'Spot on', 'The mill could knit 90,000 pairs a month but makes 45,000. Its £72,000 of fixed costs are shared over half the socks it could make, so every pair carries twice the overheads it should.'],
      price: ['Its socks are priced too high for shoppers', 'Pricing', 'bad', 'Not this', 'At £3.00 a pair, each sock earns £1.40 over its variable cost. Stockists aren’t complaining, and demand is price inelastic (PED −0.5).'],
      costs: ['Its fixed costs are too high for its size', 'High costs', 'meh', 'Half right', 'The fixed costs are high for the socks it makes, but they’re the costs of a mill built for twice as many. Fill the machines, and the same costs are shared over more pairs.'],
      demand: ['People are buying a lot fewer socks lately', 'Falling demand', 'bad', 'Not this', 'Sales have been steady at 45,000 pairs a month for two years. The mill was simply built for more.']
    },
    judge: { capacity: 'You named the real problem: half the mill stands idle.', costs: 'Half right. Costs were high, but only because half the mill stood idle.', price: 'The real problem was idle machines, not the price.', demand: 'The real problem was idle machines, not demand.' },
    moves: {
      sell: { t: 'Sell ten idle knitting machines', short: 'Sell machines', d: 'A dealer will pay £20,000 now, and you save £1,500 a month in servicing from month 2. You book a £4,000 loss, as they’re worth more on paper.', w: 'Now' },
      pricecut: { t: 'Cut the price to £2.70 a pair', short: 'Cut prices', d: 'A 10% cut, to sell more Heelstone socks and fill the machines.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
      online: { t: 'Open an online shop', short: 'Online shop', d: '£12,000 for a website and launch now. Expected to add about £2,500 a month after costs, from month 3.', w: 'From month 3' },
      accept: { t: 'Take Foodfare’s order', short: 'Take the order', d: '40,000 pairs a month at £2.10, from month 2, paid within 14 days. The idle machines and the staff you have can knit them.', w: 'From month 2', term: ['special', 'What’s a special order?'] },
      redund: { t: 'Make eight knitters redundant', short: 'Redundancies', d: '£25,000 of redundancy pay now, then £7,000 a month saved from month 2.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£30,000 at 10%. Approval takes eight weeks, so it lands in month 3. Repayments of £970 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      discount: { t: 'Sign the yarn supplier’s bulk deal', short: 'Yarn bulk deal', d: '4% off yarn, but only in months you buy yarn for 75,000 pairs or more.', w: 'Now', term: ['scale', 'What are economies of scale?'] },
      cheapyarn: { t: 'Switch to a cheaper yarn', short: 'Cheaper yarn', d: 'A thinner yarn saves 15p on every Heelstone pair. Stockists may notice.', w: 'Now', who: 'your stockists' }
    },
    clash: { 'sell|accept': 'with ten machines sold, there’s no room for Foodfare’s 40,000 pairs', 'redund|accept': 'you’ll need every knitter for Foodfare’s order' },
    cb: [{
      text: 'Hallam’s has cut its sock range. It now orders 6,000 fewer pairs a month.', status: 'Month 3: Hallam’s orders less', past: 'Hallam’s cut its order by 6,000 pairs a month in month 3.',
      line(h, past) {
        const base = past ? 'That took about £8,400 a month off what Heelstone’s own socks earned.' : 'That takes about £8,400 a month off what Heelstone’s own socks earn.';
        if (h('accept')) return `${base} ${past ? 'But Foodfare’s 40,000 pairs were still covering a big share of the fixed costs.' : 'But Foodfare’s 40,000 pairs still cover a big share of the fixed costs.'}`;
        return base;
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (has('accept')) out.push({ at: 2, label: 'Foodfare starts' });
      else if (has('loan')) out.push({ at: 3, label: 'Loan lands', dim: !!seen });
      if (seen) out.push({ at: 3, label: 'Hallam’s cuts back' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'accept':
          if (!ok) return ['good', 'Right idea', 'The Foodfare order was the right call, but your other move cost more than the order brought in.'];
          return ['good', has('discount') ? 'Fixed it' : 'The key move', `£2.10 is below the £3.20 each pair costs on average, but that average includes fixed costs Heelstone pays anyway. Each Foodfare pair only costs £1.60 more to make, so 40,000 pairs added £20,000 a month.${has('discount') ? '' : ' The yarn bulk deal would have added about £3,200 a month more.'}`];
        case 'discount':
          if (has('accept')) return ['good', 'Smart extra', 'With Foodfare’s order, Heelstone bought yarn for 79,000 to 85,000 pairs a month, enough for the bulk price. 4% off saved about £3,200 a month: an {{scale|economy of scale}}.'];
          return ['meh', 'Did nothing', 'Without a bigger order, Heelstone never bought yarn for 75,000 pairs in a month, so the discount never kicked in.'];
        case 'sell': return ['meh', ok ? 'Shrank it' : 'Not enough', 'Selling ten machines brought in £20,000, but the mill kept losing money every month, and it left less room for bigger orders. It shrank the business instead of filling it.'];
        case 'pricecut': return ['bad', 'Made it worse', 'Stockists’ demand is price inelastic (PED −0.5), so a 10% cut sold only 5% more pairs, and every pair earned 30p less: about £11,000 a month less cash.'];
        case 'online': return ['meh', ok ? 'Not yet' : 'Bad timing', 'An online shop may pay off one day, but £12,000 went out in month 1, and it earned only £2,500 a month from month 3. It didn’t fill the idle machines.'];
        case 'redund': return ['bad', 'Made it worse', 'Redundancy pay cost £25,000 in month 1, and the savings were only £7,000 a month. It cut the mill’s capacity, when the problem was that it wasn’t using what it had.'];
        case 'loan':
          if (has('accept')) return ['meh', 'Not needed', 'With Foodfare’s order filling the machines, the loan only added interest: about £750 in the six months, and more after.'];
          return ok ? ['meh', 'Paid for losses', 'The loan covered the losses for a while, but it fixed nothing: the mill still lost money every month.'] : ['bad', 'Paid for losses', 'The loan landed in month 3 and bought a little time, but the mill was still losing money every month.'];
        case 'cheapyarn': return ['meh', ok ? 'Cut corners' : 'Not enough', 'Thinner yarn saved 15p a pair, but from month 4 stockists noticed and ordered 6,000 fewer pairs a month. The saving turned into a loss.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the mill kept losing money every month, and once Hallam’s cut its order, the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Hallam’s cut its sock range in month 3, as Meg’s note hinted, and ordered 6,000 fewer pairs a month. Plans that relied on Heelstone’s own socks alone couldn’t take the hit. Foodfare’s order made the mill far less dependent on one stockist.',
    lesson: ['Fill the empty machines', ['Heelstone’s mill could make 90,000 pairs a month but made 45,000: {{capacity|capacity utilisation}} of 50%. Fixed costs don’t shrink when machines stand idle, so every pair carried £1.60 of overheads, and the mill lost money.', 'Foodfare’s £2.10 looked too low against a £3.20 average cost. But only the {{variable|variable cost}} of £1.60 goes up when you make more, so each extra pair brings in 50p of {{contribution|contribution}}. With spare capacity, a {{special|special order}} like that is worth taking, and the extra volume unlocked a bulk yarn price too.']],
    best: ideal => `Take Foodfare’s order and sign the yarn bulk deal. The order fills the idle machines and adds £20,000 a month of contribution, and the extra volume earns 4% off the yarn for every pair. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'taking the order with the yarn deal',
    words: ['capacity', 'contribution', 'variable', 'special', 'scale', 'ped'],
    terms: {
      scale: ['Economies of scale', 'Costs per item falling as a business grows, for example because suppliers give discounts on bigger orders.'],
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.5, a 10% price cut raises sales by only about 5%, so revenue falls. Demand is price inelastic.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, stockists and suppliers'
  };

  /* ================= Thursday ================= */
  const thu = {
    day: 'Thursday', dd: 'Thu', num: 17, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Crispwell', name: 'Crispwell', art: 'fryer', chart: { lo: -60000, hi: 100000 },
    pills: ['Air fryer maker', '35 staff', 'Trading 9 years', 'Profitable'],
    hook: 'Profits are fine and the forecast looks safe. But 6,000 of its fryers can overheat. What do you do?',
    lede: 'Crispwell designs air fryers and has them made by a factory abroad. It sells them through Hartley’s, a chain of electrical shops, and online. Business is good: it makes about £15,000 a month.',
    feature: { h: 'Batch 7', p: 'Last autumn Crispwell sold 6,000 fryers from batch 7. Their thermostat can stick, so the fryer keeps on heating. Refunds are climbing fast. Nobody has been hurt, yet.',
      rows: [['Month 1', 'Refunds for batch 7 fryers', '−£3,000'], ['Month 6', 'Refunds, if they keep climbing', '−£13,000'], ['Months 1–2', 'A recall: repair kits, couriers and adverts', '−£65,000']] },
    numbers: [['Cash in the bank', '£15,000'], ['{{overdraft|Overdraft}} limit', '£40,000'], ['Normal trading', '+£15,000 a month', 'Half of it through Hartley’s'], ['Batch 7', '6,000 fryers', 'Sold last autumn'], ['Thermion', 'Made the faulty thermostat', 'Its contract covers 80% of a recall Crispwell starts'], ['Refunds', '£3,000 this month', 'Up from £1,000 in the autumn']],
    fcNote: 'Month-end bank balance if refunds keep climbing and nothing else changes. On this forecast, Crispwell stays well inside its limit: the money isn’t the worry, yet.',
    notes: [['Twelve batch 7 owners rang this month about fryers getting far too hot. One says the basket handle melted. And a researcher from a TV consumer show has been asking questions.', 'Ade, customer service']],
    rule: 'If the balance ends any month below −£40,000, the bank pulls the overdraft and Crispwell goes into {{administration|administration}}.',
    job: 'Keep Crispwell going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£15,000'], ['Overdraft limit', '−£40,000'], ['Normal trading', '+£15,000 a month'], ['Batch 7 refunds', '£3,000, and climbing'], ['Fryers in batch 7', '6,000'], ['A recall', '£65,000 over two months'], ['Thermion’s contract', '80% of a recall you start'], ['Calls about overheating', '12 this month']],
    diag: {
      rivals: ['Rival brands are taking its customers', 'Competition', 'bad', 'Not this', 'Sales are fine: normal trading still makes £15,000 a month. Rivals aren’t the worry.'],
      danger: ['Some of its fryers could be dangerous', 'Product safety', 'good', 'Spot on', 'Batch 7’s thermostat can stick, and a fryer that keeps heating can start a fire. That’s a danger in 6,000 homes, and a legal duty for Crispwell, before it’s a money problem.'],
      costs: ['Its fryers cost too much to make', 'High costs', 'bad', 'Not this', 'Each fryer still makes a healthy margin. Costs aren’t what’s wrong.'],
      reviews: ['Bad reviews are hurting sales', 'Reputation', 'meh', 'Half right', 'The bad reviews will hurt, but they’re a symptom. The fault behind them is the real problem, and it’s still in 6,000 kitchens.']
    },
    judge: { danger: 'You named the real problem: a product that could be dangerous.', reviews: 'Half right. Reviews mattered, but the danger behind them was the real problem.', rivals: 'The real problem was a dangerous product, not rivals.', costs: 'The real problem was a dangerous product, not costs.' },
    moves: {
      quiet: { t: 'Quietly fit better thermostats from now on', short: 'Fix it quietly', d: 'New fryers get a better thermostat, for £1,000 a month. Say nothing about batch 7.', w: 'Now', term: ['ethics', 'What are business ethics?'], who: 'Hartley’s' },
      claim: { t: 'Claim from Thermion', short: 'Claim from Thermion', d: 'Thermion made the faulty thermostat. Its contract pays 80% of the cost of a recall Crispwell starts, a month after Crispwell pays. It pays far less if a recall is forced on you.', w: 'Now', term: ['liability', 'Who pays for a faulty part?'] },
      warning: { t: 'Email owners a safety warning', short: 'Safety warning', d: 'Tell batch 7 owners never to leave their fryer on unattended. £2,000, and it should cut refunds.', w: 'Now' },
      newmodel: { t: 'Rush out a new model', short: 'New model', d: '£25,000 for tooling now. The new fryer should add £5,000 a month from month 4.', w: 'From month 4' },
      recall: { t: 'Recall batch 7 now', short: 'Recall batch 7', d: 'Fit a new thermostat in every batch 7 fryer: £40,000 in month 1 and £25,000 in month 2 for kits, couriers and adverts. Sales dip while it runs.', w: 'Months 1 and 2', term: ['recall', 'What’s a product recall?'] },
      pr: { t: 'Hire a firm to bury the bad reviews', short: 'Bury the reviews', d: '£8,000 for a reputation firm to push the bad reviews out of sight. Online sales should hold up.', w: 'Now', term: ['reputation', 'Why does reputation matter?'], who: 'online shoppers' },
      cutads: { t: 'Halve the marketing budget', short: 'Cut adverts', d: 'Save £5,000 a month to build up cash. Sales may slip from month 2.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£40,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,250 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'recall|quiet': 'you can’t recall batch 7 and keep quiet about it', 'recall|warning': 'the recall already tells every owner', 'quiet|warning': 'you can’t warn owners and keep quiet at the same time' },
    cb: [{
      text: 'A TV consumer show has told the story of a family whose Crispwell fryer caught fire. Trading Standards has stepped in.', status: 'Month 3: the TV show', past: 'A TV show about a fryer fire brought in Trading Standards in month 3.',
      line(h, past) {
        if (h('recall')) return past ? 'You had already recalled batch 7, so the show praised how fast Crispwell acted, and sales rose about £2,000 a month.' : 'You’ve already recalled batch 7, so the show praises how fast Crispwell acted, and sales rise about £2,000 a month.';
        const hid = h('quiet') || h('pr'), months = h('pr') ? 'four' : 'three';
        const claim = h('claim') ? ` Thermion ${past ? 'paid' : 'will pay'} only a quarter of the forced recall.` : '';
        return past ? `Trading Standards ordered a rushed recall costing £70,000, and Hartley’s stopped selling Crispwell for ${months} months. In month 5 came ${hid ? 'a £40,000 fine: hiding the fault made it far worse' : 'a £25,000 fine and legal costs'}.${claim}`
          : `Trading Standards orders a rushed recall costing £70,000, and Hartley’s stops selling Crispwell for ${months} months. ${hid ? 'Because you hid the fault, a £40,000 fine is coming' : 'A £25,000 fine and legal costs will follow'} in month 5.${claim}`;
      }
    }],
    marks({ seen, has }) {
      if (has('recall')) return [{ at: 1, label: 'Recall starts' }, ...(seen ? [{ at: 3, label: 'TV praise' }] : [])];
      return seen ? [{ at: 3, label: 'TV show' }, { at: 5, label: 'Fine' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'recall':
          if (has('claim')) return ['good', 'Fixed it', 'Recalling batch 7 took the danger out of 6,000 kitchens before anyone was hurt. It cost £65,000 and a dip in sales, but when the TV show came, Crispwell was the firm that had already acted.'];
          if (!ok) return ['good', 'Right idea', 'The recall was the right thing to do, but your other move left too little cash to pay for it.'];
          return ['good', 'Right move', `Recalling batch 7 took the danger out of 6,000 kitchens, and the TV show praised it. But it cost £65,000, and Thermion would have paid 80% of that if you had claimed. The balance fell to ${at(r)}.`];
        case 'claim':
          if (has('recall')) return ['good', 'Smart extra', 'Thermion made the faulty part, so its contract paid 80% of your recall: £52,000, a month after you paid.'];
          return ['meh', 'Too little', 'Without a recall of your own, Thermion paid only a quarter of the forced recall: £17,500, in month 5.'];
        case 'quiet': return ['bad', 'Backfired', 'Fixing new fryers did nothing for the 6,000 already in people’s homes. When the TV show ran, keeping quiet made the fine £40,000 instead of £25,000, and put customers at risk to save money.'];
        case 'warning': return ['meh', 'Not enough', 'The safety email cut refunds by almost a third, but the fault stayed in 6,000 kitchens. When the TV show came, Trading Standards ordered a recall anyway.'];
        case 'newmodel': return ['bad', 'Wrong fix', 'A new model cost £25,000 in month 1 and didn’t earn until month 4. It did nothing for the 6,000 faulty fryers already sold.'];
        case 'pr': return ['bad', 'Backfired', 'Burying the bad reviews bought two months of sales, but when the TV show ran, it looked like a cover-up. The fine rose to £40,000, and Hartley’s stayed away a month longer.'];
        case 'cutads': return ['meh', has('recall') ? 'Not needed' : 'Made it worse', 'Halving the marketing budget saved £5,000 a month, but sales fell by £6,000 a month. It cost more than it saved, and fixed nothing.'];
        case 'loan':
          if (has('recall')) return ['meh', 'Not needed', 'The loan landed in month 3, after the recall was paid for, and only added interest: about £900 in the six months.'];
          return ok ? ['meh', 'Paid for the damage', 'The loan helped pay for the forced recall and the fine, but a bank loan doesn’t make a fryer safe.'] : ['bad', 'Paid for the damage', 'The loan helped pay for the forced recall, but not the fine and the lost sales that followed.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the fault stayed in 6,000 kitchens until the TV show came. The forced recall, the fine and the lost sales took the balance past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: the TV show in month 3, after Ade’s note warned that a researcher was asking questions. A fryer had caught fire. Every plan that left batch 7 in people’s kitchens faced a forced recall, a fine and lost sales, while the plans that had already recalled it were praised.',
    lesson: ['Safety first, and early', ['Crispwell’s money looked fine: the forecast stayed inside the limit. The real problem was a product that could start a fire. A business has a legal duty to sell safe products, and an {{ethics|ethical}} duty to the people using them.', 'A voluntary {{recall|recall}} costs money, but acting early is cheaper than being forced: Thermion paid most of it, and the TV show praised Crispwell. Keeping quiet, or burying reviews, risks lives and turns a fault into a scandal that hurts every {{stakeholders|stakeholder}}.']],
    best: ideal => `Recall batch 7 now, and claim from Thermion. The recall costs £65,000 in months 1 and 2, but Thermion pays back 80% a month later, and when the TV show comes, Crispwell is the firm that did the right thing. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the recall and the claim',
    words: ['recall', 'ethics', 'liability', 'reputation', 'stakeholders', 'loan'],
    terms: {
      recall: ['Product recall', 'When a business asks customers to return or repair a product because it’s faulty or unsafe. A voluntary recall is one the business starts itself, before it’s forced to.'],
      ethics: ['Business ethics', 'Doing what’s morally right, not just what’s legal or profitable: being honest with customers and keeping them safe, even when it costs money.'],
      liability: ['Supplier liability', 'When a part from a supplier is faulty, the supplier may have to pay some of the costs it causes, as the contract between them sets out.'],
      reputation: ['Reputation', 'What customers and others think of a business. It takes years to build and can be lost in a week.']
    },
    peopleWho: 'the 6,000 batch 7 owners',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'customers, Hartley’s and staff'
  };

  /* ================= Friday ================= */
  const fri = {
    day: 'Friday', dd: 'Fri', num: 18, level: 'Hard', pips: 4, wk: '', mins: 6,
    company: 'Gingerbeck Drinks', name: 'Gingerbeck', art: 'pop', chart: { lo: -60000, hi: 60000 },
    pills: ['Soft drinks maker', '22 staff', 'Trading 80 years', 'Family firm'],
    hook: 'A sugar tax is coming that will cost more than the business makes. Can you get out of its way?',
    lede: 'Gingerbeck makes old-fashioned fizzy drinks in the Lake District: ginger beer, dandelion and burdock, and cream soda. It sells 150,000 litres a month to shops.',
    feature: { h: 'The sugar tax', p: 'The government is lowering the line for its sugar tax from 8g of sugar per 100ml to 5g. Every Gingerbeck drink has 6g, so early next year each litre will start paying 24p: £36,000 a month, more than Gingerbeck makes.',
      rows: [['Each month', 'Drinks sales, less making and fixed costs', '+£10,000', 'in'], ['Month 2', 'New delivery lorry, paid on delivery', '−£40,000'], ['From month 4', 'Sugar tax, 24p a litre', '−£36,000']] },
    numbers: [['Cash in the bank', '£10,000'], ['{{overdraft|Overdraft}} limit', '£40,000'], ['Sales', '150,000 litres a month', '£1.20 a litre to shops'], ['Cost to make', '70p a litre', 'Sugar, flavours, bottles and labels'], ['Fixed costs', '£65,000 a month'], ['{{ped|Price elasticity}}', '−1.6', 'Shoppers switch brands easily']],
    fcNote: 'Month-end bank balance with the new lorry in month 2 and the tax from month 4, as the trade body expects. On this forecast, Gingerbeck goes past its limit in month 5.',
    notes: [['The trade body says the tax starts in March. The government only says “early in the new year”.', 'Tom, finance']],
    rule: 'If the balance ends any month below −£40,000, the bank pulls the overdraft and Gingerbeck goes into {{administration|administration}}.',
    job: 'Keep Gingerbeck going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£10,000'], ['Overdraft limit', '−£40,000'], ['Trading', '+£10,000 a month'], ['New lorry, month 2', '£40,000'], ['Sugar tax', '24p a litre: £36,000 a month'], ['Tax starts', 'March, says the trade body'], ['Sugar in each drink', '6g per 100ml; the new line is 5g'], ['Shoppers’ price elasticity', '−1.6']],
    diag: {
      demand: ['People are drinking less fizzy pop', 'Falling demand', 'bad', 'Not this', 'Sales are steady at 150,000 litres a month. The problem is what the government is about to add to each one.'],
      costs: ['Its costs are about to jump sharply', 'Rising costs', 'meh', 'Half right', 'Costs will jump, but only because of the new tax. Name the cause, and you can get out of its way: the tax only hits drinks above 5g of sugar.'],
      lorry: ['It can’t afford the new £40,000 lorry', 'Capital spending', 'bad', 'Not this', 'The £40,000 lorry hurts, but it’s a one-off. A tax of £36,000 every month is the real threat.'],
      tax: ['A new law adds 24p to every litre', 'Legislation', 'good', 'Spot on', 'Early next year, every litre starts paying 24p of sugar tax: £36,000 a month, more than Gingerbeck makes. But the tax only hits drinks above the 5g line.']
    },
    judge: { tax: 'You named the real problem: the new sugar tax.', costs: 'Half right. Costs were about to jump, but because of the new tax.', demand: 'The real problem was the new tax, not demand.', lorry: 'The real problem was the new tax, not the lorry.' },
    moves: {
      lobby: { t: 'Campaign against the tax', short: 'Campaign', d: '£5,000 to join the trade body’s campaign: adverts, a petition and letters to MPs.', w: 'Now', term: ['pressure', 'What’s a pressure group?'] },
      passon: { t: 'Add the tax to the price', short: 'Pass on the tax', d: 'Put prices up 24p a litre, to £1.44, as soon as the tax starts.', w: 'When the tax starts', term: ['ped', 'What’s price elasticity?'] },
      lorry: { t: 'Keep the old lorry another year', short: 'Delay the lorry', d: 'Put off the £40,000 lorry. The old one needs about £500 a month of extra repairs.', w: 'Now' },
      stockpile: { t: 'Sell an extra month of drinks before the tax', short: 'Beat the tax', d: 'Offer shops 5% off a second month of drinks in month 3, before the tax is expected. They’ll buy nothing in month 4.', w: 'Month 3' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£40,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,300 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      lowsugar: { t: 'Add a low-sugar version of half the range', short: 'Low-sugar range', d: '£15,000 over two months to develop low-sugar versions of half the drinks, in shops from month 4. The rest keep their recipes.', w: 'From month 4' },
      reformulate: { t: 'Change every recipe to under 5g of sugar', short: 'New recipes', d: '£20,000 over two months for new recipes and taste tests, in shops from month 3. Sweeteners cost 2p a litre less than sugar, but some fans won’t like the taste: sales may dip 4%.', w: 'From month 3' },
      export: { t: 'Start selling abroad', short: 'Export', d: '£12,000 for a trade fair now. Sales abroad, where the tax doesn’t apply, should add about £3,500 a month from month 4.', w: 'From month 4', term: ['export', 'What are exports?'] }
    },
    clash: { 'reformulate|lowsugar': 'the new recipes already cut the sugar in every drink', 'reformulate|passon': 'with new recipes, there’s no tax to pass on' },
    cb: [{
      text: 'The government has set the date: the sugar tax starts in February, a month earlier than the trade body expected.', status: 'Month 3: the tax comes early', past: 'The sugar tax started in month 3, a month early.',
      line(h, past) {
        if (h('reformulate')) return past ? 'Your new recipes were already in the shops, under the 5g line, so it didn’t touch you.' : 'Your new recipes are already in the shops, under the 5g line, so it doesn’t touch you.';
        if (h('stockpile')) return past ? 'Your extra month of drinks was taxed too: £72,000 of tax in month 3, and nothing to sell in month 4.' : 'Your extra month of drinks is taxed too: £72,000 of tax this month, and nothing to sell next month.';
        if (h('passon')) return past ? 'That was an extra month of tax, at the higher price.' : 'That’s an extra month of tax, at the higher price.';
        return past ? 'That was an extra month of tax: £36,000 more, in month 3.' : 'That’s an extra month of tax: £36,000 more, this month.';
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (!has('lorry')) out.push({ at: 2, label: 'New lorry' });
      out.push(has('reformulate') ? { at: 3, label: 'New recipes' } : { at: seen ? 3 : 4, label: 'Tax starts' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'reformulate':
          if (!ok) return ['good', 'Right idea', 'New recipes took every drink under the tax line, but your other move left too little cash to get there.'];
          if (has('lorry')) return ['good', 'Fixed it', 'With every drink under 5g of sugar, Gingerbeck never paid a penny of the tax, even when it came early. The recipes cost £20,000 and sales dipped 4%, but sweeteners are cheaper than sugar.'];
          return ['good', 'The key move', `With every drink under 5g of sugar, Gingerbeck never paid the tax. But paying for the recipes and the £40,000 lorry at the same time took the balance down to ${at(r)}.`];
        case 'lorry':
          if (has('reformulate')) return ['good', 'Smart extra', 'Keeping the old lorry cost £500 a month in repairs, but kept £40,000 in the bank in month 2, just as the new recipes were being paid for.'];
          return ['meh', ok ? 'Bought time' : 'Not enough', 'Delaying the lorry kept £40,000 in the bank, but the tax still took £36,000 a month.'];
        case 'passon': return [ok ? 'meh' : 'bad', 'Not enough', 'Shoppers switch brands easily (PED −1.6): a 20% price rise lost about a third of sales. It cut the damage from £36,000 to about £24,000 a month, but Gingerbeck still lost money every month.'];
        case 'stockpile': return ['bad', 'Backfired', 'Selling an extra month before the tax looked clever, but the tax came a month early, as Tom’s note hinted. The extra drinks were taxed too, and month 4 had nothing to sell.'];
        case 'loan':
          if (has('reformulate')) return ['meh', 'Not needed', 'With the new recipes, the loan only added interest: about £1,000 in the six months.'];
          return ok ? ['meh', 'Paid for losses', 'The loan bought time, but the tax kept taking £36,000 a month. A loan can’t fix a business that loses money every month.'] : ['bad', 'Paid for losses', 'The loan landed in month 3 and bought a month, but the tax kept taking £36,000 a month.'];
        case 'lowsugar': return ['meh', ok ? 'Half the fix' : 'Not enough', 'Low-sugar versions of half the drinks halved the tax from month 4, but the other half still paid, and the £15,000 to develop them went out when cash was tight.'];
        case 'lobby': return ['bad', 'Wasted', 'The campaign got some headlines, but the government didn’t change its mind. It cost £5,000 and fixed nothing.'];
        case 'export': return ['meh', ok ? 'Good idea, wrong time' : 'Bad timing', 'Sales abroad escape the tax, but the £12,000 trade fair came first, and the sales only began in month 4: £3,500 a month, nowhere near the tax.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the lorry bill and then the sugar tax took the balance past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: the tax started in February, a month before the trade body expected. The government had only ever promised “early in the new year”. It cost every unprepared plan an extra £36,000, and it wrecked the plan to sell extra drinks before the tax.',
    lesson: ['When the law changes, change with it', ['Gingerbeck was doing fine until the government changed the rules. A tax of 24p a litre would cost £36,000 a month, more than the business makes. That’s an {{external|external}} change Gingerbeck can’t stop: the campaign didn’t.', 'But a tax aimed at sugar can be avoided by cutting the sugar. New recipes took every drink under the line, and putting off the lorry kept cash in the bank while they were made. Passing the tax on doesn’t work when demand is price {{ped|elastic}}.']],
    best: ideal => `Change every recipe to under 5g of sugar, and keep the old lorry another year. The new drinks are in the shops by month 3, so Gingerbeck never pays the tax, even when it comes early, and delaying the lorry keeps £40,000 in the bank while the recipes are paid for. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'new recipes and delaying the lorry',
    words: ['legislation', 'external', 'pressure', 'ped', 'export', 'capex'],
    terms: {
      legislation: ['Legislation', 'Laws made by the government. A new law, like a tax or a safety rule, can change a business’s costs almost overnight.'],
      external: ['External factors', 'Things outside a business’s control that affect it, like new laws, the economy, rivals or the weather. Businesses can’t stop them, but they can prepare.'],
      pressure: ['Pressure group', 'A group that campaigns to change what the government or businesses do. Trade bodies often campaign against new taxes, but rarely win.'],
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.6, a 20% price rise cuts sales by about 32%. Demand is price elastic, so passing a tax on loses a lot of customers.'],
      export: ['Exports', 'Goods sold to other countries. They escape taxes that only apply at home, but take time and money to set up.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, shops and drinkers'
  };

  /* ================= Saturday ================= */
  const sat = {
    day: 'Saturday', dd: 'Sat', num: 19, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
    company: 'Paperlark Cards', name: 'Paperlark', art: 'cards', chart: { lo: -60000, hi: 100000 },
    pills: ['Greeting card maker', '12 staff', 'Trading 8 years', 'Already overdrawn'],
    hook: 'Its biggest customer owes it £120,000, pays later and later, and is closing shops. What would you do?',
    lede: 'Paperlark designs greeting cards in a studio in Bristol, and sells them to 400 independent shops and to Wrenfield’s, a chain of card shops. The designs are loved. The cash is tight.',
    feature: { h: 'Wrenfield’s', p: 'Wrenfield’s, a chain of 40 card shops, is Paperlark’s biggest customer. It buys £30,000 of cards a month and pays 90 days after delivery. It owes £120,000 for its Christmas cards, due in month 3.',
      rows: [['Each month', 'Printing Wrenfield’s cards, paid now', '−£13,500'], ['Month 3', 'Wrenfield’s pays for its Christmas cards', '+£120,000', 'in'], ['Each month', 'Independent shops, after printing and fixed costs', '−£3,000']] },
    numbers: [['Bank balance', '−£10,000', 'Already overdrawn'], ['{{overdraft|Overdraft}} limit', '£40,000'], ['Independent shops', '£60,000 a month', 'They pay when they order'], ['Wrenfield’s', '£30,000 a month', 'Pays 90 days after delivery'], ['Printing', '45% of the price of a card'], ['Fixed costs', '£36,000 a month', 'Designers, studio and rent']],
    fcNote: 'Month-end bank balance if Wrenfield’s pays on time. Even then, waiting 90 days for its money takes Paperlark past its limit in month 2.',
    notes: [['Wrenfield’s paid its November invoice five weeks late. And the trade press says it has just closed 12 shops.', 'Lou, accounts']],
    rule: 'If the balance ends any month below −£40,000, the bank pulls the overdraft and Paperlark goes into {{administration|administration}}.',
    job: 'Keep Paperlark going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Balance now', '−£10,000'], ['Overdraft limit', '−£40,000'], ['Independent shops', '£60,000 a month, paid now'], ['Wrenfield’s', '£30,000 a month, paid in 90 days'], ['Wrenfield’s owes', '£120,000, due in month 3'], ['Printing', '45% of sales'], ['Fixed costs', '£36,000 a month'], ['Wrenfield’s', 'Paying late, closing shops']],
    diag: {
      baddebt: ['One big customer may never pay up', 'Bad debt risk', 'good', 'Spot on', 'Wrenfield’s owes £120,000 and buys on 90-day terms. If it fails, Paperlark loses months of money at once, and the signs are there: late payments and closing shops.'],
      costs: ['Printing costs have got too high', 'High costs', 'bad', 'Not this', 'Printing is 45% of the price of a card, normal for card makers. Costs aren’t what could sink Paperlark.'],
      timing: ['It waits far too long to be paid', 'Cash flow timing', 'meh', 'Half right', 'Ninety days is a long wait, and it squeezes the cash. But the bigger danger is that Wrenfield’s never pays at all.'],
      demand: ['People are sending fewer cards now', 'Falling demand', 'bad', 'Not this', 'The shops are still buying. Demand isn’t the problem: one big customer is.']
    },
    judge: { baddebt: 'You named the real problem: too much riding on a customer that might not pay.', timing: 'Half right. The wait hurt, but the risk of never being paid was the real problem.', costs: 'The real problem was a risky customer, not costs.', demand: 'The real problem was a risky customer, not demand.' },
    moves: {
      stop: { t: 'Stop selling to Wrenfield’s', short: 'Stop supplying', d: 'No more cards to Wrenfield’s, and no more 90-day waits. It still owes you the £120,000.', w: 'Now' },
      printer: { t: 'Ask the printer for 60 days to pay', short: 'Printer credit', d: 'Pay for the next two months of printing two months later, in months 3 and 4, plus a 2% fee.', w: 'Months 3 and 4', term: ['credit', 'What’s trade credit?'], who: 'your printer' },
      cashorder: { t: 'Make Wrenfield’s pay when it orders', short: 'Cash with order', d: 'New orders must be paid for up front. Wrenfield’s says it will then order only £20,000 a month.', w: 'Now', term: ['creditcontrol', 'What’s credit control?'] },
      factor: { t: 'Factor the Christmas invoice', short: 'Factoring', d: 'A factor pays you 80% of the £120,000 now and collects it from Wrenfield’s, for a 3% fee. If Wrenfield’s doesn’t pay, you pay the factor back.', w: 'Now', term: ['factoring', 'What’s factoring?'] },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£40,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,300 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      fair: { t: 'Find new shops at a trade fair', short: 'Trade fair', d: '£8,000 for a stand now. New independent shops should add £8,000 of sales a month from month 3.', w: 'From month 3' },
      early: { t: 'Offer Wrenfield’s 5% off to pay early', short: 'Early payment discount', d: 'If Wrenfield’s pays £30,000 of the Christmas invoice now, it can take 5% off that part.', w: 'Now', term: ['settlement', 'What’s an early payment discount?'] },
      insure: { t: 'Buy credit insurance', short: 'Credit insurance', d: '£7,200 now insures everything Wrenfield’s owes you. If it goes bust, the insurer pays 90% of the debt two months later.', w: 'Now', term: ['insurance', 'What’s credit insurance?'] }
    },
    clash: { 'stop|cashorder': 'you can’t stop selling to Wrenfield’s and change its terms' },
    cb: [{
      text: 'Wrenfield’s has gone into administration. It won’t pay the £120,000 it owes, or anything else.', status: 'Month 3: Wrenfield’s goes bust', past: 'Wrenfield’s went into administration in month 3.',
      line(h, past) {
        const out = [];
        if (h('factor')) out.push(past ? 'You had to pay the factor back, with its fee, in month 3.' : 'You have to pay the factor back, with its fee, this month.');
        if (h('early')) out.push(past ? 'You had already collected £28,500 of the invoice early.' : 'You’ve already collected £28,500 of the invoice early.');
        if (h('cashorder')) out.push(past ? 'Your new orders had been paid up front, so they were safe.' : 'Your new orders were paid up front, so they’re safe.');
        out.push(h('insure') ? (past ? 'Your insurer paid 90% of what Wrenfield’s owed, in month 5.' : 'Your insurer will pay 90% of what Wrenfield’s owed, in month 5.')
          : (past ? 'The rest became a bad debt: gone for good.' : 'The rest is now a bad debt: gone for good.'));
        return out.join(' ');
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Wrenfield’s fails' }, ...(has('insure') ? [{ at: 5, label: 'Insurer pays' }] : [])];
      return [...(has('factor') ? [{ at: 1, label: 'Factor pays' }] : []), { at: 3, label: 'Christmas money due' }];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'cashorder':
          if (!ok) return ['good', 'Right idea', 'Cash with order kept new debts at zero, but your other move left too little cash.'];
          if (has('insure')) return ['good', 'Fixed it', 'Making Wrenfield’s pay up front cost a third of its orders, but every card you sent it was paid for. When it went bust, it owed you nothing new.'];
          return ['good', 'The key move', 'Making Wrenfield’s pay up front cost a third of its orders, but every card you sent it was paid for. Its £120,000 Christmas invoice was still lost, though.'];
        case 'insure':
          if (has('cashorder')) return ['good', 'Smart extra', '£7,200 of credit insurance turned the lost Christmas invoice into £108,000 from the insurer in month 5. Without it, that £120,000 was gone.'];
          if (!ok) return ['meh', 'Too slow', 'The insurer would have paid 90% of what Wrenfield’s owed, but not until month 5, and the 90-day waits had already sunk Paperlark.'];
          return ['good', 'Saved the profit', 'The insurer paid 90% of what Wrenfield’s owed, in month 5. But until then, the 90-day waits kept the cash dangerously tight.'];
        case 'stop': return ['meh', ok ? 'Safe, but costly' : 'Not enough', 'Stopping supplies meant no more 90-day waits and no new debts, but you lost Wrenfield’s orders, and its £120,000 Christmas invoice was lost anyway.'];
        case 'printer': return ['bad', 'Backfired', 'Paying the printer later helped months 1 and 2, but the bills landed in months 3 and 4, just as Wrenfield’s failed and the Christmas money didn’t come.'];
        case 'factor': return ['bad', 'Backfired', `The factor paid ${has('early') ? '£72,000' : '£96,000'} up front, but with recourse: when Wrenfield’s failed, you had to pay it all back, plus the fee, in month 3.`];
        case 'loan':
          if (!ok && r.breach < 3) return ['bad', 'Too slow', `Approval took eight weeks, so the money was due in month 3. Paperlark went under in month ${r.breach}.`];
          return ['meh', 'Paid for losses', 'The loan landed in month 3 and covered some of the hole Wrenfield’s left, but it fixed nothing and added interest.'];
        case 'fair': return ['meh', ok ? 'Good idea, wrong time' : 'Bad timing', 'More shops spread the risk, which is the right long-term idea. But £8,000 went out in month 1 and the new sales only came from month 3.'];
        case 'early':
          if (has('insure')) return ['meh', 'Helped a little', 'Wrenfield’s paid £28,500 early, and the insurer covered 90% of the rest. The 5% discount cost £1,500.'];
          return ['meh', ok ? 'Saved a little' : 'Not enough', 'Wrenfield’s took the discount and paid £28,500 early, money you would otherwise have lost. But the other £90,000 was lost when it failed.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => (r.breach <= 2 ? `With no moves, printing Wrenfield’s cards while waiting 90 days for its money took the balance past the limit in month ${r.breach}, before the Christmas invoice was even due.`
      : `With no moves, the balance held on until Wrenfield’s failed. Without its £120,000, it went past the limit in month ${r.breach}.`),
    clue: 'So the curveball came: Wrenfield’s went into administration in month 3, as Lou’s note hinted: it was paying late and closing shops. The £120,000 Christmas invoice, and every order still unpaid, became a {{baddebt|bad debt}}. Factoring with recourse didn’t help: the debt came straight back.',
    lesson: ['Don’t let one customer sink you', ['Paperlark’s biggest risk was Wrenfield’s: £120,000 owed, more orders on 90-day terms, and every sign of trouble. When a customer that big fails, the money it owes becomes a {{baddebt|bad debt}}, and a small firm can fail with it.', 'Good {{creditcontrol|credit control}} limits the damage: make a risky customer pay up front, and {{insurance|insure}} what it already owes. {{recourse|Factoring with recourse}} doesn’t protect you, because the factor hands the debt back. And in the long run, more customers means less risk.']],
    best: ideal => `Make Wrenfield’s pay when it orders, and buy credit insurance. Cash with order means its new cards are paid for, even though it orders less, and the insurance turns the lost Christmas invoice into £108,000 in month 5. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'cash with order and credit insurance',
    words: ['baddebt', 'creditcontrol', 'insurance', 'recourse', 'settlement', 'credit'],
    terms: {
      insurance: ['Credit insurance', 'Insurance that pays out if a customer can’t pay what it owes. You pay a premium, and the insurer covers most of the loss.'],
      settlement: ['Early payment discount', 'A small discount for customers who pay sooner. It brings cash in early, but you give up some of the money.'],
      recourse: ['Factoring with recourse', 'If the customer never pays, you must pay the factor back. The factor brings cash in early, but you keep the risk of a bad debt.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, shops and the printer'
  };

  /* ================= Sunday ================= */
  const sun = {
    day: 'Sunday', dd: 'Sun', num: 20, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
    company: 'Sablewood Hotel', name: 'Sablewood', art: 'hotel', chart: { lo: -70000, hi: 60000 },
    pills: ['Hotel', '60 rooms', 'Trading 30 years', 'Half empty midweek'],
    hook: 'Empty rooms, housekeepers walking out and a big customer paying later and later. Can you fix all three?',
    lede: 'Sablewood is a 60-room hotel near an airport, with a busy conference suite. It sells about 1,000 room-nights a month, out of 1,800, at £90 a night.',
    feature: { h: 'The empty rooms', p: 'Sablewood fills up at weekends but is half empty midweek. Its fixed costs are the same either way. Each night it does sell costs only £22 in cleaning, laundry and breakfast, so every empty room is £68 of contribution lost.',
      rows: [['Each month', '1,000 room-nights, less £22 each', '+£68,000', 'in'], ['Each month', 'Wages, business rates, energy and repairs', '−£76,000'], ['Each month', 'Agency cleaners and hiring, and rising', '−£8,000']] },
    numbers: [['Cash in the bank', '£0'], ['{{overdraft|Overdraft}} limit', '£50,000'], ['Rooms', '1,800 room-nights a month', '1,000 sold: {{capacity|capacity utilisation}} 56%'], ['Housekeepers', '24, on the legal minimum', '{{turnover|Labour turnover}} 70% a year'], ['Corvel Events', '£20,000 of conferences a month', 'Owes £40,000, due in months 1 and 2'], ['Northbound Air', 'Wants 20 rooms a night for crews', '£60 a night, from month 2']],
    fcNote: 'Month-end bank balance if nothing changes. Corvel’s new 90-day terms leave a gap in month 3, and on this forecast Sablewood goes past its limit in month 4.',
    notes: [['Corvel has asked for 90 days to pay from now on, instead of 60. I said yes: they’re our biggest customer.', 'Nadia, sales'], ['Kipzone, the budget hotel chain, is opening 200 rooms by the airport roundabout this winter.', 'Airport Business News']],
    rule: 'If the balance ends any month below −£50,000, the bank pulls the overdraft and Sablewood goes into {{administration|administration}}.',
    job: 'Take Sablewood through the next six months, and keep as much profit and goodwill as you can. Today you can pick up to three moves.',
    glance: [['Cash now', '£0'], ['Overdraft limit', '−£50,000'], ['Rooms sold', '1,000 of 1,800 a month'], ['A night', '£90, costs £22'], ['Fixed costs', '£76,000 a month'], ['Agency and hiring', '£8,000 a month, rising'], ['Corvel Events', '£20,000 a month, paid in 90 days'], ['Kipzone', '200 rooms, opening this winter']],
    diag: {
      prices: ['Its rooms cost too much for the area', 'Pricing', 'bad', 'Not this', 'At £90 a night, Sablewood is priced like the other airport hotels, and it’s full at weekends. Cutting prices would lose money on every room it already sells.'],
      empty: ['Too many rooms sit empty, costs go on', 'Spare capacity', 'good', 'Spot on', 'Sablewood sells 1,000 of its 1,800 room-nights. Its fixed costs are the same either way, and each empty room is £68 of contribution lost. Fill the rooms, and the costs are covered.'],
      tired: ['The rooms look tired and out of date', 'Quality', 'bad', 'Not this', 'Guests aren’t complaining about the rooms. The trouble is how many of them stand empty.'],
      staff: ['Housekeepers keep leaving for better jobs', 'Labour turnover', 'meh', 'Half right', 'Housekeepers do keep leaving, and that costs money and rooms that can’t be sold. But even fully staffed, Sablewood would be half empty midweek.']
    },
    judge: { empty: 'You named the real problem: too many empty rooms.', staff: 'Half right. Staff leaving hurt, but empty rooms were the real problem.', prices: 'The real problem was empty rooms, not prices.', tired: 'The real problem was empty rooms, not how they look.' },
    moves: {
      crew: { t: 'Sign Northbound Air’s crew contract', short: 'Crew contract', d: '20 rooms every night for airline crews from month 2, at £60 a night, paid monthly. £8,000 now for blackout blinds and late meals.', w: 'From month 2', term: ['special', 'What’s a special order?'] },
      roomhop: { t: 'List the rooms on Roomhopper', short: 'Booking site', d: 'A big booking site that could fill 150 more room-nights a month. It takes 18% commission and pays a month after each stay. Some regulars will book through it too.', w: 'Now' },
      cutrates: { t: 'Cut room prices to £72', short: 'Cut prices', d: 'A 20% cut on every room, to compete with the budget hotels.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
      pay: { t: 'Pay housekeepers £1 an hour more', short: 'Pay rise', d: '£4,000 a month for all 24 housekeepers, to stop them leaving.', w: 'From month 1', term: ['turnover', 'What’s labour turnover?'] },
      agency: { t: 'Block-book agency cleaners', short: 'Agency deal', d: 'A six-month deal with one agency: shifts 25% cheaper, but at least £5,000 a month.', w: 'Months 1 to 6', who: 'your guests' },
      upfront: { t: 'Make Corvel pay before each conference', short: 'Payment up front', d: 'No more credit: Corvel pays before each conference starts. It says it will move a quarter of its conferences elsewhere.', w: 'Now', term: ['creditcontrol', 'What’s credit control?'] },
      factor: { t: 'Factor Corvel’s invoices', short: 'Factoring', d: 'A factor pays 80% of each Corvel invoice after the conference, and the rest, less 3%, when Corvel pays. If Corvel doesn’t pay, you pay the factor back.', w: 'Now', term: ['factoring', 'What’s factoring?'] },
      refurb: { t: 'Refurbish 20 rooms', short: 'Refurbish', d: '£40,000 now, with the rooms closed for most of month 1. Refurbished rooms earn about £4,000 a month more from month 3.', w: 'Now', term: ['capex', 'What’s capital spending?'] },
      closerest: { t: 'Close the restaurant on weekday evenings', short: 'Close the restaurant', d: 'Saves £2,000 a month after lost dinner sales. Some guests will stay elsewhere.', w: 'Now', who: 'your guests and chefs' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£50,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,600 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'upfront|factor': 'with Corvel paying up front, there are no invoices to factor', 'crew|closerest': 'Northbound’s crews need dinner when they land', 'pay|agency': 'with the pay rise, your own housekeepers fill the shifts' },
    cb: [{
      text: 'Kipzone has opened by the airport roundabout, with rooms at £29 a night for its first three months.', status: 'Month 2: Kipzone opens', past: 'Kipzone opened with £29 rooms in month 2.',
      line(h, past) {
        const out = [past ? 'Sablewood lost about 80 room-nights a month of guests who just wanted a cheap bed.' : 'Sablewood loses about 80 room-nights a month of guests who just want a cheap bed.'];
        if (h('cutrates')) out.push(past ? 'Even at £72, you couldn’t compete with £29.' : 'Even at £72, you can’t compete with £29.');
        if (h('roomhop')) out.push(past ? 'And most of your Roomhopper bargain hunters went to Kipzone too.' : 'And most of your Roomhopper bargain hunters are going to Kipzone too.');
        if (h('crew')) out.push(past ? 'But Northbound’s crews were under contract, so they stayed.' : 'But Northbound’s crews are under contract, so they’re staying.');
        return out.join(' ');
      }
    }, {
      text: 'Corvel Events has gone into administration. It won’t pay what it owes, and its conferences are cancelled.', status: 'Month 4: Corvel goes bust', past: 'Corvel Events went into administration in month 4.',
      line(h, past) {
        if (h('upfront')) return past ? 'Corvel had paid for every conference before it started, so it owed you nothing.' : 'Corvel paid for every conference before it started, so it owes you nothing.';
        if (h('factor')) return past ? 'You had to pay the factor back for Corvel’s three unpaid invoices: about £50,000, in month 4.' : 'You have to pay the factor back for Corvel’s three unpaid invoices: about £50,000, this month.';
        return past ? 'Its invoices for months 1 to 3, £60,000, became a bad debt.' : 'Its invoices for months 1 to 3, £60,000, are now a bad debt.';
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (seen >= 1) out.push({ at: 2, label: 'Kipzone opens' });
      else if (has('crew')) out.push({ at: 2, label: 'Crews arrive' });
      if (seen >= 2) out.push({ at: 4, label: 'Corvel goes bust' });
      else if (!has('upfront') && !has('factor')) out.push({ at: 3, label: 'Corvel’s 90 days' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived, all = has('crew') && has('pay') && has('upfront');
      switch (id) {
        case 'crew':
          if (!ok) return ['good', 'Right idea', 'Filling empty rooms with crews was the answer, but your other moves left too little cash.'];
          if (!has('pay')) return ['good', 'Right move', '£60 is below the £90 room rate, but each crew room costs only £22, and the rooms were empty anyway. Without the pay rise, though, the extra rooms meant even more agency cleaning, and the housekeepers were stretched thinner still.'];
          return ['good', all ? 'Fixed it' : 'The key move', '£60 is below the £90 room rate, but each crew room costs only £22, and the rooms were empty anyway. 600 room-nights a month added £22,800 of contribution, and the crews were under contract when Kipzone opened.'];
        case 'pay':
          if (!has('crew')) return ['meh', ok ? 'Half the fix' : 'Not enough', 'Paying £1 an hour more stopped the housekeepers leaving and every room could be sold again. But the rooms still stood half empty midweek.'];
          return ['good', all ? 'Fixed it' : 'The key move', 'Paying £1 an hour more stopped the housekeepers leaving. Agency bills fell from £5,000 to £1,000 a month, hiring costs almost vanished, and every room could be cleaned and sold again.'];
        case 'upfront':
          if (!ok) return ['good', 'Right idea', 'Payment up front meant Corvel’s collapse cost you nothing, but the empty rooms sank Sablewood first.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'Corvel moved a quarter of its conferences elsewhere, but every one it kept was paid for before it began. When Corvel went bust in month 4, it owed Sablewood nothing.'];
        case 'roomhop': return ['meh', ok ? 'Fair-weather guests' : 'Not enough', 'Roomhopper filled some rooms, but its guests were bargain hunters: once Kipzone opened at £29, most of them went there. And regulars who now booked through the site cost 18% commission.'];
        case 'cutrates': return ['bad', 'Made it worse', 'Guests here aren’t very price sensitive (PED −0.8): a 20% cut filled only 16% more rooms, and every room earned £18 less. Contribution fell by about £10,000 a month, and Kipzone was still cheaper.'];
        case 'agency': return ['meh', ok ? 'Cheaper leak' : 'Not enough', 'Cheaper agency shifts cut the cleaning bill a little, but housekeepers kept leaving, and you paid for at least £5,000 of shifts a month. Guests noticed the agency cleaners didn’t know the hotel.'];
        case 'factor': return ['bad', 'Backfired', 'The factor paid 80% of each Corvel invoice early, but with recourse: when Corvel failed, you had to pay back about £50,000 in month 4.'];
        case 'refurb': return ['bad', 'Bad timing', 'The refurb cost £40,000 in month 1, with rooms closed, and earned only £4,000 a month from month 3. Nicer rooms didn’t fill the empty ones.'];
        case 'closerest': return ['bad', 'Made it worse', 'Closing the restaurant saved £2,000 a month, but guests who wanted dinner stayed elsewhere, about 40 room-nights a month, and the chefs lost shifts.'];
        case 'loan':
          if (has('crew') && has('pay')) return ['meh', 'Not needed', 'With the rooms filling and the team staying, the loan only added interest: about £1,500 in the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Sablewood through the gaps, but it fixed nothing.'] : ['bad', 'Too slow', `The loan landed in month 3, but Sablewood was still losing money every month, and it went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the rooms stayed half empty, housekeepers kept leaving and Corvel’s 90-day terms left a gap in month 3. The balance went past the limit in month ${r.breach}.`,
    clue: 'Both warnings came true. In month 2 Kipzone opened with £29 rooms, and guests who just wanted a cheap bed went there. In month 4 Corvel, which had just asked for longer to pay, went bust with three months of invoices unpaid. The plans that relied on bargain hunters, or on Corvel’s money, paid for it.',
    lesson: ['Fill the rooms, keep the team, protect the cash', ['Sablewood’s biggest problem was {{capacity|spare capacity}}: 800 empty room-nights a month while the fixed costs carried on. Northbound’s £60 looked cheap, but each crew room cost only £22, so the contract filled the rooms with {{contribution|contribution}}, and crews under contract can’t be lured away by Kipzone.', 'Two more threats needed their own answers. A pay rise stopped the housekeepers leaving, so every room could be cleaned and sold, and making Corvel pay up front meant its collapse cost nothing. Everything from this week, in one case.']],
    best: ideal => `Sign Northbound’s crew contract, pay housekeepers £1 an hour more, and make Corvel pay before each conference. The crews fill 600 empty room-nights a month, the pay rise keeps the team and the rooms ready, and when Corvel goes bust it owes you nothing. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the crew contract, the pay rise and payment up front',
    words: ['capacity', 'contribution', 'special', 'turnover', 'baddebt', 'creditcontrol', 'factoring', 'ped'],
    terms: {
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.8, a 20% price cut fills only about 16% more rooms, so revenue falls. Demand is price inelastic.']
    },
    peopleWho: 'your housekeepers',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, guests and suppliers'
  };

  return { terms, days: { mon2: mon, tue2: tue, wed2: wed, thu2: thu, fri2: fri, sat2: sat, sun2: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS2;
