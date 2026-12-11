/* Turnaround: the words for each Daily Case. Every company and person here is made up.
   {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. */
const WORDS = (f, CASES) => {
  const { gbp } = f;
  const C = Object.fromEntries(CASES.map(K => [K.id, K]));
  const at = r => `${gbp(r.own[r.roomM])} in month ${r.roomM}`;
  const room = r => gbp(r.lowRoom);

  const terms = {
    cashflow: ['Cash flow', 'The money coming into and going out of a business over time. A business can make a profit and still run out of cash if the money arrives after the bills are due.'],
    liquidity: ['Liquidity', 'How easily a business can pay its bills when they fall due.'],
    overdraft: ['Overdraft', 'An agreement with the bank that lets your balance go below zero, up to a limit. Go past the limit and the bank can demand its money back. The bank can also cut the limit at short notice.'],
    administration: ['Administration', 'When a company can’t pay its debts, an administrator takes control to try to rescue the business or sell what it owns.'],
    morale: ['Morale', 'How positive staff feel about their work. When morale falls, output usually falls too, and more people leave.'],
    factoring: ['Factoring', 'Selling an unpaid invoice to a factoring company. It pays you most of the invoice now, collects the money from your customer later, and keeps a fee.'],
    credit: ['Trade credit', 'Buying now and paying your supplier later. Asking for more time helps your cash, but you may lose discounts and goodwill.'],
    loan: ['Bank loan', 'Money borrowed from a bank and paid back in monthly instalments, with interest, over an agreed time.'],
    redundancy: ['Redundancy', 'Ending jobs the business no longer needs. Staff who lose their jobs are usually owed redundancy pay.'],
    leaseback: ['Sale and leaseback', 'Selling something you own, like machinery, then renting it back. You get cash now but pay rent from then on.'],
    overtrading: ['Overtrading', 'Growing faster than your cash can support: taking on more work than you can afford to pay for up front.'],
    stakeholders: ['Stakeholders', 'Everyone affected by a business: staff, customers, suppliers, owners, lenders and the local community.'],
    lease: ['Leasing', 'Paying a monthly fee to use something, like a van or a machine, instead of buying it outright. It spreads the cost, but usually costs more in total.'],
    capex: ['Capital spending', 'Spending on things a business keeps and uses for years, like vans, machines and buildings.']
  };

  /* ================= Monday ================= */
  const mon = (() => {
    const { SALE, LOAN } = C.mon.calc;
    return {
      day: 'Monday', dd: 'Mon', num: 7, level: 'Gentle', pips: 1, wk: '', mins: 5,
      company: 'Fernhollow Cycles', name: 'Fernhollow', art: 'bike', chart: { lo: -80000, hi: 160000 },
      pills: ['E-bike maker', '22 staff', 'Trading 4 years', 'Profitable'],
      hook: 'Busy, profitable and weeks away from running out of cash. Can you keep it going for six months?',
      lede: 'Fernhollow builds e-bikes in a workshop on the edge of a market town. Business is good, and it has just won its biggest order ever.',
      feature: { h: 'The big order', p: 'Northway Outdoor, a chain of outdoor shops, wants 120 e-bikes for £180,000. They cost £126,000 to make, so the order makes £54,000 profit: a 30% {{margin|margin}}.',
        rows: [['Month 1', 'Parts and wages', '−£52,000'], ['Month 2', 'Frame supplier', '−£48,000'], ['Month 3', 'Motors and batteries', '−£26,000'], ['Month 4', 'Northway pays, 90 days after delivery', '+£180,000', 'in']] },
      numbers: [['Cash in the bank', '£18,000'], ['{{overdraft|Overdraft}} limit', '£40,000', 'The bank won’t raise it'], ['Normal trading', '+£12,000 a month', 'Sales £80,000, costs £68,000'], ['{{ped|Price elasticity of demand}}', '−0.8', 'It’s winter'], ['Staff {{morale|morale}}', 'Good', '{{turnover|Labour turnover}} 6% a year']],
      fcNote: 'Month-end bank balance, assuming Northway pays on time. Red points are past the overdraft limit: on this forecast, Fernhollow goes under in month 2.',
      notes: [['Heads up: Northway paid its last two invoices 4 and 5 weeks late.', 'Sam, finance']],
      rule: 'If the balance ends any month below −£40,000, the bank pulls the overdraft and Fernhollow goes into {{administration|administration}}.',
      job: 'Keep Fernhollow going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£18,000'], ['Overdraft limit', '−£40,000'], ['Normal trading', '+£12,000 a month'], ['Order bills, months 1 to 3', '£52k, £48k, £26k'], ['Northway pays, month 4', '£180,000'], ['Price elasticity', '−0.8'], ['Northway’s last two invoices', '4 and 5 weeks late']],
      diag: {
        demand: ['Customers are going off e-bikes', 'Falling demand', 'bad', 'Not this', 'Nothing says demand is falling: normal trading still brings in £12,000 a month, and Northway has just placed a big order.'],
        costs: ['The bikes cost too much to make', 'High costs', 'bad', 'Not this', 'The order costs £126,000 and sells for £180,000, a healthy 30% margin. Costs aren’t the problem.'],
        timing: ['The money goes out before it comes in', 'Cash flow timing', 'good', 'Spot on', 'Fernhollow pays £126,000 in months 1 to 3 but isn’t paid until month 4. It’s a cash flow problem, not a profit problem.'],
        overtrading: ['It took on an order too big for its cash', 'Overtrading', 'meh', 'Half right', 'Taking the order does stretch Fernhollow’s cash, but the order is worth having. The real trouble is when the money moves: out in months 1 to 3, in from month 4.']
      },
      judge: { timing: 'You named the real problem: cash flow timing.', overtrading: 'Half right. The order stretched the cash, but timing was the real problem.', demand: 'The real problem was cash flow timing, not demand.', costs: 'The real problem was cash flow timing, not costs.' },
      moves: {
        sale: { t: 'Winter sale', short: 'Winter sale', d: 'Cut prices by 15% for three months to bring cash in faster.', w: 'Months 1 to 3' },
        supplier: { t: 'Ask the frame supplier for more time', short: 'Supplier credit', d: 'Pay the £48,000 frame bill two months later, in month 4. You lose a £1,000 early-payment discount.', w: 'Month 4', term: ['credit', 'What’s trade credit?'], who: 'the frame supplier' },
        loan: { t: 'Take out a bank loan', short: 'Bank loan', d: `£60,000 over three years at 9% interest. Approval takes eight weeks, so the money lands in month 3. Repayments of ${gbp(LOAN.pay)} a month start in month 4.`, w: 'Month 3', term: ['loan', 'How do loans work?'] },
        redund: { t: 'Make four staff redundant', short: 'Redundancies', d: '£16,000 of redundancy pay now. Saves £9,000 a month in wages from month 3. Morale will take a hit.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' },
        factor: { t: 'Factor the Northway invoice', short: 'Factoring', d: 'A factoring company pays you 80% of the invoice (£144,000) now and collects from Northway. Its fee is 4% (£7,200). You get the other £28,800 when Northway pays.', w: 'Now', term: ['factoring', 'What’s factoring?'] },
        spring: { t: 'Spring marketing push', short: 'Marketing push', d: 'Spend £15,000 now on a spring campaign. Expected to bring in an extra £4,000 a month from month 4.', w: 'Now' },
        leaseback: { t: 'Sale and leaseback', short: 'Sale and leaseback', d: 'Sell the workshop machinery to a leasing company for £50,000 now, then rent it back for £2,000 a month.', w: 'Now', term: ['leaseback', 'What’s a leaseback?'] },
        cancel: { t: 'Cancel the Northway order', short: 'Cancel the order', d: 'No £126,000 of costs, but no £180,000 either. Northway won’t order again.', w: 'Now', who: 'Northway' }
      },
      clash: { 'cancel|supplier': 'with the order cancelled, there’s nothing to pay the supplier for', 'cancel|factor': 'with the order cancelled, there’s nothing to factor' },
      cb: [{
        text: 'Northway hasn’t paid. Its £180,000 will now arrive a month late, in month 5.', status: 'Month 4: Northway’s payment is due', past: 'Northway paid a month late, in month 5.',
        line(h, past) {
          if (h('cancel')) return past ? 'You had cancelled Northway’s order, so it didn’t touch you.' : 'You cancelled Northway’s order, so this doesn’t touch you.';
          if (h('factor')) return past ? 'The factor had already paid you £144,000, so the wait was mostly its problem. Your last £28,800 arrived in month 5.' : 'The factor has already paid you £144,000, so the wait is mostly its problem. Your last £28,800 now arrives in month 5.';
          if (h('supplier')) return past ? 'And your £49,000 frame bill fell due in month 4.' : 'And your £49,000 frame bill is due this month.';
          return past ? 'That made month 4 tighter than planned.' : 'Month 4 will be tighter than planned.';
        }
      }],
      marks({ ph, seen, has, r, done }) {
        if (has('cancel')) return [];
        if (ph === 'fc' || ph === 'mini') return [{ at: 4, label: 'Northway pays' }];
        if (!seen) return [{ at: 4, label: 'Northway due', dim: ph === 'result' }];
        const late = done && r && !r.survived && r.breach < 5;
        return [{ at: 4, dim: true }, { at: 5, label: has('factor') ? 'Factor pays the rest' : late ? 'Northway pays, too late' : 'Northway pays' }];
      },
      verdict(id, r, has) {
        const ok = r.survived;
        switch (id) {
          case 'factor': return ['good', 'Fixed it', '£144,000 landed in month 1, just as the bills started. The fee cost £7,200, and when Northway paid late, the factor had already paid you.'];
          case 'supplier':
            if (has('factor')) return ['meh', 'Not needed', 'The factor had already closed the gap. Paying the frame supplier late only cost a £1,000 discount and some goodwill.'];
            if (!ok && r.breach === 4) return ['bad', 'Backfired', 'It moved the £48,000 frame bill into month 4, the month Northway was due to pay. Northway paid late, as Sam’s note warned, so the bill landed with nothing to cover it.'];
            if (!ok) return ['bad', 'Not enough', 'Moving the frame bill to month 4 helped month 2, but the gap opened too wide before then.'];
            return ['meh', 'Bought time', 'Moving the frame bill to month 4 eased months 2 and 3. But that’s the month Northway was due, and Northway paid late, so month 4 got tight. It also cost a £1,000 discount and the supplier’s goodwill.'];
          case 'loan':
            if (has('factor') || has('cancel')) return ['meh', 'Not needed', `${has('factor') ? 'The factor had already closed the gap' : 'With the order cancelled there was no gap'}, so the loan only added interest: ${gbp(LOAN.interest)} in the six months, and more after.`];
            if (!ok) return ['bad', 'Too slow', `A loan is sensible finance for a profitable firm, but approval took eight weeks. The money was due in month 3, and Fernhollow went under in month ${r.breach}.`];
            return ['meh', 'Right idea', `A loan suits a profitable firm with a short gap. It landed in month 3, and ${has('supplier') ? 'pushing the frame bill back' : has('leaseback') ? 'the leaseback cash' : 'your stake'} held things together until then. Interest cost ${gbp(LOAN.interest)} in the six months.`];
          case 'redund': return ['bad', ok ? 'Wrong tool' : 'Made it worse', 'Redundancy pay cost £16,000 in month 1, and the wage savings only began in month 3. Morale fell, and output dropped by about £3,000 a month. Cutting jobs doesn’t fix a timing gap.'];
          case 'sale': return ['bad', 'Made it worse', `Demand is price inelastic (PED −0.8), so a 15% price cut lifted sales by only 12%. Revenue fell ${gbp(SALE.revDrop)} a month and the extra bikes cost ${gbp(SALE.costRise)} more to make: ${gbp(-SALE.delta)} less cash each month of the sale.`];
          case 'spring': return ok ? ['meh', 'Not yet', 'You could afford it, but it earned back only £12,000 of its £15,000 inside the six months.'] : ['bad', 'Bad timing', 'Spending £15,000 in month 1 deepened the gap at its worst point. The spring sales came after the danger had passed.'];
          case 'leaseback':
            if (has('factor')) return ['meh', 'Not needed', 'The factor had already closed the gap. The leaseback added £2,000 a month in rent for machines you used to own.'];
            if (has('cancel')) return ['meh', 'Not needed', 'With the order cancelled there was no gap, so this just swapped machines you owned for £2,000 a month in rent.'];
            if (ok) return ['meh', 'Expensive help', `£50,000 helped, but the balance still fell to ${gbp(r.lowOwn)}${r.stake ? ' before your stake' : ''}. And the £2,000 a month carries on long after the crisis: £24,000 a year for machines you used to own.`];
            return ['bad', 'Not enough', '£50,000 helped, but your other move dug the gap deeper, and together they couldn’t cover it.'];
          case 'cancel': return ['meh', 'Safe, but costly', 'Cancelling closed the gap, but it threw away £54,000 of profit and Northway’s trust. Surviving is only half the job.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, the forecast played out, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: Northway paid a month late, in month 5 instead of month 4. It broke the plans that moved the £48,000 frame bill into month 4 without enough cash behind it. Reading the note and leaving headroom was the defence.',
      lesson: ['Profit isn’t cash', ['Fernhollow was profitable all along: the order alone makes £54,000. It nearly failed because £126,000 had to go out in months 1 to 3, and the £180,000 didn’t come in until month 4, then 5. That gap is a {{cashflow|cash flow}} problem, a problem of {{liquidity|liquidity}}, and it catches out plenty of growing firms.', 'Good fixes close the gap without giving the profit away: bring cash in sooner, like factoring, or push payments later, as long as they don’t land in the month a slow payer is due.']],
      best: ideal => `Factor the Northway invoice, and nothing else. It turns the invoice into £144,000 of cash in month 1, just as the bills start, so the balance never drops below ${gbp(ideal.lowOwn)}. It also hands Northway’s slow paying to the factor, which is what Sam’s note was hinting at. Any second move only adds cost.`,
      bestName: 'factoring',
      words: ['cashflow', 'liquidity', 'overdraft', 'factoring', 'credit', 'ped', 'leaseback', 'overtrading'],
      terms: {
        margin: ['Profit margin', 'Profit as a share of the selling price. The Northway order makes £54,000 on £180,000: a 30% margin.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.8, a 10% price cut raises sales by about 8%. Between 0 and −1, demand is price inelastic, so cutting the price brings in less revenue.'],
        turnover: ['Labour turnover', 'The share of staff who leave in a year. 6% is low: people like working here.']
      },
      pool: 'the order’s £54,000 profit', poolShort: 'the order’s profit', poolAll: 'Cancelling the order gave up all £54,000 of its profit.',
      everyone: 'staff, suppliers and customers'
    };
  })();

  /* ================= Tuesday ================= */
  const tue = (() => {
    const { CUT } = C.tue.calc;
    return {
      day: 'Tuesday', dd: 'Tue', num: 8, level: 'Steady', pips: 2, wk: '', mins: 5,
      company: 'Gullrock Creamery', name: 'Gullrock', art: 'van', chart: { lo: -60000, hi: 40000 },
      pills: ['Ice cream maker', '9 staff', 'Trading 11 years', 'Seasonal'],
      hook: 'Sunny summers, slow winters, and a new van to pay for. Can you get it through to the spring?',
      lede: 'Gullrock makes ice cream in a seaside town. It sells from its own parlour on the seafront and delivers to 30 shops and cafés along the coast. Summers are busy. Winters are slow, and every year the cash runs low until Easter.',
      feature: { h: 'The new van', p: 'The 12-year-old freezer van does every delivery, and it’s wearing out. A new one costs £36,000, paid on delivery in month 2, so it’s ready long before the summer.',
        rows: [['Months 1–4', 'Winter trading, December to March', '−£27,000'], ['Month 2', 'New freezer van, paid on delivery', '−£36,000'], ['Months 5–6', 'Easter and May trading', '+£28,000', 'in']] },
      numbers: [['Cash in the bank', '£20,000'], ['{{overdraft|Overdraft}} limit', '£35,000', 'The bank is happy to talk'], ['Winter trading', '−£4,000 to −£9,000 a month', 'Rent, wages and freezers don’t stop'], ['Spring trading', '+£12,000 in April, +£16,000 in May'], ['{{ped|Price elasticity}} in winter', '−0.3', 'Few people want ice cream in January'], ['Staff', '9', 'Including two winter staff on permanent contracts']],
      fcNote: 'Month-end bank balance if the new van is bought in month 2, as planned. On this forecast, Gullrock goes past its limit in month 3.',
      notes: [['The old van’s compressor is on its last legs. I wouldn’t trust it past February.', 'Jo, workshop']],
      rule: 'If the balance ends any month below −£35,000, the bank pulls the overdraft and Gullrock goes into {{administration|administration}}.',
      job: 'Keep Gullrock going for six months, to the end of May, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£20,000'], ['Overdraft limit', '−£35,000'], ['Winter, months 1 to 4', '−£4k, −£9k, −£8k, −£6k'], ['New van, month 2', '£36,000'], ['Easter and May', '+£12k, +£16k'], ['Winter price elasticity', '−0.3'], ['The old van', 'Won’t last past February']],
      diag: {
        demand: ['People have gone off its ice cream lately', 'Falling demand', 'bad', 'Not this', 'Winter sales are where they always are, and the summer was busy. Nothing says people have gone off it.'],
        season: ['Ice cream doesn’t sell in winter', 'Seasonal demand', 'meh', 'Half right', 'Winter is always slow, and Gullrock has got through eleven of them. What’s different this year is a £36,000 bill landing in the quietest months.'],
        van: ['A big bill lands in the quiet months', 'Capital spending at the wrong time', 'good', 'Spot on', 'A normal winter dips but survives. Paying £36,000 for the van in January is what pushes Gullrock past its limit. Spread that cost, and the winter is manageable.'],
        staff: ['It has too many staff for the winter', 'High costs', 'bad', 'Not this', 'Wages are steady all year, and Gullrock needs its team for the summer rush. Staff costs aren’t what changed.']
      },
      judge: { van: 'You named the real problem: a big capital bill in the quietest months.', season: 'Half right. Winter is always slow, but the van bill was the real problem.', demand: 'The real problem was the van bill landing in winter, not demand.', staff: 'The real problem was the van bill landing in winter, not staff costs.' },
      moves: {
        delay: { t: 'Put off the new van until May', short: 'Delay the van', d: 'Keep the old van running and buy the new one in month 6, when the spring cash is in. No extra cost, as long as the old van lasts.', w: 'Month 6' },
        lease: { t: 'Lease the new van instead', short: 'Lease the van', d: 'Get the new van in month 2 on a lease: £900 a month instead of £36,000 up front. Over the lease, it costs about £1,500 more than buying.', w: 'From month 2', term: ['lease', 'What’s leasing?'] },
        overdraft: { t: 'Ask the bank for a winter overdraft', short: 'Winter overdraft', d: 'The bank will raise the limit to £50,000 until April, then back to £35,000 in May. A £750 fee, plus about £150 a month of extra interest.', w: 'Months 1 to 5', term: ['overdraft', 'What’s an overdraft?'] },
        vouchers: { t: 'Sell ice cream vouchers for Christmas', short: 'Christmas vouchers', d: 'Sell summer vouchers as presents at the Christmas market: £7,000 comes in now. Each one buys 10% extra ice cream in summer, worth £700 in all.', w: 'Now', term: ['advance', 'What’s cash in advance?'] },
        menu: { t: 'Add hot drinks and waffles', short: 'Winter menu', d: 'Buy a coffee machine and waffle irons for £6,000, and sell hot food in the parlour all winter: about £1,000 a month extra from month 2.', w: 'Now', term: ['diversify', 'What’s diversification?'] },
        weekends: { t: 'Open at weekends only until spring', short: 'Weekends only', d: 'Close the parlour Monday to Thursday in months 2 to 4. Saves £2,500 a month in wages and heating, but loses about £1,000 a month of sales. Staff lose hours.', w: 'Months 2 to 4', who: 'your staff' },
        pricecut: { t: 'Cut winter prices by 20%', short: 'Winter price cut', d: 'A 20% discount in the parlour from December to March, to tempt more winter customers in.', w: 'Months 1 to 4', term: ['ped', 'What’s price elasticity?'] },
        redund: { t: 'Make the two winter staff redundant', short: 'Redundancies', d: '£5,000 of redundancy pay now, then £3,000 a month saved from month 2. You’ll have to hire and train new people before the summer.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' }
      },
      clash: { 'delay|lease': 'you can’t lease the new van now and buy it in May' },
      cb: [{
        text: 'The old van’s compressor has died, a month after Jo said it would.', status: 'Month 4: the old van breaks down', past: 'The old van broke down for good in month 4.',
        line(h, past) {
          if (h('delay')) return past ? 'You had put off the new van, so you had to buy it there and then: £36,000 in month 4, plus £3,000 of deliveries lost while it was off the road.' : 'You put off the new van, so you have to buy it now: £36,000 this month, plus £3,000 of deliveries lost while it’s off the road.';
          if (h('lease')) return past ? 'Your leased van had been on the road since month 2, so it didn’t matter.' : 'Your leased van has been on the road since month 2, so it doesn’t matter.';
          return past ? 'Your new van had arrived in month 2, so it didn’t matter.' : 'Your new van arrived in month 2, so it doesn’t matter.';
        }
      }],
      marks({ ph, seen, has }) {
        if (has('delay')) return seen ? [{ at: 4, label: 'Old van dies' }] : [{ at: 6, label: 'New van' }];
        return [{ at: 2, label: has('lease') ? 'Lease starts' : 'New van' }, { at: 5, label: 'Easter' }];
      },
      verdict(id, r, has) {
        const ok = r.survived;
        switch (id) {
          case 'lease':
            if (has('vouchers')) return ['good', 'Fixed it', 'Spreading the van over £900 a month took the £36,000 spike out of January. It costs about £1,500 more than buying, and when the old van died in month 4, you had already moved on.'];
            if (!ok) return ['good', 'Right idea', 'Leasing took the £36,000 spike out of January, but your other move dug a new hole.'];
            return ['good', 'The key move', `Spreading the van over £900 a month took the £36,000 spike out of January. ${r.parts.cash < 30 ? `On its own, though, the winter still pulled the balance down to ${at(r)}, only ${room(r)} above the limit.` : 'With the van leased, the winter was manageable.'}`];
          case 'delay':
            if (!ok && r.breach === 4) return ['bad', 'Backfired', 'Putting off the van looked free, but Jo’s note warned the old one wouldn’t last. It died in month 4, so you had to buy the new van in a hurry, in the tightest month, and lost £3,000 of deliveries.'];
            if (!ok) return ['bad', 'Not enough', 'Putting off the van eased January, but the old van died in month 4 and the bill came anyway.'];
            return ['meh', 'Risky', `The old van died in month 4, so you had to buy the new one in a hurry and lost £3,000 of deliveries. You got away with it, just: the balance fell to ${at(r)}.`];
          case 'overdraft':
            if (has('lease')) return ['meh', 'Not needed', 'With the van leased, the winter was manageable inside the normal limit. The winter overdraft just cost about £1,500 in fees and interest.'];
            if (!ok) return ['bad', 'Not enough', 'A winter overdraft is the classic fix for a seasonal dip, but even the higher limit couldn’t carry the van bill and your other move.'];
            return ['meh', 'Thin margin', `A winter overdraft is the classic fix for a seasonal dip. But with the £36,000 van bill on top, you came within ${room(r)} of the limit, and it cost about £1,500.`];
          case 'vouchers':
            if (has('lease')) return ['good', 'Smart extra', 'Selling vouchers at Christmas brought £7,000 of summer money in when you needed it most, for £700 of extra ice cream later. Cash in advance at its best.'];
            if (ok) return ['meh', 'Helped', '£7,000 at Christmas helped, but it couldn’t cover a £36,000 van bill on its own.'];
            return ['bad', 'Not enough', '£7,000 at Christmas helped, but nowhere near enough to cover a £36,000 van bill in January.'];
          case 'menu': return ['meh', ok ? 'Good idea, wrong time' : 'Bad timing', 'Hot drinks and waffles will smooth out future winters, but the £6,000 for machines went out in December, just as cash got tight. It earned back only £5,000 inside the six months.'];
          case 'weekends': return ['meh', ok ? 'Hurt the team' : 'Not enough', `Closing four days a week saved about £1,500 a month, but your staff lost hours and pay, and regulars found the door shut.${ok ? '' : ' And it was nowhere near enough.'}`];
          case 'pricecut': return ['bad', 'Made it worse', `Winter demand is price inelastic (PED −0.3), so a 20% cut brought in only 6% more customers. Sales fell ${gbp(CUT.revDrop)} a month and the extra scoops cost ${gbp(CUT.costRise)}: ${gbp(-CUT.delta)} less cash each winter month.`];
          case 'redund': return ['bad', ok ? 'Wrong tool' : 'Made it worse', 'Redundancy pay cost £5,000 in December, and the savings came slowly. Gullrock will have to hire and train new staff before the summer. The problem was the van bill, not the wage bill.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, the van bill landed in month 2 as planned, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the old van died in month 4. It only hurt the plans that put off the new van, because they had to buy it in a hurry, in the tightest month, and lost deliveries too. Putting off a big purchase is only safe if the old kit will last.',
      lesson: ['Time the big spending', ['Gullrock’s winter dip is normal: a {{seasonal|seasonal}} business earns its cash in summer and spends it all year. It nearly failed because a £36,000 {{capex|capital}} bill landed in January, the quietest month of all.', 'The fix is to match the cost to the cash. {{lease|Leasing}} spreads the van over the months it’s used, and vouchers bring summer money in at Christmas: {{advance|cash in advance}}. Putting the purchase off looks free, but only if the old van lasts.']],
      best: ideal => `Lease the van and sell the Christmas vouchers. The lease turns a £36,000 bill into £900 a month, and the vouchers bring £7,000 in before the winter bites, so the balance never goes below ${gbp(ideal.lowOwn)}. And with the new van on the road from month 2, the old van’s breakdown can’t touch you.`,
      bestName: 'lease and vouchers',
      words: ['seasonal', 'capex', 'lease', 'advance', 'overdraft', 'diversify', 'ped'],
      terms: {
        seasonal: ['Seasonal demand', 'When sales rise and fall at the same times every year, like ice cream in summer or coats in winter.'],
        advance: ['Cash in advance', 'When customers pay before they get what they bought, like deposits, vouchers or pre-orders. The cash comes in early, and the cost comes later.'],
        diversify: ['Diversification', 'Selling new products, or selling to new customers, so a business doesn’t depend on just one thing.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.3, a 20% price cut raises sales by only about 6%, so revenue falls. Demand is price inelastic.']
      },
      pool: 'the £40,000 profit Gullrock expects this year', poolShort: 'this year’s profit',
      everyone: 'staff, customers and suppliers'
    };
  })();

  /* ================= Wednesday ================= */
  const wed = {
    day: 'Wednesday', dd: 'Wed', num: 9, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Boxfort Games', name: 'Boxfort', art: 'game', chart: { lo: -50000, hi: 50000 },
    pills: ['Board game maker', '3 staff', 'Trading 2 years', 'One big hit'],
    hook: 'Its pigeon card game went viral. Now it wants to print 24,000 more. What could go wrong?',
    lede: 'Boxfort is a tiny games company. Its card game, Pigeon Post, took off last spring after a video of it went viral, and it now sells 3,000 copies a month to shops at £10 each.',
    feature: { h: 'The big print run', p: 'To get the price down, Boxfort plans to print 24,000 copies in one go: eight months of sales. A run that big costs £3.50 a copy instead of £4.00. Half of the £84,000 is due when it orders, and half when the games arrive.',
      rows: [['Month 1', 'Deposit for the print run', '−£42,000'], ['Month 2', 'The rest, when the games arrive', '−£42,000'], ['Each month', 'Pigeon Post sales, less running costs', '+£20,000', 'in']] },
    numbers: [['Cash in the bank', '£2,000'], ['{{overdraft|Overdraft}} limit', '£30,000', 'The bank won’t go higher'], ['Sales', '3,000 copies a month', '£10 each to shops: £30,000'], ['Running costs', '£10,000 a month', 'Three staff, a warehouse and the website'], ['{{stock|Stock}}', '4,000 copies left', 'About five weeks of sales'], ['Old stock', '2,500 copies of Moth Mayhem', 'Last year’s game. It hardly sells.']],
    fcNote: 'Month-end bank balance with the big print run, if sales hold up. On this forecast, Boxfort goes past its limit in month 2.',
    notes: [['Searches for Pigeon Post are down 40% since October. The kids at my games club say it’s “so last year”.', 'Priya, sales']],
    rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Boxfort goes into {{administration|administration}}.',
    job: 'Keep Boxfort going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£2,000'], ['Overdraft limit', '−£30,000'], ['Sales less running costs', '+£20,000 a month'], ['Big print run, months 1 and 2', '£42k, £42k'], ['Price a copy', '£3.50 in a big run, £4.00 in small ones'], ['Old Moth Mayhem stock', '2,500 copies'], ['Searches for Pigeon Post', 'Down 40% since October']],
    diag: {
      stock: ['It’s tying up its cash in too much stock', 'Too much stock', 'good', 'Spot on', 'Eight months of a game whose craze may be fading is a huge bet. The bulk price looks cheap, but it locks £84,000 of cash into boxes in a warehouse.'],
      timing: ['The printer wants paying before the games sell', 'Cash flow timing', 'meh', 'Half right', 'The timing hurts, but the deeper problem is the size of the order. Even with longer to pay, Boxfort would be stuck with 24,000 copies of a fading game.'],
      price: ['Its game is priced too low to profit', 'Pricing', 'bad', 'Not this', 'At £10, every copy makes a healthy profit. The price isn’t the problem.'],
      staff: ['It pays too many staff for a tiny firm', 'High costs', 'bad', 'Not this', 'Three people run the whole company. Running costs of £10,000 a month are small next to an £84,000 print bill.']
    },
    judge: { stock: 'You named the real problem: too much cash about to be tied up in stock.', timing: 'Half right. The timing hurt, but the size of the order was the real problem.', price: 'The real problem was too much stock, not the price.', staff: 'The real problem was too much stock, not staff costs.' },
    moves: {
      small: { t: 'Print 6,000 copies at a time', short: 'Smaller print runs', d: 'Order smaller runs as you need them, paid when you order: £24,000 for each 6,000 copies. Each copy costs 50p more, but you only print what sells.', w: 'Now, then as needed', term: ['jit', 'What’s just-in-time?'] },
      credit: { t: 'Ask the printer for 90 days to pay', short: '90 days to pay', d: 'Keep the big run, but pay the second £42,000 in month 5 instead of month 2. A £1,500 late fee, and the printer won’t be pleased.', w: 'Month 5', term: ['credit', 'What’s trade credit?'], who: 'the printer' },
      clear: { t: 'Sell off the old Moth Mayhem stock', short: 'Clear old stock', d: 'Sell the 2,500 copies of last year’s game to a discount chain at £4 each: £10,000 now. They cost £5 each to make, so you book a £2,500 loss.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£30,000 at 14%: Boxfort is young and has little to offer as security. Approval takes eight weeks, so it lands in month 3. Repayments of £1,030 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      influencer: { t: 'Pay influencers to keep the craze going', short: 'Influencer push', d: 'Spend £12,000 now on videos with gaming influencers. Expected to add £4,000 of sales in each of months 2 and 3.', w: 'Now', term: ['plc', 'What’s the product life cycle?'] },
      cheaper: { t: 'Use thinner card and a smaller box', short: 'Cheaper materials', d: 'Saves 40p a copy, almost £10,000 on the big run. Players will notice the flimsier cards.', w: 'Now', who: 'your players' },
      expansion: { t: 'Print the Seagulls expansion pack now', short: 'Expansion pack', d: 'A new pack for Pigeon Post players: £20,000 to print in month 2, expected to sell £6,000 a month from month 3.', w: 'Month 2' },
      redund: { t: 'Make one of the three staff redundant', short: 'Redundancy', d: '£4,000 of redundancy pay now, then £2,500 a month saved from month 2. The other two will have to do everything.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' }
    },
    clash: { 'small|credit': 'with small runs, there’s no big bill to delay' },
    cb: [{
      text: 'The craze has faded. Pigeon Post sales have dropped from 3,000 copies a month to 1,100.', status: 'Month 3: the craze fades', past: 'The craze faded in month 3, and sales fell to 1,100 copies a month.',
      line(h, past) {
        if (h('small')) return past ? 'With small runs, you just printed less: your next run shrank to 3,000 copies, in month 5.' : 'With small runs, you can just print less: your next run shrinks to 3,000 copies, in month 5.';
        if (h('credit')) return past ? 'And the second £42,000 for the big run was still due in month 5, for copies that would now take years to sell.' : 'And the second £42,000 for the big run is still due in month 5, for copies that will now take years to sell.';
        return past ? 'You had paid for 24,000 copies that would now take well over a year to sell.' : 'You’ve paid for 24,000 copies that will now take well over a year to sell.';
      }
    }],
    marks({ seen, has }) {
      const bill = has('small') ? [] : [{ at: has('credit') ? 5 : 2, label: 'Print bill', dim: !!seen && !has('credit') }];
      return seen ? [...bill, { at: 3, label: 'Craze fades' }] : bill;
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'small':
          if (has('clear')) return ['good', 'Fixed it', 'Smaller runs kept £60,000 out of the warehouse. They cost 50p more a copy, but when the craze faded in month 3, you just printed less.'];
          if (!ok) return ['good', 'Right idea', 'Smaller runs kept £60,000 out of the warehouse, but your other move sank you anyway.'];
          return ['good', 'The key move', `Smaller runs kept £60,000 out of the warehouse, and when the craze faded you just printed less. ${r.parts.cash < 30 ? `On its own, though, it left the balance at ${at(r)}, only ${room(r)} above the limit.` : ''}`];
        case 'credit':
          if (!ok && r.breach >= 4) return ['bad', 'Backfired', 'Paying later moved the £42,000 into month 5. But the craze faded in month 3, as Priya’s note hinted, so the bill landed after sales had collapsed.'];
          if (!ok) return ['bad', 'Not enough', 'Paying later helped month 2, but your other move dug the hole deeper.'];
          return ['meh', 'Bought time', 'Moving the £42,000 to month 5 got you past month 2, but you still paid for 24,000 copies of a fading game, plus a £1,500 fee and the printer’s goodwill.'];
        case 'clear':
          if (has('small')) return ['good', 'Smart extra', 'Old stock that hardly sells is worth more as cash. £10,000 now, for a £2,500 loss on paper.'];
          if (ok) return ['meh', 'Helped', '£10,000 from old stock helped, but you still printed 24,000 copies of a fading game.'];
          return ['bad', 'Not enough', '£10,000 from old stock helped, but it couldn’t cover an £84,000 print bill.'];
        case 'loan':
          if (has('small')) return ['meh', 'Not needed', 'With small runs the gap was small, so the loan only added £2,900 of interest and fees.'];
          if (ok) return ['meh', 'Expensive help', 'At 14%, the loan cost £2,900 in interest and fees, and it treated the symptom: you still owned 24,000 copies of a fading game.'];
          return ['bad', 'Too slow', 'Approval took eight weeks, so the loan was due in month 3. The big print bill hit in month 2.'];
        case 'influencer': return ['bad', ok ? 'Didn’t pay' : 'Made it worse', 'Influencer videos can stretch a product’s life, but these cost £12,000 in month 1, the tightest month, and the craze still faded in month 3.'];
        case 'cheaper': return ['meh', ok ? 'Cut corners' : 'Not enough', `Thinner card saved 40p a copy, but players noticed. It saved a little on stock you might not sell, instead of buying less of it.${ok ? '' : ' And it wasn’t enough.'}`];
        case 'expansion': return ['bad', ok ? 'Wrong time' : 'Made it worse', 'More stock was the last thing Boxfort needed. The pack cost £20,000 in month 2, and once the craze faded, it sold only £2,000 a month.'];
        case 'redund': return ['bad', ok ? 'Wrong tool' : 'Made it worse', 'Losing one of three people saved £2,500 a month, but it cost £4,000 up front and left two people doing everything. The problem was the print run, not the wage bill.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the big print run went ahead, and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: in month 3 the craze faded and sales fell to 1,100 copies a month. Priya’s note was the warning: searches were already falling. It hit every plan that still printed 24,000 copies, and broke the ones that pushed the big bill into month 5.',
    lesson: ['Stock is cash on a shelf', ['Pigeon Post was a hit, but hits fade: every product has a {{plc|life cycle}}. Printing eight months of {{stock|stock}} to save 50p a copy would have tied up £84,000 just as sales were about to drop.', 'Buying in bulk gives {{eos|economies of scale}}, but only if you sell what you buy. Smaller, more frequent orders, a bit like {{jit|just-in-time}}, cost more per copy and keep the cash free. And old stock that won’t sell is worth more as cash than as boxes in a warehouse.']],
    best: ideal => `Print 6,000 copies at a time and sell off the old Moth Mayhem stock. Small runs keep £60,000 out of the warehouse, and when the craze faded you simply printed less. The £10,000 from the old stock gives you a cushion, so the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'small runs and clearing old stock',
    words: ['stock', 'eos', 'jit', 'plc', 'credit', 'overdraft'],
    terms: {
      stock: ['Stock', 'Goods a business holds to sell, or materials it will use. Stock costs money to buy and store, and it can go out of fashion before it sells.'],
      eos: ['Economies of scale', 'When making or buying more lowers the cost of each item, like a cheaper price per copy for a bigger print run.'],
      jit: ['Just-in-time', 'Ordering stock only when it’s needed, in small amounts, so little cash is tied up in a warehouse. It needs reliable suppliers.'],
      plc: ['Product life cycle', 'The stages a product goes through: launch, growth, maturity and decline. Fads rise fast and fall fast.']
    },
    pool: 'the £60,000 profit Boxfort expects this year', poolShort: 'this year’s profit',
    extraNote: (r, has) => (has('small') ? '' : ' That includes £8,000 written off for copies that won’t sell now the craze has faded.'),
    everyone: 'staff, players and the printer'
  };

  /* ================= Thursday ================= */
  const thu = {
    day: 'Thursday', dd: 'Thu', num: 10, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Crustworthy Bakery', name: 'Crustworthy', art: 'bread', chart: { lo: -30000, hi: 30000 },
    pills: ['Bakery', '2 shops', '28 staff', 'Very busy'],
    hook: 'Its sandwiches are flying out of the door. So why is the cash flying out too?',
    lede: 'Crustworthy bakes bread and cakes for its two shops. In the autumn it won a contract to make sandwiches for Hopwell, a chain of 20 cafés, and hired four people to do it.',
    feature: { h: 'The café contract', p: 'Hopwell takes 24,000 sandwiches a month and always pays on time. To win the contract, Crustworthy priced low. The contract lets either side review the price with two months’ notice.',
      rows: [['Price', 'What Hopwell pays for each sandwich', '£2.10'], ['Cost', 'To make, pack and deliver each one', '£2.45'], ['Month 2', 'The big oven needs a new burner', '−£12,000']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['The two shops', '+£7,000 a month', 'Sales less the shops’ own costs'], ['Contract van and packing machine', '£1,600 a month', 'Leased for the Hopwell work'], ['Hopwell sandwiches', '24,000 a month'], ['Staff', '28', 'Four of them hired for the contract']],
    fcNote: 'Month-end bank balance if nothing changes. On this forecast, Crustworthy goes past its limit in month 5.',
    notes: [['Great news from Hopwell! They’re opening ten more cafés in the spring and will want lots more sandwiches.', 'Mel, sales']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Crustworthy goes into {{administration|administration}}.',
    job: 'Keep Crustworthy going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£20,000'], ['The two shops', '+£7,000 a month'], ['Hopwell sandwiches', '24,000 a month'], ['Price and cost of each', '£2.10 and £2.45'], ['Oven repair, month 2', '£12,000'], ['Hopwell in the spring', 'Wants lots more']],
    diag: {
      contribution: ['Every Hopwell sandwich loses money', 'Negative contribution', 'good', 'Spot on', 'Each sandwich sells for £2.10 but costs £2.45 to make: 35p lost on every one, £8,400 a month. The more Crustworthy sells to Hopwell, the faster the cash goes.'],
      costs: ['Its costs are far too high overall', 'High costs', 'meh', 'Half right', 'The sandwiches do cost more than Hopwell pays, but the shops make good money with the same kitchen. The real problem is the contract price: it’s below the cost of each sandwich.'],
      oven: ['The oven broke down at a bad time', 'Bad luck', 'bad', 'Not this', 'The £12,000 repair hurts, but it’s a one-off. Without the contract losses, the bakery could absorb it.'],
      demand: ['People are buying fewer sandwiches', 'Falling demand', 'bad', 'Not this', 'Demand is strong: the shops are busy and Hopwell wants more. That’s the trouble.']
    },
    judge: { contribution: 'You named the real problem: every Hopwell sandwich lost money.', costs: 'Half right. Costs were high next to the contract price, but the price was the real problem.', oven: 'The real problem was the loss on every Hopwell sandwich, not the oven.', demand: 'The real problem was the loss on every Hopwell sandwich, not demand.' },
    moves: {
      price: { t: 'Raise Hopwell’s price to £2.50', short: 'Raise the price', d: 'Use the price review: £2.50 a sandwich from month 3, after two months’ notice. Finding a new supplier would take Hopwell months, so it’s likely to agree.', w: 'From month 3', term: ['contribution', 'What’s contribution?'] },
      end: { t: 'End the Hopwell contract', short: 'End the contract', d: 'Give one month’s notice, so the sandwiches stop after month 1. The van and machine leases run on, and the four contract staff are made redundant: £6,000.', w: 'From month 2', who: 'the contract team and Hopwell' },
      instal: { t: 'Pay for the oven in three instalments', short: 'Oven instalments', d: 'The oven company will take the £12,000 in three payments, in months 2 to 4, for a £300 fee.', w: 'Months 2 to 4' },
      cheaper: { t: 'Use cheaper fillings', short: 'Cheaper fillings', d: 'Cheaper cheese, ham and bread in everything: saves 5p a sandwich (£1,200 a month on Hopwell) and £1,000 a month in the shops. Regulars will notice: the shops should make about £4,000 a month less from month 3.', w: 'Now', who: 'your regulars' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£15,000 from the bank Crustworthy has used for years: it lands in month 2. Repayments of £700 a month from month 3.', w: 'Month 2', term: ['loan', 'How do loans work?'] },
      shop3: { t: 'Open a third shop', short: 'Third shop', d: '£15,000 to fit out a new shop now. Expected to make £2,500 a month from month 3.', w: 'Now' },
      marketing: { t: 'Run a marketing push for the shops', short: 'Shop marketing', d: 'Spend £4,000 on local adverts and a loyalty card. Expected to bring in £1,500 a month extra from month 2.', w: 'Now' },
      redund: { t: 'Cut two shop staff', short: 'Shop redundancies', d: '£3,000 of redundancy pay now, saving £2,200 a month from month 2. Queues will get longer.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' }
    },
    clash: { 'price|end': 'you can’t raise the price on a contract you’ve ended' },
    cb: [{
      text: 'Hopwell has opened ten new cafés. From this month it wants 36,000 sandwiches a month, not 24,000.', status: 'Month 4: Hopwell wants more', past: 'Hopwell wanted 36,000 sandwiches a month from month 4.',
      line(h, past) {
        if (h('end')) return past ? 'You had already ended the contract, so the extra orders went to another bakery.' : 'You’ve already ended the contract, so the extra orders go to another bakery.';
        if (h('price')) return `At £2.50, each sandwich ${past ? 'made' : 'now makes'} ${h('cheaper') ? '10p' : '5p'}, so the extra orders ${past ? 'were' : 'are'} good news.`;
        if (h('cheaper')) return `Cheaper fillings cut the loss to 30p a sandwich, but there ${past ? 'were' : 'are'} now 12,000 more of them every month.`;
        return past ? 'At 35p lost on every sandwich, 12,000 more a month meant £4,200 more lost each month.' : 'At 35p lost on every sandwich, 12,000 more a month means £4,200 more lost each month.';
      }
    }],
    marks({ seen, has }) {
      const pre = has('price') ? [{ at: 2, dim: true }, { at: 3, label: 'New price' }] : [{ at: 2, label: 'Oven repair' }];
      if (!seen || has('end')) return pre;
      return [...pre.map(x => (x.at === 2 ? { at: 2, dim: true } : x)), { at: 4, label: 'More orders' }];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'price':
          if (!ok) return ['good', 'Right idea', 'The new price was right, but it only started in month 3, and your other move sank you first.'];
          if (has('instal')) return ['good', 'Fixed it', '£2.50 turned a 35p loss into a 5p profit on every sandwich. When Hopwell wanted 50% more, that was good news.'];
          return ['good', 'The key move', `£2.50 turned a 35p loss into a profit on every sandwich, so Hopwell’s extra orders helped. ${r.parts.cash < 30 ? `But it only started in month 3, after the oven bill: the balance fell to ${at(r)}.` : ''}`];
        case 'end':
          if (!ok) return ['bad', 'Not enough', 'Ending the contract stopped the losses, but your other move sank you anyway.'];
          return ['meh', 'Safe, but costly', 'Ending the contract stopped the losses, but four people lost their jobs and Hopwell lost its supplier. A fair price would have kept both, and made more profit.'];
        case 'instal':
          if (has('price')) return ['good', 'Smart extra', 'Spreading the £12,000 over three months bridged the gap while the new price kicked in, for just £300.'];
          if (ok) return ['meh', 'Helped', 'Spreading the oven bill helped month 2, but the real drain carried on: money lost on every Hopwell sandwich.'];
          return ['bad', 'Not enough', 'Spreading the oven bill helped month 2, but every Hopwell sandwich still lost 35p, and from month 4 there were 50% more of them.'];
        case 'cheaper': return [ok ? 'meh' : 'bad', 'Cut corners', `Cheaper fillings saved 5p a sandwich, but regulars noticed, and from month 3 the shops made about £4,000 a month less.${has('price') ? ' With the new price, it wasn’t needed.' : has('end') ? '' : ' And each Hopwell sandwich still lost 30p.'}`];
        case 'loan':
          if (has('price')) return ['meh', 'Not needed', 'With the price fixed, the loan only added £900 of interest and fees. The oven company would have spread the bill for £300.'];
          if (has('end')) return ['meh', 'Not needed', 'With the contract ended, the loan only added interest and fees.'];
          if (ok) return ['meh', 'Paid for losses', 'The loan kept you going, but it only paid for the losses. Every Hopwell sandwich still lost money.'];
          return ['bad', 'Paid for losses', 'The loan bought a few months, but it just funded the losses. When Hopwell wanted more sandwiches in month 4, the losses grew faster than the loan.'];
        case 'shop3': return ['bad', ok ? 'Wrong time' : 'Made it worse', 'A third shop cost £15,000 up front, in the month cash was tightest. It’s growth, but it doesn’t fix a contract that loses money.'];
        case 'marketing': return ok ? ['meh', 'Small help', 'More shop customers helped a little: £1,500 a month, for £4,000 up front.'] : ['bad', 'Not enough', 'More shop customers helped a little, but it couldn’t outrun £8,400 a month lost on Hopwell sandwiches.'];
        case 'redund': return ['bad', ok ? 'Wrong tool' : 'Made it worse', 'Cutting shop staff hurt the one part of the business that made money: queues got longer and sales slipped. The losses came from the Hopwell price.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, every Hopwell sandwich kept losing money, and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Hopwell wanted 36,000 sandwiches a month from month 4. Mel’s note sounded like good news, but with 35p lost on every sandwich, more orders meant faster losses. It sank the plans that tried to borrow their way through.',
    lesson: ['More sales can mean more losses', ['Crustworthy was busy, but each Hopwell sandwich sold for less than its {{vc|variable cost}}: a negative {{contribution|contribution}} of 35p. The shops’ profit was paying for Hopwell’s lunch.', 'When contribution is negative, selling more makes things worse, and borrowing only pays for the losses. Fix the price, or stop selling. Then extra orders become good news.']],
    best: ideal => `Raise Hopwell’s price to £2.50 and pay for the oven in instalments. The new price turns a 35p loss into a 5p profit on every sandwich, so Hopwell’s extra orders became good news. The instalments spread the £12,000 repair while the new price kicked in, so the balance never went below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a new price and oven instalments',
    words: ['contribution', 'vc', 'fc', 'breakeven', 'overdraft', 'redundancy'],
    terms: {
      contribution: ['Contribution', 'The selling price minus the variable cost of one item: what each sale adds towards fixed costs and profit. At £2.10 against £2.45, each Hopwell sandwich contributes −35p.'],
      vc: ['Variable costs', 'Costs that rise with every item made, like ingredients and packaging.'],
      fc: ['Fixed costs', 'Costs that stay the same however much you make, like rent and leases.'],
      breakeven: ['Break-even', 'The point where total revenue equals total costs. If the price is below the variable cost, a product can never break even, however many you sell.']
    },
    profitTail: () => '',
    everyone: 'staff, customers and Hopwell'
  };

  /* ================= Friday ================= */
  const fri = (() => {
    const P = C.fri.calc;
    const jump = has => { const q = has('priceup') ? 1 - 0.4 * 0.08 : has('pricecut') ? 1 + 0.4 * 0.1 : 1; const b = P.beans$ * q * (has('cheaper') ? 0.85 : 1); return Math.round((b / P.fall - b / P.rate) / 100) * 100; };
    return {
      day: 'Friday', dd: 'Fri', num: 11, level: 'Hard', pips: 4, wk: '', mins: 6,
      company: 'Kestrel Coffee Roasters', name: 'Kestrel', art: 'coffee', chart: { lo: -50000, hi: 20000 },
      pills: ['Coffee roaster', '14 staff', 'Trading 6 years', 'Buys in dollars'],
      hook: 'It roasts some of the best coffee in town. But its beans are priced in dollars, and the pound is sliding.',
      lede: 'Kestrel roasts coffee in an old railway arch and sells it to 60 cafés and online. It buys green coffee beans from farms in Colombia and Ethiopia, and pays for them in US dollars.',
      feature: { h: 'The falling pound', p: 'When Kestrel set its prices last spring, £1 bought $1.35, and a month of beans cost £26,700. Now £1 buys $1.20, so the same beans cost £30,000. Kestrel’s prices haven’t changed, and it’s losing about £2,000 a month.',
        rows: [['Last spring', '£1 bought $1.35: a month of beans', '£26,700'], ['Now', '£1 buys $1.20: the same beans', '£30,000'], ['Month 3', 'Final payment for the new roaster', '−£25,000']] },
      numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['Coffee sales', '£64,000 a month', 'To 60 cafés and online'], ['Green beans', '$36,000 a month', 'Paid in US dollars'], ['Wages, rent and roasting', '£36,000 a month'], ['{{ped|Price elasticity}} at cafés', '−0.4', 'Cafés are loyal to good coffee']],
      fcNote: 'Month-end bank balance at today’s rate of $1.20. On this forecast, Kestrel goes past its limit in month 6.',
      notes: [['The bank’s economist thinks the pound could slide again after next month’s interest rate cut. Our bean bill is in dollars!', 'Dev, finance']],
      rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Kestrel goes into {{administration|administration}}.',
      job: 'Keep Kestrel going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£30,000'], ['Sales', '£64,000 a month'], ['Beans', '$36,000 a month'], ['Other costs', '£36,000 a month'], ['Roaster payment, month 3', '£25,000'], ['Exchange rate', '£1 = $1.20, was $1.35'], ['Cafés’ price elasticity', '−0.4']],
      diag: {
        fx: ['The weak pound makes beans dearer', 'Exchange rates', 'good', 'Spot on', 'The beans cost the same in dollars. It’s the pound that fell, from $1.35 to $1.20, so every bean bill costs Kestrel more in pounds, and its prices haven’t kept up.'],
        costs: ['Its running costs keep rising', 'Rising costs', 'meh', 'Half right', 'The bean bill has gone up in pounds, but only because the pound fell. Name the cause, and you can protect against it.'],
        demand: ['Cafés are buying a lot less coffee', 'Falling demand', 'bad', 'Not this', 'Sales are steady at £64,000 a month, and cafés are loyal. The problem is on the cost side.'],
        roaster: ['It spent too much on the new roaster', 'Over-investment', 'bad', 'Not this', 'The £25,000 roaster payment is a one-off that Kestrel could carry. What it can’t carry is losing money every month.']
      },
      judge: { fx: 'You named the real problem: the weaker pound.', costs: 'Half right. Costs rose, but because the pound fell.', demand: 'The real problem was the weaker pound, not demand.', roaster: 'The real problem was the weaker pound, not the roaster.' },
      moves: {
        lock: { t: 'Lock in today’s exchange rate', short: 'Lock in the rate', d: 'A forward contract with the bank fixes $1.20 for every bean bill for the next six months, whatever the pound does. £500 fee.', w: 'Now', term: ['forward', 'What’s a forward contract?'] },
        priceup: { t: 'Raise prices by 8%', short: 'Raise prices', d: 'Put Kestrel’s prices up 8% from month 2. Cafés are loyal, so few should go elsewhere.', w: 'From month 2', term: ['ped', 'What’s price elasticity?'] },
        pricecut: { t: 'Cut prices by 10% to win more cafés', short: 'Cut prices', d: 'A 10% price cut from month 2, to win cafés from rival roasters.', w: 'From month 2' },
        cheaper: { t: 'Switch to a cheaper bean blend', short: 'Cheaper beans', d: 'Beans that cost 15% less. Some cafés will notice, and sales should slip about 4% from month 3.', w: 'Now', who: 'your cafés' },
        importer: { t: 'Buy beans from a UK importer', short: 'UK importer', d: 'Buy the same beans from an importer that charges in pounds: about 5% more than today’s dollar price, but no exchange rate worries.', w: 'Now' },
        loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £640 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
        delay: { t: 'Delay the roaster payment', short: 'Delay the roaster', d: 'Ask the roaster maker to take the final £25,000 in month 6 instead of month 3. A £750 fee, and a small firm kept waiting.', w: 'Month 6', who: 'the roaster maker' },
        export: { t: 'Start selling to US cafés', short: 'Export to the US', d: 'Spend £5,000 on a trade show and samples now. Sales in dollars should add about $4,500 a month of profit from month 4.', w: 'From month 4', term: ['export', 'What are exports?'] }
      },
      clash: { 'lock|importer': 'buying in pounds already takes the exchange rate out of it', 'priceup|pricecut': 'you can’t raise and cut prices at once' },
      cb: [{
        text: 'The interest rate cut came, and the pound slid. £1 now buys $1.06, down from $1.20.', status: 'Month 2: the pound falls', past: 'The pound fell to $1.06 in month 2.',
        line(h, past) {
          if (h('lock')) return past ? 'You had locked in $1.20, so your bean bills didn’t change.' : 'You locked in $1.20, so your bean bills don’t change.';
          if (h('importer')) return past ? 'You were buying in pounds, so your bean bills didn’t change.' : 'You buy in pounds now, so your bean bills don’t change.';
          const j = gbp(jump(h));
          return `Every month’s beans ${past ? 'cost' : 'now cost'} about ${j} more in pounds.${h('export') ? ` Your US sales ${past ? 'were' : 'will be'} worth a little more, though.` : ''}`;
        }
      }],
      marks({ seen, has }) {
        const roaster = { at: has('delay') ? 6 : 3, label: 'Roaster' };
        if (!seen || has('lock') || has('importer')) return [roaster];
        return [{ at: 2, label: 'Pound falls' }, { at: roaster.at, label: 'Roaster', dim: true }];
      },
      verdict(id, r, has) {
        const ok = r.survived;
        switch (id) {
          case 'lock':
            if (has('priceup')) return ['good', 'Fixed it', 'The forward contract kept every bean bill at $1.20 when the pound slid to $1.06. For £500, it took the exchange rate out of the problem.'];
            if (ok) return ['good', 'Right idea', 'Locking the rate protected you from the slide to $1.06. But it locked in a loss-making price: at $1.20, Kestrel still lost money every month.'];
            return ['meh', 'Not enough', 'Locking the rate protected you from the slide, but at $1.20 Kestrel was already losing £2,000 a month, and nothing fixed that.'];
          case 'priceup':
            if (has('lock')) return ['good', 'Fixed it', 'Cafés’ demand is price inelastic (PED −0.4), so an 8% price rise lost only 3% of sales. Revenue rose, and the monthly loss became a profit.'];
            if (ok) return ['meh', 'Half the fix', `The price rise worked: cafés barely cut back. But when the pound fell to $1.06, the bean bills jumped by about ${gbp(jump(has))} a month and ate most of the gain.`];
            return ['bad', 'Half the fix', `The price rise worked, but when the pound fell to $1.06 the bean bills jumped by about ${gbp(jump(has))} a month. With nothing protecting the rate, the balance went past the limit in month ${r.breach}.`];
          case 'pricecut': return ['bad', 'Made it worse', 'With inelastic demand (PED −0.4), a 10% price cut won only 4% more sales. Revenue fell by about £4,000 a month, and the extra coffee needed more beans.'];
          case 'cheaper': return ['meh', ok ? 'Cut corners' : 'Not enough', 'Cheaper beans saved money, but Kestrel sells quality: cafés noticed, and sales slipped 4%. It answers a currency problem by making a worse product.'];
          case 'importer':
            if (ok) return ['meh', 'Safe, but dear', 'Buying in pounds took the exchange rate out of it, but the importer charges about 5% more: £1,500 a month. A forward contract does the same job for £500.'];
            return ['bad', 'Not enough', 'Buying in pounds protected you from the slide, but the importer’s 5% mark-up deepened the monthly loss, and nothing fixed Kestrel’s prices.'];
          case 'loan': return ok ? ['meh', 'Paid for losses', 'The loan helped the balance, but it only funded the monthly losses. The pound and the prices were the problem.'] : ['bad', 'Paid for losses', 'The loan bought time but fixed nothing: the bean bills kept rising with the falling pound.'];
          case 'delay': return ['meh', 'Moved the problem', `Moving the roaster payment to month 6 eased month 3, but the bill still came, at the end, when the losses had piled up. And a small supplier was kept waiting.${!ok && r.breach === 6 ? ' Kestrel went under in month 6, the month it fell due.' : ''}`];
          case 'export': return ['meh', ok ? 'Good idea, wrong time' : 'Bad timing', 'A weak pound does make UK coffee cheaper for buyers abroad, so exports make sense. But the £5,000 trade show came first, and the dollar sales only started in month 4.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, Kestrel kept losing money every month, and once the pound fell, the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: in month 2 the pound fell again, to $1.06, just as Dev’s note warned. Every unprotected bean bill jumped by about £4,000 a month. It broke the plans that raised prices or borrowed but left the exchange rate to chance.',
      lesson: ['When the pound falls, imports cost more', ['Kestrel’s beans cost the same in dollars all year. The problem was the {{fx|exchange rate}}: a weaker pound buys fewer dollars, so {{import|imports}} get dearer. Exports get cheaper for buyers abroad, which is why the US cafés looked tempting.', 'Two moves fix it. A {{forward|forward contract}} takes the exchange rate risk off the table. And because cafés’ demand is price {{ped|inelastic}}, an 8% price rise loses only 3% of sales and brings in more money: the opposite of a price cut.']],
      best: ideal => `Lock in the exchange rate and raise prices by 8%. The forward contract kept every bean bill at $1.20 when the pound slid, and the price rise turned a monthly loss into a small profit, because cafés barely cut back. The balance never went below ${gbp(ideal.lowOwn)}.`,
      bestName: 'locking the rate and raising prices',
      words: ['fx', 'forward', 'ped', 'import', 'export', 'overdraft'],
      terms: {
        fx: ['Exchange rate', 'How much of one currency you get for another, like £1 = $1.20. When the pound falls, imports cost more in pounds and exports get cheaper for buyers abroad.'],
        forward: ['Forward contract', 'An agreement with a bank to swap currency at a fixed rate on a future date. It removes the risk of the rate moving against you.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.4, an 8% price rise cuts sales by only about 3%, so revenue goes up. Demand is price inelastic.'],
        import: ['Imports', 'Goods and services bought from other countries. A weaker pound makes them dearer.'],
        export: ['Exports', 'Goods and services sold to other countries. A weaker pound makes them cheaper for buyers abroad, so more competitive.']
      },
      profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
      everyone: 'staff, cafés and suppliers'
    };
  })();

  /* ================= Saturday ================= */
  const sat = {
    day: 'Saturday', dd: 'Sat', num: 12, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
    company: 'Stonecrop Brewery', name: 'Stonecrop', art: 'beer', chart: { lo: -100000, hi: 20000 },
    pills: ['Craft brewery', '16 staff', 'Trading 5 years', 'Growing fast'],
    hook: 'Sales are up, the taproom is packed and the forecast looks fine. So why is the bank asking questions?',
    lede: 'Stonecrop brews beer in an old quarry building and sells it to 120 pubs and in its own taproom. It has grown fast, and it’s profitable: about £4,000 a month.',
    feature: { h: 'How it paid for growth', p: 'In the last 18 months Stonecrop built its taproom and bought four new fermenting tanks: £140,000 in all. It paid for most of it with its overdraft, which now stands at £55,000 of an £80,000 limit.',
      rows: [['Last year', 'Taproom and four new tanks', '£140,000'], ['Now', 'Overdraft in use', '£55,000'], ['Month 2', 'Quarterly VAT bill', '−£18,000']] },
    numbers: [['Bank balance', '−£55,000', 'Already in the overdraft'], ['{{overdraft|Overdraft}} limit', '£80,000'], ['Profit', '+£4,000 a month', 'Beer sales £60,000, costs £56,000'], ['Pubs owe Stonecrop', '£40,000', 'They pay in 30 days'], ['Old canning line', 'Not used', 'Since a mobile canning firm took over'], ['Staff', '16', 'Brewers, drivers and taproom staff']],
    fcNote: 'Month-end bank balance if nothing changes. On this forecast, Stonecrop stays inside its limit all six months.',
    notes: [['The bank wants to meet about our overdraft. They’ve asked for our accounts twice this month.', 'Alex, co-founder']],
    rule: 'If the balance ends any month below the overdraft limit, now −£80,000, the bank pulls the overdraft and Stonecrop goes into {{administration|administration}}.',
    job: 'Keep Stonecrop going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Balance now', '−£55,000'], ['Overdraft limit', '−£80,000'], ['Profit', '+£4,000 a month'], ['VAT bill, month 2', '£18,000'], ['Pubs owe', '£40,000'], ['Old canning line', 'Not used'], ['The bank', 'Asking for accounts']],
    diag: {
      finance: ['It used an overdraft for long-term kit', 'Wrong kind of finance', 'good', 'Spot on', 'An overdraft is for short-term gaps, and the bank can cut it at any time. Stonecrop used it to pay for a taproom and tanks that will take years to pay back.'],
      borrowed: ['It has borrowed far more than it earns', 'High borrowing', 'meh', 'Half right', 'Stonecrop can afford its borrowing: it makes £4,000 a month. The danger is the kind of borrowing. An overdraft can be cut; a five-year loan can’t.'],
      profit: ['Its beer doesn’t make enough profit', 'Low profit', 'bad', 'Not this', 'Stonecrop makes about £4,000 a month and sales are growing. Profit isn’t the problem.'],
      late: ['Its pubs are paying far too slowly', 'Late payers', 'bad', 'Not this', 'Pubs pay in 30 days, which is normal. Speeding them up wouldn’t change what the overdraft is paying for.']
    },
    judge: { finance: 'You named the real problem: long-term spending on a short-term overdraft.', borrowed: 'Half right. The borrowing was affordable, but it was the wrong kind.', profit: 'The real problem was the kind of finance, not profit.', late: 'The real problem was the kind of finance, not slow-paying pubs.' },
    moves: {
      factor: { t: 'Factor the pub invoices', short: 'Factoring', d: 'A factor pays you 80% of what the pubs owe, £32,000, now, and collects from them. Its fees come to £1,600 a month.', w: 'Now', term: ['factoring', 'What’s factoring?'] },
      termloan: { t: 'Turn £50,000 of the overdraft into a loan', short: 'Five-year loan', d: 'The bank will lend £50,000 over five years at 8% to pay down the overdraft. It needs eight weeks, so the money lands in month 3. Repayments of £1,100 a month from month 4.', w: 'Month 3', term: ['termloan', 'What’s a term loan?'] },
      equity: { t: 'Sell 20% of the brewery to an investor', short: 'Sell shares', d: 'A local businesswoman will pay £60,000 for a fifth of Stonecrop, arriving in month 2. She gets a fifth of the profits and a say in big decisions.', w: 'Month 2', term: ['equity', 'What’s equity finance?'], who: 'the founders, who give up control' },
      sellcan: { t: 'Sell the old canning line', short: 'Sell the canning line', d: 'It has sat unused since a mobile canning firm took over. A buyer will pay £18,000 now, £2,000 less than it’s worth in the accounts.', w: 'Now', term: ['asset', 'Why sell assets?'] },
      leaseback: { t: 'Sale and leaseback of the brewing kit', short: 'Sale and leaseback', d: 'Sell the brewing kit you use every day to a leasing company for £70,000, then rent it back for £2,500 a month.', w: 'Now', term: ['leaseback', 'What’s a leaseback?'] },
      brewless: { t: 'Brew less and sell down the tanks', short: 'Brew less', d: 'Brew less for two months: £8,000 a month saved on ingredients and energy. But the popular beers will run out, costing about £6,000 of sales in each of months 4 and 5.', w: 'Months 1 and 2' },
      taproom: { t: 'Open a second taproom in the city', short: 'Second taproom', d: 'A bigger taproom in the city centre: £35,000 to fit out over months 1 and 2, then about £3,000 a month from month 4.', w: 'Months 1 and 2' },
      redund: { t: 'Make two brewers redundant', short: 'Redundancies', d: '£8,000 of redundancy pay now, saving £3,500 a month from month 2. The others will have to brew faster.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' }
    },
    clash: {},
    cb: [{
      text: 'The bank has been through Stonecrop’s accounts. From this month, it’s cutting the overdraft limit from £80,000 to £30,000.', status: 'Month 3: the bank cuts the limit', past: 'The bank cut the overdraft limit to £30,000 in month 3.',
      line(h, past, r) {
        if (h('termloan')) return past ? 'Your five-year loan landed that month and paid £50,000 off the overdraft, just in time.' : 'Your five-year loan lands this month and pays £50,000 off the overdraft, just in time.';
        if (h('equity')) return past ? 'The investor’s £60,000 had arrived in month 2, so you were already inside the new limit.' : 'The investor’s £60,000 arrived last month, so you’re already inside the new limit.';
        if (h('leaseback')) return past ? 'The leaseback money was already in, so you were inside the new limit.' : 'The leaseback money is already in, so you’re inside the new limit.';
        if (!r) return '';
        if (r.bal[2] < -30000) return past ? `The balance was ${gbp(r.bal[2])} at the end of month 2, so it had to be back above −£30,000 within a month.` : `The balance is ${gbp(r.bal[2])}. To survive, it must be back above −£30,000 by the end of this month.`;
        return past ? `The balance was ${gbp(r.bal[2])}, already inside the new limit.` : `The balance is ${gbp(r.bal[2])}, already inside the new limit.`;
      }
    }],
    marks({ seen }) { return seen ? [{ at: 2, dim: true }, { at: 3, label: 'Limit cut' }] : [{ at: 2, label: 'VAT bill' }]; },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'termloan':
          if (!ok) return ['good', 'Right idea', 'The five-year loan was the right fix, but your other move sank you before it landed.'];
          if (has('sellcan')) return ['good', 'Fixed it', 'Moving £50,000 of the overdraft onto a five-year loan matched long-term spending with long-term money. It landed in month 3, just as the limit was cut.'];
          return ['good', 'The key move', `Moving £50,000 onto a five-year loan was the right fix, and it landed just as the limit was cut. ${r.parts.cash < 30 ? `But until then you were deep in the overdraft: ${at(r)}, only ${room(r)} from the limit.` : ''}`];
        case 'sellcan':
          if (has('termloan')) return ['good', 'Smart extra', 'The canning line was sitting idle. Selling it raised £18,000 without borrowing a penny, and gave you room until the loan arrived.'];
          if (ok) return ['meh', 'Helped', '£18,000 for a machine you don’t use was a free win, but it wasn’t the main fix.'];
          return ['bad', 'Not enough', '£18,000 for a machine you don’t use was a free win, but the balance was still past the new £30,000 limit in month 3.'];
        case 'equity':
          if (!ok) return ['meh', 'Not enough', 'The investor’s £60,000 helped, but your other move sank you anyway.'];
          return ['meh', 'Worked, at a price', 'The investor’s £60,000 cleared most of the overdraft, and equity never has to be repaid. But the founders gave away a fifth of their brewery and its profits, when a loan would have done.'];
        case 'factor': return ok ? ['meh', 'Short-term fix', 'Factoring brought in £32,000, but it’s short-term money with fees of £1,600 a month, and it doesn’t change what the overdraft paid for.'] : ['bad', 'Wrong tool', 'Factoring brought in £32,000 once, but it’s short-term money with fees every month. It couldn’t bring the balance inside the new £30,000 limit.'];
        case 'leaseback': return ok ? ['meh', 'Worked, at a price', '£70,000 cleared the overdraft, but you sold the kit you use every day and now pay £2,500 a month to rent it: £30,000 a year.'] : ['bad', 'Not enough', '£70,000 helped, but your other move sank you anyway.'];
        case 'brewless': return ok ? ['meh', 'Cost sales', 'Brewing less saved £16,000, but the popular beers ran out and some pubs went elsewhere for a while.'] : ['bad', 'Not enough', 'Brewing less saved £16,000, but the popular beers ran out, and it couldn’t bring the balance inside the new limit.'];
        case 'taproom': return ['bad', ok ? 'Wrong time' : 'Made it worse', 'Another £35,000 of long-term spending on the overdraft is exactly what got Stonecrop into trouble.'];
        case 'redund': return ['bad', ok ? 'Wrong tool' : 'Made it worse', '£8,000 of redundancy pay up front, for savings that came slowly, while sales were growing. The problem was how the brewery was financed, not its wage bill.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, Stonecrop kept leaning on its overdraft. When the bank cut the limit to £30,000 in month 3, the balance was ${gbp(r.bal[3])}.`,
    clue: 'So the curveball came: in month 3 the bank cut the overdraft limit from £80,000 to £30,000. Alex’s note was the warning: a bank that keeps asking for accounts is a bank getting nervous. It broke every plan that left Stonecrop leaning on its overdraft, even the ones that looked fine on the forecast.',
    lesson: ['An overdraft isn’t long-term money', ['Stonecrop was profitable, and its forecast looked safe. But it had paid for a taproom and tanks with an {{overdraft|overdraft}}, and a bank can cut an overdraft whenever it likes.', 'Long-term spending needs long-term finance: a {{termloan|term loan}} that can’t be called in, or {{equity|equity}} from new owners. And an {{asset|asset}} you no longer use is cash waiting to happen. Short-term tricks like factoring only move cash around; they don’t change what the overdraft is paying for.']],
    best: ideal => `Turn £50,000 of the overdraft into a five-year loan, and sell the canning line you don’t use. The loan landed in month 3, the month the limit was cut, and the £18,000 from the canning line gave you headroom until then. The balance never came closer than ${gbp(ideal.lowRoom)} to the limit, and you didn’t sell any of the brewery.`,
    bestName: 'a term loan and selling the canning line',
    words: ['overdraft', 'termloan', 'equity', 'asset', 'gearing', 'factoring', 'leaseback'],
    terms: {
      termloan: ['Term loan', 'A loan for a fixed time, like five years, repaid in regular instalments. Unlike an overdraft, the bank can’t ask for it back early as long as you keep up the payments.'],
      equity: ['Equity finance', 'Raising money by selling shares in the business. There’s nothing to repay, but the new owners get a share of the profits and a say in decisions.'],
      asset: ['Selling assets', 'Selling things the business owns but no longer needs, like old machinery. It raises cash without borrowing.'],
      gearing: ['Gearing', 'How much of a business is funded by borrowing rather than by its owners. High gearing is risky when lenders get nervous or interest rates rise.']
    },
    pool: 'the £24,000 profit Stonecrop expects to make in the six months', poolShort: 'the six months’ profit',
    everyone: 'staff, owners and the bank'
  };

  /* ================= Sunday ================= */
  const sun = (() => {
    return {
      day: 'Sunday', dd: 'Sun', num: 13, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
      company: 'Hotfoot Sauce Co.', name: 'Hotfoot', art: 'sauce', chart: { lo: -60000, hi: 80000 },
      pills: ['Hot sauce maker', '8 staff', 'Trading 3 years', 'Big chance'],
      hook: 'A national supermarket wants its sauce in every store. It’s the deal of a lifetime, if the cash survives it.',
      lede: 'Hotfoot makes hot sauce in a small unit and sells it online and to 200 delis, making about £6,000 a month. Now Greengage, a supermarket chain with 300 stores, has signed it up.',
      feature: { h: 'The Greengage deal', p: 'Greengage will take 25,000 bottles a month from month 2, at £2.00 each: £50,000 a month. Each bottle costs £1.36 to make, so the deal makes 64p a bottle. But Hotfoot pays its costs up front, and Greengage pays 60 days after delivery.',
        rows: [['Month 1', 'Greengage’s listing fee', '−£15,000'], ['Month 1', 'A new bottling machine', '−£45,000'], ['From month 2', 'Making 25,000 bottles a month', '−£34,000'], ['From month 4', 'Greengage pays, 60 days after delivery', '+£50,000', 'in']] },
      numbers: [['Cash in the bank', '£20,000'], ['{{overdraft|Overdraft}} limit', '£40,000'], ['Online and delis', '+£6,000 a month', 'After costs'], ['Cost of a bottle', '£1.36', 'Chillies 50p, bottle and label 46p, wages and energy 40p'], ['Chillies', 'From one farm in Spain', 'Priced month by month'], ['{{ped|Price elasticity}} at delis', '−1.6', 'Lots of rival sauces']],
      fcNote: 'Month-end bank balance for the deal as planned, if Greengage pays on time. On this forecast, Hotfoot goes past its limit in month 2.',
      notes: [['A friend at another sauce brand says: “Greengage moved us to 90 days a month after we started.”', 'Rosa, founder'], ['Dry summer in Spain: chilli growers warn of a poor harvest and higher prices in the new year.', 'Growers’ Weekly']],
      rule: 'If the balance ends any month below −£40,000, the bank pulls the overdraft and Hotfoot goes into {{administration|administration}}.',
      job: 'Take Hotfoot through its first six months with Greengage, and keep as much profit and goodwill as you can. Today you can pick up to three moves.',
      glance: [['Cash now', '£20,000'], ['Overdraft limit', '−£40,000'], ['Online and delis', '+£6,000 a month'], ['Fee and machine, month 1', '£15k and £45k'], ['Bottles, from month 2', '£34,000 a month'], ['Greengage pays', '£50,000, 60 days later'], ['Chilli harvest', 'Poor, growers warn'], ['Delis’ price elasticity', '−1.6']],
      diag: {
        overtrading: ['Its growth is outrunning its cash', 'Overtrading', 'good', 'Spot on', 'The deal makes money, but Hotfoot must pay for a machine, a fee and months of bottles before Greengage pays a penny. Growth eats cash.'],
        power: ['Greengage holds all the buying power', 'Buyer power', 'meh', 'Half right', 'Greengage does call the shots, and it uses that power. But the deal still makes money: the problem is paying for growth before the cash comes in.'],
        fad: ['Hot sauce is only a passing fad', 'Fad', 'bad', 'Not this', 'Hotfoot has sold well for three years, and a national supermarket wants it. Demand isn’t the worry.'],
        costs: ['Its sauce costs too much to make', 'High costs', 'bad', 'Not this', 'At £1.36 a bottle against £2.00, every bottle makes 64p. The costs are fine.']
      },
      judge: { overtrading: 'You named the real problem: growth needs cash before it brings cash in.', power: 'Half right. Greengage has the power, but paying for growth was the real problem.', fad: 'The real problem was paying for growth, not a fad.', costs: 'The real problem was paying for growth, not costs.' },
      moves: {
        lease: { t: 'Lease the bottling machine', short: 'Lease the machine', d: '£1,500 a month instead of £45,000 now. Over a year it costs more than buying.', w: 'Now', term: ['lease', 'What’s leasing?'] },
        copacker: { t: 'Use a co-packer for Greengage', short: 'Co-packer', d: 'Pay another firm to bottle the Greengage sauce: no machine to buy, but 22p more a bottle, £5,500 a month.', w: 'From month 2', term: ['outsource', 'What’s outsourcing?'] },
        factor: { t: 'Factor the Greengage invoices', short: 'Factoring', d: 'A factor pays you 80% of each invoice when you deliver, and the rest when Greengage pays, less a 3% fee.', w: 'From month 2', term: ['factoring', 'What’s factoring?'] },
        loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£50,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,600 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
        crowd: { t: 'Crowdfund from your fans', short: 'Crowdfunding', d: 'Sell 10% of Hotfoot to fans online. A £3,000 video and fees now; £40,000 arrives in month 3, when the campaign closes.', w: 'Month 3', term: ['crowd', 'What’s crowdfunding?'] },
        fixchilli: { t: 'Fix the chilli price for six months', short: 'Fixed chilli price', d: 'Agree a fixed price with the farm: 5p a bottle more than today, but it can’t go up.', w: 'From month 2' },
        bulkchilli: { t: 'Buy six months of chillies now', short: 'Bulk-buy chillies', d: 'Pay for six months of chillies up front, £62,500, plus £2,500 for cold storage. No more chilli bills.', w: 'Now' },
        bottlecredit: { t: 'Ask the bottle supplier for 60 days', short: 'Bottle credit', d: 'Pay for bottles and labels, £11,500 a month, two months later. The supplier is a small family firm, and won’t like it.', w: 'From month 2', term: ['credit', 'What’s trade credit?'], who: 'the bottle supplier' },
        deliprice: { t: 'Raise deli prices by 15%', short: 'Raise deli prices', d: 'Put up the price to delis by 15%, to help pay for the deal.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        decline: { t: 'Turn down the Greengage deal', short: 'Turn it down', d: 'Stay small and safe: no machine, no fee, no Greengage. The team was looking forward to growing.', w: 'Now', who: 'Greengage and your team' }
      },
      clash: {
        'lease|copacker': 'with a co-packer, there’s no machine to lease', 'fixchilli|bulkchilli': 'you only need one way to protect the chilli price',
        'decline|lease': 'with the deal turned down, you don’t need the machine', 'decline|copacker': 'with the deal turned down, there’s nothing to bottle',
        'decline|factor': 'with the deal turned down, there’s nothing to factor', 'decline|bottlecredit': 'with the deal turned down, there are no extra bottles to pay for',
        'decline|bulkchilli': 'with the deal turned down, you don’t need six months of chillies'
      },
      cb: [{
        text: 'Greengage has “updated its terms for new suppliers”. It will now pay 90 days after delivery, not 60.', status: 'Month 2: Greengage changes its terms', past: 'Greengage moved to 90-day terms in month 2.',
        line(h, past) {
          if (h('decline')) return past ? 'You had turned the deal down, so it didn’t touch you.' : 'You turned the deal down, so this doesn’t touch you.';
          if (h('factor')) return past ? 'The factor still paid 80% on delivery. Only the last 17% of each invoice came a month later.' : 'The factor still pays 80% when you deliver. Only the last 17% of each invoice comes a month later.';
          return past ? 'Every Greengage payment came a month later: the first one in month 5, not month 4.' : 'Every Greengage payment now comes a month later: the first one in month 5, not month 4.';
        }
      }, {
        text: 'The chilli harvest has failed. Chillies now cost 90p a bottle instead of 50p.', status: 'Month 4: chilli prices jump', past: 'Chilli prices jumped in month 4.',
        line(h, past) {
          if (h('fixchilli')) return past ? 'Your fixed price held, so it didn’t touch you.' : 'Your fixed price holds, so this doesn’t touch you.';
          if (h('bulkchilli')) return past ? 'Your chillies were already bought and in cold storage.' : 'Your chillies are already bought and in cold storage.';
          if (h('decline')) return past ? 'Your deli sauces cost about £1,000 a month more to make.' : 'Your deli sauces now cost about £1,000 a month more to make.';
          return past ? 'Every Greengage bottle cost 40p more to make: £10,000 a month, plus £1,000 on deli sauces.' : 'Every Greengage bottle now costs 40p more to make: £10,000 a month, plus £1,000 on deli sauces.';
        }
      }],
      marks({ ph, seen, has }) {
        if (has('decline')) return seen >= 2 ? [{ at: 4, label: 'Chillies jump' }] : [];
        const pays = has('factor') ? [] : [{ at: seen >= 1 ? 5 : 4, label: 'Greengage pays' }];
        const out = [{ at: 2, label: has('factor') ? 'Factor pays' : 'Deliveries start', dim: !has('factor') && seen >= 1 }, ...pays];
        if (seen >= 2 && !has('fixchilli') && !has('bulkchilli')) out.push({ at: 4, label: 'Chillies jump' });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived, n = r.picks.length;
        switch (id) {
          case 'lease':
            if (!ok) return ['meh', 'Not enough', 'Leasing kept £45,000 in the bank in month 1, but the bottles still had to be paid for months before Greengage paid.'];
            return ['good', has('factor') && has('fixchilli') ? 'Fixed it' : 'Right move', 'Leasing kept £45,000 in the bank in month 1, the month that was always going to be tight.'];
          case 'copacker': return ok ? ['meh', 'Safe, but dear', 'A co-packer meant no machine to buy, but 22p more on every bottle: £27,500 over the six months. A lease does the same job for less.'] : ['bad', 'Not enough', 'A co-packer saved buying the machine, but the bottles still had to be paid for long before Greengage paid.'];
          case 'factor':
            if (!ok) return ['meh', 'Right idea', 'Factoring brought Greengage’s cash forward, but the £45,000 machine and the fee in month 1 were too much.'];
            return ['good', has('lease') && has('fixchilli') ? 'Fixed it' : 'Right move', 'The factor paid 80% of each invoice on delivery, so when Greengage moved to 90 days, only the last 17% came later. The 3% fee was worth it.'];
          case 'loan': return ok ? ['meh', 'Slow money', 'The loan landed in month 3, after the hardest months, and added £1,600 of interest and fees.'] : ['bad', 'Too slow', `Approval took eight weeks, so the money was due in month 3. Hotfoot went under in month ${r.breach}.`];
          case 'crowd': return ok ? ['meh', 'Slow money', 'The fans’ £40,000 arrived in month 3, after the tightest months, and cost a tenth of the company.'] : ['bad', 'Too slow', `The campaign closed in month 3, but Hotfoot went under in month ${r.breach}.`];
          case 'fixchilli':
            if (!ok) return ['meh', 'Right idea', 'The fixed price would have beaten the failed harvest, but the cash ran out first.'];
            return ['good', has('lease') && has('factor') ? 'Fixed it' : 'Smart move', 'The fixed price cost 5p a bottle. Then the harvest failed and chillies jumped 40p, so it saved about £24,000.'];
          case 'bulkchilli': return ['bad', 'Made it worse', 'Six months of chillies cost £65,000 up front, in month 1. They would have beaten the failed harvest, but the cash ran out first.'];
          case 'bottlecredit': return ok ? ['meh', 'Moved the bills', 'Paying for bottles 60 days later helped months 2 and 3, but the bills piled up in months 4 to 6, just when Greengage’s cash was late. And the supplier is a small firm.'] : ['bad', 'Backfired', 'The bottle bills you pushed back landed in months 4 and 5, just as Greengage’s payments slipped and chillies jumped.'];
          case 'deliprice': return ['bad', 'Made it worse', 'Deli demand is price elastic (PED −1.6): a 15% price rise lost about 24% of deli sales, so revenue fell.'];
          case 'decline': return ['meh', 'Safe, but small', `Turning the deal down kept Hotfoot safe, but gave up the deal’s profit and the team’s big chance.${n > 1 ? ' Your other moves had little left to do.' : ''} Surviving is only half the job.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, the machine, the fee and the first bottles all had to be paid for before Greengage paid a penny, and the balance went past the limit in month ${r.breach}.`,
      clue: 'Both warnings came true. In month 2 Greengage moved Hotfoot to 90-day terms, just as Rosa’s friend said it would, and every payment slipped a month. In month 4 the chilli harvest failed and chillies nearly doubled in price. The plans that waited for Greengage’s cash, or left the chilli price to chance, paid for it.',
      lesson: ['Growth eats cash', ['The Greengage deal makes money: 64p a bottle. But Hotfoot had to pay for a machine, a listing fee and months of bottles before Greengage paid a penny. Growing faster than your cash can carry is {{overtrading|overtrading}}, and a big buyer with {{power|power}} can make it worse by paying later.', 'Each threat needed its own answer: {{lease|lease}} the machine to keep cash in the bank, {{factoring|factor}} the invoices so Greengage’s slow paying is the factor’s problem, and fix the chilli price so a bad harvest can’t eat the profit. Everything from this week, in one case.']],
      best: ideal => `Lease the machine, factor the invoices and fix the chilli price. The lease saves £45,000 in month 1, the factor pays 80% of each invoice on delivery, so Greengage’s 90-day terms barely matter, and the fixed price shrugs off the failed harvest. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'lease, factor and fix the chilli price',
      words: ['overtrading', 'power', 'lease', 'factoring', 'outsource', 'crowd', 'credit', 'ped'],
      terms: {
        power: ['Buyer power', 'When a customer is so big that it can set prices and payment terms, like a supermarket chain dealing with a small supplier.'],
        outsource: ['Outsourcing', 'Paying another firm to do part of the work, like bottling. It avoids buying equipment, but each item usually costs more.'],
        crowd: ['Crowdfunding', 'Raising money from lots of people online, often fans or customers, in return for rewards or a share of the business.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.6, a 15% price rise cuts sales by about 24%, so revenue falls. Demand is price elastic.']
      },
      profitTail: (r, E) => ` Turning the deal down would have made ${gbp(E.FLOOR)}${r.profit <= E.FLOOR ? ', so this scores nothing' : ''}.`,
      everyone: 'staff, suppliers and Greengage'
    };
  })();

  return { terms, days: { mon, tue, wed, thu, fri, sat, sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS;
