/* Turnaround: the words for the seventh week of Daily Cases. Every company and person here is made up.
   Same shape as words.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. Figures in the verdicts are worked out from cases7.js. */
const WORDS7 = (f, CASES) => {
  const { gbp, num = v => Math.round(v).toLocaleString('en-GB') } = f;
  const C = Object.fromEntries(CASES.map(K => [K.id, K]));
  const room = r => gbp(r.lowRoom);
  const near = v => gbp(Math.round(v / 1000) * 1000);
  const every = () => true;
  const lostTail = (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`;

  /* glossary words used on more than one day this week (earlier weeks' shared words work here too) */
  const terms = {
    receivables: ['Trade receivables', 'Money customers owe a business for work it has already done. They used to be called debtors. Until it’s paid, the profit is only on paper.'],
    tradecredit: ['Trade credit', 'Buying now and paying later, usually after 30 days. Suppliers offer it to customers they trust, and they can stop at any time.'],
    netsales: ['Net sales', 'What customers keep and pay for: everything ordered, less everything sent back for a refund.'],
    incentive: ['Incentive', 'Anything that encourages people to act in a certain way, like a bonus. Reward the wrong thing and you’ll get more of the wrong thing.'],
    exporting: ['Exporting', 'Selling to customers in other countries. It opens up more buyers, but adds taxes at the border, exchange rates and longer journeys.'],
    vat: ['VAT (value added tax)', 'A 20% tax added to the price of most things. The business collects it from customers and hands it to the government, less any VAT it has paid itself.'],
    merger: ['Merger', 'When two businesses join to become one. It’s meant to save money and share skills, but many mergers disappoint because the two sides never really join up.']
  };

  /* ================= Monday ================= */
  const mon = (() => {
    const P = C.mon7.calc, model = has => C.mon7.model({ has })[6], days = x => Math.round(x.take * 30);
    const idle = C.mon7.model({ has: () => false })[6];
    return {
      day: 'Monday', dd: 'Mon', num: 49, level: 'Gentle', pips: 1, wk: '', mins: 5,
      company: 'Sparrowgate Signs', name: 'Sparrowgate', art: 'signs', chart: { lo: -40000, hi: 50000 },
      pills: ['Sign maker', '9 staff', 'Trading 12 years', 'Profitable'],
      hook: 'The signs are up and the bills are sent, but nobody’s paying. Can you get the money in before the tax bill lands?',
      lede: 'Sparrowgate makes shop signs, banners and van lettering for about 70 local firms. It’s busy, and every month ends in profit. The bank balance keeps falling anyway.',
      feature: { h: 'The money it’s owed', p: 'Every bill says “pay within 30 days”. Two years ago customers took 45. Now they take 75, because nobody chases them. Together they owe £110,000: two and a half months of work, finished and not paid for.',
        rows: [['Now', 'Owed by customers', '£110,000', 'in'], ['Each month', 'They take three more days to pay', '−£4,400'], ['Month 4', 'Last year’s tax bill', '−£9,000']] },
      numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Profit', '+£2,000 a month', 'Jobs £44,000, less wages, vinyl, rent and vans'], ['Bills never paid', '£1,500 a month', 'The older a bill gets, the harder it is to collect'], ['Folio Films', '£12,500 of vinyl a month', 'Paid for a month later'], ['Chasing late payers', 'Nobody’s job', 'Everyone thinks someone else does it']],
      fcNote: 'Month-end bank balance if customers keep taking longer to pay. On this forecast, Sparrowgate goes past its limit in month 5.',
      notes: [['Folio Films rang. Three of their customers have gone bust owing them money, and they sound nervous about giving anyone credit.', 'Kirsty, workshop manager']],
      rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Sparrowgate goes into {{administration|administration}}.',
      job: 'Keep Sparrowgate going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£20,000'], ['Profit', '+£2,000 a month'], ['Customers owe', '£110,000'], ['Time they take to pay', '75 days, and rising'], ['Bills never paid', '£1,500 a month'], ['Tax bill, month 4', '£9,000'], ['Folio Films', '£12,500 a month, on credit']],
      diag: {
        price: ['Its signs cost more to make than they earn', 'Low prices', 'bad', 'Not this', 'Each month’s jobs earn £2,000 more than they cost. The signs make money. It just doesn’t arrive.'],
        tax: ['A big tax bill is landing at just the wrong time', 'The tax bill', 'meh', 'Half right', 'The £9,000 tax bill hurts, but it comes every year, and customers owe Sparrowgate twelve times as much. It’s only hard to pay because their money hasn’t come in.'],
        late: ['Customers take far too long to pay their bills', 'Late payers', 'good', 'Spot on', 'Sparrowgate has done £110,000 of work it hasn’t been paid for, and customers take three days longer every month. The profit is real, but it’s sitting in other people’s bank accounts.'],
        orders: ['Too few local firms are ordering new signs', 'Falling demand', 'bad', 'Not this', 'Orders are steady at £44,000 a month. More of them would only mean more bills that nobody pays on time.']
      },
      judge: { late: 'You named the real problem: customers take too long to pay.', tax: 'Half right. The tax bill hurt, but late payers were the real problem.', price: 'The real problem was late payers, not prices.', orders: 'The real problem was late payers, not orders.' },
      moves: {
        stretch: { t: 'Pay Folio Films a month later', short: 'Pay suppliers later', d: 'Take 60 days to pay for your vinyl instead of 30. It keeps £12,500 in the bank this month.', w: 'Now', term: ['tradecredit', 'What’s trade credit?'], who: 'Folio Films' },
        prices: { t: 'Put your prices up 5%', short: 'Dearer signs', d: 'Add 5% to every new quote, to make more on each job. Customers do shop around.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        chase: { t: 'Put someone in charge of chasing', short: 'Chase late payers', d: 'Pay Dilys in the office for two more mornings a week, £650 a month, to ring every late payer until the money arrives.', w: 'From month 1', term: ['creditcontrol', 'What’s credit control?'] },
        factor: { t: 'Sell your bills to a factor', short: 'Factoring', d: 'A factor pays you 85% of each new bill as soon as you send it, and chases the customer itself. It keeps 3% of every bill.', w: 'Now', term: ['factoring', 'What’s factoring?'] },
        legal: { t: 'Send court letters to late payers', short: 'Court letters', d: 'A legal letter to everyone who’s late, then a claim against anyone who still won’t pay. £1,200 in each of months 1 and 2.', w: 'Months 1 and 2', who: 'your regular customers' },
        bigjob: { t: 'Make signs for a petrol station chain', short: 'Petrol station job', d: '24 forecourt signs for £30,000. The workshop is already full, so metal, hired fitters and overtime cost £26,000 in months 1 and 2. The chain pays in month 5.', w: 'Months 1 and 2' },
        deposit: { t: 'Ask for 30% with every order', short: 'Deposits', d: 'Every customer pays 30% up front: about £13,200 a month, enough to buy the vinyl for their signs. Most sign makers ask for half.', w: 'Now', term: ['deposit', 'Why take deposits?'] },
        fitter: { t: 'Let one of three fitters go', short: 'Fewer fitters', d: '£4,500 of redundancy pay now, saving £2,900 a month from month 2. About one job in seven won’t get done.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' }
      },
      clash: { 'chase|factor': 'a factor does the chasing for you', 'legal|factor': 'the factor decides how to chase the bills it has bought' },
      cb: [{
        text: 'Folio Films has stopped giving credit. It wants last month’s vinyl and this month’s paid for now.', status: 'Month 3: no more credit', past: 'Folio Films stopped giving credit in month 3.',
        line(h, past) {
          if (h('stretch')) return past ? 'You were a month behind already, so £25,000 more than usual went out in one go.' : 'You’re a month behind already, so £25,000 more than usual goes out this month.';
          if (h('deposit')) return past ? 'That took £12,500 more than usual out in one go, but from then on, deposits paid for the vinyl.' : 'That’s £12,500 more than usual this month, but from now on, your deposits pay for the vinyl.';
          return past ? 'That took £12,500 more than usual out in one go.' : 'That’s £12,500 more than usual this month.';
        }
      }],
      marks({ seen }) { return seen ? [{ at: 3, label: 'No more credit' }, { at: 4, label: 'Tax bill', dim: true }] : [{ at: 4, label: 'Tax bill' }]; },
      verdict(id, r, has) {
        const ok = r.survived, x = model(has);
        switch (id) {
          case 'chase':
            if (!ok) return ['good', 'Right idea', 'Ringing late payers got the money moving, but your other move left too little cash.'];
            return ['good', has('deposit') ? 'Fixed it' : 'The key move', `Most late payers just needed asking. They went from taking 75 days to ${days(x)}, and by month 6 they owed ${near(x.owed)}, not the ${near(idle.owed)} they’d have owed if nobody rang. All for £650 a month.`];
          case 'deposit':
            if (!ok) return ['good', 'Right idea', 'Deposits brought in 30% of every job up front, but your other move left too little cash.'];
            if (has('chase')) return ['good', 'Smart extra', 'Customers paid 30% before you cut any vinyl, and hardly anyone minded. When Folio Films stopped giving credit, their deposits covered it.'];
            return ['good', 'Half the fix', `Deposits brought in 30% of every job up front, enough to pay for its vinyl. ${has('factor') ? 'But the factor was already doing that, and its 3% took most of the profit.' : 'But the other 70% still came in late, because nobody was asking for it.'}`];
          case 'factor': return ['meh', 'Worked, at a price', 'The factor paid most of each bill straight away, so the cash trouble was over in month 1. But 3% of every bill is about £1,300 a month, and Sparrowgate only makes £2,000.'];
          case 'legal': return ['bad', ok ? 'Too heavy-handed' : 'Made it worse', 'The letters got old bills paid. But most late payers were good customers who’d never been politely asked, and one in ten took their next sign elsewhere.'];
          case 'stretch': return ok ? ['meh', 'Only a delay', 'Paying later kept £12,500 in the bank for two months. Then Folio Films wanted everything at once, and you owed it twice as much.'] : ['bad', 'Backfired', 'Paying later kept £12,500 in the bank for two months. Then Folio Films wanted everything at once, and you owed it twice as much. You did to it what your customers do to you.'];
          case 'prices': return ['meh', ok ? 'Hardly mattered' : 'Not enough', 'About 6% of customers went elsewhere (PED −1.2), so dearer signs added less than £200 a month. And customers paid that late too.'];
          case 'bigjob': return ok ? ['meh', 'Risky', 'The job earned £4,000 in the end. But you spent £26,000 in months 1 and 2 and waited until month 5 for most of the money: one more customer who pays late.'] : ['bad', 'Made it worse', 'You spent £26,000 in months 1 and 2, and the chain wasn’t due to pay until month 5. Another late payer was the last thing Sparrowgate needed.'];
          case 'fitter': return ['bad', ok ? 'Wrong cut' : 'Made it worse', 'Two fitters couldn’t get through the work, so you lost about £6,200 of jobs a month to save £2,900 of wages. Sparrowgate wasn’t overstaffed. It was unpaid.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, customers took three days longer to pay every month. Then Folio Films wanted its money in month 3, the tax bill landed in month 4, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: Folio Films stopped giving credit in month 3. Kirsty’s note was the warning. A supplier whose own customers don’t pay can’t afford to wait for you. Plans that leaned on its patience paid for it.',
      lesson: ['Chase what you’re owed', ['A sale isn’t finished until the money arrives. Sparrowgate made a profit on every sign, but it let its customers borrow £110,000 from it for free. That’s what {{creditcontrol|credit control}} is for: clear terms, and someone whose job it is to ring when a bill is late.', 'A {{deposit|deposit}} stops the next gap before it opens, because customers pay for their own materials. {{factoring|Factoring}} brings the money in fast too, but it takes a slice of every bill, and on thin profits that can be most of what you make.']],
      best: ideal => `Put someone in charge of chasing late payers, and ask for 30% with every order. The first brings in the £110,000 you’re already owed. The second stops it building up again, and pays for the vinyl when Folio Films stops giving credit. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'chasing late payers and taking deposits',
      words: ['receivables', 'creditcontrol', 'deposit', 'tradecredit', 'factoring', 'ped', 'cashflow'],
      terms: {
        deposit: ['Deposit', 'Part of the price, paid before the work starts. It covers the materials, and shows the customer is serious.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.2, a 5% price rise loses about 6% of jobs, so sales fall slightly. Demand is price elastic.']
      },
      profitTail: (r, E) => ` Doing nothing would have made ${gbp(E.FLOOR)}.`,
      everyone: 'staff, customers and suppliers'
    };
  })();

  /* ================= Tuesday ================= */
  const tue = {
    day: 'Tuesday', dd: 'Tue', num: 50, level: 'Steady', pips: 2, wk: '', mins: 5,
    company: 'Ringlet Doughnuts', name: 'Ringlet', art: 'doughnut', chart: { lo: -40000, hi: 20000 },
    pills: ['Doughnut shops', '14 staff', 'Trading 6 years', 'Second shop'],
    hook: 'It opened a second shop round the corner, and its sales barely moved. Where are the new customers?',
    lede: 'Ringlet makes doughnuts by hand, from salted caramel to rhubarb and custard. Its shop on Castle Street always had a queue, so last autumn it opened another on Station Road, 300 metres away.',
    feature: { h: 'Two shops, one queue', p: 'Castle Street used to sell £38,000 a month on its own. Now it sells £25,000, and Station Road sells £19,000. Together that’s only £6,000 more than before, and Station Road costs £13,000 a month to run.',
      rows: [['Before', 'Castle Street on its own', '£38,000', 'in'], ['Now', 'Castle Street', '£25,000', 'in'], ['Now', 'Station Road', '£19,000', 'in']] },
    numbers: [['Cash in the bank', '£4,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Ingredients and boxes', '30p in every £1', 'So 70p is left to pay the other bills'], ['Running Castle Street', '£22,000 a month'], ['Running Station Road', '£13,000 a month', 'Wages £8,500, rent and bills £4,500'], ['Station Road’s lease', 'Two years left', 'Or pay three months’ rent, £10,500, to leave']],
    fcNote: 'Month-end bank balance if nothing changes: Ringlet loses £4,200 a month. On this forecast, it goes past its limit in month 6.',
    notes: [['There’s a sign up in the old bank opposite us on Castle Street: “Coming soon: Cuppola Coffee”. They do doughnuts too.', 'Mina, shop manager']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Ringlet goes into {{administration|administration}}.',
    job: 'Keep Ringlet going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£4,000'], ['Overdraft limit', '−£20,000'], ['Castle Street', '£25,000 a month, was £38,000'], ['Station Road', '£19,000 a month'], ['Ingredients', '30p in every £1'], ['Running both shops', '£35,000 a month'], ['Loss', '£4,200 a month'], ['Cuppola Coffee', 'Opening opposite Castle Street']],
    diag: {
      cannibal: ['Its second shop takes the first one’s customers', 'Cannibalisation', 'good', 'Spot on', 'Of Station Road’s £19,000, about £13,000 comes from people who used to walk to Castle Street. That’s {{cannibal|cannibalisation}}: £6,000 of new sales, for a shop that costs £13,000 a month.'],
      fad: ['People have had enough of fancy doughnuts by now', 'A fading trend', 'bad', 'Not this', 'Ringlet sells more doughnuts than ever: £44,000 a month, up from £38,000. People still want them.'],
      rent: ['Station Road costs too much to run every month', 'High costs', 'meh', 'Half right', 'It does cost £13,000 a month. But if all of its £19,000 of sales were new, it would pay its way. The trouble is whose customers they are.'],
      cheap: ['Its doughnuts are too cheap to make any money', 'Low prices', 'bad', 'Not this', '70p in every £1 is left after ingredients. At these prices, Castle Street made about £4,600 a month on its own.']
    },
    judge: { cannibal: 'You named the real problem: the second shop takes the first one’s customers.', rent: 'Half right. Station Road is expensive, but the real problem is that it brings in so few new customers.', fad: 'The real problem was the second shop, not doughnuts.', cheap: 'The real problem was the second shop, not prices.' },
    moves: {
      ads: { t: 'Advertise both shops', short: 'Advertising', d: 'Posters, leaflets and local radio for £2,500 a month, to bring in about £3,500 a month of extra sales.', w: 'Every month' },
      close: { t: 'Close Station Road', short: 'Close Station Road', d: '£10,500 to end the lease and £4,000 of redundancy pay now. Most of its customers would walk back to Castle Street.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'Station Road’s staff' },
      coffee: { t: 'Open a coffee bar in Castle Street', short: 'Coffee bar', d: 'A coffee machine, tables and chairs for £9,000 now. It should sell about £4,500 of coffee a month from month 2.', w: 'Now' },
      preorder: { t: 'Take orders for party boxes', short: 'Party boxes', d: 'Birthday and office boxes, £36 a dozen, ordered online the day before. £1,500 to set up, then up to £5,500 a month as word gets round.', w: 'From month 1' },
      move: { t: 'Move Station Road to a retail park', short: 'Move the shop', d: 'Four miles away, where nobody knows Ringlet yet. £26,000 to fit out over months 1 and 2, opening in month 3.', w: 'Month 3' },
      bakehouse: { t: 'Turn Station Road into a bakehouse', short: 'Bakehouse', d: 'Shut its counter in month 2 and use its fryers to supply cafés, offices and petrol stations: 16,000 doughnuts a month by month 4, at £1.10 each. £5,000 now for trays, labels and a used van.', w: 'From month 2', term: ['wholesale', 'What’s wholesale?'] },
      prices: { t: 'Put doughnuts up to £3.60', short: 'Dearer doughnuts', d: 'From £3.20, in both shops. That’s 12.5% more for each one you sell.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
      hours: { t: 'Shut Station Road early in the week', short: 'Shorter week', d: 'Open Thursday to Sunday only. It saves £3,400 a month in wages, and some customers will use Castle Street instead.', w: 'Now', who: 'Station Road’s staff' }
    },
    clash: { 'close|move': 'you can close the shop or move it, not both', 'close|bakehouse': 'you can’t bake in a shop you’ve closed', 'move|bakehouse': 'the fryers can’t be in two places', 'close|hours': 'a closed shop doesn’t need opening hours', 'bakehouse|hours': 'the bakehouse shuts the counter all week' },
    cb: [{
      text: 'Cuppola Coffee has opened opposite Castle Street, with doughnuts at £1.50.', status: 'Month 3: a rival opens opposite', past: 'Cuppola Coffee opened opposite Castle Street in month 3.',
      line(h, past) {
        const out = [past ? 'Castle Street lost about £4,000 of sales a month.' : 'Castle Street loses about £4,000 of sales a month.'];
        if (h('coffee')) out.push(past ? 'Most of your coffee customers went there too.' : 'Most of your coffee customers are going there too.');
        if (h('bakehouse')) out.push(past ? 'But your bakehouse customers never walk down Castle Street, so their orders kept coming.' : 'But your bakehouse customers never walk down Castle Street, so their orders are safe.');
        return out.join(' ');
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (seen) out.push({ at: 3, label: 'Cuppola opens' });
      if (has('bakehouse')) out.push({ at: 2, label: 'Bakehouse starts', dim: true });
      else if (has('move') && !seen) out.push({ at: 3, label: 'New shop opens' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived, P = C.tue7.calc;
      switch (id) {
        case 'bakehouse':
          if (!ok) return ['good', 'Right idea', 'Selling to new customers was the answer, but your other move left too little cash.'];
          return ['good', has('preorder') ? 'Fixed it' : 'The key move', `Shutting the counter sent most of Station Road’s customers back to Castle Street, and its fryers found new ones: cafés, offices and petrol stations. By month 4 they brought in ${gbp(P.dz[4] * (P.dPrice - P.dCost))} a month after ingredients.${has('coffee') ? ' The coffee bar was the part Cuppola could copy.' : ''}`];
        case 'preorder':
          if (has('bakehouse') && ok) return ['good', 'Smart extra', 'Party boxes are big orders from people who’d never have joined the queue, and you know how many to make. Cuppola couldn’t touch them.'];
          return ok ? ['good', 'Helped', `Party boxes brought in new customers instead of moving old ones around, and by month 3 they earned £3,850 a month after ingredients. ${has('close') || has('hours') ? 'Together with a cheaper Station Road, that was enough.' : 'But two shops were still splitting one queue.'}`]
            : ['good', 'Not enough', 'Party boxes brought in new customers, but your other move cost far more than they earned.'];
        case 'close': return ok ? ['meh', 'Stopped the loss', 'Most customers walked back to Castle Street and the £4,200 monthly loss was over. But it cost £14,500 and people’s jobs, and Ringlet walked away from fryers it could have used.'] : ['bad', 'Too much at once', 'Closing the shop cost £14,500 in month 1. Spending on something else in the same month took you past the limit.'];
        case 'move': return ['bad', 'Right idea, too dear', ok ? `A shop four miles away did find new customers. But fitting it out cost £26,000, and without your stake it would have sunk Ringlet in month ${r.ownBreach}, before it sold a single doughnut.` : `A shop four miles away would have found new customers. But £26,000 to fit it out took the balance past the limit in month ${r.breach}, before it sold a single doughnut.`];
        case 'ads': return ['meh', ok ? 'Didn’t pay' : 'Not enough', 'The adverts brought in £3,500 of sales a month. After ingredients that’s £2,450, a little less than the £2,500 they cost.'];
        case 'coffee': return ['bad', ok ? 'Easy to copy' : 'Backfired', 'The coffee bar did well for a month. Then a chain that only does coffee opened across the road, and most of your coffee customers went with it. You never earned the £9,000 back.'];
        case 'prices': return ['bad', 'Made it worse', 'Doughnuts are a treat people can skip (PED −1.4). A 12.5% price rise lost about 17% of sales, so there was less money left every month, not more.'];
        case 'hours': return ok ? ['meh', 'Trimmed the loss', 'Shutting early in the week saved £3,400 of wages for about £1,800 of lost profit. A sensible trim, but the two shops still shared the same customers from Thursday to Sunday.'] : ['meh', 'Not enough', 'Shutting early in the week saved about £1,600 a month after the sales you lost. That’s less than half of what Ringlet was losing, even before Cuppola opened.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, two shops kept splitting one queue. When Cuppola opened opposite, Castle Street lost customers for a second time, and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Cuppola Coffee opened opposite Castle Street in month 3. Mina’s note was the warning. Everything that depended on people walking down that one street got weaker. New customers in new places were safe.',
    lesson: ['Growth has to bring new customers', ['Station Road looked like growth, but £13,000 of its £19,000 came out of Castle Street’s till. That’s {{cannibal|cannibalisation}}, and it’s why chains think so hard about how close to open their shops.', 'The fryers weren’t the mistake. The place was. Used to supply cafés and offices, the same kitchen reached people Castle Street never could. When you grow, count only the sales you wouldn’t have had anyway.']],
    best: ideal => `Turn Station Road into a bakehouse, and take orders for party boxes. Station Road’s shoppers go back to Castle Street, while its fryers work for customers who’d never have joined the queue. When Cuppola opens, those orders don’t even notice. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the bakehouse and party boxes',
    words: ['cannibal', 'wholesale', 'contribution', 'competition', 'ped', 'redundancy'],
    terms: {
      cannibal: ['Cannibalisation', 'When a business’s new product or shop takes sales from its own old one, instead of from rivals. Total sales hardly grow, but costs do.'],
      wholesale: ['Wholesale', 'Selling in bulk to other businesses, which sell it on. Each item earns less than it would in your own shop, but they do the selling.'],
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.4, a 12.5% price rise loses about 17% of sales, so revenue falls. Demand is price elastic.']
    },
    profitTail: lostTail,
    everyone: 'staff, customers and suppliers'
  };

  /* ================= Wednesday ================= */
  const wed = (() => {
    const P = C.wed7.calc, pc = has => Math.round((P.ret + (has('cheaper') ? P.cheapRet : 0)) * (has('guide') ? P.guideRet : 1) * (has('fee') ? P.feeRet : 1) * 100);
    return {
      day: 'Wednesday', dd: 'Wed', num: 51, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Marigold Lane', name: 'Marigold Lane', art: 'dress', chart: { lo: -30000, hi: 20000 },
      pills: ['Online fashion', '4 staff', 'Trading 5 years', '1,000 orders a month'],
      hook: 'A thousand dresses go out every month, and 420 come straight back. Can you make more of them stay sold?',
      lede: 'Marigold Lane sells colourful dresses online. Orders are strong, reviews are kind, and the packing table never stops. The trouble is that it packs in both directions.',
      feature: { h: 'There and back again', p: 'Most shoppers order two sizes and keep one, or none. Every dress that comes back costs £5.80 for the free label, checking and steaming, and about one in seven can’t be sold again.',
        rows: [['Each month', '1,000 dresses ordered', '£48,000', 'in'], ['A month later', 'Refunds for 420 of them', '−£20,160'], ['Each month', 'Labels, checking and steaming', '−£2,436']] },
      numbers: [['Cash in the bank', '£5,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['A dress', '£48 after VAT', 'Costs £18 to buy in and £3.40 to post'], ['Sent back', '42%', 'Similar shops: about 30%'], ['Wages, website, adverts, rent', '£13,500 a month'], ['Loss', '£3,070 a month']],
      fcNote: 'Month-end bank balance if nothing changes. On this forecast, Marigold Lane stays inside its limit, but by month 6 there’s only about £1,600 to spare.',
      notes: [['Posy Bell has ordered eleven of our dresses. She films those try-on videos, and she sends everything back at the end.', 'Ivy, packing']],
      rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Marigold Lane goes into {{administration|administration}}.',
      job: 'Keep Marigold Lane going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£5,000'], ['Overdraft limit', '−£15,000'], ['Orders', '1,000 a month at £48'], ['Sent back', '42%'], ['Cost of a return', '£5.80'], ['A dress', 'Costs £18, plus £3.40 to post'], ['Other costs', '£13,500 a month'], ['Loss', '£3,070 a month']],
      diag: {
        dear: ['Its dresses cost too much to buy in for the price', 'Costly dresses', 'bad', 'Not this', 'A dress costs £18 and sells for £48, a healthy margin. It’s the ones that come back that eat it.'],
        post: ['It spends far too much on posting parcels around', 'Postage', 'meh', 'Half right', 'Post and returns cost nearly £6,000 a month. But that’s a symptom: 42 parcels in every 100 make the trip twice.'],
        ads: ['Not enough shoppers are finding its website', 'Too few orders', 'bad', 'Not this', 'It gets 1,000 orders a month. More of them would just mean more parcels coming back.'],
        returns: ['Two in every five dresses come straight back', 'Too many returns', 'good', 'Spot on', 'Marigold Lane sends out 1,000 dresses a month but really sells only 580. Every return costs £5.80, on top of the £3.40 it cost to send, and sometimes the dress as well.']
      },
      judge: { returns: 'You named the real problem: too many dresses come back.', post: 'Half right. Postage is expensive because so many dresses come back.', dear: 'The real problem was returns, not what the dresses cost.', ads: 'The real problem was returns, not too few orders.' },
      moves: {
        nextday: { t: 'Make next-day delivery free', short: 'Free next-day', d: 'It costs £2.20 more for every parcel, and should bring in about 8% more orders.', w: 'Now' },
        fee: { t: 'Charge £2.95 for each return', short: 'Return fee', d: 'Taken off the refund. It covers half of what a return costs, and makes people think before ordering two sizes. Some shoppers won’t like it.', w: 'Now' },
        ads: { t: 'Spend more on online adverts', short: 'More adverts', d: '£3,000 a month more, to bring in about 20% more orders.', w: 'Every month' },
        ban: { t: 'Block the worst returners', short: 'Block returners', d: 'Close the accounts of 60 shoppers who send back almost everything. Between them they place about 90 orders a month.', w: 'Now', who: 'some regular shoppers' },
        guide: { t: 'Show how every dress really fits', short: 'Size guide', d: 'Measure every dress, film it on three body shapes and add notes like “go up a size”. £6,000 now, ready in month 2.', w: 'From month 2' },
        refuse: { t: 'Stop giving refunds', short: 'No refunds', d: 'Exchanges only from now on, so the money stays in the business.', w: 'Now', term: ['cooling', 'Can a shop do that?'], who: 'your customers' },
        credit: { t: 'Offer store credit instead of refunds', short: 'Store credit', d: 'Anyone sending a dress back can have £52.80 to spend on the site instead of £48 back. About three in ten will take it.', w: 'Now' },
        cheaper: { t: 'Switch to a thinner fabric', short: 'Cheaper fabric', d: 'It cuts what each dress costs you from £18 to £14.', w: 'Now' }
      },
      clash: { 'fee|refuse': 'you can’t charge for returns you won’t take', 'refuse|credit': 'store credit is for dresses you take back' },
      cb: [{
        text: 'Posy Bell’s try-on video has had two million views, and her followers are ordering your dresses by the armful.', status: 'Month 3: a video goes viral', past: 'Posy Bell’s video went viral in month 3.',
        line(h, past) {
          if (h('fee')) return past ? 'With £2.95 to pay on every return, only the keen ones ordered: about 120 more dresses a month, for three months.' : 'With £2.95 to pay on every return, only the keen ones are ordering: about 120 more dresses a month, for three months.';
          return past ? 'About 500 more dresses a month went out for three months. Then 85 in every 100 came back, with the refunds a month behind the orders.' : 'About 500 more dresses a month are going out. The money looks lovely, until you remember what Posy does at the end.';
        }
      }],
      marks({ seen, has }) {
        const out = [];
        if (seen) out.push({ at: 3, label: 'Video goes viral' });
        if (has('guide')) out.push({ at: 2, label: 'Size guide ready', dim: !!seen });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived;
        switch (id) {
          case 'guide':
            if (!ok) return r.breach < 3 ? ['good', 'Right idea', 'Better sizing would have cut returns, but your other move sank you before it could.'] : ['good', 'Right idea', `Honest sizing cut returns from 42% to ${pc(has)}%, so more of each order stayed sold. But returns were still free, and Posy’s followers sent back 85 dresses in every 100.`];
            return ['good', has('fee') ? 'Fixed it' : 'The key move', `Most dresses came back because they didn’t fit. Real measurements and films on real people cut returns from 42% to ${pc(has)}%.${has('fee') ? '' : r.saved ? ' But free returns were still there for Posy’s followers, and only your stake kept the balance above the limit.' : ` But free returns were still there for Posy’s followers, and it got close: ${room(r)} from the limit.`}`];
          case 'fee':
            if (has('guide')) return ['good', 'Smart extra', 'Paying £2.95 to send a dress back stopped people ordering two sizes just in case. It also put off Posy’s followers, who sent about 120 more orders a month instead of 500.'];
            return ['good', 'Half the fix', `The fee stopped people ordering armfuls to send back, Posy’s followers included. But it put off about one shopper in ten, and ${pc(has)}% of dresses still came back, because choosing a size was as hard as ever.`];
          case 'nextday': return ['bad', ok ? 'Faster, not better' : 'Made it worse', 'Faster parcels brought in 8% more orders, but cost £2.20 more on every single one, and didn’t help anyone choose the right size.'];
          case 'ads': return ['bad', ok ? 'Didn’t pay' : 'Made it worse', has('guide') || has('fee') ? 'With fewer returns each new order earned more, but still not quite enough to pay for the adverts.' : 'Each new order earned only about £10 once returns were paid for, so £3,000 of adverts a month brought in about £2,000.'];
          case 'ban': return has('fee') ? ['meh', 'Hardly needed', 'Once returns cost £2.95, the worst returners had mostly stopped anyway. Blocking them saved a little, and annoyed a few people with good reasons.'] : ['meh', ok ? 'Helped a little' : 'Not enough', 'Blocking 60 shoppers saved about £900 a month, though a few had good reasons and complained. But you can’t block people you’ve never met: Posy’s followers were all new.'];
          case 'refuse': return ['bad', 'Against the law', 'People who buy online have a legal right to change their minds and get their money back. The refunds had to be paid anyway, along with card disputes, and a quarter of orders disappeared as word got round.'];
          case 'credit': return ok ? ['meh', 'Bought time', 'Three in ten took the credit, which kept about £6,000 in the bank for a month. Then they came back and spent it, so the next orders brought in less cash.'] : ['meh', 'Only a delay', 'Three in ten took the credit, which kept about £6,000 in the bank for a month. Then they spent it, and the dresses were still coming back.'];
          case 'cheaper': return ['bad', ok ? 'Cost more than it saved' : 'Made it worse', 'Shoppers could feel the difference. More dresses came back, more came back ruined, and worse reviews lost about one order in twelve. That cost more than the £4 a dress it saved.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, two in five dresses kept coming back. Then Posy’s followers ordered 1,500 more and returned most of them, and the refunds took the balance past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: Posy’s video went viral in month 3. It looked like good news, and the balance even went up. Then the parcels came home. Ivy’s note was the warning: a customer who orders eleven and keeps none costs you money, and so do two million people like her.',
      lesson: ['It isn’t sold until they keep it', ['Marigold Lane took £48,000 of orders a month, but its {{netsales|net sales}} were only £27,840. It paid to post, unpack, steam and refund the rest. Orders are easy to count. What stays sold is what pays the wages.', 'Fix the reason first: people send clothes back because they don’t fit, so show them how they fit. Then share the cost with a small fee, so ordering three sizes isn’t free. Refusing refunds was never an option, because the law gives online shoppers {{cooling|time to change their minds}}.']],
      best: ideal => `Show how every dress really fits, and charge £2.95 for each return. The size guide helps people choose right first time, and the fee stops them ordering armfuls. Together they cut returns from 42% to 24%, and Posy’s video brings in careful customers instead of careless ones. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the size guide and the return fee',
      words: ['netsales', 'cooling', 'contribution', 'viral', 'variable', 'cashflow'],
      terms: {
        cooling: ['The right to change your mind', 'In the UK, most things bought online can be sent back for a full refund if you tell the shop within 14 days of getting them. The shop can ask you to pay the return postage, if it said so before you bought.'],
        viral: ['Viral marketing', 'When people share something so fast that millions see it. It’s free publicity, but you don’t get to choose who turns up.']
      },
      profitTail: lostTail,
      everyone: 'staff, shoppers and suppliers'
    };
  })();

  /* ================= Thursday ================= */
  const thu = (() => {
    const strict = h => C.thu7.model({ has: h, cb: every })[3].strict, end = has => C.thu7.model({ has, cb: every })[6], first = has => C.thu7.model({ has, cb: every })[1];
    return {
      day: 'Thursday', dd: 'Thu', num: 52, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Clearpane Windows', name: 'Clearpane', art: 'window', chart: { lo: -50000, hi: 40000 },
      pills: ['Window fitter', '16 staff', 'Trading 16 years', 'A third cancel'],
      hook: 'Its sales reps sign up 45 homes a month. By the end of the fortnight, 15 have changed their minds. Why?',
      lede: 'Clearpane sells and fits double glazing. Its five sales reps visit people at home, and they’re very good at getting signatures. Then the phone starts ringing.',
      feature: { h: 'Signed, then cancelled', p: 'A rep earns 10% of every order, paid the week it’s signed. Customers have 14 days to change their minds, and a third of them do. By then Clearpane has paid the {{commission|commission}} and a survey visit, and sometimes the glass has been cut.',
        rows: [['Each month', 'Homes signed up', '45'], ['Within 14 days', 'Homes that cancel', '15'], ['A month later', 'Jobs fitted and paid for', '30', 'in']] },
      numbers: [['Cash in the bank', '£14,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['An average job', '£3,600', 'Windows and fitting cost £2,200'], ['Commission', '£360 an order', 'Paid on all 45, not just the 30 that stick'], ['Windows made for nobody', '3 jobs a month', '£1,300 of made-to-measure glass and frames each'], ['Rent, vans, office, adverts', '£24,500 a month']],
      fcNote: 'Month-end bank balance if nothing changes. On this forecast, Clearpane stays inside its limit, but it loses £6,650 a month.',
      notes: [['Homelend rang about the customers who borrow from them to pay us. Too many cancel, they said. Their other firms keep it under one in five.', 'Priya, accounts']],
      rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Clearpane goes into {{administration|administration}}.',
      job: 'Keep Clearpane going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£14,000'], ['Overdraft limit', '−£30,000'], ['Signed up', '45 homes a month'], ['Cancelled', '15 of them'], ['A job that sticks', 'Earns £3,600, costs £2,200'], ['Commission', '£360 for every signature'], ['Survey visit', '£90 an order'], ['Loss', '£6,650 a month']],
      diag: {
        demand: ['Homeowners don’t want to buy new windows this year', 'Falling demand', 'bad', 'Not this', 'Clearpane signs up 45 homes a month, more than it can hold on to. People want windows. They don’t want to be rushed.'],
        scheme: ['Its pay scheme rewards signatures that don’t last', 'The wrong incentive', 'good', 'Spot on', 'A rep earns £360 the moment someone signs, even if they cancel next morning. So the reps push people who aren’t sure, and a third back out. You get what you pay for.'],
        cancel: ['Too many customers cancel before their windows are fitted', 'Cancellations', 'meh', 'Half right', 'They do, and it’s expensive. But that’s the symptom. People cancel because they were rushed into signing, and they’re rushed because of how the reps are paid.'],
        fitters: ['Its fitters can’t keep up with all the new orders', 'Slow fitting', 'bad', 'Not this', 'Two crews fit 30 jobs a month, and that’s every order that sticks. They aren’t behind.']
      },
      judge: { scheme: 'You named the real problem: reps are paid for signatures, not customers.', cancel: 'Half right. Customers cancel because the pay scheme makes reps push too hard.', demand: 'The real problem was how the reps are paid, not demand.', fitters: 'The real problem was how the reps are paid, not the fitters.' },
      moves: {
        bigger: { t: 'Raise commission to 15%', short: 'More commission', d: 'Pay the reps £540 for each order instead of £360, to get more signatures.', w: 'Now', term: ['commission', 'What’s commission?'] },
        calls: { t: 'Ring every customer the next day', short: 'Check calls', d: 'Someone from the office goes through each order again with the customer. Nothing is measured or ordered until they’ve said yes twice. £1,000 a month.', w: 'From month 1' },
        discount: { t: 'Offer £500 off if they sign today', short: 'Sign-today deal', d: 'A price that runs out when the rep leaves the house. It should get about seven more signatures a month.', w: 'Now' },
        charge: { t: 'Charge £300 to cancel', short: 'Cancellation charge', d: 'Anyone who changes their mind pays £300 towards what it cost you.', w: 'Now', who: 'your customers' },
        online: { t: 'Let people get a quote online', short: 'Online quotes', d: 'A website where people measure their own windows and see a price, with no rep. £9,000 to build now, ready in month 3.', w: 'Month 3' },
        crew: { t: 'Hire a third fitting crew', short: 'Third crew', d: 'Two more fitters and a van for £5,500 a month, to get jobs fitted before people can change their minds.', w: 'From month 1' },
        salary: { t: 'Pay reps a salary, not commission', short: 'Salary and bonus', d: '£2,300 a month for each rep, plus £120 for every job that’s actually fitted. They’ll probably sign up fewer people.', w: 'From month 1', term: ['incentive', 'What’s an incentive?'] },
        clawback: { t: 'Take commission back if they cancel', short: 'Claw back commission', d: 'A rep who has been paid £360 for an order pays it back if the customer cancels.', w: 'Now', who: 'your sales reps' }
      },
      clash: { 'salary|bigger': 'you pay reps a salary or commission, not both', 'salary|clawback': 'on a salary, there’s no commission to take back', 'bigger|clawback': 'you can’t raise commission and take it back too' },
      cb: [{
        text: 'Homelend, which lends customers the money for new windows, has dropped every firm where more than one in five cancel.', status: 'Month 3: the lender gets strict', past: 'Homelend dropped firms with too many cancellations in month 3.',
        line(h, past) {
          if (!strict(h)) return past ? 'Clearpane’s cancellations were already below that, so it kept its loans.' : 'Clearpane’s cancellations are already below that, so nothing changes.';
          return past ? 'That included Clearpane. About a quarter of its orders needed a Homelend loan, so they were lost.' : 'That includes Clearpane. About a quarter of its orders need a Homelend loan, so they’re gone.';
        }
      }],
      marks({ seen, has }) {
        if (seen) return [{ at: 3, label: strict(has) ? 'Homelend drops you' : 'Homelend gets strict' }];
        return has('online') ? [{ at: 3, label: 'Online quotes' }] : [];
      },
      verdict(id, r, has) {
        const ok = r.survived, x = end(has);
        switch (id) {
          case 'salary':
            if (!ok) return ['good', 'Right idea', 'Reps on a salary stopped pushing people, but your other move cost more than that saved.'];
            return ['good', has('calls') ? 'Fixed it' : 'The key move', `With nothing to gain from a quick signature, the reps stopped pushing. ${x.n < 45 ? `They signed up ${x.n} homes a month instead of 45, but` : `They still signed up ${x.n} homes a month, and`} only ${x.lost} cancelled, so ${x.stick} jobs were fitted instead of 30. Homelend kept lending.`];
          case 'calls':
            if (!ok) return ['meh', 'Not enough', 'A second conversation saved the glass that used to be cut for nobody. But the reps were still pushing people who weren’t sure.'];
            if (has('salary')) return ['good', 'Smart extra', 'A second conversation the next day settled the last few doubts, and no glass was ordered until the customer was certain.'];
            return ['good', 'Half the fix', `No glass was ordered until the customer had said yes twice, so nothing was wasted. But ${has('clawback') ? 'with two reps gone there were fewer people to ring, and Homelend still' : 'the reps still rushed people, too many still cancelled, and Homelend'} dropped you.`];
          case 'bigger': return ['bad', 'Made it worse', `Bigger commission meant harder selling. In month 1 the reps signed up ${first(has).n} homes instead of 45, but ${first(has).lost} of them cancelled, and every signature now cost £540.`];
          case 'discount': return ['bad', 'Made it worse', 'Seven more homes a month signed up. But a price that vanishes when the rep leaves is exactly what people regret next morning, and every job earned £500 less.'];
          case 'charge': return ['bad', 'Backfired', 'Clearpane promises 14 days to change your mind. Its trade body said charging for it broke that promise, so every penny went back in month 4, and the reviews put people off.'];
          case 'online': return ['meh', has('salary') ? 'Good later' : ok ? 'Slow but steady' : 'Too slow', `People who got their own quote hadn’t been pushed, so they hardly ever cancelled: four more jobs a month by month 5. ${has('salary') ? 'But it cost £9,000 up front, and a phone call the next day would have done more, sooner.' : 'But it cost £9,000, and on the doorstep nothing had changed.'}`];
          case 'crew': return ['bad', 'Not needed', 'Two crews were already fitting every order that stuck. A third cost £5,500 a month and spent it waiting.'];
          case 'clawback': return ['meh', ok ? 'Right target, wrong tool' : 'Backfired', 'The reps stopped pushing people who weren’t sure. But two of the five left rather than risk paying money back, so far fewer homes signed up at all.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, the reps kept signing up people who weren’t sure. Homelend dropped Clearpane in month 3, a quarter of its orders went, and the balance passed the limit in month ${r.breach}.`,
      clue: 'So the curveball came: in month 3 Homelend dropped every firm where more than one in five customers cancel. Priya’s note was the warning. A rule like that only hurts the firms that break it, and only plans that changed how the reps were paid got under the line.',
      lesson: ['You get what you pay for', ['Clearpane paid for signatures, so it got signatures. {{commission|Commission}} is a powerful {{incentive|incentive}}: people do more of whatever earns it. Here a rep earned £360 for rushing someone who wasn’t ready, and nothing for a customer who was happy.', 'So pay for what the business really wants: a job that’s fitted and paid for. Fewer people signed, but more of them became customers. The check call catches the doubts that are left, before any glass is ordered.']],
      best: ideal => `Pay the reps a salary with a bonus for each job fitted, and ring every customer the next day. The reps stop chasing signatures that won’t last, and the call settles any doubts before the glass is ordered. Cancellations fall from a third to about one in twenty, so Homelend keeps lending. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'salaries with a bonus, and check calls',
      words: ['commission', 'incentive', 'results', 'cooling', 'contribution', 'morale'],
      terms: {
        commission: ['Commission', 'Pay that’s a share of what someone sells. It gives them a reason to sell more, but it can also make them push customers too hard.'],
        results: ['Payment by results', 'Pay that depends on what someone achieves, like commission, piece rates or a bonus, instead of a fixed salary. It works best when the result you measure is the one you want.'],
        cooling: ['Cooling-off period', 'Time after signing when a customer can change their mind for free. For many things sold at home or online in the UK, it’s 14 days.']
      },
      profitTail: lostTail,
      everyone: 'staff, customers and suppliers'
    };
  })();

  /* ================= Friday ================= */
  const fri = (() => {
    const P = C.fri7.calc, us = (h, m) => num(C.fri7.model({ has: h, cb: every })[m].us);
    return {
      day: 'Friday', dd: 'Fri', num: 53, level: 'Hard', pips: 4, wk: '', mins: 6,
      company: 'Glenbrora Shortbread', name: 'Glenbrora', art: 'shortbread', chart: { lo: -40000, hi: 20000 },
      pills: ['Biscuit maker', '16 staff', 'Trading 40 years', 'Big in America'],
      hook: 'America has put a 20% tax on imported biscuits, and nearly half of Glenbrora’s go there. What now?',
      lede: 'Glenbrora bakes all-butter shortbread in a village in the Highlands. Shops all over Scotland sell it, and nearly half of its tins go to the United States. This month the US put a 20% tax on imported biscuits.',
      feature: { h: 'A tin goes to America', p: 'Glenbrora sells each tin to a US importer for £6.00. The new {{tariff|tariff}} adds £1.20, so it costs more in the shops, and Americans have plenty of other biscuits to choose from. Orders have dropped from 9,000 tins a month to 5,400.',
        rows: [['Before', '9,000 tins, earning £2.20 each', '+£19,800', 'in'], ['Now', '5,400 tins, earning £2.20 each', '+£11,880', 'in'], ['Each month', 'Gone', '−£7,920']] },
      numbers: [['Cash in the bank', '£8,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['A tin for the US', '£6.00', 'Costs £3.80 to bake, pack and ship'], ['US shoppers’ {{ped|price elasticity}}', '−2', 'A price 10% higher loses 20% of sales'], ['UK shops and visitor centre', '+£26,000 a month', 'After ingredients and packing'], ['Wages, ovens, rent and bills', '£42,000 a month']],
      fcNote: 'Month-end bank balance if US orders stay at 5,400 tins. On this forecast, Glenbrora stays inside its limit, but it loses £4,120 a month.',
      notes: [['The bank says the pound could climb against the dollar soon. Good news for my holiday in Florida!', 'Morag, bakery manager']],
      rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Glenbrora goes into {{administration|administration}}.',
      job: 'Keep Glenbrora going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£8,000'], ['Overdraft limit', '−£25,000'], ['US orders', '5,400 tins a month, was 9,000'], ['A US tin', 'Sells for £6.00, costs £3.80'], ['US tax on biscuits', '20%, new this month'], ['US price elasticity', '−2'], ['UK sales', '+£26,000 a month'], ['Fixed costs', '£42,000 a month']],
      diag: {
        taste: ['Americans have lost their taste for Scottish shortbread', 'Falling demand', 'bad', 'Not this', 'Orders were steady until the tax arrived. Americans still like it. They just like it less at 20% more.'],
        costs: ['Butter, tins and ovens cost it too much to bake with', 'High costs', 'bad', 'Not this', 'A tin still costs £3.80 and sells for £6.00, the same as last year. Nothing has changed in the bakery.'],
        oneland: ['It sells nearly half its biscuits to one country', 'One big market', 'meh', 'Half right', 'That’s why the tax hurts so much. But Glenbrora sold to America for years without any trouble. What changed is the tax.'],
        tariff: ['A new US tax makes its biscuits dearer there', 'The US tariff', 'good', 'Spot on', 'The tariff adds £1.20 to every £6.00 tin. With a price elasticity of −2, that loses 40% of US orders: 3,600 tins a month, and £7,920 of profit.']
      },
      judge: { tariff: 'You named the real problem: a new tax makes its biscuits dearer in the US.', oneland: 'Half right. Relying on one country made it worse, but the new tax was the real problem.', taste: 'The real problem was the new tax, not taste.', costs: 'The real problem was the new tax, not costs.' },
      moves: {
        cheaper: { t: 'Swap the butter for margarine', short: 'Cheaper recipe', d: 'It saves 50p on every tin, at home and in the US, from month 2. The tins will have to stop saying “all butter”.', w: 'From month 2' },
        absorb: { t: 'Cut the US price by 15%', short: 'Cut the US price', d: 'Charge the importer £5.10 a tin instead of £6.00, so the price in American shops hardly changes.', w: 'Now' },
        cutshift: { t: 'Cut the evening shift', short: 'Cut a shift', d: 'The ovens are quieter now. £10,000 of redundancy pay, then £5,000 a month saved from month 2.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' },
        fresh: { t: 'Sell to Canada and Japan', short: 'New countries', d: 'Neither has a new tax on biscuits. £7,000 now for trade fairs and new labels. Orders build from 1,000 tins in month 3 to 3,500 by month 6.', w: 'From month 3', term: ['exporting', 'What’s exporting?'] },
        fixrate: { t: 'Fix the exchange rate for six months', short: 'Fix the exchange rate', d: 'For £600 a month, the bank holds today’s rate on half of what you sell to the US, so the price of those tins can’t jump.', w: 'Now', term: ['forward', 'How do you fix a rate?'] },
        usbakery: { t: 'Let an American bakery make it', short: 'US bakery', d: 'Baked in Ohio to your recipe, there’s no tax to pay. £12,000 to set up. From month 3 it replaces your US tins and pays you 90p on each of about 6,000 a month.', w: 'Month 3', term: ['licensing', 'What’s licensing?'] },
        gift: { t: 'Make a luxury gift tin for the US', short: 'Luxury gift tin', d: 'A tartan keepsake tin at £12, sold in gift shops instead of supermarkets. £9,000 now for the design and first tins. Sales build from 1,000 in month 3 to 2,200 by month 6.', w: 'From month 3', term: ['inelastic', 'Why would that work?'] },
        ads: { t: 'Advertise in US food magazines', short: 'US adverts', d: '£6,000 now, to win back some of the shoppers who’ve stopped buying.', w: 'Now' }
      },
      clash: { 'usbakery|absorb': 'once it’s baked in Ohio, you don’t set the US price', 'cutshift|fresh': 'the extra tins need the evening shift', 'cheaper|gift': 'nobody gives a luxury tin of margarine biscuits' },
      cb: [{
        text: 'The pound has jumped 10% against the dollar. Everything Britain sells to America now costs Americans about 10% more.', status: 'Month 3: the pound jumps', past: 'The pound jumped 10% against the dollar in month 3.',
        line(h, past) {
          const out = [];
          if (h('usbakery')) out.push(past ? 'The tins baked in Ohio were already priced in dollars, so nothing changed for them.' : 'The tins baked in Ohio are already priced in dollars, so nothing changes for them.');
          else out.push(past ? `US orders fell from ${us(h, 2)} tins a month to ${us(h, 3)}${h('fixrate') ? ', and it would have been worse if you hadn’t fixed the rate on half of them' : ''}.` : `US orders fall from ${us(h, 2)} tins a month to ${us(h, 3)}${h('fixrate') ? ', and it would be worse if you hadn’t fixed the rate on half of them' : ''}.`);
          if (h('gift')) out.push(past ? `${h('usbakery') ? 'The' : 'But the'} gift tins hardly noticed, because people buying a present care less about the price.` : `${h('usbakery') ? 'The' : 'But the'} gift tins hardly notice, because people buying a present care less about the price.`);
          return out.join(' ');
        }
      }],
      marks({ seen, has }) {
        if (seen) return [{ at: 3, label: 'The pound jumps' }];
        return has('gift') || has('fresh') ? [{ at: 3, label: 'New sales start' }] : has('usbakery') ? [{ at: 3, label: 'Baked in Ohio' }] : [];
      },
      verdict(id, r, has) {
        const ok = r.survived;
        switch (id) {
          case 'gift':
            if (!ok) return ['good', 'Right idea', 'A tin people buy as a present was the answer in America, but your other move cost too much.'];
            return ['good', has('fresh') ? 'Fixed it' : 'The key move', `Nobody chooses a present because it’s cheap, so the tax and the strong pound hardly touched it. Each gift tin earned £6.20, nearly three times as much as an ordinary one.${has('fresh') ? '' : ' It carried Glenbrora, but everything still rode on one country.'}`];
          case 'fresh':
            if (ok && has('gift')) return ['good', 'Smart extra', 'By month 6 Canada and Japan were taking 3,500 tins a month, and nothing America does to its taxes can touch them.'];
            return ['good', ok ? 'Half the fix' : 'Not enough', 'New countries were a good way to replace American orders. But they took months to build up, while US orders were falling every time the price went up.'];
          case 'absorb': return ['meh', ok ? 'Paid their tax for them' : 'Not enough', 'The lower price kept more tins moving, but each one earned £1.30 instead of £2.20. In the end, you paid most of America’s tax out of your own profit.'];
          case 'cheaper': return ['bad', 'Lost what made it special', '“All butter” was the reason to pay more for Glenbrora. Without it a quarter of its sales went, at home as well as in America, and saving 50p a tin didn’t make up for that.'];
          case 'cutshift': return ok ? ['meh', 'Shrank to fit', 'It saved £15,000 after redundancy pay. But people lost their jobs, and it did nothing to win back a single sale.'] : ['meh', 'Not enough', 'It saved £5,000 a month, once you’d paid £10,000 of redundancy. People lost their jobs, and it didn’t win back a single sale.'];
          case 'fixrate': return has('usbakery') ? ['meh', 'Paid for nothing', 'You paid £600 a month to protect US sales that moved to Ohio in month 3, where the pound didn’t matter.'] : ['meh', ok ? 'Half a shield' : 'Not enough', 'Fixing the rate on half of your US sales softened the blow when the pound jumped. But it did nothing about the 20% tax, which was the bigger problem.'];
          case 'usbakery': return ['bad', 'Lost what made it special', 'No tax to pay, but “Made in Ohio” isn’t why people buy Scottish shortbread. At 90p a tin you earned £5,400 a month, less than your own tins were still bringing in.'];
          case 'ads': return ['meh', ok ? 'Barely paid' : 'Not enough', has('usbakery') ? 'You spent £6,000 advertising your own tins, then stopped selling them in month 3.' : `The adverts won back a few shoppers, but ${has('absorb') ? 'each tin earned only £1.30' : 'the tins still cost a fifth more than last year'}. The £6,000 only just came back.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, US orders fell to 5,400 tins a month, then to 3,240 when the pound jumped in month 3. The balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the pound jumped 10% in month 3. Morag’s note was the warning. A strong pound is lovely if you’re going to Florida, but it makes everything Britain sells there dearer. For American shoppers, it was like a second tax.',
      lesson: ['When a border gets dearer, change what you sell or where', ['A {{tariff|tariff}} is a tax on things coming into a country. A strong pound isn’t a tax, but it feels the same to an {{exporting|exporter}}: the price goes up abroad, and you don’t earn a penny more at home. People who buy on price walk away.', 'So sell something people don’t buy on price, like a present, where demand is {{inelastic|inelastic}}. And sell to more than one country, so no single government can take away half your orders. Cutting your price keeps the tins moving, but it means paying another country’s tax yourself.']],
      best: ideal => `Make a luxury gift tin for the US, and start selling to Canada and Japan. People buying presents hardly mind the tax, and the new countries don’t have one. Both take until month 3 to get going, so it’s tight at first, but the balance never goes below ${gbp(ideal.lowOwn)}, and by month 6 Glenbrora earns more than it did before the tax.`,
      bestName: 'the gift tin and new countries',
      words: ['tariff', 'exporting', 'ped', 'inelastic', 'exchange', 'forward', 'licensing'],
      terms: {
        tariff: ['Tariff', 'A tax on goods coming into a country. The importer pays it, so the price in the shops goes up and buyers look for something local instead.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −2, a 20% price rise loses 40% of sales. Demand is very price elastic.'],
        inelastic: ['Price inelastic demand', 'When people keep buying even if the price goes up, because it’s special, needed or a treat for someone else. The price elasticity is between 0 and −1.'],
        exchange: ['Exchange rate', 'What one currency is worth in another. When the pound is strong, British goods cost more abroad, and foreign goods cost less in Britain.'],
        forward: ['Forward contract', 'A deal with a bank to swap currencies later at a rate fixed today. It protects you if the rate moves against you.'],
        licensing: ['Licensing', 'Letting another business make or sell your product, in return for a small payment on each one. It’s cheap to do, but you give up control and most of the profit.']
      },
      profitTail: lostTail,
      everyone: 'staff, customers and suppliers'
    };
  })();

  /* ================= Saturday ================= */
  const sat = (() => {
    const P = C.sat7.calc;
    return {
      day: 'Saturday', dd: 'Sat', num: 54, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
      company: 'Saltwood Grill', name: 'Saltwood', art: 'grill', chart: { lo: -40000, hi: 60000 },
      pills: ['Harbour restaurant', '24 staff', 'Trading 9 years', 'Always busy'],
      hook: 'The tables are full, and £14,500 is left over every month. So why can’t it pay its VAT bill?',
      lede: 'Saltwood Grill serves fish and steak on the harbour front. It takes £90,000 a month, and once the bills are paid there always seems to be plenty left. The owners have just spent some of it on a new terrace.',
      feature: { h: 'The spare £14,500', p: 'Every price on the menu includes {{vat|VAT}}. Saltwood collects it from diners, keeps it in the same account as everything else, and pays it to {{hmrc|HMRC}} every three months. This time, the money for the bill isn’t there.',
        rows: [['Each month', 'Takings, less food, wages, rent and bills', '+£14,500', 'in'], ['Each month', 'VAT building up for HMRC', '−£12,500'], ['Each month', 'Dividends to the two owners', '−£6,000']] },
      numbers: [['Cash in the bank', '£14,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['VAT bill, due now', '£37,500', 'For the last three months'], ['Next VAT bill', '£37,500 in month 4'], ['What Saltwood really makes', '£2,000 a month', 'Before the owners take anything'], ['Diners’ {{ped|price elasticity}}', '−1.1']],
      fcNote: 'Month-end bank balance if nothing changes. The VAT bills land in months 1 and 4, and the second takes Saltwood past its limit.',
      notes: [['Can someone look at last year’s VAT returns? I think we claimed back the VAT on the owners’ car, and I’m not sure we were allowed to.', 'Yusuf, bookkeeper']],
      rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Saltwood goes into {{administration|administration}}.',
      job: 'Keep Saltwood going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£14,000'], ['Overdraft limit', '−£20,000'], ['Left over each month', '£14,500, before VAT'], ['VAT', '£12,500 a month'], ['VAT bills', '£37,500 in months 1 and 4'], ['The owners take', '£6,000 a month'], ['Yusuf’s worry', 'VAT claimed on a car']],
      diag: {
        quiet: ['Too few people come in to eat on weekday evenings', 'Quiet evenings', 'bad', 'Not this', 'Takings are steady at £90,000 a month, and the bills get paid. Diners aren’t the problem.'],
        taxman: ['It has been spending money that belongs to HMRC', 'Spending the VAT', 'good', 'Spot on', 'Of the £14,500 that looks spare each month, £12,500 is VAT. It was never Saltwood’s: the restaurant only collects it. Spend it, and the bill still comes.'],
        costs: ['Food and wages cost too much for its menu prices', 'High costs', 'bad', 'Not this', 'After every cost, and the VAT, Saltwood makes about £2,000 a month. That’s thin, but normal for a restaurant.'],
        owners: ['Its two owners take too much money out each month', 'Big dividends', 'meh', 'Half right', 'They take £6,000 a month from a business that makes £2,000. But they only did it because the VAT money made it look as if there was £14,500 to share.']
      },
      judge: { taxman: 'You named the real problem: it was spending VAT it owed.', owners: 'Half right. The owners took too much because the VAT looked like profit.', quiet: 'The real problem was spending the VAT, not too few diners.', costs: 'The real problem was spending the VAT, not costs.' },
      moves: {
        advance: { t: 'Take a cash advance on card sales', short: 'Cash advance', d: '£35,000 in the bank tomorrow, no questions asked. The lender takes it back from your card machine: £7,600 a month for six months.', w: 'Now', term: ['advance', 'What’s a cash advance?'] },
        prices: { t: 'Put the menu up 8%', short: 'Dearer menu', d: 'A £20 main becomes £21.60. Some diners will go somewhere else.', w: 'Now' },
        ttp: { t: 'Ask HMRC for time to pay', short: 'Time to pay', d: 'Spread this £37,500 over monthly payments. HMRC gives up to 12 months if the owners stop taking money out, or six if they don’t. Later bills must be paid on time.', w: 'Now', term: ['ttp', 'How does that work?'] },
        tips: { t: 'Keep the card tips', short: 'Keep the tips', d: 'Diners leave about £4,000 a month in tips on their cards. Put it towards the VAT instead of sharing it out.', w: 'Now', who: 'your staff' },
        close: { t: 'Close on Mondays and Tuesdays', short: 'Close two days', d: 'The two quietest days. It saves £8,000 a month in food, wages and energy, and loses £9,000 of takings.', w: 'Now', who: 'your staff' },
        late: { t: 'Pay the VAT two months late', short: 'Pay it late', d: 'Say nothing, and pay when there’s money in the bank. HMRC will add penalties.', w: 'Month 3' },
        terrace: { t: 'Heat the terrace', short: 'Heated terrace', d: 'Heaters and awnings for £9,000 now. It should earn about £2,200 a month after costs, from month 2.', w: 'Now' },
        nodiv: { t: 'Stop the owners’ dividends', short: 'No dividends', d: 'The owners stop taking £6,000 a month, and the VAT goes into its own account as it comes in.', w: 'From month 1', term: ['dividend', 'What’s a dividend?'] }
      },
      clash: { 'ttp|late': 'either you agree a plan with HMRC or you don’t' },
      cb: [{
        text: 'HMRC has checked last year’s VAT returns. Saltwood claimed back £9,000 it shouldn’t have, and HMRC wants it now.', status: 'Month 3: HMRC finds a mistake', past: 'HMRC found a £9,000 mistake in month 3.',
        line(h, past) {
          if (h('ttp')) return h('nodiv') ? (past ? 'You were paying on time, so it was added to your plan: £900 a month.' : 'You’re paying on time, so it’s added to your plan: £900 a month.') : (past ? 'You were paying on time, so it was added to your plan, but with only four months left, that was £2,250 a month.' : 'You’re paying on time, so it’s added to your plan, but with only four months left, that’s £2,250 a month.');
          if (h('late')) return past ? 'You hadn’t paid the last bill either, so the penalty was doubled to £3,000.' : 'You haven’t paid the last bill either, so the penalty is doubled to £3,000.';
          return past ? 'With a £1,500 penalty for not being careful, that was £10,500 in one go.' : 'With a £1,500 penalty for not being careful, that’s £10,500 this month.';
        }
      }],
      marks({ seen, has }) {
        const out = [];
        if (seen) out.push({ at: 3, label: 'HMRC’s letter' });
        else if (has('late')) out.push({ at: 3, label: 'Late VAT bill' });
        else if (!has('ttp')) out.push({ at: 1, label: 'VAT bill' });
        out.push({ at: 4, label: 'VAT bill' });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived;
        switch (id) {
          case 'ttp':
            if (has('nodiv')) return ['good', 'Fixed it', `One £37,500 bill became ${gbp(P.long)} a month. HMRC gave you the full 12 months because the owners had stopped taking money out. When the £9,000 mistake turned up, it simply went on the plan.`];
            return ['meh', ok ? 'Only half safe' : 'Not enough', `It turned £37,500 into ${gbp(P.short)} a month. But with the owners still taking £6,000, HMRC gave you only six months, and when the next bill came in month 4 ${!ok ? 'there wasn’t enough saved to pay it' : r.saved ? 'only your stake covered it' : `you got as close as ${room(r)} to the limit`}.`];
          case 'nodiv':
            if (has('ttp')) return ['good', 'Fixed it', 'It kept £36,000 in the business over six months. With the VAT in its own account, the month 4 bill was covered before it arrived.'];
            return ['good', 'The right habit', `It kept £36,000 in the business over six months, and stopped anyone spending the VAT. But ${has('late') ? 'paying the first bill late added penalties' : 'you still had to find £37,500 at once in month 1'}, and it got tight: ${room(r)} from the limit.`];
          case 'advance': return ['bad', 'Expensive money', 'You borrowed £35,000 and had to pay back £45,600. It covered one bill, then made every month £7,600 harder, with the next bill still to come.'];
          case 'prices': return ['meh', ok ? 'Hardly mattered' : 'Not enough', 'Fewer people came (PED −1.1), so takings dipped slightly. After the food you didn’t have to buy, it left about £800 more a month. That’s no match for a £37,500 bill.'];
          case 'tips': return ['bad', 'Against the law', 'Tips belong to the staff. Since 2024 UK law has said they must get all of them. You had to hand £12,000 back in month 4, to a team that no longer trusts you.'];
          case 'close': return ['meh', ok ? 'A small help' : 'Not enough', 'It saved £8,000 and lost £9,000 of takings. Since £1,500 of that was VAT anyway, you came out about £500 a month ahead. Some of your staff lost two days’ pay.'];
          case 'late': return ['bad', ok ? 'Costly' : 'Made it worse', 'Hiding from HMRC cost £2,250 in late penalties. Then the old bill, the mistake and a double penalty all landed in month 3, with the next bill a month behind.'];
          case 'terrace': return ['bad', ok ? 'Wrong time' : 'Made it worse', `The terrace ${r.breach && r.breach < 6 ? 'would have earned its £9,000 back in the end' : 'earned its £9,000 back by month 6'}. But it was one more thing bought with money that belonged to somebody else.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, Saltwood scraped through the first VAT bill and saved nothing for the next. HMRC’s letter took another £10,500, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: in month 3 HMRC found the £9,000 Yusuf was worried about. He’d asked for someone to check, and nobody did. HMRC goes easier on firms that own up and firms that are already paying on time. It goes hardest on the ones that go quiet.',
      lesson: ['It was never your money', ['{{vat|VAT}} passes through the till on its way to the government. Saltwood looked as if it had £14,500 to spare every month, but £12,500 of that belonged to {{hmrc|HMRC}}. The restaurant was living on money it was only looking after.', 'The habit that fixes it is a dull one. Put the VAT in its own account as it comes in, and only pay {{dividend|dividends}} out of real profit. If a bill has already got away from you, talk to HMRC before it’s late. {{ttp|Time to Pay}} costs a little interest. Silence costs a lot more.']],
      best: ideal => `Ask HMRC for time to pay, and stop the owners’ dividends. HMRC spreads the £37,500 over a year because it can see the owners have stopped taking money out, and the VAT for the next bill builds up in its own account. The £9,000 mistake goes on the plan too. The balance never goes below ${gbp(ideal.lowOwn)}, even after the month 4 bill.`,
      bestName: 'time to pay and no dividends',
      words: ['vat', 'hmrc', 'ttp', 'dividend', 'retained', 'advance', 'ped'],
      terms: {
        hmrc: ['HMRC', 'HM Revenue and Customs: the part of the UK government that collects taxes.'],
        ttp: ['Time to Pay', 'An agreement with HMRC to pay a tax bill in monthly instalments, with a bit of interest. If you miss a payment, or a later bill, the deal is off.'],
        dividend: ['Dividend', 'A share of a company’s profit, paid to its owners. It should only come out of real profit, after tax.'],
        retained: ['Retained profit', 'What’s left in the business after tax and dividends. It costs nothing to use, which makes it the cheapest way to pay for things.'],
        advance: ['Merchant cash advance', 'Money paid up front, then taken back as a slice of card sales. It’s quick and easy to get, but usually costs far more than a bank loan.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.1, an 8% price rise loses about 9% of diners, so takings dip slightly.']
      },
      profitTail: (r, E) => ` That’s after tax, penalties and what the owners took. Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
      everyone: 'staff, diners and suppliers'
    };
  })();

  /* ================= Sunday ================= */
  const sun = {
    day: 'Sunday', dd: 'Sun', num: 55, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
    company: 'Pawsworth Vets', name: 'Pawsworth', art: 'vets', chart: { lo: -60000, hi: 30000 },
    pills: ['Vets', '2 branches', '34 staff', 'Merged a year ago'],
    hook: 'Two vets’ practices became one company, on paper. A year later it still runs two of everything. Can you join it up?',
    lede: 'Last year Elmbank Vets and Harbour Pets merged to become Pawsworth. The owners borrowed £300,000 to do it, and said one big practice would be cheaper to run than two small ones.',
    feature: { h: 'Two of everything', p: 'The two branches still have their own booking systems, their own suppliers and their own night shifts. Records get lost between them, and pets turn up for appointments nobody knew about. The savings from the {{merger|merger}} never came.',
      rows: [['Each month', 'Fees and medicines, less normal costs', '+£9,000', 'in'], ['Each month', 'Running two of everything', '−£8,500'], ['Each month', 'Mix-ups, and £700 worse every month', '−£2,500'], ['Each month', 'Paying back the merger loan', '−£6,000']] },
    numbers: [['Cash in the bank', '£18,000'], ['{{overdraft|Overdraft}} limit', '£40,000'], ['Two booking systems', '£1,900 a month', 'They can’t share records'], ['Two sets of night cover', '£3,600 a month', 'A vet on call at each branch'], ['Buying medicines separately', '£3,000 a month', 'One big order would cost less'], ['Mix-ups', '£2,500, up £700 a month', 'Missed appointments and lost records']],
    fcNote: 'Month-end bank balance if nothing changes. On this forecast, Pawsworth goes past its limit in month 6.',
    notes: [['The watchdog is changing the rules for vets. We’ll have to publish our prices, and tell owners they can buy medicines online.', 'Anil, practice manager'], ['Harbour’s vets still feel like guests here. I’ve seen two of them updating their CVs.', 'Jo, head nurse']],
    rule: 'If the balance ends any month below −£40,000, the bank pulls the overdraft and Pawsworth goes into {{administration|administration}}.',
    job: 'Take Pawsworth through the next six months, and keep as much profit and goodwill as you can. Today you can pick up to three moves.',
    glance: [['Cash now', '£18,000'], ['Overdraft limit', '−£40,000'], ['Fees and medicines', '+£9,000 a month after costs'], ['Two of everything', '£8,500 a month'], ['Mix-ups', '£2,500, up £700 a month'], ['Merger loan', '£6,000 a month'], ['New rules', 'Owners can buy medicines online'], ['Harbour’s vets', 'Two are thinking of leaving']],
    diag: {
      demand: ['Owners are taking their pets to the vet less often', 'Falling demand', 'bad', 'Not this', 'Both branches are as busy as ever. The waiting rooms are full, sometimes with people whose appointments got lost.'],
      loan: ['The loan for the merger costs too much to repay', 'Heavy borrowing', 'meh', 'Half right', 'The loan does take £6,000 a month. But it was meant to be paid for by the savings from joining up, and nobody has joined anything up.'],
      joined: ['Two practices merged but never really joined up', 'A merger on paper', 'good', 'Spot on', 'Pawsworth pays for two systems, two suppliers and two night shifts, and the gaps between them cost £2,500 a month and rising. All of the cost of a merger, and none of the benefit.'],
      pay: ['Its vets and nurses are paid more than they bring in', 'High wages', 'bad', 'Not this', 'The staff bring in £9,000 a month more than the branches normally cost. It’s everything being done twice that eats it.']
    },
    judge: { joined: 'You named the real problem: the merger never joined the two practices up.', loan: 'Half right. The loan is heavy because the savings it was meant to pay for never came.', demand: 'The real problem was a merger that never joined up, not demand.', pay: 'The real problem was a merger that never joined up, not wages.' },
    moves: {
      rebrand: { t: 'Give it a new name and look', short: 'Rebrand', d: 'New logo, signs and uniforms for both branches. £22,000 now, so that it looks like one practice.', w: 'Now' },
      oneteam: { t: 'Build one team', short: 'One team', d: 'One night rota for both branches, training afternoons together, and people from each side deciding how things are done. £1,800 a month.', w: 'From month 1', term: ['culture', 'What’s culture?'] },
      third: { t: 'Buy a third practice', short: 'Buy another', d: 'A vet in the next town is retiring. £30,000 deposit in month 2, then a third branch to fit in.', w: 'Month 2' },
      fees: { t: 'Raise check-up fees by 10%', short: 'Dearer check-ups', d: 'From £52 to £57. It should bring in about £2,200 a month, if owners don’t look elsewhere.', w: 'Now', who: 'pet owners' },
      onesystem: { t: 'Put both branches on one system', short: 'One system', d: 'One set of bookings, one set of records and one medicine order for both. £11,000 now, working from month 3.', w: 'From month 3', term: ['synergy', 'What are synergies?'] },
      cutnurses: { t: 'Make four nurses redundant', short: 'Cut nurses', d: '£8,000 of redundancy pay now, then £8,800 a month saved. The vets will have to do more themselves.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' },
      refinance: { t: 'Stretch out the merger loan', short: 'Longer loan', d: 'Pay it back over seven years instead of five: £4,500 a month, not £6,000. There’s a £3,000 fee, and more interest in the end.', w: 'Now', term: ['loan', 'How do loans work?'] },
      club: { t: 'Start a pet health club', short: 'Pet health club', d: 'Owners pay £16 a month for jabs, flea and worm treatment and two check-ups. £2,500 to set up, growing to 900 members by month 6.', w: 'From month 2', term: ['subscription', 'Why a subscription?'] },
      nights: { t: 'Send night calls to a night clinic', short: 'Night clinic', d: 'A clinic 20 miles away takes every emergency after 7pm. No more night shifts, but no more night fees either.', w: 'Now', who: 'pet owners' },
      sell: { t: 'Sell the Harbour branch', short: 'Undo the merger', d: 'A big chain will buy it. £12,000 of legal fees now, and in month 5 the sale pays off half the loan and leaves you £40,000.', w: 'Month 5', who: 'Harbour’s staff and clients' }
    },
    clash: { 'onesystem|sell': 'there’s no point joining up a branch you’re selling', 'oneteam|sell': 'you can’t build one team and sell half of it', 'third|sell': 'you can’t buy one branch while you sell another' },
    cb: [{
      text: 'New rules: every vet must publish its prices, and tell owners they can buy their pet’s medicines online.', status: 'Month 2: new rules for vets', past: 'New rules let owners shop around for medicines from month 2.',
      line(h, past) {
        const out = [h('club') ? (past ? 'Club members still got their treatments from you, so you lost £2,000 a month of medicine profit, not £4,500.' : 'Club members still get their treatments from you, so you lose £2,000 a month of medicine profit, not £4,500.') : past ? 'Pawsworth lost £4,500 a month of medicine profit.' : 'Pawsworth loses £4,500 a month of medicine profit.'];
        if (h('fees')) out.push(past ? 'And with prices published, owners could see that your check-ups were the dearest in town.' : 'And with prices published, owners can see that your check-ups are the dearest in town.');
        return out.join(' ');
      }
    }, {
      text: 'A chain of vets is hiring across the county, and it has offered jobs to two of Harbour’s vets.', status: 'Month 4: a rival comes hiring', past: 'A chain tried to hire two of Harbour’s vets in month 4.',
      line(h, past) {
        if (h('oneteam')) return past ? 'They turned it down. They’d helped to write the new rota, and it felt like their practice now.' : 'They’ve turned it down. They helped to write the new rota, and it feels like their practice now.';
        if (h('nights')) return past ? 'One left. The other stayed, because there were no more night shifts. Cover and lost operations cost £5,250 a month.' : 'One is leaving. The other is staying, because there are no more night shifts. Cover and lost operations cost £5,250 a month.';
        return past ? 'Both left. Cover cost £7,500 a month, and another £3,000 a month of operations had to be turned away.' : 'Both are leaving. Cover costs £7,500 a month, and another £3,000 a month of operations have to be turned away.';
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (seen >= 1) out.push({ at: 2, label: 'New rules' });
      if (seen >= 2) out.push({ at: 4, label: 'Rival comes hiring' });
      else if (has('onesystem')) out.push({ at: 3, label: 'One system', dim: true });
      else if (has('sell')) out.push({ at: 5, label: 'Harbour sold', dim: true });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived, all = has('onesystem') && has('oneteam') && has('club'), late = r.breach && r.breach >= 4;
      switch (id) {
        case 'onesystem':
          if (!ok) return ['good', 'Right idea', !late ? 'One system would have saved £3,500 a month from month 3, but your other moves ran out of cash before it could.' : has('oneteam') ? 'One system finally joined the paperwork up, but the rest of the plan left too little cash.' : `One system finally joined the paperwork up. But a system can’t make people feel welcome, and ${has('nights') ? 'one of Harbour’s vets' : 'two of Harbour’s vets'} left.`];
          return ['good', all ? 'Fixed it' : 'The key move', 'One booking system and one medicine order. From month 3 it saved £3,500 a month, and the mix-ups almost stopped. These were the savings the merger had promised.'];
        case 'oneteam':
          if (!ok) return ['good', 'Right idea', late ? 'Harbour’s vets stayed and one night rota did the work of two, but the rest of the plan left too little cash.' : 'Bringing the two teams together was right, but your other moves ran out of cash first.'];
          return ['good', all ? 'Fixed it' : 'The key move', `One night rota did the work of two${has('nights') ? ', until the night clinic took it over,' : ' and saved £2,400 a month,'} and people from both sides got to know each other. When a rival came with job offers in month 4, nobody left. That saved £10,500 a month.`];
        case 'club':
          if (!ok) return ['good', 'Right idea', 'Members paid every month and kept buying their treatments from you. But it couldn’t pay for everything still being done twice.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'By month 6, 900 owners paid £16 a month, whether their pets were ill or not. And when the rules changed, members still got their medicines from you.'];
        case 'rebrand': return ['bad', ok ? 'Only skin deep' : 'Made it worse', '£22,000 made two practices look like one. Behind the new sign there were still two systems, two suppliers and two teams.'];
        case 'third': return ['bad', 'Made it worse', 'Pawsworth hadn’t joined up two practices yet, and now it had three. The deposit took £30,000 in month 2, and the new branch cost £3,000 a month more than it earned.'];
        case 'fees': return ['meh', ok ? 'Didn’t last' : 'Not enough', 'Dearer check-ups brought in £2,200 in month 1. Then prices had to be published, some owners went elsewhere, and it was worth about £400 a month.'];
        case 'cutnurses': return ['bad', ok ? 'Cut the wrong thing' : 'Made it worse', 'Vets doing nurses’ work see fewer pets, so you lost £5,000 a month of fees to save £8,800 of wages. Mix-ups grew too, and four people lost their jobs.'];
        case 'refinance': return ['meh', ok ? 'Bought time' : 'Not enough', 'Smaller repayments left £1,500 a month more in the bank. But they’ll go on for two extra years, and Pawsworth still pays for two of everything.'];
        case 'nights': return ['meh', ok ? 'Helped, at a cost' : 'Not enough', `Night cover fell by £2,600 a month, but the £2,200 of night fees went too. Vets were glad to sleep${has('oneteam') || (r.breach && !late) ? '' : ', so one of the two stayed'}. Owners with a sick dog at midnight were less glad about the drive.`];
        case 'sell': return ok ? ['meh', 'Gave up on it', 'Selling paid off half the loan and left £40,000 in the bank. But a year of work was undone, half of Pawsworth’s clients went, and the vets who were left had to start again.'] : ['bad', 'Too slow', `The sale wouldn’t go through until month 5, and the lawyers wanted £12,000 now. Pawsworth went under in month ${r.breach}, still waiting.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, everything was still done twice, and the mix-ups got worse. The new rules took medicine profit, two of Harbour’s vets left, and the balance went past the limit in month ${r.breach}.`,
    clue: 'Both warnings came true. In month 2 the new rules let owners buy medicines online, as Anil had said. In month 4 a rival came for the two vets Jo had seen updating their CVs. A practice that felt like one team, with clients who’d already signed up, could ride out both.',
    lesson: ['Joining up is the hard part', ['Signing a {{merger|merger}} takes a day. Making it work takes a year, and Pawsworth never started. The savings it promised, called {{synergy|synergies}}, only come when two of everything becomes one of everything.', 'Systems are half of it. The other half is people: two teams with two ways of doing things is a clash of {{culture|cultures}}, and the smaller side usually feels it most. Share the rota, the training and the decisions, and they’ll stay. Then steady income, like a {{subscription|subscription}}, pays off the loan.']],
    best: ideal => `Put both branches on one system, build one team, and start a pet health club. The system ends the mix-ups and buys medicines once, one rota covers both branches at night, and Harbour’s vets turn the rival down. The club brings in steady money that the new rules can’t touch. The balance never goes below ${gbp(ideal.lowOwn)}, and from month 4 it’s rising again.`,
    bestName: 'one system, one team and the pet health club',
    words: ['merger', 'synergy', 'culture', 'subscription', 'scaleeco', 'redundancy', 'loan'],
    terms: {
      synergy: ['Synergy', 'When two businesses are worth more together than apart, because they can share costs, skills or customers. It’s the usual reason for a merger, and it’s often promised but never delivered.'],
      culture: ['Business culture', '“The way we do things here”: the habits, values and unwritten rules people share at work. When two firms merge, two cultures can clash.'],
      subscription: ['Subscription income', 'Money customers pay every month, whether they use the service or not. It’s easier to plan around than one-off sales.'],
      scaleeco: ['Economies of scale', 'When a bigger business pays less for each thing it buys or makes, for example by ordering medicines in bulk.']
    },
    profitTail: lostTail,
    everyone: 'staff, pet owners and suppliers'
  };

  return { terms, days: { mon7: mon, tue7: tue, wed7: wed, thu7: thu, fri7: fri, sat7: sat, sun7: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS7;
