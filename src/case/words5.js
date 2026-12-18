/* Turnaround: the words for the fifth week of Daily Cases. Every company and person here is made up.
   Same shape as words4.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. */
const WORDS5 = (f, CASES) => {
  const { gbp } = f;
  const at = r => `${gbp(r.own[r.roomM])} in month ${r.roomM}`;

  /* glossary words any day can use (earlier weeks' shared words work here too) */
  const terms = {
    budget: ['Budget', 'A plan for how much a business expects to earn and spend. Comparing the plan with what really happens shows where spending has crept up.'],
    commission: ['Commission', 'A fee paid to another business for bringing you a sale. A delivery app might keep a slice of every order it passes on.'],
    crowdfunding: ['Crowdfunding', 'Raising money from many people at once, often online, in return for rewards or a product. The website takes a fee for running it.'],
    fixedcosts: ['Fixed costs', 'Costs that stay the same however much a business sells, such as rent. When sales fall, they take a bigger bite.']
  };

  /* ================= Monday ================= */
  const mon = {
    day: 'Monday', dd: 'Mon', num: 35, level: 'Gentle', pips: 1, wk: '', mins: 5,
    company: 'Snippet & Co Salon', name: 'Snippet & Co', art: 'salon', chart: { lo: -40000, hi: 40000 },
    pills: ['Hair salon', '5 stylists', 'Trading 6 years', 'Chairs left empty'],
    hook: 'The diary looks full, but chairs sit empty every day. Where does the money go?',
    lede: 'Snippet & Co is a busy-looking salon in a market town. The appointment book is nearly full, yet the bank balance keeps shrinking.',
    feature: { h: 'The empty chair', p: 'About one booking in five is a no-show: the client simply doesn’t turn up. The stylist is paid, the rent is paid, and the chair earns nothing. That costs the salon about £3,800 a month.',
      rows: [['Each month', 'Appointments, less wages, rent and products', '−£3,800'], ['Month 2 on', 'Bookings lost to no-shows, already counted above', '£0'], ['Month 6', 'Cash would be down £19,000 from today', '−£19,000']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Bookings', 'Nearly full every week', 'Five stylists'], ['No-shows', 'About one booking in five', 'Nothing charged to them'], ['Monthly bills', 'Wages, rent and products', 'Mostly {{fixedcosts|fixed costs}}'], ['Regular clients', 'Many, but not on a card', 'Nothing yet to bring them back']],
    fcNote: 'Month-end bank balance if the no-shows carry on. On this forecast, Snippet & Co goes past its limit in month 6.',
    notes: [['Nobody phones to cancel. They simply don’t come. The chair sits there for an hour.', 'Marnie, on the front desk'], ['Zoe has a big following. If a bigger salon tempted her away, half the book would follow her.', 'Priya, the owner']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Snippet & Co goes into {{administration|administration}}.',
    job: 'Keep Snippet & Co going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£15,000'], ['Appointments, less wages, rent and products', '−£3,800 a month'], ['No-shows', 'About 1 booking in 5'], ['Stylists', 'Five, Zoe the busiest'], ['Regular clients', 'No loyalty card']],
    diag: {
      noshows: ['Clients book, don’t turn up, and pay nothing', 'No-shows', 'good', 'Spot on', 'An empty chair costs the same to run as a full one. With one booking in five lost, the fixed costs are spread over too few clients, and the balance shrinks every month.'],
      rent: ['The rent takes too much of each month’s income', 'High rent', 'meh', 'Half right', 'Rent is a big fixed cost, and the empty chairs make it hurt. But the rent is the same whether the chairs are full or not: the empty chairs are the thing to fix.'],
      demand: ['Too few people want to book appointments', 'Falling demand', 'bad', 'Not this', 'The book is nearly full and clients keep asking for slots. Demand is fine: it’s the clients who don’t come.'],
      prices: ['Its prices are too low for what it offers', 'Pricing', 'bad', 'Not this', 'Prices match the other salons in town, and clients don’t complain. Charging more wouldn’t fill the empty chairs.']
    },
    judge: { noshows: 'You named the real problem: clients who book and don’t come.', rent: 'Half right. Rent hurts, but the real problem was empty chairs from no-shows.', demand: 'The real problem was no-shows, not demand.', prices: 'The real problem was no-shows, not prices.' },
    moves: {
      deposit: { t: 'Ask for a £10 deposit when clients book', short: 'Booking deposit', d: 'Clients pay £10 when they book. It brings in about £3,800 a month from month 2, but some people stop booking: £900 a month lost.', w: 'From month 2', term: ['deposit', 'What’s a deposit?'] },
      reminders: { t: 'Send text reminders the day before', short: 'Text reminders', d: 'The service costs £150 a month. It should win back about £2,000 a month of missed bookings from month 2.', w: 'From month 2' },
      overbook: { t: 'Overbook the diary, like an airline', short: 'Overbook the diary', d: 'Book more clients than chairs, and some won’t come. It adds about £2,400 a month from month 2, but angry clients kept waiting cost £300 a month in free cuts.', w: 'From month 2', who: 'your stylists' },
      discount: { t: 'Offer half-price weekday appointments', short: 'Half-price weekdays', d: 'A discount to fill quiet days. It costs £2,500 a month, mostly to clients who’d have come anyway.', w: 'Now' },
      hire: { t: 'Hire a sixth stylist', short: 'New stylist', d: 'Costs £2,400 a month in wages. A new stylist adds about £1,000 a month of appointments from month 3.', w: 'From month 3' },
      loyalty: { t: 'Launch a loyalty card: every sixth cut free', short: 'Loyalty cards', d: 'Free cuts cost about £800 a month. Clients who stay and book again add about £2,500 a month from month 3.', w: 'From month 3', term: ['loyaltyscheme', 'What’s a loyalty scheme?'] },
      retail: { t: 'Sell hair products at the desk', short: 'Sell hair products', d: 'About £700 a month of extra sales from month 2, with very little extra work.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'deposit|reminders': 'with a deposit paid, clients already turn up, so reminders add little', 'deposit|overbook': 'with deposits paid, no one’s left to overbook for' },
    cb: [{
      text: 'Zoe, the busiest stylist, has left for a bigger salon in the city and taken her regular clients with her. That’s £3,000 a month gone.', status: 'Month 3: Zoe leaves', past: 'Zoe left for a bigger salon in month 3.',
      line(h, past) {
        if (h('loyalty')) return past ? 'But clients with a loyalty card kept coming to Snippet & Co, so only about £1,000 a month was lost.' : 'But clients with a loyalty card keep coming to Snippet & Co, so only about £1,000 a month is lost.';
        return past ? 'Without a reason to stay, her regulars followed her: £3,000 a month lost for the rest of the six months.' : 'Without a reason to stay, her regulars follow her: £3,000 a month is lost for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Zoe leaves' }];
      return has('deposit') ? [{ at: 2, label: 'Deposits begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'deposit':
          if (has('loyalty')) return ['good', 'Fixed it', 'A £10 deposit made clients turn up: £3,800 a month came back, less £900 from people who stopped booking. It tackled the empty chairs at the root.'];
          return ['good', ok ? 'The key move' : 'Right idea', `A £10 deposit made clients turn up, adding about £2,900 a month net from month 2.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'loyalty':
          if (has('deposit')) return ['good', 'Fixed it', 'Loyalty cards kept regulars coming back, adding £2,500 a month from month 3. When Zoe left, the clients with cards stayed.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Loyalty cards brought clients back, and when Zoe left, most of her regulars stayed. But the empty chairs were still costing money.'];
        case 'reminders': return ['meh', ok ? 'Second best' : 'Not enough', 'Text reminders cost £150 a month and won back about £2,000 a month of missed bookings. They help, but some clients forget anyway, and nothing is lost if they don’t come.'];
        case 'overbook': return ['bad', ok ? 'Risky' : 'Not enough', 'Overbooking added about £2,400 a month, but when everyone turned up, clients waited and the stylists were rushed. It treated the clients and staff as spare parts.'];
        case 'discount': return ['bad', 'Made it worse', 'Half-price weekdays cost £2,500 a month, mostly to clients who’d have come anyway. It didn’t stop no-shows: it just cheapened the cuts.'];
        case 'hire': return ['bad', 'Wrong problem', 'The salon didn’t have too few stylists: it had empty chairs. A sixth stylist cost £2,400 a month and added only £1,000 a month of appointments.'];
        case 'retail': return ['meh', ok ? 'A small gain' : 'Not enough', 'Hair products added about £700 a month. It’s a nice little extra, but it did nothing for the empty chairs.'];
        case 'loan':
          if (has('deposit') || has('loyalty')) return ['meh', 'Not needed', 'With the empty chairs fixed, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Snippet & Co through, but the no-shows carried on.'] : ['bad', 'Too slow', `The loan landed in month 3, but the no-shows kept costing money, and Snippet & Co went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the empty chairs kept costing money and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Priya had been right to worry. Zoe left in month 3 and took her regular clients, £3,000 a month. Plans with loyalty cards, which gave clients a reason to stay, lost far less.',
    lesson: ['Stop the leak before you fill the till', ['Snippet & Co didn’t have a demand problem: the book was nearly full. The empty chairs were the leak, because the wages and rent were due whether clients came or not. A {{deposit|deposit}} made clients care enough to turn up.', 'A loyalty scheme then gave regulars a reason to stay. That mattered when Zoe left. Discounts, a new stylist and overbooking all went after more business when the real problem was the business already booked.']],
    best: ideal => `Ask for a £10 deposit and launch a loyalty card. The deposit stops the empty chairs, the card keeps clients when Zoe leaves, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a booking deposit and a loyalty card',
    words: ['deposit', 'loyaltyscheme', 'fixedcosts', 'loan'],
    terms: {
      deposit: ['Deposit', 'Money a customer pays when they book, kept by the business if they don’t turn up. It gives them a reason to keep their promise.'],
      loyaltyscheme: ['Loyalty scheme', 'A reward for coming back, such as a stamp card or points. It costs something, but keeping a customer is cheaper than finding a new one.']
    },
    peopleWho: 'your stylists',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'stylists, clients and suppliers'
  };

  /* ================= Tuesday ================= */
  const tue = {
    day: 'Tuesday', dd: 'Tue', num: 36, level: 'Steady', pips: 2, wk: '', mins: 5,
    company: 'Pennant Printers', name: 'Pennant', art: 'printer', chart: { lo: -40000, hi: 40000 },
    pills: ['Print shop', '12 staff', 'Trading 15 years', 'Sales steady'],
    hook: 'The orders are steady, and the profit is not. Costs keep creeping up and nobody knows why.',
    lede: 'Pennant Printers makes leaflets, menus and posters for local businesses. Its order book is steady, but each month costs more than the one before.',
    feature: { h: 'The creeping bill', p: 'Pennant’s {{budget|budget}} expects paper, overtime and wasted jobs to cost a fixed amount. Instead, each of them costs a little more every month: £1,500 more than the month before.',
      rows: [['Each month', 'Print jobs, less paper, wages and bills, as budgeted', '+£1,500', 'in'], ['Month 2', 'Spending above budget', '−£1,500'], ['Month 6', 'Spending above budget by now', '−£7,500']] },
    numbers: [['Cash in the bank', '£7,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Budget', 'Set once a year', 'Nobody checks it each month'], ['Overspending', 'Paper, overtime and wasted jobs', 'Up £1,500 each month'], ['Old printing press', '15 years old', 'Wastes paper and jobs'], ['Council', 'Pennant’s largest customer', '£3,500 of work a month']],
    fcNote: 'Month-end bank balance if the overspending keeps rising. On this forecast, Pennant stays inside its limit, but its balance falls every month from month 3.',
    notes: [['We just reprint a job if it comes out wrong. Nobody adds up how often that happens.', 'Dev, who runs the press'], ['The council has hinted it might move its printing online to save money. They’re our biggest customer.', 'Hana, the owner']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Pennant goes into {{administration|administration}}.',
    job: 'Keep Pennant going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£7,000'], ['Overdraft limit', '−£15,000'], ['Print jobs, less budgeted costs', '+£1,500 a month'], ['Overspending', 'Up £1,500 each month'], ['Press', '15 years old'], ['Council', '£3,500 of work a month']],
    diag: {
      budget: ['Spending has crept above the budget and no one is watching', 'Overspending', 'good', 'Spot on', 'Orders are fine, and the plan is fine. But paper, overtime and wasted jobs each cost more every month, and no one checks the figures against the budget until the money has gone.'],
      machines: ['Its old press wastes too much paper and time', 'Old machinery', 'meh', 'Half right', 'The old press does waste paper. But a new machine wouldn’t help if no one watches the spending: waste would soon creep back up.'],
      demand: ['Too few customers are ordering prints', 'Falling demand', 'bad', 'Not this', 'The order book is steady and the council still places work. Customers aren’t the trouble: the costs are.'],
      prices: ['Its prints are priced too low for the paper and time they use', 'Pricing', 'bad', 'Not this', 'Prices match the other printers in town. The gap between income and spending is the overspending, not the price list.']
    },
    judge: { budget: 'You named the real problem: spending creeping above the budget.', machines: 'Half right. The old press wastes paper, but the real problem was spending no one was watching.', demand: 'The real problem was overspending, not demand.', prices: 'The real problem was overspending, not prices.' },
    moves: {
      control: { t: 'Hold a weekly cost meeting and check against budget', short: 'Cost meetings', d: 'Managers’ time costs £1,000 a month. Overspending falls by £1,000 in month 2, rising to £5,200 a month saved by month 6.', w: 'From month 1', term: ['budget', 'What’s a budget?'] },
      bulkpaper: { t: 'Buy paper in bulk for the year', short: 'Bulk paper', d: '£4,000 for the paper now. Cheaper paper saves about £1,500 a month from month 2.', w: 'From month 2' },
      nootime: { t: 'Ban overtime for the press crew', short: 'Overtime ban', d: 'Saves about £1,500 a month from month 2. But the press crew lose pay they were counting on.', w: 'From month 2', who: 'your press crew' },
      newpress: { t: 'Buy a new printing press', short: 'New press', d: '£25,000 now. A faster, more careful press saves £3,000 a month from month 3. It also loses about £5,000 in value over the six months.', w: 'From month 3' },
      digital: { t: 'Buy a digital printing machine and train the team', short: 'Digital machine', d: '£5,000 now. Short runs of digital print add about £2,500 a month from month 3.', w: 'From month 3', term: ['digitalprint', 'What’s digital print?'] },
      raise: { t: 'Raise prices a little', short: 'Raise prices', d: 'Customers pay more for each job. Even with some lost orders, it adds about £1,100 a month from month 2.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      subcontract: { t: 'Send small jobs to another printer', short: 'Send jobs out', d: 'Pennant keeps a margin on every small job another printer makes. About £600 a month from month 2.', w: 'From month 2' }
    },
    clash: { 'newpress|digital': 'the digital machine and the new press would do the same jobs', 'nootime|control': 'once spending is under control, an overtime ban only adds strain' },
    cb: [{
      text: 'The council has moved its printing online. Pennant’s biggest customer has gone, and £3,500 a month with it.', status: 'Month 3: the council goes online', past: 'The council moved its printing online in month 3.',
      line(h, past) {
        if (h('digital')) return past ? 'But digital print won Pennant new short-run customers, so the loss was only about £1,000 a month.' : 'But digital print wins new short-run customers, so the loss is only about £1,000 a month.';
        return past ? 'With no new customers waiting, it cost £3,500 a month for the rest of the six months.' : 'With no new customers waiting, it costs £3,500 a month for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Council goes online' }];
      return has('control') ? [{ at: 2, label: 'Savings begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'control':
          if (has('digital')) return ['good', 'Fixed it', 'Weekly cost meetings pulled spending back to budget: £1,000 saved in month 2, rising to £5,200 by month 6. The leak was closed before it grew.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Weekly cost meetings pulled spending back towards budget, saving £5,200 a month by month 6.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'digital':
          if (has('control')) return ['good', 'Fixed it', 'The digital machine added £2,500 a month from month 3, and won short-run customers. When the council left, Pennant had somewhere else to sell.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'The digital machine added £2,500 a month from month 3 and softened the loss of the council. But overspending was still growing.'];
        case 'bulkpaper': return ['meh', ok ? 'A small gain' : 'Not enough', 'Bulk paper cost £4,000 now and saved £1,500 a month. It saved money on one cost, but overspending was growing in other places too.'];
        case 'nootime': return ['bad', ok ? 'Risky' : 'Not enough', 'The overtime ban saved £1,500 a month, but the press crew lost pay they’d counted on, and the best ones began looking for other jobs.'];
        case 'newpress': return ['bad', ok ? 'Too costly' : 'Made it worse', 'The new press cost £25,000 and lost £5,000 in value, to save £3,000 a month. A faster machine wouldn’t have stopped the overspending: it would just have been overspent too.'];
        case 'raise': return ['meh', ok ? 'A small gain' : 'Not enough', 'A price rise added about £1,100 a month, after a few lost jobs. It helped, but the overspending was still growing.'];
        case 'subcontract': return ['meh', ok ? 'A small gain' : 'Not enough', 'Sending small jobs out added £600 a month. Helpful, but too little to catch up with overspending that grew every month.'];
        case 'loan':
          if (has('control') || has('digital')) return ['meh', 'Not needed', 'With the spending under control, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Pennant through, but the overspending still grew.'] : ['bad', 'Too slow', `The loan landed in month 3, but overspending kept rising, and Pennant went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, spending kept creeping up and the council’s work was lost. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Hana’s worry was right. The council moved its printing online in month 3, taking £3,500 a month. Plans with a digital machine had new customers to soften it.',
    lesson: ['Watch the spending before it grows', ['Pennant had a {{budget|budget}}, but no one compared it with what really happened. Overspending grew £1,500 every month, and by month 6 it was £7,500. Weekly cost meetings caught the creep early, while it was still small.', 'Digital print also gave Pennant a way to find new customers, which mattered when the council left. A new press, an overtime ban and bulk paper each fixed one cost, but none fixed the habit of not watching.']],
    best: ideal => `Hold weekly cost meetings and buy a digital printing machine. The meetings bring spending back to budget, and the digital machine softens the loss of the council. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'weekly cost meetings and a digital machine',
    words: ['budget', 'digitalprint', 'loan'],
    terms: {
      digitalprint: ['Digital print', 'Printing straight from a computer file, with no plates to make. It suits short runs and quick jobs that traditional presses can’t make cheaply.']
    },
    peopleWho: 'your press crew',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Wednesday ================= */
  const wed = {
    day: 'Wednesday', dd: 'Wed', num: 37, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Tarragon Takeaway', name: 'Tarragon', art: 'takeaway', chart: { lo: -40000, hi: 40000 },
    pills: ['Takeaway', '9 staff', 'Trading 4 years', 'Orders via apps'],
    hook: 'Nearly every order comes through one delivery app. Now the app wants a bigger slice of each one.',
    lede: 'Tarragon Takeaway cooks curries and kebabs for delivery. Almost all its orders come through DashDrop, an app that finds the customers.',
    feature: { h: 'The app’s bigger bite', p: 'DashDrop keeps a {{commission|commission}} on every order. It has just told Tarragon the rate will rise in month 2, and again in month 3. Tarragon has no way of reaching those customers without the app.',
      rows: [['Each month', 'Orders, less food, wages and bills', '+£1,000', 'in'], ['Month 2', 'DashDrop’s commission rises', '−£1,500'], ['Month 3 on', 'DashDrop’s commission rises again', '−£3,000']] },
    numbers: [['Cash in the bank', '£4,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Orders', 'Nine in ten through DashDrop', 'No website of its own'], ['{{commission|Commission}}', 'Rising to £3,000 a month more', 'From month 3'], ['Customers', 'DashDrop owns the customer details', 'Tarragon sees only first names'], ['Rival apps', 'Two others', 'Tarragon isn’t on them']],
    fcNote: 'Month-end bank balance with DashDrop’s rises. On this forecast, Tarragon stays inside its limit, but the balance falls every month from month 3.',
    notes: [['When I phone a regular, I can’t. I’ve never had their number. Only DashDrop has.', 'Ali, who takes the orders'], ['DashDrop has been testing its own kitchens in other towns. I’d hate to find one next door.', 'Ruth, the owner']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Tarragon goes into {{administration|administration}}.',
    job: 'Keep Tarragon going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£4,000'], ['Overdraft limit', '−£15,000'], ['Orders, less food, wages and bills', '+£1,000 a month'], ['DashDrop’s commission', '−£3,000 a month from month 3'], ['Orders via DashDrop', 'Nine in ten'], ['Own customer list', 'None']],
    diag: {
      channel: ['It depends on one delivery app that keeps taking more', 'Dependence on one channel', 'good', 'Spot on', 'Nine orders in ten reach Tarragon through DashDrop, and DashDrop knows it. With nowhere else to sell, Tarragon has to accept each rise in commission.'],
      commission: ['The app’s commission is higher than Tarragon can afford to pay', 'High commission', 'meh', 'Half right', 'The commission is the cost that hurts, and it’s rising. But it’s a symptom: it can rise because Tarragon has no other way of reaching customers.'],
      food: ['Its food costs too much to make', 'Food costs', 'bad', 'Not this', 'Food costs haven’t changed, and the menu sells well. The new pressure comes from what DashDrop charges, not what the kitchen spends.'],
      staff: ['Its kitchen staff are too slow', 'Slow kitchen', 'bad', 'Not this', 'Orders go out on time and customers rate the food well. Speed isn’t what’s costing money.']
    },
    judge: { channel: 'You named the real problem: depending on one app.', commission: 'Half right. The commission hurts, but the real problem was depending on one app.', food: 'The real problem was depending on one app, not food costs.', staff: 'The real problem was depending on one app, not the kitchen.' },
    moves: {
      ownorders: { t: 'Build a website and app for direct orders', short: 'Own orders', d: '£5,000 now to build it. Orders direct from customers pay no commission, and add about £3,500 a month from month 3.', w: 'From month 3' },
      passon: { t: 'Put the menu prices up a little on the apps', short: 'Dearer menu on apps', d: 'Raise prices on DashDrop only. Even with some lost orders, it adds about £1,800 a month from month 2.', w: 'From month 2' },
      minorder: { t: 'Set a minimum order on the apps', short: 'Minimum order', d: 'Small orders cost as much to deliver as big ones. A minimum adds about £1,000 a month from month 2.', w: 'From month 2' },
      exclusive: { t: 'Sign an exclusive deal with DashDrop', short: 'Exclusive deal', d: 'DashDrop lowers its commission, worth £1,500 a month from month 2. But Tarragon leaves the other apps, and loses £700 a month of orders.', w: 'From month 2' },
      cutmenu: { t: 'Cut the menu to the best sellers', short: 'Smaller menu', d: 'Less food wasted: saves about £1,200 a month from month 2.', w: 'From month 2' },
      loyalty: { t: 'Give stamps for repeat orders', short: 'Loyalty stamps', d: 'Costs about £400 a month. Regulars come back, adding about £1,500 a month from month 3.', w: 'From month 3', term: ['loyaltyscheme', 'What’s a loyalty scheme?'] },
      ads: { t: 'Pay for adverts inside the app', short: 'Advertising', d: '£3,000 now. About £700 a month of extra orders from month 2, still paying commission on every one.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'exclusive|ownorders': 'DashDrop’s exclusive deal bans Tarragon from taking orders anywhere else, even its own site' },
    cb: [{
      text: 'DashDrop has opened its own kitchen nearby and is selling similar food, using Tarragon’s customer data to target them. £5,000 a month of orders have gone.', status: 'Month 4: DashDrop opens a kitchen', past: 'DashDrop opened its own kitchen nearby in month 4.',
      line(h, past) {
        if (h('ownorders')) return past ? 'But Tarragon’s direct customers ordered from Tarragon, not the app, so only about £1,500 a month was lost.' : 'But Tarragon’s direct customers order from Tarragon, not the app, so only about £1,500 a month is lost.';
        if (h('exclusive')) return past ? 'And as an exclusive partner, Tarragon had no other app to fall back on: £6,000 a month was lost.' : 'And as an exclusive partner, Tarragon has no other app to fall back on: £6,000 a month is lost.';
        return past ? 'Tarragon had no other way to reach its own customers: £5,000 a month was lost.' : 'Tarragon has no other way to reach its own customers: £5,000 a month is lost.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 4, label: 'DashDrop opens a kitchen' }];
      return has('ownorders') ? [{ at: 3, label: 'Direct orders begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'ownorders':
          if (has('passon')) return ['good', 'Fixed it', 'The website cost £5,000 and added £3,500 a month from month 3, paying no commission. Tarragon began to own its customers, so DashDrop’s kitchen couldn’t take them.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The website added £3,500 a month from month 3, with no commission to pay, and gave Tarragon its own customers.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'passon':
          if (has('ownorders')) return ['good', 'Fixed it', 'A dearer menu on the apps added £1,800 a month from month 2: customers pay for the app’s fee instead of Tarragon, while its direct orders grow.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'A dearer menu on the apps added £1,800 a month and passed the commission on to customers. But Tarragon still had nowhere else to sell.'];
        case 'minorder': return ['meh', ok ? 'A small gain' : 'Not enough', 'A minimum order added £1,000 a month from month 2. It helped on small orders, but it didn’t reduce the dependence on one app.'];
        case 'exclusive': return ['bad', ok ? 'Risky' : 'Made it worse', 'The lower commission saved £1,500 a month, but leaving the other apps cost £700 a month and made Tarragon more dependent on DashDrop. It made the real problem worse.'];
        case 'cutmenu': return ['meh', ok ? 'A small gain' : 'Not enough', 'A smaller menu saved £1,200 a month in waste. It’s a tidy saving, but it didn’t change who controls the customers.'];
        case 'loyalty': return ['meh', ok ? 'A small gain' : 'Not enough', 'Stamps cost £400 a month and brought regulars back, adding £1,500 a month. But the orders still went through DashDrop, which still took its commission.'];
        case 'ads': return ['bad', ok ? 'Slow money' : 'Made it worse', 'Advertising inside the app cost £3,000 and brought £700 a month, with commission on each order. It paid DashDrop to find customers DashDrop owned.'];
        case 'loan':
          if (has('ownorders') || has('passon')) return ['meh', 'Not needed', 'With the dependence on one app eased, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Tarragon through, but DashDrop still held the customers.'] : ['bad', 'Too slow', `The loan landed in month 3, but DashDrop kept taking more, and Tarragon went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, DashDrop’s rises and its new kitchen took the profit. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Ruth’s fear came true. DashDrop opened its own kitchen nearby in month 4, taking £5,000 a month of orders. Plans with direct customers lost far less.',
    lesson: ['Own your customers, not just your sales', ['Tarragon sold through one app, so it had no one else to sell to. The app set the {{commission|commission}}, and it could use what it knew about Tarragon’s customers to compete. That’s dependence on one channel.', 'A website of its own meant direct orders with no commission, from customers who knew Tarragon by name. Passing some commission on in the app’s prices helped too. An exclusive deal and more adverts made the dependence worse.']],
    best: ideal => `Build a website for direct orders and put menu prices up on the apps. The direct orders pay no commission and keep customers close, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'direct orders and dearer menus on the apps',
    words: ['commission', 'loyaltyscheme', 'loan'],
    terms: {
      loyaltyscheme: ['Loyalty scheme', 'A reward for coming back, such as a stamp card or points. It costs something, but keeping a customer is cheaper than finding a new one.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Thursday ================= */
  const thu = {
    day: 'Thursday', dd: 'Thu', num: 38, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Little Acorn Nursery', name: 'Little Acorn', art: 'nursery', chart: { lo: -50000, hi: 40000 },
    pills: ['Day nursery', '16 staff', 'Trading 9 years', 'New staffing rules'],
    hook: 'New rules mean more staff for every child. The places are full, but who pays for the extra staff?',
    lede: 'Little Acorn Nursery looks after 48 children under five. Every place is full, but a new rule means it needs more adults for the same children.',
    feature: { h: 'More staff, same children', p: 'From month 2, the nursery must have one adult for every four babies, not every five. Two more staff cost it £7,500 a month, and it can’t take any more children to pay for them.',
      rows: [['Each month', 'Fees, less wages, food and bills', '+£1,500', 'in'], ['Month 2 on', 'Two more staff for the new ratio', '−£7,500'], ['Month 6', 'Cash would be down £22,500 from today', '−£22,500']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Children', '48, all places full', 'A waiting list of 12'], ['Staff', '16, one adult for every five babies', 'New rule: one for every four'], ['Fees', 'Same as three years ago', 'Other nurseries charge more'], ['Council nursery', 'Opening nearby', 'Pays staff more']],
    fcNote: 'Month-end bank balance with the new staffing rule from month 2. On this forecast, Little Acorn goes past its limit in month 6.',
    notes: [['We have a waiting list of twelve. We haven’t put the fees up in three years.', 'Beth, who runs the office'], ['The new council nursery is paying £1 an hour more than we do. Two of my best staff have asked about it.', 'Mo, the manager']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Little Acorn goes into {{administration|administration}}.',
    job: 'Keep Little Acorn going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£20,000'], ['Fees, less wages, food and bills', '+£1,500 a month'], ['New ratio', '−£7,500 a month from month 2'], ['Fees', 'Unchanged for three years'], ['Waiting list', '12 children']],
    diag: {
      ratio: ['New rules mean more staff for the same children', 'Higher staffing costs', 'good', 'Spot on', 'The nursery’s income is fixed by its number of places, but the new ratio forces its biggest cost up. Fees were set before the rule existed.'],
      fees: ['Its fees are too low for what the care really costs', 'Low fees', 'meh', 'Half right', 'The fees haven’t risen in three years, and that makes the gap worse. But the rule itself is what’s pushed the costs up, and fees alone don’t explain a £7,500 jump.'],
      demand: ['Too few families want a place', 'Falling demand', 'bad', 'Not this', 'Every place is taken and 12 children are on the waiting list. Demand is strong: it’s the costs that changed.'],
      building: ['The building costs too much to run', 'Running costs', 'bad', 'Not this', 'Heating and rent haven’t risen. The new cost is the staff the rule requires.']
    },
    judge: { ratio: 'You named the real problem: a rule that raises staffing costs.', fees: 'Half right. Fees are low, but the real problem was the new staffing rule.', demand: 'The real problem was the staffing rule, not demand.', building: 'The real problem was the staffing rule, not the building.' },
    moves: {
      apprentices: { t: 'Take on two apprentices', short: 'Apprentices', d: '£1,500 for training now. Apprentices count towards the new ratio, and save about £3,500 a month from month 3.', w: 'From month 3', term: ['apprentice', 'What’s an apprentice?'] },
      fees: { t: 'Put the fees up', short: 'Higher fees', d: 'With 12 children waiting, only a few families leave. Adds about £3,000 a month from month 2.', w: 'From month 2' },
      payrise: { t: 'Give nursery staff a £1 an hour rise', short: 'Pay rise', d: 'Costs about £2,000 a month from now. It keeps staff happy, and the council nursery loses its pull.', w: 'Now' },
      agency: { t: 'Cover the ratio with agency staff', short: 'Agency staff', d: 'Costs £1,500 a month more than permanent staff from month 2. Children meet new faces every week.', w: 'From month 2', who: 'the nursery’s children and parents' },
      cutplaces: { t: 'Cut places so fewer staff are needed', short: 'Fewer places', d: 'Costs £1,000 a month in lost fees from month 2. Twelve children on the waiting list stay waiting.', w: 'From month 2', who: 'the waiting list of families' },
      grant: { t: 'Apply for the council’s ratio grant', short: 'Ratio grant', d: '£1,500 of time to write the bid now. If it wins, £9,000 arrives in month 4.', w: 'Month 4' },
      club: { t: 'Run a school holiday club', short: 'Holiday club', d: 'Brings in about £900 a month from month 2, using rooms and staff that are already there.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'agency|apprentices': 'apprentices and agency staff would both be covering the same ratio', 'cutplaces|fees': 'with fewer places, families won’t accept higher fees as well' },
    cb: [{
      text: 'Two of Little Acorn’s best staff have left for the new council nursery. The ratio must still be met, so cover costs £3,500 a month more.', status: 'Month 3: two staff leave', past: 'Two staff left for the council nursery in month 3.',
      line(h, past) {
        if (h('payrise')) return past ? 'But with the pay rise, only one more was tempted, and cover cost about £500 a month.' : 'But with the pay rise, almost no one is tempted, and cover costs about £500 a month.';
        if (h('apprentices')) return past ? 'Apprentices covered part of the gap, so it cost about £2,000 a month.' : 'Apprentices cover part of the gap, so it costs about £2,000 a month.';
        return past ? 'With no one in training, cover cost £3,500 a month for the rest of the six months.' : 'With no one in training, cover costs £3,500 a month for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Staff leave' }];
      return has('fees') ? [{ at: 2, label: 'New fees begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'apprentices':
          if (has('fees')) return ['good', 'Fixed it', 'Two apprentices counted towards the ratio and saved £3,500 a month from month 3, and trained staff the nursery could keep. It met the rule without paying full wages.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Two apprentices counted towards the ratio and saved £3,500 a month from month 3.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'fees':
          if (has('apprentices')) return ['good', 'Fixed it', 'The higher fees added £3,000 a month from month 2. With a waiting list of 12, few families left, and the nursery was paid fairly for the care it gave.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Higher fees added £3,000 a month from month 2, and the waiting list meant few families left. But the staffing cost itself wasn’t reduced.'];
        case 'payrise': return ['meh', ok ? 'Second best' : 'Not enough', 'A £1 rise cost £2,000 a month, but when the council nursery tempted two staff, only a little was lost. It kept staff, but did nothing for the ratio.'];
        case 'agency': return ['bad', ok ? 'Risky' : 'Not enough', 'Agency staff cost £1,500 a month more than permanent staff, and young children met new faces every week. It covered the rule, but upset the families and staff.'];
        case 'cutplaces': return ['bad', ok ? 'Risky' : 'Made it worse', 'Cutting places lost £1,000 a month of fees and left families on the waiting list. It treated a high demand as a problem.'];
        case 'grant': return ['meh', ok ? 'Late money' : 'Too slow', 'The bid took £1,500 of time, and £9,000 arrived only in month 4. A one-off grant helped, but didn’t change the cost the rule had created.'];
        case 'club': return ['meh', ok ? 'A small gain' : 'Not enough', 'The holiday club added £900 a month from month 2. A nice extra, but too small to meet a £7,500 a month rise.'];
        case 'loan':
          if (has('apprentices') || has('fees')) return ['meh', 'Not needed', 'With the new costs handled, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Little Acorn through, but the new ratio kept costing money.'] : ['bad', 'Too slow', `The loan landed in month 3, but the extra staff kept costing money, and Little Acorn went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the new ratio kept costing £7,500 a month. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Mo had been right. Two staff left for the council nursery in month 3, and cover cost £3,500 a month. Plans with a pay rise or apprentices kept their costs down.',
    lesson: ['Charge for the cost of the care, and train your own', ['A rule that forces up a cost has to be paid for somewhere. Little Acorn’s places were full and its waiting list long, so a fee rise cost it very few families. That’s demand telling you the price was too low.', '{{apprentice|Apprentices}} count towards the ratio, cost less than a full wage, and become staff worth keeping. Cutting places, agency cover and a grant that arrives late didn’t solve the underlying cost.']],
    best: ideal => `Take on two apprentices and put the fees up. The apprentices cover the new ratio cheaply, the fees pay for the rest, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'apprentices and higher fees',
    words: ['apprentice', 'loan'],
    terms: {
      apprentice: ['Apprentice', 'Someone who learns a job by doing it, with training and a lower wage. They count as staff, and the business can shape them into the people it needs.']
    },
    peopleWho: 'the nursery’s staff',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'children, parents and staff'
  };

  /* ================= Friday ================= */
  const fri = {
    day: 'Friday', dd: 'Fri', num: 39, level: 'Hard', pips: 4, wk: '', mins: 6,
    company: 'Brightbarrel Cold Store', name: 'Brightbarrel', art: 'coldstore', chart: { lo: -50000, hi: 40000 },
    pills: ['Cold storage', '14 staff', 'Trading 22 years', 'Energy bills rising'],
    hook: 'Its freezers must run day and night. Then the price of electricity jumps.',
    lede: 'Brightbarrel stores frozen food for supermarkets and restaurants. It rents out space in giant freezers that never switch off, and electricity is its biggest bill.',
    feature: { h: 'The electricity bill', p: 'Brightbarrel’s electricity price rises in month 2 and stays there. Its stored-food fees were agreed for the year, so it can’t pass the extra on.',
      rows: [['Each month', 'Storage fees, less wages and bills', '+£2,000', 'in'], ['Month 2 on', 'Electricity: a bigger bill every month', '−£6,000'], ['Month 6', 'Cash would be down £18,000 from today', '−£18,000']] },
    numbers: [['Cash in the bank', '£8,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Electricity', 'Bill rises £6,000 a month from month 2', 'On a variable price'], ['Cold rooms', 'Six, one barely used', 'Old, poorly insulated'], ['Storage fees', 'Agreed for the year', 'Can’t rise before then'], ['Roof', 'Large and flat', 'Suitable for solar panels']],
    fcNote: 'Month-end bank balance with the rise in electricity prices. On this forecast, Brightbarrel stays inside its limit, but the balance falls every month from month 2.',
    notes: [['The electricity price is on a variable rate. It could go up again, and no one can tell us when.', 'Kit, who looks after the building'], ['Wasting cold air isn’t cheap. The doors on rooms four and five don’t seal properly.', 'Jess, who works nights']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Brightbarrel goes into {{administration|administration}}.',
    job: 'Keep Brightbarrel going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£8,000'], ['Overdraft limit', '−£20,000'], ['Storage fees, less wages and bills', '+£2,000 a month'], ['Electricity', '−£6,000 a month from month 2'], ['Price', 'Variable: could rise again'], ['Doors', 'Rooms four and five leak']],
    diag: {
      energy: ['Its electricity bill keeps rising and it can’t pass it on', 'Energy costs', 'good', 'Spot on', 'Electricity is Brightbarrel’s biggest cost, and the price is on a variable rate. With fees agreed for the year, every rise comes straight out of profit.'],
      prices: ['It charges too little for storage space that is always in use', 'Pricing', 'meh', 'Half right', 'The fees do look low next to the electricity. But they’re agreed for the year, and a price rise couldn’t catch up with the bill before then.'],
      demand: ['Fewer customers are storing goods', 'Falling demand', 'bad', 'Not this', 'Five of six rooms are busy and customers want more space. Demand isn’t the problem.'],
      staff: ['Its warehouse staff cost too much', 'Staff costs', 'bad', 'Not this', 'Wages haven’t changed. The new cost is electricity, not people.']
    },
    judge: { energy: 'You named the real problem: electricity costs.', prices: 'Half right. Fees are low, but the real problem was the electricity bill.', demand: 'The real problem was electricity, not demand.', staff: 'The real problem was electricity, not staff costs.' },
    moves: {
      fixenergy: { t: 'Fix the electricity price for two years', short: 'Fix the price', d: '£3,000 in fees now. Fixing the price saves about £1,500 a month from month 2, and protects it if prices rise again.', w: 'From month 2', term: ['hedging', 'What’s fixing a price?'] },
      insulate: { t: 'Insulate the cold rooms and replace the door seals', short: 'Insulate', d: '£6,000 now. Less cold air escapes, saving about £3,000 a month of electricity from month 2.', w: 'From month 2' },
      solar: { t: 'Put solar panels on the roof', short: 'Solar panels', d: '£30,000 now. The panels save about £3,500 a month from month 3, and lose about £6,000 in value over the six months.', w: 'From month 3' },
      raise: { t: 'Raise storage fees for new customers', short: 'Raise fees', d: 'Existing customers are tied in for the year. New customers pay more, adding about £1,200 a month from month 2.', w: 'From month 2' },
      nights: { t: 'Use cheaper night-rate electricity', short: 'Night-rate power', d: 'Saves about £1,800 a month from month 2, but staff must move loading to nights.', w: 'From month 2', who: 'your day-shift staff' },
      cutroom: { t: 'Switch off one cold room', short: 'Close a cold room', d: 'Saves about £2,000 a month in electricity from month 2, but loses £3,500 a month of fees from the customers using it.', w: 'From month 2' },
      ads: { t: 'Advertise to new storage customers', short: 'Advertising', d: '£4,000 now. About £1,000 a month of extra customers from month 2.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£25,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £850 a month from month 4, plus fees.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'fixenergy|solar': 'with solar power making part of the electricity, a fixed price would cover too much' },
    cb: [{
      text: 'Electricity prices have spiked again. Anyone on a variable price pays £4,000 a month more from month 4.', status: 'Month 4: prices spike again', past: 'Electricity prices spiked again in month 4.',
      line(h, past) {
        if (h('fixenergy')) return past ? 'But Brightbarrel had fixed its price, so it paid nothing extra.' : 'But Brightbarrel has fixed its price, so it pays nothing extra.';
        return past ? 'With the price still variable, it cost £4,000 a month more for the rest of the six months.' : 'With the price still variable, it costs £4,000 a month more for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 4, label: 'Prices spike' }];
      return has('fixenergy') || has('insulate') ? [{ at: 2, label: 'Savings begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'fixenergy':
          if (has('insulate')) return ['good', 'Fixed it', 'Fixing the price saved £1,500 a month and, when prices spiked again, saved £4,000 a month more. It took the risk out of the biggest bill.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Fixing the electricity price saved £1,500 a month, and protected it when prices spiked again.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'insulate':
          if (has('fixenergy')) return ['good', 'Fixed it', 'The insulation cost £6,000 and saved £3,000 a month by keeping the cold in. Using less electricity cut the bill whatever the price did.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'The insulation cost £6,000 and saved £3,000 a month. But the price could still spike, and the bill with it.'];
        case 'solar': return ['bad', ok ? 'Too costly' : 'Made it worse', 'Solar panels cost £30,000 and lost £6,000 in value, to save £3,500 a month. They’d pay back, but years too late for the six months that mattered.'];
        case 'raise': return ['meh', ok ? 'A small gain' : 'Not enough', 'Higher fees for new customers added £1,200 a month. Existing customers were tied in for the year, so it took a long time to build.'];
        case 'nights': return ['bad', ok ? 'Risky' : 'Not enough', 'Night-rate power saved £1,800 a month, but it forced the day staff onto awkward shifts and tired the team.'];
        case 'cutroom': return ['bad', ok ? 'False saving' : 'Made it worse', 'Closing a cold room saved £2,000 a month of electricity but lost £3,500 a month of fees. It cost more than it saved.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Not enough', 'Adverts cost £4,000 and brought £1,000 a month. A helpful bit of income, but it did nothing about the cost of electricity.'];
        case 'loan':
          if (has('fixenergy') || has('insulate')) return ['meh', 'Not needed', 'With the electricity bill under control, the loan only added interest and fees: about £800.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Brightbarrel through, but the bill kept rising.'] : ['bad', 'Too slow', `The loan landed in month 3, but electricity kept costing more, and Brightbarrel went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, electricity kept eating the profit and the second spike made it worse. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Kit had warned them. Electricity prices spiked again in month 4, adding £4,000 a month for anyone still on a variable price. Plans that had fixed the price paid nothing extra.',
    lesson: ['Fix the price and cut the use', ['Electricity was Brightbarrel’s biggest cost and its price could move without warning. Fixing the price took the risk away, and insulation cut how much it used, whatever the price. Both attacked the cost itself.', 'Solar panels, closing a room and night shifts each moved the problem somewhere else or cost too much to pay off in time. A price rise on new customers helped, but took months to build.']],
    best: ideal => `Fix the electricity price and insulate the cold rooms. Fixing the price protects against the spike, insulation cuts the electricity used, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a fixed price and better insulation',
    words: ['hedging', 'fixedcosts', 'loan'],
    terms: {
      hedging: ['Fixing a price', 'Agreeing a price now for something you’ll buy later, so a rise in the market can’t hurt you. You lose out if prices fall, but you know what you’ll pay.']
    },
    peopleWho: 'your day-shift staff',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Saturday ================= */
  const sat = {
    day: 'Saturday', dd: 'Sat', num: 40, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
    company: 'Halcyon Robotics', name: 'Halcyon', art: 'robot', chart: { lo: -100000, hi: 80000 },
    pills: ['Robot start-up', '9 staff', 'Founded 2 years ago', 'No sales yet'],
    hook: 'It builds helper robots and has £40,000 left. Where does a start-up find money, and what does each source cost?',
    lede: 'Halcyon Robotics is building a small robot that carries parts around workshops. The prototype works, but sales haven’t started, and the founders are running out of money.',
    feature: { h: 'The burn before the sales', p: 'Halcyon spends £15,000 a month on developers, a workshop and bills. Its first robots sell from month 4, but not nearly enough to cover the bills. The money runs out before the sales arrive.',
      rows: [['Each month', 'Developers, workshop and bills', '−£15,000'], ['Month 4', 'First robot sales', '+£6,000', 'in'], ['Month 6', 'Robot sales reach', '+£14,000', 'in']] },
    numbers: [['Cash in the bank', '£40,000'], ['{{overdraft|Overdraft}} limit', '£10,000'], ['Monthly spending', '£15,000', 'Developers, workshop and bills'], ['First sales', 'From month 4, rising', '£6,000, then £10,000, then £14,000'], ['Prototype', 'Works, but not yet safety tested', 'A test is booked for month 3'], ['Interest in funding', 'An angel investor, a grant, a bank and a crowd', 'Each one wants something different']],
    fcNote: 'Month-end bank balance with no new money. On this forecast, Halcyon goes past its limit in month 4, before it has sold much at all.',
    notes: [['The angel investor wants 20% of Halcyon for £60,000. I hate giving away that much for ever.', 'Isla, the founder'], ['Three factories have said they’d pay for early robots. If we showed them it works, the safety test would go better.', 'Tomas, who builds the prototype']],
    rule: 'If the balance ends any month below −£10,000, the bank pulls the overdraft and Halcyon goes into {{administration|administration}}.',
    job: 'Keep Halcyon going for six months, and keep as much of its profit and its ownership as you can.',
    glance: [['Cash now', '£40,000'], ['Overdraft limit', '−£10,000'], ['Spending', '£15,000 a month'], ['First sales', 'From month 4: £6,000, £10,000, £14,000'], ['Angel investor', '£60,000 for 20%'], ['Safety test', 'Month 3']],
    diag: {
      funding: ['It needs money, and every source of money has a price', 'Funding choice', 'good', 'Spot on', 'Halcyon will run out of cash before its sales arrive. Investors want a share of the company, banks want repayments, and crowds want rewards. The choice that costs least over time is the one to find.'],
      sales: ['It isn’t selling its first robots to factories fast enough', 'Slow sales', 'meh', 'Half right', 'Sales are late and small, and they’re part of the gap. But a start-up always spends before it sells: the question is how to fund the gap, not how to close it.'],
      product: ['Its robot isn’t good enough yet', 'Product quality', 'bad', 'Not this', 'The prototype works and three factories want to buy it. The product isn’t what’s stopping Halcyon.'],
      team: ['Its team is too big for a start-up', 'Team size', 'bad', 'Not this', 'Nine people is small for a robot builder. Cutting the team would slow the product that sales depend on.']
    },
    judge: { funding: 'You named the real problem: funding the gap at the lowest cost.', sales: 'Half right. Sales are late, but the real problem was how to fund the gap.', product: 'The real problem was funding, not the product.', team: 'The real problem was funding, not the team.' },
    moves: {
      investor: { t: 'Sell 20% of Halcyon to an angel investor', short: 'Angel investor', d: 'The investor pays £60,000 in month 2. No repayments, but 20% of the company, which could be worth £32,000 or more by the time it’s sold, is theirs for ever.', w: 'Month 2', term: ['equity', 'What’s equity?'] },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£40,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,500 a month from month 4, plus £3,000 of fees and interest.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      crowd: { t: 'Launch a crowdfunding campaign', short: 'Crowdfunding', d: 'Backers pay £29,000 in month 3, less £6,500 in fees. Rewards for backers cost £4,000 in month 5.', w: 'Month 3', term: ['crowdfunding', 'What’s crowdfunding?'] },
      grant: { t: 'Apply for an innovation grant', short: 'Innovation grant', d: '£2,000 of time to write the bid now. If it wins, £30,000 arrives in month 4. It never has to be repaid.', w: 'Month 4' },
      cutdev: { t: 'Cut the development team to save wages', short: 'Smaller team', d: 'Saves £5,000 a month from month 2. But development slows, and £4,000 a month of later sales are lost from month 5.', w: 'From month 2', who: 'your developers' },
      pilot: { t: 'Sell early robots to three pilot factories', short: 'Pilot customers', d: 'Three factories pay £15,000 in month 2 for early robots. Making them costs £4,000 in each of months 2 and 3. They’ll help test the robot.', w: 'Month 2' },
      license: { t: 'License the software to another company', short: 'License the software', d: 'A £20,000 fee in month 3. But the other company sells similar robots, and Halcyon loses £5,000 a month of sales from month 4.', w: 'Month 3' },
      sublet: { t: 'Rent out spare workshop space', short: 'Rent out workshop', d: 'Brings in about £1,500 a month from month 2. It’s only a little, but it’s steady.', w: 'From month 2' }
    },
    clash: { 'investor|crowd': 'a big investor won’t back a start-up that’s also selling small shares to the public' },
    cb: [{
      text: 'The prototype has failed its safety test. It must be redesigned, and the first sales will be delayed: £8,000 lost in month 4 and £12,000 in month 5.', status: 'Month 3: the robot fails its safety test', past: 'The prototype failed its safety test in month 3.',
      line(h, past) {
        if (h('pilot')) return past ? 'But the pilot factories had already tested the early robots, so the fault was found and fixed in time. Nothing was lost.' : 'But the pilot factories have already tested the early robots, so the fault was found and fixed in time. Nothing is lost.';
        return past ? 'With no one else having tested it, the fault came as a surprise: £20,000 of sales were delayed.' : 'With no one else having tested it, the fault comes as a surprise: £20,000 of sales are delayed.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Safety test fails' }];
      return [{ at: 4, label: 'First sales' }];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'loan':
          if (has('pilot')) return ['good', 'Fixed it', 'The loan landed in month 3 and cost £3,000 in fees and interest, but Halcyon kept all of its company. Cheap, steady money, with no share given away.'];
          return ['good', ok ? 'A smart move' : 'Right idea', `The loan gave Halcyon £40,000 without giving away a share of the company.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'pilot':
          if (has('loan')) return ['good', 'Fixed it', 'The pilot factories paid £15,000 in month 2, and tested the robot. When it failed the safety test, the fault had already been found and fixed.'];
          return ['good', ok ? 'The key move' : 'Right idea', 'The pilot factories paid £15,000 in month 2 and tested the robot, so the safety test caused no delay. Customers had become part of the funding.'];
        case 'investor': return ['bad', ok ? 'Too expensive' : 'Made it worse', 'The investor’s £60,000 was a lot of cash, but 20% of the company was a lot to give away, worth about £32,000 on the day. It cost far more than a loan.'];
        case 'crowd': return ['meh', ok ? 'Second best' : 'Not enough', 'Crowdfunding raised £22,500 after fees, and rewards cost £4,000 more. It kept the ownership, but cost about £10,500 in all, much more than a loan.'];
        case 'grant': return ['meh', ok ? 'Late money' : 'Too slow', 'The grant cost £2,000 of time and paid £30,000 in month 4, never to be repaid. It’s the cheapest money going, but it arrives late and might not be won.'];
        case 'cutdev': return ['bad', ok ? 'False saving' : 'Made it worse', 'Cutting the team saved £5,000 a month, but slowed development and lost £4,000 a month of sales. It also put developers out of work.'];
        case 'license': return ['bad', ok ? 'Short term' : 'Made it worse', 'A £20,000 fee was nice, but it gave a competitor the software and lost £5,000 a month of Halcyon’s sales.'];
        case 'sublet': return ['meh', ok ? 'A small gain' : 'Not enough', 'Renting out the spare workshop brought £1,500 a month. It helped a little, but too little to bridge the gap.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the money ran out before the sales arrived. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Tomas had been right. The prototype failed its safety test in month 3, delaying £20,000 of sales. Plans with pilot customers had found the fault already.',
    lesson: ['Match the money to the risk', ['Every source of money has a price. Equity, like the angel investor, costs a share of the company for ever. {{crowdfunding|Crowdfunding}} costs fees and rewards. A grant costs time and might not come. A loan costs interest, and keeps the ownership.', 'Pilot customers brought in cash and tested the product, which mattered when the safety test failed. Halcyon didn’t need the most money, but the cheapest way of getting enough.']],
    best: ideal => `Take a bank loan and sell early robots to pilot customers. The loan bridges the gap at the lowest cost, the pilot customers pay and test the robot, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a bank loan and pilot customers',
    words: ['equity', 'crowdfunding', 'loan'],
    terms: {
      equity: ['Equity', 'The ownership of a company, held in shares. Selling equity brings in money with no repayments, but the buyer shares in every future profit.']
    },
    peopleWho: 'your developers',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'founders, staff and customers'
  };

  /* ================= Sunday ================= */
  const sun = {
    day: 'Sunday', dd: 'Sun', num: 41, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
    company: 'Marshbank Rovers FC', name: 'Marshbank Rovers', art: 'football', chart: { lo: -80000, hi: 100000 },
    pills: ['Football club', '34 staff and players', 'Founded 1923', 'Small crowds'],
    hook: 'A small-town club depends on gate money, a sponsor and a star striker. What if one of them goes?',
    lede: 'Marshbank Rovers is a semi-professional football club. It lives on matchday tickets and the bar, a shirt sponsor, and the fans who turn up every other Saturday.',
    feature: { h: 'The thin margin', p: 'Rovers earn £26,500 a month in tickets, the bar and its sponsor, and spend £28,000 on wages, the ground and bills. It loses £1,500 a month before anything goes wrong, and plenty can.',
      rows: [['Each month', 'Tickets, bar and sponsor', '+£26,500', 'in'], ['Each month', 'Wages, ground and bills', '−£28,000'], ['Each month', 'Balance, before anything else', '−£1,500']] },
    numbers: [['Cash in the bank', '£0'], ['{{overdraft|Overdraft}} limit', '£10,000'], ['Wages', '£22,000 a month', 'Players and staff'], ['Matchdays', '£22,500 a month in tickets and the bar', 'Home games only'], ['Shirt sponsor', '£4,000 a month', 'Contract ends in month 3'], ['Star striker', 'Age 19', 'Fans come to see him']],
    fcNote: 'Month-end bank balance with no help. On this forecast, Marshbank stays inside its limit, but its balance falls every month and the notes below say it will be tested.',
    notes: [['Our striker gets a call from bigger clubs every week. If he goes down, we lose a lot of fans.', 'Dave, the manager'], ['The floodlights are older than I am. If they go, there’s no evening football at all.', 'Pat, who looks after the ground']],
    rule: 'If the balance ends any month below −£10,000, the bank pulls the overdraft and Marshbank goes into {{administration|administration}}.',
    job: 'Get Marshbank through six months and keep as much of its profit and goodwill as you can. Today you can pick up to three moves.',
    glance: [['Cash now', '£0'], ['Overdraft limit', '−£10,000'], ['Income', '£26,500 a month'], ['Spending', '£28,000 a month'], ['Shirt sponsor', 'Contract ends in month 3'], ['Floodlights', 'Very old']],
    diag: {
      income: ['It has a thin margin and no cushion for anything going wrong', 'Thin margin', 'good', 'Spot on', 'Marshbank loses £1,500 a month before anything goes wrong. An injury, a lost sponsor or a failed floodlight can each tip it over, and it has no spare money to cope.'],
      ground: ['The ground costs too much to run', 'Ground costs', 'meh', 'Half right', 'The ground and its bills are one of the costs. But they’re part of the picture: it’s the thin margin that leaves the club open to every shock.'],
      wages: ['The players are paid too much', 'High wages', 'bad', 'Not this', 'Wages are modest for a semi-professional club. Cutting them would lose players, and with them the fans.'],
      results: ['The team is losing too many matches, so fewer fans come to games', 'Poor results', 'bad', 'Not this', 'The team is mid-table and the fans are loyal. The problem is the money, not the results.']
    },
    judge: { income: 'You named the real problem: a thin margin with no cushion.', ground: 'Half right. The ground is costly, but the real problem was the thin margin.', wages: 'The real problem was the thin margin, not the wages.', results: 'The real problem was the thin margin, not the results.' },
    moves: {
      season: { t: 'Sell season tickets early', short: 'Season tickets', d: 'Fans pay £9,000 in each of months 1 and 2. But matchday income is £4,000 a month lower from month 3.', w: 'Months 1 and 2' },
      insure: { t: 'Buy insurance for the squad and the ground', short: 'Insurance', d: '£3,000 now. It pays £2,000 a month if the star striker is injured, and £9,000 if the floodlights fail.', w: 'Now', term: ['insurance', 'What’s insurance?'] },
      sponsor: { t: 'Find a new shirt sponsor', short: 'New sponsor', d: 'A local firm pays £12,000 in month 3, and £1,500 a month more from month 4.', w: 'Month 3' },
      sellplayer: { t: 'Sell the young striker to a bigger club', short: 'Sell the striker', d: '£40,000 in month 2. But fans stay home without him: £2,500 a month less from month 3. He could have been worth £20,000 more.', w: 'Month 2' },
      youth: { t: 'Start a youth academy', short: 'Youth academy', d: 'Coaches and kit cost £1,500 a month from now. From month 4, young players save £2,500 a month in wages.', w: 'From month 1' },
      fundraiser: { t: 'Hold a supporters’ fundraiser', short: 'Fundraiser', d: 'Raises about £6,000 in month 2. A one-off.', w: 'Month 2' },
      cutwages: { t: 'Cut everyone’s wages by 10%', short: 'Wage cuts', d: 'Saves £3,000 a month from month 2. Players are angry, and some stop trying in matches.', w: 'From month 2', who: 'your players' },
      groundshare: { t: 'Rent the ground to a local rugby club', short: 'Rent the ground', d: 'Brings in about £2,500 a month from month 2, using the pitch on days Rovers aren’t playing.', w: 'From month 2' },
      merch: { t: 'Open a club shop', short: 'Club shop', d: 'Scarves, shirts and mugs bring in about £800 a month from month 2.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£40,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,500 a month from month 4, plus fees.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'sellplayer|insure': 'there’s no star left to insure once he’s sold', 'cutwages|youth': 'cutting wages and starting an academy pull the squad in opposite directions' },
    cb: [{
      text: 'The star striker is injured and out for months. Fans stay home, and about £3,000 a month of gate money is lost from month 3.', status: 'Month 3: the striker is injured', past: 'The star striker was injured in month 3.',
      line(h, past) {
        if (h('insure')) return past ? 'The insurance paid £2,000 a month towards it.' : 'The insurance pays £2,000 a month towards it.';
        return past ? 'Dave had warned them: £3,000 a month of gate money was lost, with nothing to cover it.' : 'Dave had warned them: £3,000 a month of gate money is lost, with nothing to cover it.';
      }
    }, {
      text: 'The floodlights have failed. The repair bill is £12,000, due this month.', status: 'Month 5: the floodlights fail', past: 'The floodlights failed in month 5.',
      line(h, past) {
        if (h('insure')) return past ? 'The insurance paid £9,000 of the £12,000 repair bill.' : 'The insurance pays £9,000 of the £12,000 repair bill.';
        return past ? 'Pat had warned them: the whole £12,000 had to be found in a month when cash was already low.' : 'Pat had warned them: the whole £12,000 has to be found in a month when cash is already low.';
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (seen >= 1) out.push({ at: 3, label: 'Striker injured' });
      if (seen >= 2) out.push({ at: 5, label: 'Floodlights fail' });
      if (!seen) out.push({ at: 3, label: 'Sponsor deal ends' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived, all = has('season') && has('insure') && has('sponsor');
      switch (id) {
        case 'insure':
          if (!ok) return ['good', 'Right idea', 'Insurance would have paid out for both setbacks, but your other moves left too little to survive.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'For £3,000, insurance paid £2,000 a month when the striker was injured, and £9,000 towards the floodlights. It made Marshbank’s thin margin safe to live with.'];
        case 'season':
          if (!ok) return ['good', 'Right idea', 'Season tickets brought £18,000 in early, but your plan didn’t last long enough to enjoy it.'];
          return ['good', all ? 'Fixed it' : 'A smart move', 'Season tickets brought £18,000 in months 1 and 2, when the bank balance was at its lowest. It cost £4,000 a month of matchday income later, but it gave Marshbank a cushion.'];
        case 'sponsor':
          if (!ok) return ['good', 'Right idea', 'A new sponsor would have paid £12,000, but your plan didn’t hold up elsewhere.'];
          return ['good', all ? 'Fixed it' : 'A smart move', 'The new sponsor paid £12,000 in month 3 and £1,500 a month more after that. It replaced the money when the old contract ended.'];
        case 'sellplayer': return ['bad', ok ? 'Short term' : 'Made it worse', 'Selling the striker raised £40,000, but he was worth £20,000 more, and fans stayed away without him: £2,500 a month less. It sold the club’s best asset for cash it didn’t need.'];
        case 'youth': return ['meh', ok ? 'Slow money' : 'Not enough', 'The academy cost £1,500 a month from now and saved £2,500 a month in wages only from month 4. It’s a good long-term idea, but not a fix for the next six months.'];
        case 'fundraiser': return ['meh', ok ? 'A small gain' : 'Not enough', 'The fundraiser raised £6,000 in month 2. Lovely, but a one-off in a club that was losing £1,500 a month.'];
        case 'cutwages': return ['bad', ok ? 'Risky' : 'Not enough', 'Cutting wages by 10% saved £3,000 a month, but the players were angry and the performances got worse. It put the saving above the squad.'];
        case 'groundshare': return ['meh', ok ? 'A small gain' : 'Not enough', 'Renting the ground to a rugby club brought £2,500 a month. A sensible use of an empty pitch, but it didn’t protect against the setbacks.'];
        case 'merch': return ['meh', ok ? 'A small gain' : 'Not enough', 'The club shop brought £800 a month. A little extra, but it didn’t protect against the injury or the floodlights.'];
        case 'loan':
          if (all) return ['meh', 'Not needed', 'With the setbacks covered and the money in, the loan only added interest and fees: about £4,000.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Marshbank through, but left it open to every risk, and the fees ate £4,000.'] : ['bad', 'Too slow', `The loan landed in month 3, but Marshbank was still losing money, and it went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the thin margin couldn’t take the shocks. The balance went past the limit in month ${r.breach}.`,
    clue: 'Both warnings came true. In month 3 the star striker was injured, and fans stayed home. In month 5 the floodlights failed, as Pat had warned. Plans with insurance were ready for both.',
    lesson: ['Build a cushion, and insure the shocks', ['Marshbank’s margin was so thin that any single shock could sink it. A sensible club doesn’t try to avoid every risk. It collects money early, as {{season|season tickets}} did, replaces what it loses, as a new sponsor did, and insures what it can’t prevent.', 'Selling the striker, cutting wages and spending on a youth academy each gave something up. Insurance paid when the shocks came, and was the cheapest protection available.']],
    best: ideal => `Sell season tickets early, buy insurance and find a new sponsor. Season tickets bring cash early, the sponsor replaces the lost contract, insurance covers the injury and the floodlights, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'season tickets, insurance and a new sponsor',
    words: ['season', 'insurance', 'loan'],
    terms: {
      season: ['Season ticket', 'A ticket bought in advance for every home game. The club gets its money early, and the fan gets a lower price per match.'],
      insurance: ['Insurance', 'Paying a small, certain amount to cover a big, uncertain loss. An insurer pays out if the thing you’ve insured against happens, but it can’t stop it happening.']
    },
    peopleWho: 'your players',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'fans, players and staff'
  };

  return { terms, days: { mon5: mon, tue5: tue, wed5: wed, thu5: thu, fri5: fri, sat5: sat, sun5: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS5;
