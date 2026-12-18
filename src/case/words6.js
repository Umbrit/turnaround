/* Turnaround: the words for the sixth week of Daily Cases. Every company and person here is made up.
   Same shape as words5.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. */
const WORDS6 = (f, CASES) => {
  const { gbp } = f;
  const at = r => `${gbp(r.own[r.roomM])} in month ${r.roomM}`;

  /* glossary words any day can use (earlier weeks' shared words work here too) */
  const terms = {
    recession: ['Recession', 'A time when the whole economy shrinks and people lose jobs or worry about them. Households spend less, and businesses selling treats feel it first.'],
    delegation: ['Delegation', 'Handing a job, and the power to decide it, to someone else. It frees a leader for bigger tasks, but only works if the other person is trained and trusted.'],
    ansoff: ['Ansoff matrix', 'A tool that sorts the ways a business can grow: sell more of the same to the same customers, sell it in new markets, sell new products, or both at once. Each step up is riskier.'],
    tariff: ['Tariff', 'A tax on goods brought into a country. It makes imports dearer, so a business that buys from abroad pays more.']
  };

  /* ================= Monday ================= */
  const mon = {
    day: 'Monday', dd: 'Mon', num: 42, level: 'Gentle', pips: 1, wk: '', mins: 5,
    company: 'Petalpost Florists', name: 'Petalpost', art: 'florist', chart: { lo: -40000, hi: 40000 },
    pills: ['Flower shop', '6 staff', 'Trading 12 years', 'A {{recession|recession}} bites'],
    hook: 'People cut back on treats when money is tight, and flowers are a treat. Can a florist find sales that don’t wilt?',
    lede: 'Petalpost sells bouquets for weddings, parties and birthdays. When households began to worry about their money, those treats were the first thing to go.',
    feature: { h: 'The wilting treat', p: 'Petalpost’s sales are almost all flowers people buy for special days. In a {{recession|recession}} they buy fewer, and each month from month 2 the shop takes £4,000 less than before.',
      rows: [['Each month', 'Flower sales, less stock, wages and rent', '−£300'], ['Month 2 on', 'Fewer weddings, parties and treats', '−£4,000'], ['Month 6', 'Cash would be down £21,800 from today', '−£21,800']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Sales', 'Weddings, parties and treats', 'Almost nothing regular'], ['Staff', '6, two of them part-time', 'Skilled florists'], ['Hotel chain', 'A big weekly order', '£3,000 a month'], ['Rivals', 'Supermarket flowers', 'Cheaper, always in stock']],
    fcNote: 'Month-end bank balance if the recession cuts sales from month 2. On this forecast, Petalpost goes past its limit in month 6.',
    notes: [['Our regulars are loyal, but they only come for birthdays. Nobody buys flowers just because it’s Tuesday.', 'Bea, who runs the counter'], ['The hotel chain has hinted it may cut its budget. They’re our one big customer.', 'Joss, the owner']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Petalpost goes into {{administration|administration}}.',
    job: 'Keep Petalpost going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£15,000'], ['Flower sales, less costs', '−£300 a month'], ['Recession', '−£4,000 a month from month 2'], ['Hotel chain', '£3,000 a month'], ['Regular customers', 'Birthdays and weddings only']],
    diag: {
      slump: ['A recession cuts the special-day sales the shop depends on', 'Recession', 'good', 'Spot on', 'Petalpost sells almost only to special days, and in a recession those are the sales people cut first. It depends on one kind of customer and one kind of occasion.'],
      prices: ['Its flowers cost more than the supermarket’s', 'Pricing', 'meh', 'Half right', 'Supermarkets do undercut Petalpost. But they always did, and the shop was fine until the recession: the new problem is that people buy fewer treats.'],
      rent: ['The rent on the high street is too high', 'High rent', 'bad', 'Not this', 'The rent hasn’t changed, and the shop was making a small profit last year. The rent isn’t what’s changed.'],
      quality: ['Its flowers aren’t as good as they used to be', 'Quality', 'bad', 'Not this', 'Customers still praise the bouquets. Quality isn’t the problem: fewer people are buying treats.']
    },
    judge: { slump: 'You named the real problem: it depends on treats people cut in a recession.', prices: 'Half right. Supermarkets undercut it, but the real problem was a recession hitting treat sales.', rent: 'The real problem was the recession, not the rent.', quality: 'The real problem was the recession, not quality.' },
    moves: {
      subscribe: { t: 'Sell weekly flower subscriptions to offices', short: 'Office subscriptions', d: '£1,500 for a van and a sign-up drive now. Offices pay every week, adding about £3,500 a month from month 3.', w: 'From month 3', term: ['diversify', 'What does diversify mean?'] },
      gifts: { t: 'Add plants and gifts that sell all year', short: 'Plants and gifts', d: '£2,000 for stock and shelves now. House plants, candles and cards add about £3,000 a month from month 3.', w: 'From month 3' },
      weddings: { t: 'Take stands at wedding fairs', short: 'Wedding fairs', d: '£3,000 for stands and samples now. More wedding orders add about £2,400 a month from month 3.', w: 'From month 3' },
      discount: { t: 'Sell cut-price bunches', short: 'Cut-price bunches', d: 'Lower prices to tempt shoppers. Costs about £2,200 a month, mostly to people who’d have bought anyway.', w: 'Now' },
      ads: { t: 'Advertise on local radio', short: 'Advertising', d: '£3,000 now. Reminding people that flowers say thank you brings about £900 a month from month 2.', w: 'Now' },
      cutstaff: { t: 'Cut the staff down to save wages', short: 'Cut staff', d: 'Saves £2,400 a month from month 2, but slower service loses about £800 a month of orders.', w: 'From month 2', who: 'your florists' },
      newshop: { t: 'Open a second shop in the next town', short: 'Second shop', d: '£20,000 for the fit-out and deposit now. It adds about £1,500 a month from month 4, and loses about £4,000 in value over the six months.', w: 'From month 4' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'discount|gifts': 'cut-price bunches would undercut the new range’s prices', 'cutstaff|subscribe': 'with fewer staff, there’s no one to deliver the weekly orders' },
    cb: [{
      text: 'The hotel chain has ended its flower contract to save money. Petalpost loses £3,000 a month of sales from month 4.', status: 'Month 4: the hotel chain leaves', past: 'The hotel chain ended its flower contract in month 4.',
      line(h, past) {
        if (h('subscribe')) return past ? 'But weekly office customers were already paying, so the loss was only about £800 a month.' : 'But weekly office customers are already paying, so the loss is only about £800 a month.';
        return past ? 'With no other regular customers, it cost £3,000 a month for the rest of the six months.' : 'With no other regular customers, it costs £3,000 a month for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 4, label: 'Hotel chain leaves' }];
      return has('subscribe') || has('gifts') ? [{ at: 3, label: 'New sales begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'subscribe':
          if (has('gifts')) return ['good', 'Fixed it', 'Office subscriptions paid £3,500 a month from month 3, in good times and bad. When the hotel chain left, the offices still paid.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Office subscriptions paid about £3,500 a month from month 3, and softened the loss of the hotel chain.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'gifts':
          if (has('subscribe')) return ['good', 'Fixed it', 'Plants and gifts added £3,000 a month from month 3. They sell on ordinary days, not just special ones, and gave Petalpost a second kind of sale.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Plants and gifts added £3,000 a month all year round. But Petalpost was still left with one big customer, and it lost it.'];
        case 'weddings': return ['meh', ok ? 'Second best' : 'Not enough', 'Wedding fairs cost £3,000 and brought £2,400 a month. Weddings are the very treat people cut back on in a recession, so they came slowly.'];
        case 'discount': return ['bad', 'Made it worse', 'Cut-price bunches cost £2,200 a month, mostly to people who’d have come anyway. Cheaper flowers didn’t make people buy more treats.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Not enough', 'Radio adverts cost £3,000 and brought £900 a month. People knew about the shop: they just had less to spend.'];
        case 'cutstaff': return ['bad', ok ? 'Risky' : 'Not enough', 'Cutting staff saved £2,400 a month, but service slowed and £800 a month of orders went with it. It put florists out of work without fixing the sales.'];
        case 'newshop': return ['bad', ok ? 'Too costly' : 'Made it worse', 'The second shop cost £20,000 and lost £4,000 in value, to earn £1,500 a month. More of the same, in a recession, only repeated the problem.'];
        case 'loan':
          if (has('subscribe') || has('gifts')) return ['meh', 'Not needed', 'With new sales coming in, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Petalpost through, but the sales were still falling.'] : ['bad', 'Too slow', `The loan landed in month 3, but sales kept falling, and Petalpost went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the recession and the lost contract cut sales. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Joss had been right. The hotel chain ended its contract in month 4, taking £3,000 a month. Plans with office subscriptions, which paid every week, lost far less.',
    lesson: ['Sell to more than one kind of customer', ['A {{recession|recession}} hits the sales people can put off. Petalpost sold almost only for special days, and to one big hotel. To {{diversify|diversify}} means finding more than one kind of customer, and sales that don’t depend on one thing.', 'Weekly office subscriptions paid in good times and bad, and plants and gifts sold on ordinary days. A second shop, cut prices and cuts to staff all gave more of the same thing, or less of it.']],
    best: ideal => `Sell weekly subscriptions to offices and add plants and gifts. Subscriptions pay every week, gifts sell all year, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'office subscriptions and a gifts range',
    words: ['recession', 'diversify', 'loan'],
    terms: {
      diversify: ['Diversify', 'To sell different products, or to different customers, so that a business doesn’t depend on one of them. If one fails, the others carry on.']
    },
    peopleWho: 'your florists',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Tuesday ================= */
  const tue = {
    day: 'Tuesday', dd: 'Tue', num: 43, level: 'Steady', pips: 2, wk: '', mins: 5,
    company: 'Tunebox Music Shop', name: 'Tunebox', art: 'musicshop', chart: { lo: -50000, hi: 40000 },
    pills: ['Music shop', '5 staff', 'Trading 28 years', 'Customers browse, then buy online'],
    hook: 'Customers try the guitars in the shop, then order them online for less. How does a shop pay for being a shop?',
    lede: 'Tunebox sells guitars, keyboards and sheet music on the high street. Musicians love to come in and try things. Then too many of them buy from a website.',
    feature: { h: 'The try-then-buy-online habit', p: 'Customers now come in, play the instrument, take a photo of the price, and order it online. Tunebox does the work of a showroom, and the website gets the sale. From month 2, it loses £5,500 a month of sales this way.',
      rows: [['Each month', 'Instruments and sheet music, less wages and rent', '+£500', 'in'], ['Month 2 on', 'Customers who buy the same things online', '−£5,500'], ['Month 6', 'Cash would be down £24,500 from today', '−£24,500']] },
    numbers: [['Cash in the bank', '£8,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Shop', 'Busy at weekends', 'Empty on weekdays'], ['Website', 'None', 'Only a phone number'], ['Back room', 'Used for storage', 'Fits a small class'], ['Online sellers', 'Cheaper by 10 to 20%', 'No shop to run']],
    fcNote: 'Month-end bank balance if customers keep buying online. On this forecast, Tunebox goes past its limit in month 6.',
    notes: [['People spend an hour trying a guitar, then say they’ll think about it. We never see them again.', 'Dara, who works on weekends'], ['A giant online seller is starting a price war on instruments. They can lose money for years.', 'Ife, the owner']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Tunebox goes into {{administration|administration}}.',
    job: 'Keep Tunebox going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£8,000'], ['Overdraft limit', '−£15,000'], ['Shop sales, less costs', '+£500 a month'], ['Online buying', '−£5,500 a month from month 2'], ['Website', 'None'], ['Back room', 'Empty, fits a class']],
    diag: {
      online: ['Customers try in the shop and buy from websites', 'Online competition', 'good', 'Spot on', 'The shop gives customers the experience, and websites collect the sales. Tunebox’s costs stay the same while its customers take their money elsewhere.'],
      prices: ['Its prices are higher than prices on the internet', 'Pricing', 'meh', 'Half right', 'Online prices are lower, and customers do compare. But matching them would sink a shop that pays for rent and staff: the real answer is to sell online too, and sell what websites can’t.'],
      rent: ['The high street rent is too high for the shop', 'High rent', 'bad', 'Not this', 'The rent hasn’t changed in years, and the shop is busy at weekends. The shop’s problem is where customers buy, not what it costs to be open.'],
      range: ['It sells too narrow a range of instruments', 'Product range', 'bad', 'Not this', 'The range is wide, and customers say it’s the best in town. Customers aren’t missing something to buy: they’re buying it elsewhere.']
    },
    judge: { online: 'You named the real problem: customers buying online instead.', prices: 'Half right. Prices are higher, but the real problem was customers moving online.', rent: 'The real problem was online buying, not the rent.', range: 'The real problem was online buying, not the range.' },
    moves: {
      website: { t: 'Build a website and sell online', short: 'Website', d: '£5,000 for the site and photos now. Online sales to customers everywhere add about £3,800 a month from month 3.', w: 'From month 3', term: ['ecommerce', 'What’s e-commerce?'] },
      lessons: { t: 'Open music lessons in the back room', short: 'Music lessons', d: '£2,000 to fit out a practice room and hire a teacher now. Lesson fees add about £2,600 a month from month 3.', w: 'From month 3', term: ['addedvalue', 'What’s added value?'] },
      pricematch: { t: 'Match every online price', short: 'Match online prices', d: 'Customers can’t find it cheaper elsewhere. But the shop’s margin goes: about £2,500 a month, and the online sellers are still cheaper.', w: 'Now' },
      clearance: { t: 'Sell off the old stock cheaply', short: 'Clear old stock', d: 'Brings in £6,000 in month 2. But there’s £1,500 a month less to sell from month 3.', w: 'Month 2' },
      rentout: { t: 'Rent the back room to a band', short: 'Rent the back room', d: 'Brings in about £1,200 a month from month 2, with no extra work.', w: 'From month 2' },
      ads: { t: 'Advertise in the local paper', short: 'Advertising', d: '£3,000 now. About £900 a month of extra visitors from month 2, many of whom may still buy online.', w: 'Now' },
      cuthours: { t: 'Open fewer hours on weekdays', short: 'Shorter hours', d: 'Saves £1,800 a month in wages from month 2, but loses about £500 a month of sales from the shorter hours.', w: 'From month 2', who: 'your part-time staff' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'pricematch|website': 'matching online prices would undercut the margin the website needs', 'cuthours|lessons': 'with shorter hours, there’s no one to run the lessons' },
    cb: [{
      text: 'A giant online seller has started a price war on guitars. Tunebox loses about £3,500 a month of sales from month 4.', status: 'Month 4: a price war starts', past: 'A giant online seller started a price war in month 4.',
      line(h, past) {
        if (h('website')) return past ? 'But with a website of its own, Tunebox sold online too, so the loss was only about £1,000 a month.' : 'But with a website of its own, Tunebox sells online too, so the loss is only about £1,000 a month.';
        return past ? 'With nowhere online to sell, it cost £3,500 a month for the rest of the six months.' : 'With nowhere online to sell, it costs £3,500 a month for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 4, label: 'Price war' }];
      return has('website') || has('lessons') ? [{ at: 3, label: 'New income begins' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'website':
          if (has('lessons')) return ['good', 'Fixed it', 'The website cost £5,000 and added £3,800 a month from month 3, selling to customers anywhere. When the price war began, Tunebox was selling online too.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The website added £3,800 a month from month 3, and softened the price war.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'lessons':
          if (has('website')) return ['good', 'Fixed it', 'Lessons added £2,600 a month from month 3. A website can’t teach someone to play, so lessons gave the shop something worth coming in for.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Lessons added £2,600 a month, and gave customers a reason to come in that no website could match. But the shop still sold nothing online.'];
        case 'pricematch': return ['bad', 'Made it worse', 'Matching online prices cost £2,500 a month, and the online sellers were still cheaper. A shop with rent and wages can’t win a price war with a website.'];
        case 'clearance': return ['meh', ok ? 'Slow money' : 'Not enough', 'Clearing the old stock brought £6,000 in month 2, but left £1,500 a month less to sell. It was one-off cash, not a way to earn.'];
        case 'rentout': return ['meh', ok ? 'A small gain' : 'Not enough', 'Renting the back room brought £1,200 a month. Helpful, but it did nothing about customers going online.'];
        case 'ads': return ['bad', ok ? 'Slow money' : 'Made it worse', 'Adverts brought visitors, but many of them just tried the guitars and bought online. Tunebox paid £3,000 to feed the websites.'];
        case 'cuthours': return ['bad', ok ? 'Risky' : 'Not enough', 'Shorter hours saved £1,800 a month, but lost £500 a month of sales and cut the part-time staff’s pay. It made the shop less worth visiting.'];
        case 'loan':
          if (has('website') || has('lessons')) return ['meh', 'Not needed', 'With new income coming in, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Tunebox through, but customers kept leaving for websites.'] : ['bad', 'Too slow', `The loan landed in month 3, but customers kept buying online, and Tunebox went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, customers kept buying online and the price war made it worse. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Ife’s warning was right. A giant online seller started a price war in month 4, taking £3,500 a month. Plans with a website of their own lost far less.',
    lesson: ['If customers go online, go where they are', ['Tunebox’s customers weren’t leaving music: they were leaving the shop for websites. {{ecommerce|E-commerce}} meant selling online too, to customers far beyond the high street. That also softened the blow when a giant seller started a price war.', 'Lessons gave the shop {{addedvalue|added value}} that a website can’t copy. Matching prices, advertising and cutting hours all tried to win the old game, and the shop couldn’t afford to.']],
    best: ideal => `Build a website and open music lessons. Online sales reach customers everywhere, lessons give the shop something no website can match, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a website and music lessons',
    words: ['ecommerce', 'addedvalue', 'loan'],
    terms: {
      ecommerce: ['E-commerce', 'Buying and selling over the internet. A shop with a website can sell to people far away, but it also meets the online sellers on equal terms.'],
      addedvalue: ['Added value', 'Something extra that makes a product worth more than its materials: service, skill, design or experience. It lets a business charge for more than the product itself.']
    },
    peopleWho: 'your part-time staff',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Wednesday ================= */
  const wed = {
    day: 'Wednesday', dd: 'Wed', num: 44, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Foxglove Cafés', name: 'Foxglove', art: 'cafe', chart: { lo: -50000, hi: 40000 },
    pills: ['Three cafés', '14 staff', 'Trading 5 years', 'The owner does everything'],
    hook: 'Wendy opened three cafés and still runs every one herself. What happens when there’s only one of her?',
    lede: 'Foxglove Cafés began as one small café, and its owner did everything. Now there are three cafés across town, and Wendy still orders the milk, fixes the rota and checks the till.',
    feature: { h: 'One owner, three cafés', p: 'Wendy can only be in one café at a time. In the other two, orders are late, milk is wasted and mistakes are made. Each month from month 2, it costs the cafés £4,300.',
      rows: [['Each month', 'Sales, less stock, wages and rent', '£0'], ['Month 2 on', 'Waste, mistakes and late orders', '−£4,300'], ['Month 6', 'Cash would be down £21,500 from today', '−£21,500']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Cafés', 'Three, a mile apart', 'Wendy visits each daily'], ['Staff', '14, with no managers', 'Every decision goes to Wendy'], ['Waste and mistakes', 'About £4,300 a month', 'Late orders, wasted milk, errors'], ['Training', 'None since opening', 'Staff learn from each other']],
    fcNote: 'Month-end bank balance if Wendy keeps running everything. On this forecast, Foxglove goes past its limit in month 6.',
    notes: [['I asked if I could change the opening time. They said Wendy has to decide. She was at another café. We stood outside for twenty minutes.', 'Nell, at the small café'], ['Wendy hasn’t had a day off in a year. If anything happened to her, I don’t know who would run the place.', 'Sol, the baker']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Foxglove goes into {{administration|administration}}.',
    job: 'Keep Foxglove going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£15,000'], ['Sales, less stock, wages and rent', '£0 a month'], ['Waste and mistakes', '−£4,300 a month from month 2'], ['Cafés', 'Three, one owner'], ['Managers', 'None']],
    diag: {
      delegate: ['Wendy can’t oversee three cafés and trusts no one else to decide', 'Lack of delegation', 'good', 'Spot on', 'Every decision goes through Wendy, who can only be in one café at a time. Without {{delegation|delegation}}, the other two run badly, and she is stretched too thin to fix it.'],
      staff: ['The staff make too many mistakes', 'Staff errors', 'meh', 'Half right', 'The staff do make mistakes. But they’re making them because no one has given them the training or the authority to decide: the cause is how the cafés are run.'],
      prices: ['The prices are too high for the area', 'Pricing', 'bad', 'Not this', 'The cafés charge about the same as their rivals, and customers don’t complain. Prices aren’t what’s costing money.'],
      footfall: ['Too few customers are walking past its cafés', 'Footfall', 'bad', 'Not this', 'The cafés are busy at lunch, and there are queues at the weekend. Customers aren’t missing: the cafés lose money on how they’re run.']
    },
    judge: { delegate: 'You named the real problem: Wendy can’t oversee three cafés alone.', staff: 'Half right. The staff make mistakes, but the real problem was a lack of delegation.', prices: 'The real problem was delegation, not prices.', footfall: 'The real problem was delegation, not customer numbers.' },
    moves: {
      manager: { t: 'Hire an area manager to run the cafés day to day', short: 'Area manager', d: 'Costs £3,000 a month in wages from now. Cafés run properly while Wendy plans, adding about £6,500 a month from month 3.', w: 'From month 3', term: ['delegation', 'What’s delegation?'] },
      checklists: { t: 'Write opening and closing checklists for every café', short: 'Checklists', d: '£500 to write and print them now. Less waste and fewer mistakes save about £2,500 a month from month 3.', w: 'From month 3' },
      training: { t: 'Send staff on training courses', short: 'Training courses', d: '£1,500 for courses now. Trained staff solve problems themselves, saving about £2,000 a month from month 3.', w: 'From month 3' },
      workharder: { t: 'Wendy works every hour herself', short: 'Wendy works harder', d: 'Saves about £1,800 a month from month 2. But she’s tired, and her mistakes cost £1,200 a month from month 4.', w: 'From month 2', who: 'Wendy and her staff' },
      closecafe: { t: 'Close the smallest café', short: 'Close a café', d: 'Saves £2,200 a month in costs from month 2, but loses £1,000 a month of sales, and four staff lose their jobs.', w: 'From month 2', who: 'the café’s four staff' },
      ads: { t: 'Advertise on the local radio', short: 'Advertising', d: '£3,000 now. About £900 a month of extra customers from month 2, to cafés that already run badly.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      cutprices: { t: 'Cut the price of coffee and cakes', short: 'Cut prices', d: 'Lower prices to win customers. Costs about £2,000 a month, and the cafés were already busy.', w: 'Now' }
    },
    clash: { 'workharder|manager': 'Wendy can’t keep doing everything and also hand it over', 'closecafe|checklists': 'with a café closed, the checklists have little left to cover' },
    cb: [{
      text: 'Wendy has broken her wrist and is out of action for three months. The cafés must run without her, and without anyone in charge it costs £4,000 a month.', status: 'Month 3: Wendy is out of action', past: 'Wendy broke her wrist in month 3 and was out for three months.',
      line(h, past) {
        if (h('manager')) return past ? 'But with an area manager in charge, the cafés ran as usual, and it cost only about £500 a month.' : 'But with an area manager in charge, the cafés run as usual, and it costs only about £500 a month.';
        if (h('checklists')) return past ? 'Checklists kept the cafés open and tidy, so it cost about £2,200 a month.' : 'Checklists keep the cafés open and tidy, so it costs about £2,200 a month.';
        return past ? 'With nobody in charge and nothing written down, it cost £4,000 a month for the three months.' : 'With nobody in charge and nothing written down, it costs £4,000 a month for the three months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Wendy is out of action' }];
      return has('manager') || has('checklists') ? [{ at: 3, label: 'Cafés run better' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'manager':
          if (has('checklists')) return ['good', 'Fixed it', 'The area manager cost £3,000 a month and ran the cafés day to day, worth £6,500 a month from month 3. When Wendy broke her wrist, the cafés didn’t notice.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The area manager ran the cafés day to day, worth £6,500 a month, and kept them open when Wendy was out.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'checklists':
          if (has('manager')) return ['good', 'Fixed it', 'Checklists cost £500 and saved £2,500 a month in waste and mistakes. Everyone knew what to do, even when no one was there to ask.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Checklists cost £500 and saved £2,500 a month, and kept the cafés running while Wendy was away. But the day-to-day decisions still all went to her.'];
        case 'training': return ['meh', ok ? 'Second best' : 'Not enough', 'Training cost £1,500 and saved about £2,000 a month from month 3. It helped, but staff without authority to decide still had to wait for Wendy.'];
        case 'workharder': return ['bad', ok ? 'Risky' : 'Made it worse', 'Wendy’s extra hours saved £1,800 a month at first, but she was tired and her mistakes cost £1,200 a month by month 4. It made her the bottleneck even more.'];
        case 'closecafe': return ['bad', ok ? 'False saving' : 'Made it worse', 'Closing a café saved £2,200 a month but lost £1,000 of sales and four jobs. It shrank the business instead of fixing how it was run.'];
        case 'ads': return ['bad', ok ? 'Slow money' : 'Made it worse', 'Adverts cost £3,000 and brought £900 a month of customers into cafés that already wasted milk and made mistakes.'];
        case 'cutprices': return ['bad', 'Made it worse', 'Cheaper coffee cost £2,000 a month, in cafés that were already busy. It gave money away without fixing the waste.'];
        case 'loan':
          if (has('manager') || has('checklists')) return ['meh', 'Not needed', 'With the cafés run properly, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Foxglove through, but the mistakes carried on.'] : ['bad', 'Too slow', `The loan landed in month 3, but the waste and mistakes kept costing money, and Foxglove went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the waste and mistakes kept costing £4,300 a month. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Sol had worried about it. Wendy broke her wrist in month 3 and was out for three months, costing £4,000 a month. Plans with a manager or written checklists held the cafés together.',
    lesson: ['Hand over the job before you’re forced to', ['Wendy had a {{span|span of control}} of three cafés and 14 staff, with every decision coming to her. {{delegation|Delegation}} means giving others the authority as well as the task. An area manager did that, and ran the cafés while Wendy planned.', 'Written checklists did something similar: they put the know-how on paper, so it didn’t depend on one person. Working harder, closing a café and cutting prices all left Wendy as the single point of failure.']],
    best: ideal => `Hire an area manager and write checklists for every café. The manager runs the cafés day to day, the checklists cut waste, and when Wendy is away nothing falls apart. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'an area manager and checklists',
    words: ['delegation', 'span', 'loan'],
    terms: {
      span: ['Span of control', 'The number of people one manager is directly in charge of. A wide span saves on managers, but each person gets less attention, and the manager can lose track of what’s happening.']
    },
    peopleWho: 'Wendy and her staff',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Thursday ================= */
  const thu = {
    day: 'Thursday', dd: 'Thu', num: 45, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Thistle & Thorn Landscaping', name: 'Thistle & Thorn', art: 'garden', chart: { lo: -60000, hi: 40000 },
    pills: ['Garden design', '4 staff', 'Trading 7 years', 'Owned by one person'],
    hook: 'A wall it built has fallen on a neighbour’s shed, and the owner’s name is on every contract. Who pays?',
    lede: 'Thistle & Thorn designs and builds gardens: patios, walls and borders. Rosa started it alone, and it is still run in her own name, as a sole trader.',
    feature: { h: 'Whose name is on it?', p: 'As a sole trader, Rosa and the business are the same legally. If something goes badly wrong, what the business owes, she owes: her savings and even her house are on the line. Nothing has gone wrong yet.',
      rows: [['Each month', 'Garden jobs, less wages, fuel and materials', '+£1,200', 'in'], ['Month 6', 'Cash would be up £7,200 from today', '+£7,200', 'in'], ['If a big claim came', 'Rosa would owe it personally', '?']] },
    numbers: [['Cash in the bank', '£5,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Legal form', 'Sole trader', 'No separate company'], ['Insurance', 'None for claims', 'Only the van is insured'], ['Jobs', 'Garden walls and patios', 'Some very large'], ['Regular income', 'Almost none', 'Every job is a one-off']],
    fcNote: 'Month-end bank balance if nothing changes and nothing goes wrong. On this forecast, Thistle & Thorn stays inside its limit, and its balance rises. But the notes say something may go wrong.',
    notes: [['The wall I built for Mr Hale last spring has started to lean. I’ve told him I’ll look at it. I haven’t yet.', 'Kit, who builds the walls'], ['I’ve never had a contract written down. It’s always been a handshake. My house is in my name too.', 'Rosa, the owner']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Thistle & Thorn goes into {{administration|administration}}.',
    job: 'Keep Thistle & Thorn going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£5,000'], ['Overdraft limit', '−£20,000'], ['Jobs, less costs', '+£1,200 a month'], ['Legal form', 'Sole trader'], ['Insurance for claims', 'None'], ['A leaning wall', 'Kit’s, at Mr Hale’s']],
    diag: {
      liability: ['Rosa is personally liable for everything the business owes', 'Unlimited liability', 'good', 'Spot on', 'A sole trader and the business are one and the same in law. One big claim could take Rosa’s savings and her home, not just the business’s money.'],
      equipment: ['Its tools and van are too old for the work', 'Old equipment', 'meh', 'Half right', 'The old tools do break. But new ones wouldn’t protect Rosa from a claim: the risk is in the legal form, not the van.'],
      demand: ['Too few people want garden work', 'Falling demand', 'bad', 'Not this', 'The order book is full and customers are happy. Demand isn’t what’s putting the business at risk.'],
      pricing: ['Its quotes are too low to cover the costs of each job', 'Pricing', 'bad', 'Not this', 'Each job makes a small profit, and the forecast rises every month. Prices aren’t the danger.']
    },
    judge: { liability: 'You named the real problem: Rosa is personally liable.', equipment: 'Half right. The tools are old, but the real problem was unlimited liability.', demand: 'The real problem was liability, not demand.', pricing: 'The real problem was liability, not pricing.' },
    moves: {
      limited: { t: 'Turn the business into a limited company', short: 'Limited company', d: '£1,500 to set it up now, and £300 a month in accountant and filing fees. The company, not Rosa, owes what the business owes.', w: 'Now', term: ['limitedliability', 'What’s limited liability?'] },
      insure: { t: 'Buy public liability insurance', short: 'Insurance', d: '£2,500 now. If a customer or neighbour is hurt or loses property because of a job, the insurer pays up to £22,000 of the claim.', w: 'Now', term: ['publicliability', 'What’s public liability insurance?'] },
      contracts: { t: 'Sell garden care contracts', short: 'Garden care contracts', d: '£1,000 to promote them now. Customers who pay monthly for care add about £1,800 a month from month 2.', w: 'From month 2' },
      ads: { t: 'Advertise in the local paper', short: 'Advertising', d: '£3,000 now. About £900 a month of extra jobs from month 2.', w: 'Now' },
      newvan: { t: 'Buy a new van', short: 'New van', d: '£12,000 now. Saves about £500 a month in repairs from month 2, and loses about £2,500 in value over the six months.', w: 'Now' },
      helper: { t: 'Hire a labourer', short: 'Hire a labourer', d: 'Costs £2,000 a month from now. More jobs done add about £2,400 a month from month 2.', w: 'From month 2' },
      cutprices: { t: 'Cut the price of every quote', short: 'Cheaper quotes', d: 'Costs about £1,500 a month in lower prices. Most customers would have said yes anyway.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'limited|insure': 'once a limited company’s claim is capped, the insurance would pay on top for no reason' },
    cb: [{
      text: 'Mr Hale’s wall has fallen onto a neighbour’s shed and greenhouse. The neighbour’s claim is £32,000, due this month.', status: 'Month 3: the wall falls', past: 'Mr Hale’s wall fell in month 3, and the neighbour claimed £32,000.',
      line(h, past) {
        if (h('limited')) return past ? 'But the limited company’s liability was capped at what the company had: it paid £8,000, and Rosa’s savings and home were safe.' : 'But the limited company’s liability is capped at what the company has: it pays £8,000, and Rosa’s savings and home are safe.';
        if (h('insure')) return past ? 'The insurance paid £22,000 of it, leaving £10,000 to pay.' : 'The insurance pays £22,000 of it, leaving £10,000 to pay.';
        return past ? 'With no insurance and no company, the whole £32,000 fell on Rosa, and the business had to find it.' : 'With no insurance and no company, the whole £32,000 falls on Rosa, and the business has to find it.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'The wall falls' }];
      return has('contracts') ? [{ at: 2, label: 'Contracts begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'limited':
          if (has('contracts')) return ['good', 'Fixed it', 'The limited company cost £1,500 to set up and £300 a month to run, and capped the claim at £8,000 instead of £32,000. Rosa’s savings and home were safe, and the contracts paid every month.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The limited company capped the claim at £8,000 instead of £32,000, and kept Rosa’s own savings safe.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'contracts':
          if (has('limited')) return ['good', 'Fixed it', 'Garden care contracts added £1,800 a month from month 2, every month, and gave the company steady income instead of one-off jobs.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Garden care contracts added £1,800 a month from month 2. A fine move for profit, but it did nothing to protect Rosa when the wall fell.'];
        case 'insure': return ['meh', ok ? 'Second best' : 'Not enough', 'Insurance cost £2,500 and paid £22,000 of the £32,000 claim. It helped a lot, but left £10,000 to pay, and left Rosa’s own savings at risk of larger claims.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Not enough', 'Adverts cost £3,000 and brought £900 a month. More jobs also meant more walls, and no protection against one falling.'];
        case 'newvan': return ['bad', ok ? 'Too costly' : 'Made it worse', 'The van cost £12,000 and lost £2,500 in value, to save £500 a month. A new van wouldn’t have stopped the wall falling.'];
        case 'helper': return ['meh', ok ? 'A small gain' : 'Not enough', 'A labourer cost £2,000 a month and brought £2,400. It earned a little, but didn’t guard against a claim.'];
        case 'cutprices': return ['bad', 'Made it worse', 'Cheaper quotes cost £1,500 a month, to customers who’d have said yes anyway. It gave away profit without protecting anything.'];
        case 'loan':
          if (has('limited') || has('insure')) return ['meh', 'Not needed', 'With the claim covered, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and helped pay the claim, but left Rosa still personally liable for more.'] : ['bad', 'Too slow', `The loan landed in month 3, but the claim was already due, and Thistle & Thorn went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the claim fell on Rosa and the business had to pay it all. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Kit’s leaning wall fell in month 3, and the neighbour claimed £32,000. A limited company capped what the business owed. Insurance paid most of the claim, but not the rest.',
    lesson: ['Separate the business from the owner', ['As a {{soletrader|sole trader}}, Rosa had {{unlimited|unlimited liability}}: whatever the business owed, she owed, down to her home. A limited company is its own legal person, with {{limitedliability|limited liability}}, so what the company owes can’t reach her own savings.', 'Insurance spreads the cost of a claim, but it’s only one layer. Garden care contracts then made the income steadier. A new van, cheaper quotes and adverts did nothing for the risk that really mattered.']],
    best: ideal => `Set up a limited company and sell garden care contracts. The company caps what a claim can cost and protects Rosa’s own money, the contracts bring steady income, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a limited company and garden care contracts',
    words: ['soletrader', 'limitedliability', 'publicliability', 'loan'],
    terms: {
      soletrader: ['Sole trader', 'A person who runs a business in their own name. The business and the owner are the same in law, so the owner keeps all the profit and is responsible for all the debts.'],
      unlimited: ['Unlimited liability', 'Being responsible for all of a business’s debts, down to your own savings and home. Sole traders and partners have it.'],
      limitedliability: ['Limited liability', 'When a company owes money, the owners can lose only what they put in, not their own savings or home. The company is treated as a separate person in law.'],
      publicliability: ['Public liability insurance', 'Insurance that pays if a business’s work hurts a member of the public or damages their property. It covers claims, not the cost of fixing the mistake.']
    },
    peopleWho: 'your team',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}, after the claim.`,
    everyone: 'staff, customers and neighbours'
  };

  /* ================= Friday ================= */
  const fri = {
    day: 'Friday', dd: 'Fri', num: 46, level: 'Hard', pips: 4, wk: '', mins: 6,
    company: 'Crunchwell Crisps', name: 'Crunchwell', art: 'crisps', chart: { lo: -50000, hi: 50000 },
    pills: ['Crisp maker', '18 staff', 'Trading 11 years', 'A new flavour flopped'],
    hook: 'Haggis and honey sounded brilliant in the meeting. Nobody asked a customer first.',
    lede: 'Crunchwell makes crisps for pubs and supermarkets. It launched Haggis & Honey, its boldest flavour yet, with a big order and no taste tests. Almost none of it has sold.',
    feature: { h: 'A launch no one checked', p: 'Crunchwell made 200,000 packets of Haggis & Honey, and the shops sent most of them back. The unsold stock costs £7,000 a month to store, waste and discount, from month 2.',
      rows: [['Each month', 'Crisp sales, less ingredients, wages and bills', '+£2,000', 'in'], ['Month 2 on', 'Unsold new flavour: waste, storage and discounts', '−£7,000'], ['Month 6', 'Cash would be down £15,000 from today', '−£15,000']] },
    numbers: [['Cash in the bank', '£8,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['New flavour', 'Haggis & Honey', '200,000 packets, mostly unsold'], ['Customer research', 'None', 'The boss liked the taste'], ['Supermarket', 'Takes 40% of all sales', 'Has complained about the flop'], ['Other flavours', 'Five, selling steadily', 'Ready salted is the biggest']],
    fcNote: 'Month-end bank balance if the unsold flavour carries on. On this forecast, Crunchwell stays inside its limit, but ends very close to it, and falls every month from month 3.',
    notes: [['I asked three people at the pub what they thought of haggis crisps. Two pulled a face. We never asked before we made them.', 'Moira, who delivers to the pubs'], ['The supermarket buyer told me our range is “on probation”. They said it politely.', 'Gus, who sells to supermarkets']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Crunchwell goes into {{administration|administration}}.',
    job: 'Keep Crunchwell going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£8,000'], ['Overdraft limit', '−£20,000'], ['Crisp sales, less costs', '+£2,000 a month'], ['Unsold new flavour', '−£7,000 a month from month 2'], ['Customer research', 'None done'], ['Supermarket', 'Range on probation']],
    diag: {
      launch: ['It launched a new flavour without checking that customers wanted it', 'Launch without research', 'good', 'Spot on', 'Crunchwell made 200,000 packets before anyone asked a customer. Without {{marketresearch|market research}}, it guessed, and a guess that costs £7,000 a month is an expensive one.'],
      prices: ['The new flavour’s packets cost too much', 'Pricing', 'meh', 'Half right', 'Haggis & Honey is priced a little above the others. But a cheaper flop is still a flop: customers don’t like the taste, and a lower price wouldn’t change that.'],
      demand: ['Fewer people are buying crisps this year', 'Falling demand', 'bad', 'Not this', 'The five other flavours are selling as well as ever. Crisp sales haven’t fallen: only the new flavour has.'],
      costs: ['Its factory costs too much to run', 'Production costs', 'bad', 'Not this', 'The factory’s costs haven’t changed. The new cost is stock nobody wants to buy.']
    },
    judge: { launch: 'You named the real problem: launching without research.', prices: 'Half right. The packets are dear, but the real problem was launching without research.', demand: 'The real problem was an unchecked launch, not falling demand.', costs: 'The real problem was an unchecked launch, not factory costs.' },
    moves: {
      research: { t: 'Run taste tests and a survey of customers', short: 'Market research', d: '£3,000 now. It shows what customers dislike and what they’d buy instead, and fixes the other flavours’ weak points, worth about £2,000 a month from month 3.', w: 'From month 3', term: ['marketresearch', 'What’s market research?'] },
      recipe: { t: 'Re-make the flavour with a new recipe', short: 'New recipe', d: '£4,000 in test batches now. A flavour people like adds about £4,200 a month from month 3.', w: 'From month 3' },
      tvads: { t: 'Spend big on television adverts', short: 'Television adverts', d: '£9,000 now. Everyone hears about the flavour, and about £2,000 a month more is sold from month 2.', w: 'Now' },
      dropflavour: { t: 'Drop the flavour and write off the stock', short: 'Drop the flavour', d: '£3,000 to write off the stock in month 2. It stops the £7,000 a month of waste, but only £3,000 a month is saved from month 3.', w: 'Month 2' },
      raise: { t: 'Put the price of every packet up', short: 'Raise prices', d: 'Even with some lost sales, it adds about £1,500 a month from month 2.', w: 'From month 2' },
      ads: { t: 'Advertise in the shops', short: 'Advertising', d: '£4,000 now. About £1,000 a month of extra sales from month 2.', w: 'Now' },
      discountstock: { t: 'Sell the unsold stock to a discount chain', short: 'Discount the stock', d: 'Brings in £4,000 in month 2, once. It sells the packets, but nothing else about the flop changes.', w: 'Month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£25,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £850 a month from month 4, plus fees.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'tvads|research': 'a big television advert would be bought before the research says what to say', 'dropflavour|recipe': 'there’s no point re-making a flavour that’s been dropped' },
    cb: [{
      text: 'The supermarket has taken the whole Crunchwell range off its shelves, after the flop. That’s £4,500 a month of sales gone from month 4.', status: 'Month 4: the supermarket drops the range', past: 'The supermarket dropped the whole range in month 4.',
      line(h, past) {
        if (h('research')) return past ? 'But with research done and the buyer’s concerns answered, only part of the range was dropped, and the loss was about £1,500 a month.' : 'But with research done and the buyer’s concerns answered, only part of the range is dropped, and the loss is about £1,500 a month.';
        return past ? 'Gus had warned them: it cost £4,500 a month for the rest of the six months.' : 'Gus had warned them: it costs £4,500 a month for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 4, label: 'Supermarket drops range' }];
      return has('research') || has('recipe') ? [{ at: 3, label: 'Fixes begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'research':
          if (has('recipe')) return ['good', 'Fixed it', 'The research cost £3,000 and showed customers what they’d like, and what to fix. The new recipe then went out to people who wanted it, and the supermarket stayed.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The research showed customers what they wanted, and answered the supermarket’s worries.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'recipe':
          if (has('research')) return ['good', 'Fixed it', 'The new recipe cost £4,000 and added £4,200 a month from month 3. With research behind it, it was a flavour customers had asked for.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'The new recipe added £4,200 a month from month 3. But without research it was a second guess, and the supermarket’s worries went unanswered.'];
        case 'tvads': return ['bad', ok ? 'Too costly' : 'Made it worse', 'Television adverts cost £9,000 and brought £2,000 a month. Telling more people about a flavour they didn’t like only sold more packets they’d send back.'];
        case 'dropflavour': return ['meh', ok ? 'Second best' : 'Not enough', 'Dropping the flavour cost £3,000 and stopped the waste, saving £3,000 a month net. It cut the losses, but learned nothing about what customers want.'];
        case 'raise': return ['meh', ok ? 'A small gain' : 'Not enough', 'A price rise added about £1,500 a month, after a few lost sales. It didn’t help the flavour no one wanted.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Not enough', 'Adverts cost £4,000 and brought £1,000 a month. A little extra, but it didn’t touch the real problem.'];
        case 'discountstock': return ['meh', ok ? 'One-off cash' : 'Not enough', 'Selling the stock to a discount chain brought £4,000 once. It cleared the shelves, but didn’t explain why the flavour failed.'];
        case 'loan':
          if (has('research') || has('recipe')) return ['meh', 'Not needed', 'With the flop fixed, the loan only added interest and fees: about £800.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Crunchwell through, but nothing changed about the flavour.'] : ['bad', 'Too slow', `The loan landed in month 3, but the flop and the supermarket kept taking money, and Crunchwell went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the unsold stock kept costing money and the supermarket dropped the range. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Gus’s “probation” was real. The supermarket dropped the range in month 4, taking £4,500 a month. Plans with research done, which answered the buyer’s worries, lost far less.',
    lesson: ['Ask before you launch', ['Crunchwell skipped {{marketresearch|market research}}, so it learned what customers thought only after making 200,000 packets. A small {{testmarket|test}} and a survey would have cost far less than a failed launch, and would have caught the problem before the shops did.', 'A new recipe, checked with customers, worked where adverts and discounts couldn’t. Television adverts told more people about a flavour they didn’t want, and dropping it cut the loss without learning anything.']],
    best: ideal => `Run taste tests and a survey, then re-make the flavour with a new recipe. The research tells you what customers want, the recipe delivers it, and the supermarket stays. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'research and a new recipe',
    words: ['marketresearch', 'testmarket', 'loan'],
    terms: {
      marketresearch: ['Market research', 'Finding out what customers want and think before spending big on a product. It can be a survey, a taste test or watching what people buy.'],
      testmarket: ['Test market', 'Trying a product in a few places first, to see how it sells before launching everywhere. A flop costs a little instead of a lot.']
    },
    peopleWho: 'your staff',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Saturday ================= */
  const sat = {
    day: 'Saturday', dd: 'Sat', num: 47, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
    company: 'Kindred Hospice Shops', name: 'Kindred', art: 'charity', chart: { lo: -50000, hi: 60000 },
    pills: ['Charity', '9 paid staff', '120 volunteers', 'Donations falling'],
    hook: 'A charity can’t make a profit for its owners. But it still needs money to keep its doors open.',
    lede: 'Kindred runs four charity shops that raise money for a hospice. It’s a {{notforprofit|not-for-profit}} charity: every pound that’s left over goes to care. But donations are falling, and the care costs the same.',
    feature: { h: 'The falling gifts', p: 'Kindred’s shops make a small surplus. But from month 2, households give £5,500 a month less in donations, and the hospice’s costs stay the same.',
      rows: [['Each month', 'Shop sales, less rent and running costs', '+£1,500', 'in'], ['Month 2 on', 'Donations falling as households cut back', '−£5,500'], ['Month 6', 'Cash would be down £18,500 from today', '−£18,500']] },
    numbers: [['Cash in the bank', '£10,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Shops', 'Four, run by volunteers', 'A paid manager in none'], ['Donations', 'Falling month by month', 'Households are cutting back'], ['{{giftaid|Gift Aid}}', 'Not claimed on shop donations', 'A form to fill in'], ['Best donated items', 'Antiques, books and collectables', 'Sold cheaply in the shops']],
    fcNote: 'Month-end bank balance if donations keep falling. On this forecast, Kindred stays inside its limit, but its balance falls every month from month 2.',
    notes: [['People give us lovely things: first editions, old toys. We price them at £3 because we don’t know what they’re worth.', 'Hettie, a volunteer'], ['Our biggest shop is on a short lease. The landlord has hinted he’d like to sell the building.', 'Ben, the trustee who looks after the shops']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Kindred goes into {{administration|administration}}.',
    job: 'Keep Kindred going for six months, and keep as much of its income and goodwill as you can.',
    glance: [['Cash now', '£10,000'], ['Overdraft limit', '−£15,000'], ['Shop sales, less costs', '+£1,500 a month'], ['Donations', '−£5,500 a month from month 2'], ['Gift Aid', 'Not claimed'], ['Biggest shop', 'On a short lease']],
    diag: {
      income: ['Donations are falling and the charity has few other ways to raise money', 'Falling donations', 'good', 'Spot on', 'Kindred relies on gifts and shop sales, and gifts are falling. A charity can’t simply raise its prices or cut its mission: it has to find other ways of raising money.'],
      stock: ['Its shops stock too much old donated clothing', 'Poor stock', 'meh', 'Half right', 'Much of the stock sells cheaply, and the best items are underpriced. But the shops’ income hasn’t fallen: the donations have.'],
      costs: ['Its costs are too high to run the hospice', 'High costs', 'bad', 'Not this', 'The hospice’s costs are the same as last year, and the shops run efficiently on volunteers. The new gap comes from falling gifts.'],
      volunteers: ['It doesn’t have enough volunteers to open its shops', 'Too few volunteers', 'bad', 'Not this', 'The shops have 120 volunteers and a waiting list. People are giving time freely, but not as much money.']
    },
    judge: { income: 'You named the real problem: falling donations with few other sources.', stock: 'Half right. The stock is poorly priced, but the real problem was falling donations.', costs: 'The real problem was falling donations, not costs.', volunteers: 'The real problem was falling donations, not volunteers.' },
    moves: {
      giftaid: { t: 'Claim Gift Aid on shop donations', short: 'Gift Aid', d: '£500 of paperwork now. The tax office pays an extra 25p for every £1 of donations, adding about £3,000 a month from month 2.', w: 'From month 2', term: ['giftaid', 'What’s Gift Aid?'] },
      online: { t: 'Sell the best donated items online', short: 'Sell online', d: '£2,000 for photos and a shop page now. Antiques and first editions sold to bidders add about £3,200 a month from month 3.', w: 'From month 3' },
      lottery: { t: 'Run a weekly supporters’ lottery', short: 'Weekly lottery', d: '£1,500 to set it up now. Supporters pay by the week, adding about £2,200 a month from month 2.', w: 'From month 2' },
      bigevent: { t: 'Hold a charity ball', short: 'Charity ball', d: '£4,000 for the venue and food now. The ball raises £10,000 in month 3, once.', w: 'Month 3' },
      paidstaff: { t: 'Pay managers to run the shops', short: 'Paid managers', d: 'Costs £2,500 a month from now. Shops open longer and sell more: about £2,800 a month from month 3.', w: 'From month 3' },
      cutservices: { t: 'Cut the hospice’s day-care sessions', short: 'Cut day-care', d: 'Saves £2,500 a month from month 2. Families who rely on day-care lose their support.', w: 'From month 2', who: 'the families using the day-care' },
      ads: { t: 'Advertise for more donations', short: 'Advertising', d: '£3,000 now. About £900 a month of extra gifts from month 2.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'bigevent|lottery': 'a ball and a lottery would both ask the same supporters for money in the same weeks' },
    cb: [{
      text: 'The landlord of Kindred’s biggest shop has ended the lease. Selling from there stops, and about £4,000 a month of income is lost from month 4.', status: 'Month 4: the biggest shop closes', past: 'The landlord ended the lease on the biggest shop in month 4.',
      line(h, past) {
        if (h('online')) return past ? 'But Kindred’s best items were already selling online, so the shop’s closure cost only about £1,500 a month.' : 'But Kindred’s best items are already selling online, so the shop’s closure costs only about £1,500 a month.';
        return past ? 'With no other way of selling, it cost £4,000 a month for the rest of the six months.' : 'With no other way of selling, it costs £4,000 a month for the rest of the six months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 4, label: 'Biggest shop closes' }];
      return has('giftaid') ? [{ at: 2, label: 'Gift Aid arrives' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'giftaid':
          if (has('online')) return ['good', 'Fixed it', 'Gift Aid cost £500 in paperwork and brought about £3,000 a month from the tax office. It was money Kindred was owed and hadn’t claimed.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Gift Aid brought about £3,000 a month from the tax office, money Kindred was already owed.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'online':
          if (has('giftaid')) return ['good', 'Fixed it', 'Selling the best items online added £3,200 a month from month 3. The antiques found bidders who’d pay far more than £3, and the shop closure hurt much less.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Selling the best items online added £3,200 a month, and when the biggest shop closed, the sales didn’t. But money Kindred was owed from Gift Aid was still unclaimed.'];
        case 'lottery': return ['meh', ok ? 'Second best' : 'Not enough', 'The lottery cost £1,500 to start and brought £2,200 a month. It helps, but it asks the same supporters who were already giving less.'];
        case 'bigevent': return ['meh', ok ? 'One-off cash' : 'Not enough', 'The ball cost £4,000 and raised £10,000 once, in month 3. A good evening, but a one-off while the donations kept falling.'];
        case 'paidstaff': return ['bad', ok ? 'Risky' : 'Made it worse', 'Paid managers cost £2,500 a month and added £2,800 from month 3. A little gain for a lot of cost, in a charity that had 120 volunteers.'];
        case 'cutservices': return ['bad', ok ? 'Against the mission' : 'Made it worse', 'Cutting day-care saved £2,500 a month, but families who relied on it lost their support. It saved money by giving up what the charity is for.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Not enough', 'Adverts cost £3,000 and brought £900 a month. Asking again for gifts when households were cutting back didn’t go far.'];
        case 'loan':
          if (has('giftaid') || has('online')) return ['meh', 'Not needed', 'With more money coming in, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Kindred through, but the donations were still falling.'] : ['bad', 'Too slow', `The loan landed in month 3, but donations kept falling, and Kindred went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, donations kept falling and the biggest shop closed. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Ben’s hint came true. The landlord ended the lease on the biggest shop in month 4, costing £4,000 a month. Plans that already sold the best items online lost far less.',
    lesson: ['Find the money you’re already owed', ['A {{notforprofit|not-for-profit}} charity can’t make profits for owners, but it still has to cover its costs. Kindred hadn’t claimed {{giftaid|Gift Aid}}, money the tax office would pay on donations it already had. Claiming it cost almost nothing.', 'Selling the best donated items online found buyers who’d pay far more than £3, and kept selling when a shop closed. A ball, a lottery and adverts all asked the same supporters again, and cutting care went against the charity’s purpose.']],
    best: ideal => `Claim Gift Aid and sell the best donated items online. Gift Aid brings in money the charity is owed, online sales find the right buyers, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'Gift Aid and selling online',
    words: ['notforprofit', 'giftaid', 'loan'],
    terms: {
      notforprofit: ['Not-for-profit', 'An organisation that uses any surplus for its cause, not for its owners. Charities are the best-known example. It still has to cover its costs.'],
      giftaid: ['Gift Aid', 'A scheme where the tax office adds 25p for every £1 given to a charity by a UK taxpayer. The charity has to fill in the form to claim it.']
    },
    peopleWho: 'the families using the day-care',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'volunteers, supporters and families'
  };

  /* ================= Sunday ================= */
  const sun = {
    day: 'Sunday', dd: 'Sun', num: 48, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
    company: 'Oakheart Furniture', name: 'Oakheart', art: 'furniture', chart: { lo: -80000, hi: 100000 },
    pills: ['Furniture maker', '22 staff', 'Trading 40 years', 'Sales stuck'],
    hook: 'Its oak chairs sell the same as ever, in a market that isn’t growing. How does a maker grow, with a tax and a retirement on the way?',
    lede: 'Oakheart makes solid oak tables and chairs in a workshop in the Midlands. It has sold the same ranges to the same shops for decades, and now sales have stalled.',
    feature: { h: 'Stuck in the same market', p: 'Oakheart sells the same products to the same shops. Cheaper imports take a little more of that market each month, from month 2: £3,500 less every month. It uses imported oak, and its best craftsman is 64.',
      rows: [['Each month', 'Furniture sales, less timber, wages and rent', '+£1,000', 'in'], ['Month 2 on', 'Rivals’ cheaper imports take sales', '−£3,500'], ['Month 6', 'Cash would be down £11,500 from today', '−£11,500']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Products', 'Oak tables and chairs', 'The same ranges for decades'], ['Customers', 'Furniture shops', 'No website, no shows abroad'], ['Timber', 'Imported oak', 'Bought from abroad'], ['Master craftsman', 'Age 64', 'Makes the best pieces']],
    fcNote: 'Month-end bank balance with imports taking sales from month 2. On this forecast, Oakheart stays inside its limit, but the notes say there are two shocks coming.',
    notes: [['The government is talking about a tax on imported oak. If it happens, our timber bill jumps overnight.', 'Alma, who buys the timber'], ['Old Frank has told me quietly he’s thinking of retiring. No one else can make the dovetail joints like he can.', 'Dev, the workshop manager']],
    rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Oakheart goes into {{administration|administration}}.',
    job: 'Get Oakheart through six months and keep as much of its profit and goodwill as you can. Today you can pick up to three moves.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£25,000'], ['Furniture sales, less costs', '+£1,000 a month'], ['Rivals’ imports', '−£3,500 a month from month 2'], ['Timber', 'Imported, at risk of a tax'], ['Frank, master craftsman', 'May retire']],
    diag: {
      growth: ['It sells the same products to the same customers in a stalled market', 'Market stalled', 'good', 'Spot on', 'Oakheart sits in the bottom corner of the {{ansoff|Ansoff matrix}}: old products, old markets. Without a new market, a new product or a new way of selling, it can only hold its place, and it’s losing it.'],
      exposure: ['It depends on imported timber and one skilled craftsman', 'Exposed to shocks', 'meh', 'Half right', 'Oakheart is exposed on timber and on skills, and both shocks are coming. But exposure is a risk, not today’s problem: sales are stalling anyway.'],
      costs: ['Its costs are too high to compete with imports', 'High costs', 'bad', 'Not this', 'Oakheart’s costs are about what they were last year. Its sales are stuck, not its costs.'],
      prices: ['Its prices are too high for the market', 'Pricing', 'bad', 'Not this', 'Oakheart’s oak furniture lasts for generations, and its customers pay for that. Cutting prices would join the race to the bottom.']
    },
    judge: { growth: 'You named the real problem: a stalled market with no growth plan.', exposure: 'Half right. Oakheart is exposed to shocks, but the real problem was a stalled market.', costs: 'The real problem was a stalled market, not costs.', prices: 'The real problem was a stalled market, not prices.' },
    moves: {
      localtimber: { t: 'Switch to British timber from a local supplier', short: 'British timber', d: '£3,000 for supplier set-up now. It saves about £1,500 a month from month 2, and escapes the tariff on imported oak.', w: 'From month 2', term: ['tariff', 'What’s a tariff?'] },
      apprentices: { t: 'Take on two apprentice craftspeople', short: 'Apprentices', d: '£2,000 for training now. By month 4, apprentices’ work adds about £2,500 a month, and they learn from Frank before he goes.', w: 'From month 4' },
      export: { t: 'Show at a trade fair abroad', short: 'Trade fair abroad', d: '£6,000 for a stand and samples now. Overseas orders add about £4,200 a month from month 3.', w: 'From month 3' },
      online: { t: 'Open an online shop', short: 'Online shop', d: '£4,000 for the site and photos now. Online orders add about £2,800 a month from month 3, after delivery.', w: 'From month 3' },
      newrange: { t: 'Launch a flat-pack range for young buyers', short: 'Flat-pack range', d: '£8,000 for design and moulds now. Flat-pack adds about £4,300 a month from month 3.', w: 'From month 3' },
      hirecraft: { t: 'Hire an experienced craftsman', short: 'Hire a craftsman', d: 'Costs £3,500 a month from now. Extra pieces made add about £4,300 a month from month 3.', w: 'From month 3' },
      cutrange: { t: 'Cut the range down to the best sellers', short: 'Smaller range', d: 'Saves about £2,000 a month from month 2, but loses £700 a month of sales, and some of the workshop team’s work.', w: 'From month 2', who: 'your workshop team' },
      sellshowroom: { t: 'Sell the freehold of the showroom', short: 'Sell the showroom', d: '£30,000 in month 2. But showroom sales are £2,500 a month lower from month 3, and the building was worth £12,000 more.', w: 'Month 2' },
      ads: { t: 'Advertise in home magazines', short: 'Advertising', d: '£4,000 now. About £1,000 a month of extra sales from month 2.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£30,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,100 a month from month 4, plus fees.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'sellshowroom|online': 'with the showroom sold, there’s nowhere to photograph the pieces for the online shop', 'cutrange|newrange': 'cutting the range and launching a new one pull in opposite directions' },
    cb: [{
      text: 'The government has put a tax on imported oak. Oakheart’s timber bill goes up by £3,500 a month from month 3.', status: 'Month 3: a tax on imported oak', past: 'A tax on imported oak arrived in month 3.',
      line(h, past) {
        if (h('localtimber')) return past ? 'But Oakheart already bought British timber, so the tax cost only about £300 a month.' : 'But Oakheart already buys British timber, so the tax costs only about £300 a month.';
        return past ? 'Alma had warned them: the tax added £3,500 a month for the rest of the six months.' : 'Alma had warned them: the tax adds £3,500 a month for the rest of the six months.';
      }
    }, {
      text: 'Frank, the master craftsman, has retired. The rush orders he used to make can’t be made, and £9,000 of orders are lost this month.', status: 'Month 5: Frank retires', past: 'Frank retired in month 5.',
      line(h, past) {
        if (h('apprentices')) return past ? 'But the apprentices had learned from Frank, and covered most of his work. Only £2,000 of orders were lost.' : 'But the apprentices have learned from Frank, and cover most of his work. Only £2,000 of orders are lost.';
        return past ? 'Dev had warned them: with no one trained to replace him, £9,000 of orders were lost.' : 'Dev had warned them: with no one trained to replace him, £9,000 of orders are lost.';
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (seen >= 1) out.push({ at: 3, label: 'Oak tax' });
      if (seen >= 2) out.push({ at: 5, label: 'Frank retires' });
      if (!seen) out.push({ at: 3, label: 'New sales begin' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived, all = has('localtimber') && has('apprentices') && has('export');
      switch (id) {
        case 'localtimber':
          if (!ok) return ['good', 'Right idea', 'British timber would have beaten the tax and saved money, but your other moves left too little to survive.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'British timber cost £3,000 to set up, saved £1,500 a month, and when the oak tax came it cost almost nothing. It cut the risk from imports at the source.'];
        case 'apprentices':
          if (!ok) return ['good', 'Right idea', 'Apprentices would have covered Frank’s retirement, but your plan didn’t last that far.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'Two apprentices cost £2,000 and learned from Frank, adding £2,500 a month from month 4. When he retired, they covered most of his work.'];
        case 'export':
          if (!ok) return ['good', 'Right idea', 'A new overseas market would have lifted sales, but your plan didn’t hold up elsewhere.'];
          return ['good', all ? 'Fixed it' : 'A smart move', 'The trade fair cost £6,000 and brought £4,200 a month of overseas orders from month 3. Selling existing products in a new market is the lowest-risk way to grow.'];
        case 'online': return ['meh', ok ? 'A small gain' : 'Not enough', 'The online shop cost £4,000 and added £2,800 a month after delivery. A good second market, but it didn’t protect against the tax or Frank’s retirement.'];
        case 'newrange': return ['meh', ok ? 'Second best' : 'Not enough', 'The flat-pack range cost £8,000 and added £4,300 a month. A new product for new buyers is riskier, and it did nothing for the timber bill or the skills gap.'];
        case 'hirecraft': return ['meh', ok ? 'Slow money' : 'Not enough', 'A craftsman cost £3,500 a month and added £4,300 from month 3. It covered some of Frank’s skills, but at a high wage, and no one was trained for the future.'];
        case 'cutrange': return ['bad', ok ? 'Risky' : 'Not enough', 'A smaller range saved £2,000 a month but lost £700, and made the workshop team fear for their jobs. It shrank the business instead of growing it.'];
        case 'sellshowroom': return ['bad', ok ? 'Short term' : 'Made it worse', 'Selling the showroom raised £30,000, but it was worth £12,000 more, and sales fell by £2,500 a month. It sold an asset to cover a problem growth could solve.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Not enough', 'Adverts cost £4,000 and brought £1,000 a month. More of the same product to the same market, which was exactly what had stalled.'];
        case 'loan':
          if (all) return ['meh', 'Not needed', 'With growth under way and both shocks covered, the loan only added interest and fees: about £3,000.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Oakheart through, but left it open to every shock, and the fees ate £3,000.'] : ['bad', 'Too slow', `The loan landed in month 3, but sales were still stuck, and Oakheart went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, imports kept taking sales, and both shocks landed. The balance went past the limit in month ${r.breach}.`,
    clue: 'Both warnings came true. In month 3 the tax on imported oak arrived, as Alma had said. In month 5 Frank retired, as Dev had hinted. Plans with British timber and apprentices were ready for both.',
    lesson: ['Grow in a way that matches the risk', ['The {{ansoff|Ansoff matrix}} sorts growth by risk: more of the same is safest, a new market or a new product is riskier, and both at once is riskiest. Oakheart had stalled selling old products to old customers, so a new market, overseas, was the best first step.', 'British timber answered the {{tariff|tariff}} before it arrived, and apprentices answered Frank’s retirement before it happened. Selling the showroom, cutting the range and more adverts each gave something up, or repeated what had already stalled.']],
    best: ideal => `Switch to British timber, take on apprentices and show at a trade fair abroad. The timber beats the tax, the apprentices cover Frank’s retirement, and the overseas orders grow sales. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'British timber, apprentices and an overseas fair',
    words: ['ansoff', 'tariff', 'apprentice', 'loan'],
    terms: {
      apprentice: ['Apprentice', 'Someone who learns a job by doing it, with training and a lower wage. They count as staff, and the business can shape them into the people it needs.']
    },
    peopleWho: 'your workshop team',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'staff, customers and suppliers'
  };

  return { terms, days: { mon6: mon, tue6: tue, wed6: wed, thu6: thu, fri6: fri, sat6: sat, sun6: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS6;
