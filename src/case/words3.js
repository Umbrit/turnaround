/* Turnaround: the words for the third week of Daily Cases. Every company and person here is made up.
   Same shape as words2.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. */
const WORDS3 = (f, CASES) => {
  const { gbp } = f;
  const C = Object.fromEntries(CASES.map(K => [K.id, K]));
  const at = r => `${gbp(r.own[r.roomM])} in month ${r.roomM}`;

  /* glossary words any day this week can use (earlier weeks' shared words work here too) */
  const terms = {
    concentration: ['Customer concentration', 'How much of a business’s sales come from just a few customers. The higher it is, the more one customer’s decision can sink the firm.'],
    supplierpower: ['Supplier power', 'How much say a supplier has over prices and terms. It’s high when there are few suppliers, or when it’s hard to switch.'],
    overheads: ['Overheads', 'The running costs of a business that aren’t tied to one product or shop, like head office, systems and insurance. They have to be paid whatever you sell.'],
    markup: ['Mark-up', 'The amount added to a firm’s costs to set its selling price. If costs rise and the mark-up doesn’t, profit shrinks.'],
    forwardbuy: ['Buying ahead', 'Paying now for materials or stock you’ll use later, to lock in today’s price. It saves money if prices rise, but it ties up cash.']
  };

  /* ================= Monday ================= */
  const mon = {
    day: 'Monday', dd: 'Mon', num: 21, level: 'Gentle', pips: 1, wk: '', mins: 5,
    company: 'Plumbline Plumbers', name: 'Plumbline', art: 'wrench', chart: { lo: -40000, hi: 60000 },
    pills: ['Plumbing firm', '8 staff', 'Trading 11 years', 'Booked for weeks'],
    hook: 'Booked solid for three weeks, yet the bank balance is shrinking. Where is the money going?',
    lede: 'Plumbline fixes boilers, bathrooms and burst pipes across a small town. Customers love it: the diary is full for three weeks ahead. The accounts are less cheerful.',
    feature: { h: 'The prices that stood still', p: 'Plumbline last put its prices up four years ago, when a pipe cost half what it does now. Every job is busy, but each one earns less than it used to, and pipes and parts get dearer every month. Rival plumbers charge more.',
      rows: [['Each month', 'Jobs, less wages, vans and bills', '−£1,500'], ['Month 2', 'Pipes and parts cost £1,000 more', '−£1,000'], ['Month 5', 'And £4,000 more by now', '−£4,000']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Call-out fee', '£60, and £48 an hour', 'Rivals charge £65 and £58'], ['Jobs', 'About 400 a month', 'The diary is full for three weeks'], ['Small jobs', 'About 90 a month under an hour', 'Many cost more to reach than they earn'], ['{{ped|Price elasticity}} of customers', '−0.4', 'People want a plumber they can trust']],
    fcNote: 'Month-end bank balance if prices stay put while parts keep getting dearer. On this forecast, Plumbline goes past its limit in month 6.',
    notes: [['Our pipe supplier, Copperfield, has put its prices up every few months this year. Last week it hinted at another rise.', 'Dee, the office manager']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Plumbline goes into {{administration|administration}}.',
    job: 'Keep Plumbline going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£15,000'], ['Jobs, less wages, vans and bills', '−£1,500 a month'], ['Pipes and parts', '£1,000 dearer each month at first'], ['Call-out fee', '£60, rivals £65'], ['Small jobs', '90 a month, under an hour'], ['Price elasticity', '−0.4']],
    diag: {
      demand: ['Too few customers are ringing for work', 'Falling demand', 'bad', 'Not this', 'The diary is full for three weeks ahead. There are plenty of customers: the trouble is what each job earns.'],
      pricing: ['Its prices stayed put while costs kept rising', 'Pricing', 'good', 'Spot on', 'Plumbline’s prices haven’t moved in four years, but pipes, parts and wages have. Each job earns a little less every month, and rivals already charge more.'],
      staff: ['Its plumbers take too long over every job', 'Low productivity', 'bad', 'Not this', 'The plumbers are quick and customers say so. Slow work isn’t what’s draining the cash.'],
      costs: ['Pipes and parts have become far too dear', 'Rising costs', 'meh', 'Half right', 'Parts do cost more each month, and that hurts. But every plumber in town pays the same, and the others have put their prices up to match.']
    },
    judge: { pricing: 'You named the real problem: prices that didn’t keep up with costs.', costs: 'Half right. Costs did rise, but the real problem was prices that stayed put.', demand: 'The real problem was prices that stayed put, not demand.', staff: 'The real problem was prices that stayed put, not speed.' },
    moves: {
      raise: { t: 'Raise the call-out fee and hourly rate 12%', short: 'Raise prices', d: 'A call-out fee of £67 and £54 an hour, from month 2. About 5% of jobs go elsewhere, but customers who stay pay more: about £5,200 a month extra.', w: 'From month 2', term: ['ped', 'What’s price elasticity?'] },
      cheapparts: { t: 'Switch to a cheaper parts supplier', short: 'Cheaper parts', d: 'Save £2,000 a month on pipes and parts from month 2. Cheaper parts fail more often: free call-backs cost about £1,500 a month from month 3.', w: 'From month 2' },
      hire: { t: 'Hire a seventh plumber', short: 'Hire a plumber', d: 'Another pair of hands for £3,200 a month. After training, they earn about £1,200 a month from month 3.', w: 'Now' },
      discount: { t: 'Advertise a 10% discount to win more jobs', short: '10% discount', d: '£2,000 of adverts now, then 10% off every job. The diary is already full.', w: 'Now' },
      minimum: { t: 'Charge a minimum of £80 on small jobs', short: 'Minimum charge', d: 'About 90 jobs a month take under an hour and cost more to reach than they earn. An £80 minimum adds about £2,800 a month from month 2, though some tiny jobs will go.', w: 'From month 2', term: ['costplus', 'What’s cost-plus pricing?'] },
      vans: { t: 'Sell two of the six vans', short: 'Sell vans', d: '£14,000 now. Plumbers share vans, so about £2,500 a month of jobs are missed from month 2.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      evenings: { t: 'Offer evening and weekend call-outs', short: 'Evening call-outs', d: 'Your plumbers cover evenings and weekends at standard rates: about £1,500 a month extra, but they’re already tired.', w: 'Now', who: 'your plumbers' }
    },
    clash: { 'raise|discount': 'you can’t raise prices and discount them at once', 'minimum|discount': 'a minimum charge and a discount pull in opposite directions' },
    cb: [{
      text: 'Copperfield, the pipe maker, has put its prices up by 15%. Copper pipe costs £2,000 a month more.', status: 'Month 3: dearer pipes', past: 'Copperfield raised its prices by 15% in month 3.',
      line(h, past) {
        if (h('cheapparts')) return past ? 'Your new supplier wasn’t Copperfield, so the rise cost only £1,000 a month.' : 'Your new supplier isn’t Copperfield, so the rise costs only £1,000 a month.';
        if (h('raise')) return past ? 'It cost about £2,000 a month, but your higher prices soaked it up.' : 'It costs about £2,000 a month, but your higher prices soak it up.';
        return past ? 'That was another £2,000 a month, with prices still standing still.' : 'That’s another £2,000 a month, with prices still standing still.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Pipes cost 15% more' }];
      return has('raise') || has('minimum') ? [{ at: 2, label: 'New prices start' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'raise':
          if (has('minimum')) return ['good', 'Fixed it', 'Customers barely noticed £7 more on a call-out (PED −0.4), so only about 5% of jobs went. Plumbline earned £5,200 a month more, and rivals were already dearer.'];
          return ['good', ok ? 'The key move' : 'Right idea', `A 12% rise lost only about 5% of jobs, because people want a plumber they trust (PED −0.4). It added £5,200 a month.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'minimum':
          if (has('raise')) return ['good', 'Fixed it', 'The £80 minimum stopped Plumbline losing money on tiny jobs: about £2,800 a month more. The few customers who went elsewhere were the ones costing it money.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'The £80 minimum stopped Plumbline losing money on tiny jobs, adding about £2,800 a month. But the other jobs were still priced for costs that no longer exist.'];
        case 'cheapparts': return ['meh', ok ? 'Small saving' : 'Not enough', 'Cheaper parts saved £2,000 a month, but faulty ones meant free call-backs costing £1,500. A saving of £500 a month wasn’t going to fix prices stuck in the past.'];
        case 'hire': return ['bad', 'Made it worse', 'A seventh plumber cost £3,200 a month and earned only £1,200 from month 3. The diary was already full: the problem was what each job earned, not how many Plumbline could do.'];
        case 'discount': return ['bad', 'Made it worse', 'The diary was already full for weeks, so the discount only gave away 10% of every job, £3,000 a month, plus £2,000 of adverts for customers Plumbline couldn’t fit in.'];
        case 'vans': return [ok ? 'meh' : 'bad', ok ? 'Bought time' : 'Not enough', 'Selling two vans raised £14,000, but plumbers sharing vans missed about £2,500 a month of jobs. It cut into the one thing Plumbline does well: turning up.'];
        case 'loan':
          if (has('raise') || has('minimum')) return ['meh', 'Not needed', 'With prices fixed, the loan only added interest, about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and kept the bank at bay, but it fixed nothing: prices were still stuck.'] : ['bad', 'Too slow', `The loan landed in month 3, but Plumbline was still losing money every month, and it went under in month ${r.breach}.`];
        case 'evenings': return ['meh', ok ? 'Tiring' : 'Not enough', 'Evening call-outs brought in £1,500 a month, but the plumbers were already tired and it didn’t touch why each job earned so little.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, parts kept getting dearer while prices stood still, and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Copperfield’s 15% rise, as Dee had warned. It cost every plan another £2,000 a month, but plans that had already put their prices up soaked it up, and plans that stayed put felt every penny.',
    lesson: ['Prices have to move with costs', ['Plumbline was fully booked and still losing money, because its {{markup|mark-up}} had shrunk every time costs rose. Customers wanted a plumber they trusted, so their demand was price {{ped|inelastic}}: a 12% rise lost only about 5% of jobs.', 'A minimum charge fixed a second leak: small jobs that cost more to reach than they earned. Hiring, discounts and adverts tried to sell more at prices that were already too low.']],
    best: ideal => `Raise the call-out fee and hourly rate by 12%, and set an £80 minimum on small jobs. Together they add £8,000 a month from month 2, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the price rise and the minimum charge',
    words: ['markup', 'costplus', 'ped', 'contribution'],
    terms: {
      costplus: ['Cost-plus pricing', 'Setting a price by adding a fixed amount, or a percentage, to what a job costs. It only works if the costs counted include the small jobs, travel and call-backs.'],
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. Plumbline’s customers are at −0.4: a 10% rise loses only 4% of jobs, because most people just want a plumber they trust.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'plumbers, customers and suppliers'
  };

  /* ================= Tuesday ================= */
  const tue = {
    day: 'Tuesday', dd: 'Tue', num: 22, level: 'Steady', pips: 2, wk: '', mins: 5,
    company: 'Hobbledon Coach Tours', name: 'Hobbledon', art: 'coach', chart: { lo: -40000, hi: 40000 },
    pills: ['Coach day trips', '9 staff', 'Trading 22 years', 'Loyal regulars'],
    hook: 'Half the coaches leave with empty seats. Which trips are paying their way, and which aren’t?',
    lede: 'Hobbledon runs coach day trips to the seaside, stately homes and garden shows. It has a loyal following of regulars, and 12 trips run every month.',
    feature: { h: 'The empty seats', p: 'A trip costs £1,100 to run, whether 12 people or 50 turn up. On average 28 passengers pay £60 each, but each costs £22 for lunch and entry, so a seat earns £38 towards the coach. The average hides a split: eight trips are well filled, and four are almost empty.',
      rows: [['8 busy trips', '34 passengers earn £1,292, coach costs £1,100', '+£192 each', 'in'], ['4 quiet trips', '16 passengers earn £608, coach costs £1,100', '−£492 each'], ['Each month', 'Office, wages and booking system', '−£3,000']] },
    numbers: [['Cash in the bank', '£5,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Trips', '12 a month', 'Coach, driver and fuel: £1,100 a trip'], ['Tickets', '£60 each', 'Lunch and entry cost £22 a passenger'], ['Passengers', '28 a trip on average', '8 trips at 34, 4 trips at 16'], ['Running costs', '£3,000 a month', 'Office, wages and booking system']],
    fcNote: 'Month-end bank balance if every trip keeps running as now. On this forecast, Hobbledon stays inside its limit, but the balance falls about £3,400 every month.',
    notes: [['The Bournemouth trip never fills. I’ve been saying for two years it should go. But our regulars love it.', 'Pam, who books the trips'], ['Diesel is on the news every night. Someone said it could jump by a lot.', 'Terry, a driver']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Hobbledon goes into {{administration|administration}}.',
    job: 'Keep Hobbledon going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£5,000'], ['Overdraft limit', '−£20,000'], ['Ticket', '£60, costs £22 a passenger'], ['A trip', 'Costs £1,100 to run'], ['Busy trips', '8 a month, 34 passengers'], ['Quiet trips', '4 a month, 16 passengers'], ['Office and wages', '£3,000 a month']],
    diag: {
      breakeven: ['Some trips cost more to run than they earn', 'Break-even', 'good', 'Spot on', 'A trip needs 29 passengers to cover its £1,100 coach, because each earns £38 after lunch and entry. Four trips carry only 16, so they lose money every time they run.'],
      costs: ['Coach hire, drivers and fuel cost too much', 'High costs', 'meh', 'Half right', 'The coach bill is big, but the busy trips pay for theirs. What drains the cash is the four trips that don’t.'],
      price: ['Its tickets are too dear for day trippers', 'Pricing', 'bad', 'Not this', 'Regulars keep coming at £60, and the busy trips fill up. The tickets aren’t keeping people away.'],
      demand: ['Fewer people want coach trips these days', 'Falling demand', 'bad', 'Not this', 'Eight trips a month are nearly full. Demand is fine for some trips, and weak for others.']
    },
    judge: { breakeven: 'You named the real problem: trips that never reach break-even.', costs: 'Half right. Costs are high, but the real problem was the trips that never break even.', price: 'The real problem was trips that never break even, not the price.', demand: 'The real problem was trips that never break even, not demand.' },
    moves: {
      fewer: { t: 'Cancel the four quietest trips', short: 'Cancel quiet trips', d: 'Stop the four trips that carry only 16 passengers. You save £4,400 of coach bills and lose £2,400 of ticket money: £1,970 a month better off, from month 2.', w: 'From month 2', term: ['breakeven', 'What’s break-even?'] },
      groups: { t: 'Sell spare seats to schools and clubs', short: 'Group seats', d: 'Offer the empty seats on the busy trips to groups at £38 a seat. Each costs £22 for lunch and entry, so about 200 seats a month add £3,300.', w: 'From month 2', term: ['special', 'What’s a special order?'] },
      bigcoach: { t: 'Switch to bigger 57-seat coaches', short: 'Bigger coaches', d: 'Bigger coaches cost £300 more a trip: £3,600 a month. The trips that are full stay full, and the empty ones have more empty seats.', w: 'Now' },
      minibus: { t: 'Use 16-seat minibuses on every trip', short: 'Minibuses', d: 'Minibuses cost £450 less a trip, saving £5,400 a month. But busy trips can only carry 16, and lose about £6,100 of tickets.', w: 'From month 2' },
      cutprice: { t: 'Cut tickets to £48', short: 'Cut tickets', d: 'A 20% cut to fill the seats. About 12% more people come, but each earns £12 less.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
      price: { t: 'Put tickets up to £66', short: 'Dearer tickets', d: 'Regulars are loyal, so only about 6% go. The rest pay £6 more: about £1,100 a month extra, from month 2.', w: 'From month 2', term: ['ped', 'What’s price elasticity?'] },
      ads: { t: 'Advertise the trips in local papers', short: 'Advertising', d: '£5,000 now. New passengers should add about £1,500 a month from month 2.', w: 'Now' },
      lunch: { t: 'Stop including lunch in the ticket', short: 'No included lunch', d: 'Lunch costs £12 a passenger. Without it you save about £4,000 a month, but about 10% of bookings go. Net: about £1,800 a month better, from month 2.', w: 'From month 2' }
    },
    clash: { 'fewer|minibus': 'with minibuses on every trip, there are no quiet trips left to cancel', 'price|cutprice': 'you can’t put tickets up and cut them at once' },
    cb: [{
      text: 'Diesel prices have jumped by 40%. Hobbledon’s fuel bill is £1,800 a month more.', status: 'Month 3: diesel jumps', past: 'Diesel jumped by 40% in month 3.',
      line(h, past) {
        if (h('fewer')) return past ? 'It cost about £1,200 a month, as there were four fewer trips to fuel.' : 'It costs about £1,200 a month, as there are four fewer trips to fuel.';
        return past ? 'It cost £1,800 a month, with every trip still running, quiet ones too.' : 'It costs £1,800 a month, with every trip still running, quiet ones too.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Diesel jumps' }];
      return has('fewer') || has('groups') ? [{ at: 2, label: 'Changes start' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'fewer':
          if (has('groups')) return ['good', 'Fixed it', 'Cancelling the four trips that never covered their £1,100 saved £1,970 a month, and the group seats filled spare places on the trips that stayed. Every trip left was paying its way.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The four quiet trips lost £492 each time they ran. Cancelling them saved £1,970 a month.${r.parts.cash < 30 ? ` On its own, though, the balance still sank to ${at(r)}.` : ''}`];
        case 'groups':
          if (has('fewer')) return ['good', 'Fixed it', 'Schools and clubs pay £38 a seat, and each seat costs only £22 to serve. 200 seats on trips that were running anyway added £3,300 a month.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Schools and clubs pay £38 a seat, and each costs only £22 to serve, so 200 spare seats added £3,300 a month. But the four quiet trips were still losing money.'];
        case 'bigcoach': return ['bad', 'Made it worse', 'Bigger coaches cost £300 more a trip, £3,600 a month, and carried no extra passengers. The trouble was empty seats, not too few.'];
        case 'minibus': return ['bad', 'Wrong fix', 'Minibuses saved £5,400 a month, but the busy trips could only carry 16 and lost about £6,100 of tickets. It fixed the quiet trips by breaking the busy ones.'];
        case 'cutprice': return ['bad', 'Made it worse', 'Only about 12% more people came, and every one paid £12 less. Ticket money for the same trips fell by about £2,900 a month.'];
        case 'price': return ['meh', ok ? 'Small gain' : 'Not enough', 'Regulars barely minded £6 more, and only about 6% stopped coming. It added £1,100 a month, but the four quiet trips still lost money.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'The adverts cost £5,000 in month 1, when cash was tightest, and brought in £1,500 a month from month 2. Fuller quiet trips would help, but that’s a lot of adverts.'];
        case 'lunch': return ['meh', ok ? 'Mixed' : 'Not enough', 'Without lunch each trip cost £12 a passenger less, saving about £4,000 a month, but about 10% of bookings went. Net, about £1,800 a month, with the quiet trips unchanged.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the four quiet trips kept losing money, and then diesel jumped. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Terry was right and diesel jumped by 40%. It cost £1,800 a month with every trip still running, and a little less for plans that had cancelled the four quiet ones, which would have burnt the most fuel for the fewest passengers.',
    lesson: ['Know the break-even for every trip', ['A trip needs 29 passengers to {{breakeven|break even}}, because each passenger adds only £38 of {{contribution|contribution}} towards a £1,100 coach. Eight trips cleared that bar. Four never did, so every time they ran, Hobbledon lost £492.', 'Cancelling them stopped the leak, and selling spare seats to groups added contribution where the coach was running anyway. Bigger coaches, minibuses and price cuts all missed the point.']],
    best: ideal => `Cancel the four quiet trips and sell the spare seats on the busy ones to groups. That’s £5,270 a month better from month 2, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'cancelling the quiet trips and selling group seats',
    words: ['breakeven', 'contribution', 'special', 'ped'],
    terms: {
      breakeven: ['Break-even', 'The point where income exactly covers costs. For a Hobbledon trip it’s 29 passengers: below that the trip loses money, above it the trip earns.'],
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. Hobbledon’s regulars are loyal: a 10% rise loses only about 6% of passengers, so a dearer ticket adds money. A cut of 20% fills only 12% more seats.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'passengers, drivers and staff'
  };

  /* ================= Wednesday ================= */
  const wed = {
    day: 'Wednesday', dd: 'Wed', num: 23, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Calderbeck Fabrication', name: 'Calderbeck', art: 'girder', chart: { lo: -50000, hi: 80000 },
    pills: ['Steel workshop', '20 staff', 'Trading 25 years', 'One big customer'],
    hook: 'Orders are steady and the workshop is full. But one phone call from one customer could change everything.',
    lede: 'Calderbeck cuts, bends and welds steel for the rail and building trades. The order book looks healthy, and every month ends in profit.',
    feature: { h: 'Four orders in five', p: 'Hallmark Rail takes £64,000 of Calderbeck’s £80,000 monthly sales. Calderbeck keeps about 30p of every pound of sales after steel and wages. Hallmark is a good customer: it pays on time and never argues. But it can walk away without notice.',
      rows: [['Each month', 'Hallmark: £64,000 of sales earns', '+£19,200', 'in'], ['Each month', 'Everyone else: £16,000 of sales earns', '+£4,800', 'in'], ['Each month', 'Rent, power, loans and salaries', '−£20,000']] },
    numbers: [['Cash in the bank', '£4,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Sales', '£80,000 a month', '£64,000 from Hallmark Rail'], ['Earned from each £1 of sales', '30p', 'After steel and wages'], ['Running costs', '£20,000 a month', 'Rent, power, loans and salaries'], ['Normal trading', '+£4,000 a month', 'Every month ends in profit']],
    fcNote: 'Month-end bank balance if everything carries on as now. On this forecast, Calderbeck stays comfortably inside its limit. But the notes below say the forecast leaves something out.',
    notes: [['Hallmark’s new buyer asked me for quotes from two Polish firms last week. He said it was only for comparison.', 'Ewa, who runs the front office'], ['Our biggest competitor lost its main customer last year. Took them nine months to recover.', 'Mick, workshop foreman']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Calderbeck goes into {{administration|administration}}.',
    job: 'Keep Calderbeck going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£4,000'], ['Overdraft limit', '−£20,000'], ['Sales', '£80,000 a month'], ['Hallmark Rail', '£64,000 of that'], ['Others', '£16,000 of sales'], ['Running costs', '£20,000 a month'], ['Earned per £1', '30p']],
    diag: {
      dependence: ['It leans on one customer for most of its sales', 'Customer concentration', 'good', 'Spot on', 'Hallmark takes four pounds in every five. If it cuts its orders, Calderbeck’s costs stay the same while most of its income disappears.'],
      price: ['Its prices are too low to make a living', 'Pricing', 'bad', 'Not this', 'Calderbeck keeps 30p of every pound and ends every month in profit. Prices aren’t what’s threatening this business.'],
      costs: ['Steel and wages cost more than they should', 'High costs', 'bad', 'Not this', 'Costs are normal for a steel workshop, and the business is making a profit. The risk is where the sales come from.'],
      size: ['It’s too small a workshop to win bigger firms', 'Lack of scale', 'meh', 'Half right', 'Calderbeck could win more work with a wider range of equipment and a salesperson. But the danger isn’t size: it’s how few customers it has.']
    },
    judge: { dependence: 'You named the real problem: too much work from one customer.', size: 'Half right. It’s small, but the real problem was relying on one customer.', price: 'The real problem was relying on one customer, not prices.', costs: 'The real problem was relying on one customer, not costs.' },
    moves: {
      contract: { t: 'Sign a 12-month supply contract with Hallmark', short: 'Supply contract', d: 'Hallmark promises its current orders for a year, if Calderbeck gives it a 3% discount: £2,000 a month. Hallmark can’t cut its orders without paying for them.', w: 'Now', term: ['concentration', 'What’s customer concentration?'] },
      newwork: { t: 'Hire a salesperson to win new customers', short: 'Win new work', d: '£3,000 a month. Selling takes time: £3,000 of new work in month 3, and £9,000 a month from month 4.', w: 'Now', term: ['diversify', 'What’s diversification?'] },
      cutprice: { t: 'Cut prices 8% to keep Hallmark happy', short: 'Cut prices', d: 'A £5,100 a month cut for Hallmark, to make Calderbeck too cheap to leave.', w: 'Now' },
      laser: { t: 'Buy a laser cutter', short: 'Laser cutter', d: 'A £30,000 machine, paid now. It could win new work from month 3: about £3,500 a month.', w: 'Now', term: ['capex', 'What’s capital spending?'] },
      redund: { t: 'Make six welders redundant', short: 'Cut six welders', d: '£12,000 of redundancy pay now, then £3,500 a month saved after buying in the work they did.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your welders' },
      sublet: { t: 'Rent out half the workshop', short: 'Rent out space', d: 'A neighbouring firm pays £1,800 a month for half the floor, from month 2.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£30,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,000 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      steel: { t: 'Buy steel in bulk now', short: 'Bulk steel', d: 'Pay £10,000 now for steel Calderbeck would otherwise buy month by month. The bulk price saves about £1,500 a month from month 2.', w: 'Now', term: ['forwardbuy', 'What’s buying ahead?'] }
    },
    clash: { 'contract|cutprice': 'with a contract in place, there’s nothing to cut prices for' },
    cb: [{
      text: 'Hallmark Rail’s new buyer has moved two thirds of its orders to a firm overseas. Calderbeck’s sales are £12,800 a month lower.', status: 'Month 3: Hallmark walks', past: 'Hallmark moved two thirds of its orders overseas in month 3.',
      line(h, past) {
        if (h('contract')) return past ? 'But Calderbeck’s supply contract held: Hallmark had to carry on paying for its orders, so the sales stayed.' : 'But Calderbeck’s supply contract holds: Hallmark has to carry on paying for its orders, so the sales stay.';
        if (h('cutprice')) return past ? 'The price cut hadn’t kept Hallmark: it lost £12,800 a month, and gave away £5,100 on what was left.' : 'The price cut hasn’t kept Hallmark: it loses £12,800 a month, and gives away £5,100 on what’s left.';
        return past ? 'That took £12,800 a month of contribution, and Calderbeck’s costs stayed where they were.' : 'That takes £12,800 a month of contribution, and Calderbeck’s costs stay where they are.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Hallmark’s orders move' }, ...(has('newwork') ? [{ at: 4, label: 'New work arrives' }] : [])];
      return has('newwork') ? [{ at: 4, label: 'New work arrives' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'contract':
          if (!ok) return ['good', 'Right idea', 'The contract protected the Hallmark orders, but your other moves cost too much cash.'];
          if (has('newwork')) return ['good', 'Fixed it', 'The contract kept the Hallmark orders coming for a year, for a 3% discount of £2,000 a month. When Hallmark’s buyer went overseas, it had to keep paying.'];
          return ['good', 'The key move', 'The contract kept the Hallmark orders coming, for a 3% discount of £2,000 a month. When Hallmark’s buyer went overseas, it still had to pay. But the firm was still four-fifths Hallmark.'];
        case 'newwork':
          if (has('contract')) return ['good', 'Fixed it', 'The salesperson cost £3,000 a month, and won £9,000 a month of work from month 4. More customers means no one customer can sink the firm.'];
          return [ok ? 'good' : 'meh', ok ? 'Right idea' : 'Too slow', 'The salesperson’s new work took until month 4 to arrive, £9,000 a month. It’s the right long-term answer, but Hallmark’s orders went in month 3 and the cash ran short first.'];
        case 'cutprice': return ['bad', 'Made it worse', 'Cutting prices gave away £5,100 a month, and Hallmark’s buyer left anyway. Customers who are shopping around want a better deal, not a reason to feel safe.'];
        case 'laser': return ['bad', ok ? 'Wrong order' : 'Too expensive', 'A £30,000 machine, paid now, used up nearly all of the overdraft before any new work arrived. Buying equipment for customers that don’t exist yet was putting the cart before the horse.'];
        case 'redund': return ['bad', ok ? 'Fixed costs, not the risk' : 'Not enough', 'Making six welders redundant cost £12,000 now and saved £3,500 a month. It trimmed the costs, but it didn’t fix having one customer, and six people lost their jobs.'];
        case 'sublet': return ['meh', ok ? 'A small gain' : 'Not enough', 'Renting out half the floor brought in £1,800 a month for hardly any effort. But it didn’t touch the dependence on Hallmark, and it limited the space for new work.'];
        case 'loan':
          if (has('contract')) return ['meh', 'Not needed', 'With the contract keeping the sales, the loan only added interest, about £900 over six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Calderbeck through, but one customer still held most of its sales.'] : ['bad', 'Too slow', `The loan landed in month 3, but Hallmark’s orders had already gone, and Calderbeck went under in month ${r.breach}.`];
        case 'steel': return ['meh', ok ? 'A small saving' : 'Not enough', 'The bulk steel saved about £1,500 a month, but it tied up £10,000 of cash that Calderbeck needed to keep, and it didn’t help with Hallmark.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, Hallmark’s orders went in month 3 and the costs stayed. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Hallmark’s new buyer moved two thirds of its orders overseas, just as Ewa had feared. It took £12,800 a month from every plan that hadn’t locked the orders in with a contract.',
    lesson: ['Don’t put all your eggs in one basket', ['Calderbeck was profitable every month, which hid its real risk: {{concentration|customer concentration}}. With 80% of its sales coming from Hallmark, one decision at Hallmark could wipe out most of its income, while its costs stayed the same.', 'A contract locked in the orders for a year, and a salesperson started the slow work of {{diversify|diversification}}. Price cuts, machines and redundancies dealt with symptoms, but not the risk.']],
    best: ideal => `Sign the 12-month supply contract with Hallmark and hire a salesperson. The contract protects £64,000 of sales for a year, and the new work spreads the risk. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the supply contract and a salesperson',
    words: ['concentration', 'diversify', 'forwardbuy', 'capex', 'redundancy'],
    terms: {
      diversify: ['Diversification', 'Spreading a business across more customers, products or markets, so no single loss can sink it. It takes time and money, so it’s best started before trouble arrives.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'welders, customers and suppliers'
  };

  /* ================= Thursday ================= */
  const thu = {
    day: 'Thursday', dd: 'Thu', num: 24, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Bramblecote Farm Shop', name: 'Bramblecote', art: 'crate', chart: { lo: -40000, hi: 60000 },
    pills: ['Farm shop', '9 staff', 'Trading 6 years', 'One main supplier'],
    hook: 'The shop’s main supplier has just put its prices up 25%, with no one else to buy from. What now?',
    lede: 'Bramblecote is a busy farm shop on the edge of a village, selling fruit, veg, cheese and bread to locals and day trippers.',
    feature: { h: 'Greenfield’s price rise', p: 'Seven pounds in ten of what Bramblecote sells comes from one wholesaler, Greenfield. Last week Greenfield announced a 25% price rise from next month, and it knows Bramblecote has nowhere else to go.',
      rows: [['Each month', 'Shop sales, less stock, wages and bills', '+£2,500', 'in'], ['Month 2 on', 'Greenfield’s 25% rise on £26,000 of stock', '−£6,500'], ['Each month', 'Balance after the rise', '−£4,000']] },
    numbers: [['Cash in the bank', '£3,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Shop sales', '£45,000 a month', 'Two thirds from regulars'], ['Greenfield', '£26,000 of stock a month', '70% of what the shop sells'], ['{{ped|Price elasticity}} of shoppers', '−0.7', 'Supermarkets are a car drive away'], ['Local growers', 'Eight within ten miles', 'Cheaper, but not yet suppliers']],
    fcNote: 'Month-end bank balance with Greenfield’s rise from month 2. On this forecast, Bramblecote stays inside its limit, but the balance falls £4,000 every month.',
    notes: [['Greenfield’s lorry was an hour late three times last month, and the boss won’t return my calls. I think they have cash trouble of their own.', 'Cath, who unpacks the deliveries'], ['The farmers up the road keep asking why we don’t buy their veg.', 'Joe, the shop manager']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Bramblecote goes into {{administration|administration}}.',
    job: 'Keep Bramblecote going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£3,000'], ['Overdraft limit', '−£20,000'], ['Shop sales', '£45,000 a month'], ['Greenfield', '£26,000 of stock, 25% dearer'], ['Normal trading', '+£2,500 a month'], ['Price elasticity', '−0.7'], ['Local growers', 'Eight, within ten miles']],
    diag: {
      supplier: ['One supplier holds all the power over it', 'Supplier power', 'good', 'Spot on', 'Greenfield supplies 70% of the stock and knows it can raise its prices, because Bramblecote can’t easily switch. With a choice of suppliers, the rise would be much harder to push through.'],
      demand: ['Fewer shoppers are visiting the shop', 'Falling demand', 'bad', 'Not this', 'Sales are steady at £45,000 a month, and the car park is busy at weekends. Customers aren’t the problem.'],
      staff: ['The shop pays far too much for its staff', 'High wages', 'bad', 'Not this', 'The wage bill is normal for a farm shop. What’s changing is the price of what’s on the shelves.'],
      prices: ['Its shelf prices don’t cover its stock any more', 'Pricing', 'meh', 'Half right', 'Raising prices would help to cover the rise. But the deeper problem is that one supplier can push prices up whenever it likes.']
    },
    judge: { supplier: 'You named the real problem: one supplier with all the power.', prices: 'Half right. Prices would help, but the real problem was relying on one supplier.', demand: 'The real problem was relying on one supplier, not demand.', staff: 'The real problem was relying on one supplier, not wages.' },
    moves: {
      local: { t: 'Buy from local growers instead', short: 'Local growers', d: 'Sign up three of the eight growers nearby. £2,000 to set up in month 1, then about £3,000 a month cheaper than Greenfield, from month 2.', w: 'From month 2', term: ['supplierpower', 'What’s supplier power?'] },
      passon: { t: 'Put shelf prices up 8%', short: 'Raise prices', d: 'Pass on part of the rise. About 5% of shoppers go to the supermarket, but the rest pay more: about £2,900 a month, from month 2.', w: 'From month 2', term: ['ped', 'What’s price elasticity?'] },
      prepay: { t: 'Prepay Greenfield to lock this month’s prices', short: 'Prepay Greenfield', d: 'Pay £24,000 now and Greenfield holds its old prices for six months, saving £3,300 a month from month 2.', w: 'Now' },
      cafe: { t: 'Open a café in the barn', short: 'Open a café', d: '£9,000 to fit it out now. It could add £2,200 a month from month 3.', w: 'Now', term: ['capex', 'What’s capital spending?'] },
      ownlabel: { t: 'Make jams and cakes to sell under your own label', short: 'Own-label food', d: 'The shop kitchen makes its own: about £1,800 a month extra from month 3.', w: 'From month 3' },
      ads: { t: 'Advertise on the village noticeboards and online', short: 'Advertising', d: '£3,000 now. About £700 a month of new sales from month 2.', w: 'Now' },
      hours: { t: 'Open an hour later every morning', short: 'Shorter hours', d: 'Saves £1,200 a month in wages after lost sales, from month 2. Staff lose hours.', w: 'From month 2', who: 'your shop staff' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£25,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £850 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'prepay|local': 'the price lock only works if you buy nearly everything from Greenfield' },
    cb: [{
      text: 'Greenfield Wholesale has gone into administration. Deliveries have stopped, and shelves are emptying.', status: 'Month 4: Greenfield goes under', past: 'Greenfield Wholesale went into administration in month 4.',
      line(h, past) {
        const out = [];
        if (h('local')) out.push(past ? 'Your local growers kept the shelves stocked: the shop lost only about £1,500 a month of sales.' : 'Your local growers keep the shelves stocked: the shop loses only about £1,500 a month of sales.');
        else out.push(past ? 'With nowhere else to buy from, the shop lost about £7,000 a month while it found new suppliers.' : 'With nowhere else to buy from, the shop loses about £7,000 a month while it finds new suppliers.');
        if (h('prepay')) out.push(past ? 'And the £24,000 you had paid in advance was lost in the collapse: £9,000 you never got back.' : 'And the £24,000 you paid in advance is lost in the collapse: £9,000 you never get back.');
        return out.join(' ');
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 2, label: 'Greenfield’s rise' }, { at: 4, label: 'Greenfield goes under' }];
      return [{ at: 2, label: 'Greenfield’s rise' }];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'local':
          if (has('passon')) return ['good', 'Fixed it', 'Local growers cut the cost of stock by £3,000 a month, and when Greenfield collapsed, the shelves stayed full. Raising prices 8% covered the rest of the rise.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Local growers were cheaper by £3,000 a month, and when Greenfield collapsed, the shelves stayed full.${r.parts.cash < 30 ? ` On its own, though, the balance still sank to ${at(r)}.` : ''}`];
        case 'passon':
          if (has('local')) return ['good', 'Fixed it', 'Only about 5% of shoppers went to the supermarket (PED −0.7). The rest paid 8% more, adding £2,900 a month towards Greenfield’s rise.'];
          return ['meh', ok ? 'Half the fix' : 'Not enough', 'Shoppers barely noticed an 8% rise, and it added £2,900 a month. But the shop still depended on Greenfield, and when it collapsed the shelves emptied.'];
        case 'prepay': return ['bad', ok ? 'Risky' : 'Backfired', 'Locking Greenfield’s prices saved £3,300 a month, but Greenfield failed in month 4. The shop lost £9,000 of its prepayment and had no one to buy from. Cath had said Greenfield looked short of cash.'];
        case 'cafe': return ['meh', ok ? 'Slow money' : 'Too slow', 'The café cost £9,000 in month 1, when cash was tightest, and earned £2,200 a month from month 3. A good idea for later, but it did nothing about Greenfield.'];
        case 'ownlabel': return ['meh', ok ? 'A small gain' : 'Not enough', 'Jams and cakes added about £1,800 a month from month 3, but they didn’t solve the supplier problem.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'The adverts cost £3,000 now and brought in only £700 a month. More shoppers wouldn’t fix paying 25% more for what was on the shelves.'];
        case 'hours': return ['bad', ok ? 'Small saving' : 'Not enough', 'Opening an hour later saved £1,200 a month, but shoppers lost an hour, and staff lost pay. It trimmed the bill without touching the problem.'];
        case 'loan':
          if (has('local')) return ['meh', 'Not needed', 'With local growers keeping the costs down, the loan only added interest, about £800 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried the shop through, but Greenfield still held all the power.'] : ['bad', 'Too slow', `The loan landed in month 3, but Greenfield’s collapse emptied the shelves, and the shop went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, Greenfield’s rise drained £4,000 a month and then it collapsed. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Greenfield Wholesale went into administration in month 4, as Cath had suspected. Shops that depended on it lost £7,000 a month of sales, and shops that had prepaid it lost their money too.',
    lesson: ['Never depend on one supplier', ['Greenfield could raise prices 25% because Bramblecote had nowhere else to go: that’s {{supplierpower|supplier power}} at work. And when Greenfield failed, a shop that relied on it for 70% of its stock was left with empty shelves.', 'Local growers cut costs and gave the shop a choice of suppliers. A small price rise covered the rest, since shoppers weren’t very {{ped|price sensitive}}. Prepaying one supplier made the risk bigger, not smaller.']],
    best: ideal => `Buy from local growers and put shelf prices up 8%. The growers cut £3,000 a month from stock bills, the price rise adds £2,900, and the shelves stay full when Greenfield fails. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'local growers and an 8% price rise',
    words: ['supplierpower', 'ped', 'capex', 'loan'],
    terms: {
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. Bramblecote’s shoppers are at −0.7: an 8% rise loses about 5% of them, so the shop takes in more money on what’s left.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'shoppers, growers and staff'
  };

  /* ================= Friday ================= */
  const fri = {
    day: 'Friday', dd: 'Fri', num: 25, level: 'Hard', pips: 4, wk: '', mins: 6,
    company: 'Quickmend Phone Repairs', name: 'Quickmend', art: 'phone', chart: { lo: -50000, hi: 60000 },
    pills: ['Phone repair', '3 shops', 'Trading 5 years', 'Head office costs'],
    hook: 'Three busy shops, but the company is bleeding cash. One shop looks like a loser. Is it?',
    lede: 'Quickmend mends cracked screens and dead batteries in three shops: Centre, Harbour and Eastgate. All three are busy, and the staff work hard. The company, though, loses money.',
    feature: { h: 'The shop that looks like a loser', p: 'On paper, each shop gets a third of the head office bill, £8,667 a month, and Eastgate shows a loss. But Eastgate earns £2,500 a month after its own parts, staff and rent. Closing it wouldn’t cut a penny of head office costs.',
      rows: [['Centre and Harbour', 'Earn after their own costs', '+£18,500', 'in'], ['Eastgate', 'Earns after its own costs', '+£2,500', 'in'], ['Each month', 'Head office, rent and systems', '−£26,000']] },
    numbers: [['Cash in the bank', '£8,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['Shops', '£21,000 a month in all', 'After parts, staff and shop rent'], ['Head office', '£26,000 a month', 'Offices, software, a van and managers'], ['Normal trading', '−£5,000 a month', 'All three shops busy'], ['Eastgate', 'Earns £2,500 a month', 'The smallest of the three']],
    fcNote: 'Month-end bank balance if nothing changes. On this forecast, Quickmend stays inside its limit, but the balance falls £5,000 every month.',
    notes: [['We pay for a big office and four managers, for three shops. The manager of Eastgate keeps saying it’s the head office that should shrink.', 'Priya, Eastgate shop manager'], ['The screens in the last two parts deliveries have been dodgy. A few came back already cracked.', 'Sam, Centre technician']],
    rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Quickmend goes into {{administration|administration}}.',
    job: 'Keep Quickmend going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£8,000'], ['Overdraft limit', '−£30,000'], ['Shops, after their own costs', '+£21,000 a month'], ['Head office', '−£26,000 a month'], ['Eastgate', 'Earns £2,500 a month'], ['Centre', 'Earns £10,000 a month'], ['Harbour', 'Earns £8,500 a month']],
    diag: {
      staff: ['Its repair staff are too slow and too dear', 'High wages', 'bad', 'Not this', 'The shops are busy, and each earns well after its own staff and rent. The wage bill in the shops isn’t the trouble.'],
      branch: ['One of its three shops is losing money', 'A loss-making branch', 'bad', 'Not this', 'Eastgate looks like a loss only after a third of head office is dumped on it. It actually earns £2,500 a month, so closing it would make things worse.'],
      overhead: ['Head office costs more than the shops can earn', 'High overheads', 'good', 'Spot on', 'The shops earn £21,000 a month between them, but head office, offices, software and managers cost £26,000. Quickmend is paying for a head office built for twice as many shops.'],
      demand: ['Too few people bring in phones for repair', 'Weak demand', 'meh', 'Half right', 'More repairs would help, and the shops have the space for them. But even busy shops can’t pay for a head office that costs this much.']
    },
    judge: { overhead: 'You named the real problem: head office costs too much.', demand: 'Half right. More repairs would help, but the real problem was head office costs.', staff: 'The real problem was head office costs, not the repair staff.', branch: 'The real problem was head office costs, not one shop.' },
    moves: {
      close: { t: 'Close the Eastgate shop', short: 'Close Eastgate', d: 'It loses £2,500 a month of income, costs £6,000 to leave the lease and pay off staff, and head office costs stay exactly as they are.', w: 'Now', who: 'your Eastgate staff', term: ['overheads', 'What are overheads?'] },
      overhead: { t: 'Move head office to a smaller unit', short: 'Smaller head office', d: 'A smaller unit, cheaper software and one fewer manager save about £4,500 a month, from month 2.', w: 'From month 2', term: ['overheads', 'What are overheads?'] },
      mailin: { t: 'Start a mail-in repair service', short: 'Mail-in repairs', d: 'Use spare bench time in the shops for customers anywhere. £5,000 to build the site and packaging now, then about £5,500 a month from month 3.', w: 'From month 3' },
      newshop: { t: 'Open a fourth shop', short: 'Fourth shop', d: '£15,000 to fit it out now. It takes months to build up customers, so it loses about £1,500 a month from month 3.', w: 'Now', term: ['capex', 'What’s capital spending?'] },
      cases: { t: 'Sell phone cases and chargers at the counter', short: 'Accessories', d: 'About £1,200 a month extra across three shops, from month 2.', w: 'From month 2' },
      price: { t: 'Put repair prices up 8%', short: 'Dearer repairs', d: 'Customers are used to the price, and most pay it: about £1,500 a month extra after the customers who go elsewhere.', w: 'From month 2', term: ['ped', 'What’s price elasticity?'] },
      ads: { t: 'Advertise on social media and local radio', short: 'Advertising', d: '£4,000 now. About £1,300 a month of new repairs from month 2.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£30,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,000 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'close|newshop': 'closing a shop and opening another at the same time makes no sense', 'close|mailin': 'the mail-in repairs would use the benches at Eastgate' },
    cb: [{
      text: 'Quickmend’s screen supplier sent a bad batch. Re-repairing screens that cracked a second time costs £2,500 a month.', status: 'Month 3: faulty screens', past: 'A bad batch of screens cost £2,500 a month from month 3.',
      line(h, past) {
        if (h('overhead')) return past ? 'It hurt, but a smaller head office left Quickmend with room to take it.' : 'It hurts, but a smaller head office leaves Quickmend with room to take it.';
        return past ? 'It cost £2,500 a month, on top of everything else.' : 'It costs £2,500 a month, on top of everything else.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Faulty screens' }, ...(has('mailin') ? [{ at: 3, label: 'Mail-in opens' }] : [])];
      return has('mailin') ? [{ at: 3, label: 'Mail-in opens' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'overhead':
          if (has('mailin')) return ['good', 'Fixed it', 'Head office had cost more than the shops earned. Moving to a smaller unit saved £4,500 a month, and mail-in repairs used spare bench time to earn £5,500 more.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The shops earned £21,000 a month and head office cost £26,000. Shrinking it saved £4,500 a month.${r.parts.cash < 30 ? ` On its own, though, the balance still sank to ${at(r)}.` : ''}`];
        case 'mailin':
          if (has('overhead')) return ['good', 'Fixed it', 'The shops had spare bench time, so mail-in repairs needed almost no new costs. It earned £5,500 a month from month 3, for £5,000 to build the site.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Mail-in repairs used spare bench time, and earned £5,500 a month from month 3. But head office still cost £5,000 a month more than the shops earned.'];
        case 'close': return ['bad', 'Made it worse', 'Eastgate earned £2,500 a month above its own costs, and head office costs didn’t shrink when it closed. Closing it lost that income and cost £6,000 to leave. Allocated overheads had made a good shop look bad.'];
        case 'newshop': return ['bad', ok ? 'Wrong battle' : 'Made it worse', 'A fourth shop cost £15,000 to fit out and lost money while it built up. It added to what head office had to support.'];
        case 'cases': return ['meh', ok ? 'A small gain' : 'Not enough', 'Accessories added about £1,200 a month, but head office was still costing £26,000 against £21,000 of shop income.'];
        case 'price': return ['meh', ok ? 'A small gain' : 'Not enough', 'Customers mostly paid the extra 8%, adding about £1,500 a month. It helped, but it couldn’t close a £5,000 gap on its own.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'The adverts cost £4,000 in month 1 and brought in only £1,300 a month. The shops weren’t short of customers: they were short of money after head office.'];
        case 'loan':
          if (has('overhead')) return ['meh', 'Not needed', 'With the smaller head office, the loan only added interest: about £900 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Quickmend through, but head office was still too big.'] : ['bad', 'Too slow', `The loan landed in month 3, but head office was still costing more than the shops earned, and Quickmend went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, head office kept costing £5,000 more than the shops earned, and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Sam was right about the screens. A bad batch cost £2,500 a month in free re-repairs. It hit every plan, but plans that had already shrunk head office had the room to take it.',
    lesson: ['Look at the costs that don’t go away', ['Eastgate looked like a loser because a third of head office was dumped on it. But {{overheads|overheads}} like these don’t go when a shop closes: Quickmend would have lost £2,500 a month of {{contribution|contribution}} and kept every penny of the bill.', 'The real problem was a head office built for twice as many shops. Shrinking it, and using spare bench time for mail-in repairs, fixed both ends of the gap.']],
    best: ideal => `Move head office to a smaller unit and start mail-in repairs. That’s £10,000 a month better from month 3, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a smaller head office and mail-in repairs',
    words: ['overheads', 'contribution', 'capex', 'ped'],
    terms: {
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. For phone repairs, most customers need a working phone and pay the price: an 8% rise loses only a few of them.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'customers, technicians and suppliers'
  };

  /* ================= Saturday ================= */
  const sat = {
    day: 'Saturday', dd: 'Sat', num: 26, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
    company: 'Corbel & Stone Builders', name: 'Corbel & Stone', art: 'bricks', chart: { lo: -50000, hi: 70000 },
    pills: ['Builders', '12 staff', 'Trading 14 years', 'Fixed-price jobs'],
    hook: 'Every job was quoted at a fixed price before bricks went up 25%. And one customer is about to dig in over the bill.',
    lede: 'Corbel & Stone builds extensions and small houses. Its work is good and its diary is full. Its customers all signed fixed-price contracts, quoted months ago.',
    feature: { h: 'The price that can’t move', p: 'A fixed-price contract means the customer pays the quoted price, whatever the job costs. When the quotes were written, materials cost £12,500 a month. Bricks, timber and cement are now 25% dearer, from month 2, and Corbel & Stone has to swallow the difference.',
      rows: [['Each month', 'Stage payments, less wages and overheads', '+£13,000', 'in'], ['Month 1', 'Materials, at the old price', '−£12,500'], ['Month 2 on', 'Materials, 25% dearer', '−£15,600']] },
    numbers: [['Cash in the bank', '£5,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['Stage payments', '£13,000 a month', 'After wages and overheads'], ['Materials', '£12,500 a month, then £15,600', 'Up 25% from month 2'], ['Mr Pell', 'Owes £24,000 for his extension', 'Due in stages from month 3'], ['Builders’ merchants', 'Will fix prices for four months', 'If you pay for the stock now']],
    fcNote: 'Month-end bank balance if the rise happens and everything else goes to plan. On this forecast, Corbel & Stone stays inside its limit, but only just. The notes say it may not go to plan.',
    notes: [['Mr Pell has been complaining about a crack in his new wall. He says he’ll pay when we’ve sorted it, and he’s getting a surveyor.', 'Hamish, site foreman'], ['Our contracts say nothing about what happens if materials go up. The new ones I’ve written do.', 'Rosa, who runs the office']],
    rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Corbel & Stone goes into {{administration|administration}}.',
    job: 'Keep Corbel & Stone going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£5,000'], ['Overdraft limit', '−£30,000'], ['Stage payments', '£13,000 a month'], ['Materials', '£12,500, then £15,600 a month'], ['Mr Pell', 'Owes £24,000 for his extension'], ['Merchants', 'Fix prices if you pay for stock now']],
    diag: {
      fixedprice: ['Its prices were fixed before materials got dearer', 'Fixed-price contracts', 'good', 'Spot on', 'Corbel & Stone agreed prices for jobs that will use materials costing 25% more. Every month on a fixed-price job now costs £3,100 more than the quote allowed for.'],
      demand: ['Too few people are asking for building work', 'Falling demand', 'bad', 'Not this', 'The diary is full, and every stage payment arrives. There’s plenty of work: it’s what the work costs that’s the trouble.'],
      staff: ['Its builders are too slow finishing the work', 'Low productivity', 'bad', 'Not this', 'Jobs are on schedule and the foreman is happy. Speed isn’t the leak.'],
      late: ['Customers hold back money long after the work’s done', 'Late payment', 'meh', 'Half right', 'Mr Pell is holding back £24,000, which hurts. But he’s holding it back over a dispute that began with the bill, and that’s a symptom of the pricing, not the cause.']
    },
    judge: { fixedprice: 'You named the real problem: fixed prices on rising costs.', late: 'Half right. Late payment hurt, but the real problem was fixed prices.', demand: 'The real problem was fixed prices on dearer materials, not demand.', staff: 'The real problem was fixed prices on dearer materials, not speed.' },
    moves: {
      clause: { t: 'Add a price-rise clause to every contract', short: 'Price-rise clause', d: 'Ask customers to sign that costs above 10% rise are shared. Most agree: about £7,000 a month extra from month 2, and a better chance Mr Pell pays.', w: 'From month 2', term: ['fixedprice', 'What’s a fixed-price contract?'] },
      buyahead: { t: 'Pay the merchants now to fix this month’s prices', short: 'Buy materials ahead', d: 'Pay £12,000 now for four months of stock. It saves the £3,100 a month rise in months 2 to 5, so you tie up cash now to save money later.', w: 'Now', term: ['forwardbuy', 'What’s buying ahead?'] },
      walk: { t: 'Walk away from the Mill Lane contract', short: 'Abandon a contract', d: 'Stop the loss-making job, paying a £15,000 penalty. You save about £4,000 a month in wages and materials from month 2.', w: 'Now', who: 'your builders' },
      subs: { t: 'Use cheaper subcontractors for the brickwork', short: 'Cheaper subs', d: 'Saves £2,500 a month from month 2. Poorer work means £3,000 a month of re-doing from month 3.', w: 'From month 2' },
      factor: { t: 'Sell the money Mr Pell owes to a factor', short: 'Factor Mr Pell’s bill', d: 'A factor pays £8,000 now, then you repay it with its fee, £8,300, in month 4.', w: 'Now', term: ['factoring', 'What’s factoring?'] },
      ads: { t: 'Advertise for new building work', short: 'Advertising', d: '£3,000 now. New deposits bring in about £1,000 a month from month 2, at today’s fixed prices.', w: 'Now' },
      overtime: { t: 'Ask the builders to work Saturdays', short: 'Saturday work', d: 'About £1,500 a month extra from month 2, as jobs finish earlier. The builders are already tired.', w: 'From month 2', who: 'your builders' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£30,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,000 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'clause|walk': 'you can’t add a clause to a contract you’ve walked away from', 'buyahead|walk': 'there’s no point stockpiling for a contract you’ve dropped' },
    cb: [{
      text: 'Mr Pell’s surveyor has found a crack, and he’s holding back £24,000 until it’s sorted. You get £6,000 less a month from month 3.', status: 'Month 3: Mr Pell holds back', past: 'Mr Pell held back his payments in month 3.',
      line(h, past) {
        if (h('clause')) return past ? 'With the price-rise clause agreed, Mr Pell had less to argue about. He held back only about £10,000.' : 'With the price-rise clause agreed, Mr Pell has less to argue about. He holds back only about £10,000.';
        return past ? 'He held back £24,000 in all: £6,000 a month for four months.' : 'He holds back £24,000 in all: £6,000 a month for four months.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Mr Pell holds back' }, ...(has('buyahead') ? [{ at: 5, label: 'Stock runs out' }] : [])];
      return has('buyahead') ? [{ at: 5, label: 'Stock runs out' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'clause':
          if (has('buyahead')) return ['good', 'Fixed it', 'The clause passed on the dearer materials: about £7,000 a month. And with it agreed, Mr Pell had less to argue about, so he held back only £10,000.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The clause passed on the dearer materials, about £7,000 a month, and it settled Mr Pell down a little.${r.parts.cash < 30 ? ` On its own, though, the balance still sank to ${at(r)}.` : ''}`];
        case 'buyahead':
          if (has('clause')) return ['good', 'Fixed it', 'Paying £12,000 in month 1 fixed this month’s prices for four months, saving £3,100 a month in months 2 to 5. Buying ahead paid off because the rise had already been announced.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Paying £12,000 now fixed this month’s prices for four months, saving £3,100 a month. But the contracts were still fixed, and Mr Pell was still holding back his money.'];
        case 'walk': return ['bad', 'Made it worse', 'The penalty cost £15,000 straight away, and it saved only £4,000 a month. Walking away from a job you’ve started costs more than it saves, and it sours your name.'];
        case 'subs': return ['meh', ok ? 'Small saving' : 'Not enough', 'Cheaper brickwork saved £2,500 a month, but poorer work meant £3,000 a month of re-doing from month 3. Pell’s crack was exactly that kind of job.'];
        case 'factor': return ['meh', ok ? 'Bought time' : 'Not enough', 'The factor paid £8,000 now, but you repaid £8,300 in month 4. It moved cash forward a little, and fixed nothing.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'More work at the old fixed prices wasn’t the answer: each new job just brought more of the same squeeze.'];
        case 'overtime': return ['meh', ok ? 'Tiring' : 'Not enough', 'Saturday work added £1,500 a month, but the builders were tired, and it didn’t touch why each job was losing money.'];
        case 'loan':
          if (has('clause')) return ['meh', 'Not needed', 'With the clause bringing in more money, the loan only added interest: about £900 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Corbel & Stone through, but the fixed prices were still squeezing it.'] : ['bad', 'Too slow', `The loan landed in month 3, but Mr Pell’s holdback and the dearer bricks had already hit, and the firm went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the dearer materials ate every pound, and Mr Pell held back £24,000. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Mr Pell, who had been grumbling about a crack, held back his payments, £6,000 a month for four months. A firm already squeezed by fixed prices had no slack for it, apart from the plans where the clause had given him less to argue about.',
    lesson: ['Don’t carry rising costs on a fixed price', ['A {{fixedprice|fixed-price contract}} puts all the cost risk on the builder. When bricks got 25% dearer, every job lost £3,100 a month. A {{escalation|price-escalation clause}} shares that risk, and it’s the fix for the next contract too.', '{{forwardbuy|Buying ahead}} helped for the contracts already signed, since the rise had been announced. Walking away, cheaper subs and adverts all added costs or risk of their own.']],
    best: ideal => `Add a price-rise clause to every contract and pay the merchants to fix prices for four months. The clause brings in £7,000 a month, and buying ahead saves £3,100 a month in months 2 to 5. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the price-rise clause and buying ahead',
    words: ['fixedprice', 'escalation', 'forwardbuy', 'factoring'],
    terms: {
      fixedprice: ['Fixed-price contract', 'A contract where the customer pays an agreed price however much the job ends up costing. It’s safe for the customer, and risky for the builder when costs rise.'],
      escalation: ['Price-escalation clause', 'A line in a contract that lets the price rise if the cost of materials or labour goes up beyond an agreed amount, so the cost is shared.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'builders, customers and suppliers'
  };

  /* ================= Sunday ================= */
  const sun = {
    day: 'Sunday', dd: 'Sun', num: 27, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
    company: 'Skylark Festival', name: 'Skylark', art: 'tent', chart: { lo: -100000, hi: 110000 },
    pills: ['Music festival', '6,000 tickets', 'Third year', 'One weekend'],
    hook: 'The bands want paying now, the fans pay later, and a field with no roof. Can Skylark get to the weekend?',
    lede: 'Skylark is a small music festival in a farmer’s field, with a stage, a food village and 6,000 fans. Everything it earns comes in one weekend, at the end of month 6.',
    feature: { h: 'Paying for a weekend', p: 'Skylark spends £19,000 a month for the first four months: bands, stage hire and the office. Its money comes at the gate, in month 6: £120,000 of tickets and bars. Until then, the bank balance only goes one way.',
      rows: [['Months 1 to 4', 'Bands and stage hire', '−£10,000 a month'], ['Each month', 'Office and running costs', '−£9,000'], ['Month 6', 'Festival: tickets and bars', '+£120,000', 'in']] },
    numbers: [['Cash in the bank', '£0'], ['{{overdraft|Overdraft}} limit', '£50,000'], ['Costs before the festival', '£94,000', 'Bands, stage and office'], ['Gate income', '£120,000 in month 6', '6,000 fans, tickets and bars'], ['Early-bird tickets', '2,400 at £15', 'Normally £20 at the gate'], ['Local firms', 'Would sponsor for £20,000', 'Banners and stage signs']],
    fcNote: 'Month-end bank balance with no help before the festival. On this forecast, Skylark goes past its limit in month 3, and the month 6 gate arrives far too late.',
    notes: [['Last year a storm cut the Saturday crowd by a quarter. We were lucky it was only one day.', 'Fran, the site manager'], ['Our headline band’s agent has been vague about the date. I’d have a plan B.', 'Dev, who books the acts']],
    rule: 'If the balance ends any month below −£50,000, the bank pulls the overdraft and Skylark goes into {{administration|administration}}.',
    job: 'Get Skylark to its festival weekend and keep as much profit and goodwill as you can. Today you can pick up to three moves.',
    glance: [['Cash now', '£0'], ['Overdraft limit', '−£50,000'], ['Running costs', '£9,000 a month'], ['Bands and stage', '£10,000 a month, months 1 to 4'], ['Gate income', '£120,000 in month 6'], ['Early-bird tickets', '2,400 at £15'], ['Sponsors', '£20,000 on offer']],
    diag: {
      cashflow: ['The money all comes long after the bills', 'Cash flow', 'meh', 'Half right', 'Skylark spends for five months before it earns anything, and that’s why the forecast fails. But it’s a timing problem, and the bigger danger is what could go wrong when the weekend finally arrives.'],
      risk: ['Everything rides on one weekend’s weather and bands', 'Risk', 'good', 'Spot on', 'Skylark earns all its income from one weekend. Rain can cut the crowd, and a cancelled act can force refunds. With no protection, one bad weekend sinks the year.'],
      price: ['Its tickets cost too much for a small festival', 'Pricing', 'bad', 'Not this', 'At £20 at the gate, Skylark is priced like the festivals near it, and last year it nearly sold out. Cheaper tickets would only earn less.'],
      costs: ['Its bands and stage cost far more than they should', 'High costs', 'bad', 'Not this', 'The bands are what fans buy tickets for, and the costs are normal for a festival this size. Cutting them would cut the crowd.']
    },
    judge: { risk: 'You named the real problem: one weekend, with no protection.', cashflow: 'Half right. The timing hurt, but the real danger was relying on one weekend.', price: 'The real problem was one weekend of risk, not the price.', costs: 'The real problem was one weekend of risk, not costs.' },
    moves: {
      presale: { t: 'Sell early-bird tickets at £15', short: 'Early-bird tickets', d: 'Sell 2,400 at £15 in months 2 and 3: £36,000 early. Some of these fans would have paid £20, so the gate loses £30,000 at the festival.', w: 'Months 2 and 3', term: ['presales', 'What are pre-sales?'] },
      insure: { t: 'Buy event insurance', short: 'Event insurance', d: '£7,000 now. It pays out if bad weather cuts the crowd, or if a headline act cancels.', w: 'Now', term: ['insurance', 'What’s insurance?'] },
      sponsors: { t: 'Sign the local sponsors', short: 'Local sponsors', d: 'Local firms pay £20,000 in month 3, for banners and stage signs.', w: 'Month 3' },
      discount: { t: 'Offer half-price tickets at the gate', short: 'Half-price gate', d: 'Fill the field with locals at £10. It earns £12,000 less at the festival.', w: 'Month 6' },
      cheapstage: { t: 'Hire a smaller stage and fewer bands', short: 'Smaller stage', d: 'Saves £3,000 a month in months 1 to 4, but fewer fans come: the gate loses £18,000.', w: 'Months 1 to 4' },
      merch: { t: 'Print festival T-shirts and mugs', short: 'Merchandise', d: 'Sell about £8,000 more at the festival, for almost nothing up front.', w: 'Month 6' },
      ads: { t: 'Advertise to festival fans online', short: 'Advertising', d: '£5,000 now. New fans add about £9,000 at the festival.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£40,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,500 a month from month 4, plus fees.', w: 'Month 3', term: ['loan', 'How do loans work?'] },
      staff: { t: 'Use volunteer stewards instead of paid ones', short: 'Volunteer stewards', d: 'Saves £2,000 a month from month 2. Volunteers are keen, but a crowd of 6,000 needs trained people.', w: 'From month 2', who: 'your stewards' },
      second: { t: 'Add a second festival day', short: 'Second day', d: 'Costs £4,000 a month in months 3 to 5 for the stage and security, and adds £30,000 of tickets and bars in month 6.', w: 'Months 3 to 5' }
    },
    clash: { 'presale|discount': 'early-bird buyers have already had their cheaper tickets', 'insure|cheapstage': 'the insurer won’t cover a stage built to the cheapest spec' },
    cb: [{
      text: 'The forecast for festival weekend is the wettest in years. Walk-up ticket sales will be down by £30,000.', status: 'Month 3: a wet forecast', past: 'A wet forecast in month 3 cut walk-up ticket sales by £30,000.',
      line(h, past) {
        if (h('insure')) return past ? 'But your event insurance paid out £24,000 for the rained-off day.' : 'But your event insurance will pay out £24,000 for the rained-off day.';
        if (h('presale')) return past ? 'Fans who had bought early-bird tickets had already paid, so the loss was only £22,000.' : 'Fans who bought early-bird tickets have already paid, so the loss is only £22,000.';
        return past ? 'With no protection, the loss was the full £30,000.' : 'With no protection, the loss is the full £30,000.';
      }
    }, {
      text: 'The headline band’s agent has pulled out. A replacement costs £15,000, and fans who bought for the headliner want refunds.', status: 'Month 5: the headliner cancels', past: 'The headline band cancelled in month 5.',
      line(h, past) {
        const out = [h('presale') ? (past ? 'Refunds and a replacement band cost £27,000, as many early-bird fans asked for their money back.' : 'Refunds and a replacement band cost £27,000, as many early-bird fans ask for their money back.') : (past ? 'A replacement band cost £15,000, and there were no early refunds to pay.' : 'A replacement band costs £15,000, and there are no early refunds to pay.')];
        if (h('insure')) out.push(past ? 'The insurance paid £22,000 towards it.' : 'The insurance pays £22,000 towards it.');
        return out.join(' ');
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (seen >= 1) out.push({ at: 3, label: 'Wet forecast' });
      if (seen >= 2) out.push({ at: 5, label: 'Headliner cancels' });
      if (!seen && has('sponsors')) out.push({ at: 3, label: 'Sponsors pay' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived, all = has('presale') && has('insure') && has('sponsors');
      switch (id) {
        case 'presale':
          if (!ok) return ['good', 'Right idea', 'Early-bird tickets brought in cash when it was needed, but your other moves left too little to survive the weekend’s risks.'];
          return ['good', all ? 'Fixed it' : 'The key move', 'Early-bird tickets brought in £36,000 in months 2 and 3, just when the bank balance was falling. The fans had already paid, so the rain cut less.'];
        case 'insure':
          if (!ok) return ['good', 'Right idea', 'Insurance would have paid out for both mishaps, but the rest of the plan left too little cash to get there.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'The £7,000 premium looked like a waste until the weather and the headliner both let Skylark down. Insurance paid £24,000 for the rain and £22,000 for the cancelled band.'];
        case 'sponsors':
          if (!ok) return ['good', 'Right idea', 'Sponsors’ £20,000 helped, but the plan needed more to survive until the weekend.'];
          return ['good', all ? 'Fixed it' : 'A smart move', 'Sponsors paid £20,000 in month 3, for banners and stage signs. It was money for nothing, and it arrived just when the balance dipped.'];
        case 'discount': return ['bad', 'Made it worse', 'Half-price tickets filled a few more places, but gave away £12,000 at the gate, and the rain cut sales anyway.'];
        case 'cheapstage': return ['bad', 'Made it worse', 'The smaller stage saved £12,000 over four months, and cost £18,000 of tickets. Fans came for the bands.'];
        case 'merch': return ['meh', ok ? 'A small gain' : 'Too late', 'Merchandise added £8,000 at the festival, but the festival is in month 6. It couldn’t help with the cash crunch in months 3 to 5.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Too late', 'The adverts cost £5,000 now and added £9,000 at the gate in month 6. It couldn’t help with the cash crunch in months 3 to 5.'];
        case 'loan':
          if (all) return ['meh', 'Not needed', 'With early-bird money and the sponsors in, the loan only added interest and fees: about £4,000.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Skylark to the weekend, but it left it open to every risk, and the fees ate £4,000.'] : ['bad', 'Too slow', `The loan landed in month 3, but Skylark was still spending, and it went under in month ${r.breach}.`];
        case 'staff': return ['bad', ok ? 'Risky' : 'Not enough', 'Volunteers saved £2,000 a month, but 6,000 fans need trained stewards, and the volunteers were stretched.'];
        case 'second': return ['meh', ok ? 'A gamble' : 'Too much too soon', 'A second day cost £12,000 across months 3 to 5, and brought in £30,000 in month 6: a good profit, but more cash out when cash was already tight, and more weekend to rain on.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, Skylark spent for months with nothing coming in. The balance went past the limit in month ${r.breach}.`,
    clue: 'Both warnings came true. In month 3 the weather forecast turned wet, and walk-up ticket sales were cut by £30,000. In month 5 the headline band pulled out. Plans that had early-bird money and insurance had a cushion. Plans that hadn’t paid for the weekend’s risk.',
    lesson: ['Get the cash in early and cover the risk', ['Skylark’s real danger was {{risk|risk}}: all of a year’s income depends on one weekend. Early-bird tickets turned a future {{presales|pre-sale}} into cash during the dip, and local sponsors added money for nothing. Then {{insurance|insurance}} paid for the two things that went wrong.', 'A loan would have bought time but left the festival open to every risk. Smaller stages and cheaper tickets cut what fans came for.']],
    best: ideal => `Sell early-bird tickets, buy event insurance and sign the local sponsors. The pre-sales and sponsors carry Skylark through the dip, and insurance pays for the rain and the cancelled band. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'early-bird tickets, insurance and sponsors',
    words: ['risk', 'presales', 'insurance', 'overdraft', 'loan'],
    terms: {
      risk: ['Risk', 'The chance that something goes wrong, and how much it would cost. A business can avoid it, spread it, or pay someone else, like an insurer, to carry it.'],
      presales: ['Pre-sales', 'Selling tickets or products before they’re delivered. The customer pays early, so the business gets its cash sooner, though it often gives a discount for that.'],
      insurance: ['Insurance', 'Paying a small, certain amount to cover a big, uncertain loss. An insurer pays out if the thing you’ve insured against, like rain or a cancelled act, happens.']
    },
    peopleWho: 'your stewards',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'fans, bands and staff'
  };

  return { terms, days: { mon3: mon, tue3: tue, wed3: wed, thu3: thu, fri3: fri, sat3: sat, sun3: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS3;
