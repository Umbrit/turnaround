/* Turnaround: the words for the eighth week of Daily Cases. Every company and person here is made up.
   Same shape as words.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. Figures in the verdicts are worked out from cases8.js. */
const WORDS8 = (f, CASES) => {
  const { gbp, num = v => Math.round(v).toLocaleString('en-GB') } = f;
  const C = Object.fromEntries(CASES.map(K => [K.id, K]));
  const every = () => true, none = () => false;
  const near = (v, to = 50) => gbp(Math.round(v / to) * to);
  const lostTail = (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`;

  /* glossary words used on more than one day this week (earlier weeks' shared words work here too) */
  const terms = {
    limitingfactor: ['Limiting factor', 'The one thing a business can’t get enough of, which stops it from making more: space, machine time, skilled people or materials. Use it where it earns the most.'],
    bottleneck: ['Bottleneck', 'The slowest step in the process. Everything queues for it, so speeding up any other step only makes the queue longer.'],
    disruption: ['Disruption', 'When new technology does an old job so cheaply or so easily that the businesses built on the old way lose most of their customers.'],
    niche: ['Niche market', 'A small, specialised part of a market. There are fewer customers, but they’ll often pay more for someone who understands exactly what they need.'],
    diversify: ['Diversification', 'Going into new products and new markets, often to spread risk. It’s the riskiest box in Ansoff’s matrix, because everything about it is new at once.'],
    opportunity: ['Opportunity cost', 'What you give up when you choose one thing over another. An hour or a pound spent on one idea can’t be spent on the next best one.'],
    external: ['External factors', 'Things outside a business’s control that change how it does, such as the weather, new laws, road works or the economy.']
  };

  /* ================= Monday ================= */
  const mon = (() => {
    const at = has => C.mon8.model({ has, cb: every })[6], idle = at(none), P = C.mon8.calc;
    return {
      day: 'Monday', dd: 'Mon', num: 56, level: 'Gentle', pips: 1, wk: '', mins: 5,
      company: 'Barleymow Tavern', name: 'Barleymow', art: 'pub', chart: { lo: -30000, hi: 20000 },
      pills: ['Pub', '11 staff', 'Trading 30 years', 'Busy, but losing money'],
      hook: 'The bar is packed and the Sunday roasts sell out. It still loses money every month. What isn’t adding up?',
      lede: 'Barleymow Tavern is the kind of pub where everybody knows everybody. It’s busy, the food is good, and Donna, the landlady, hasn’t had a day off since May. It still loses £2,000 a month, and she can’t see why.',
      feature: { h: 'The missing £4,000', p: 'Each month Barleymow buys £19,500 of food and drink. The sales in its tills should only use up £15,500 of it. The rest is drink that goes somewhere else: free pints for friends, heavy measures, bottles out of the back door, and mistakes nobody writes down.',
        rows: [['Each month', 'Food and drink it buys', '£19,500'], ['Each month', 'What its sales should use', '£15,500'], ['Each month', 'Gone, and nobody knows where', '£4,000']] },
      numbers: [['Cash in the bank', '£3,500'], ['{{overdraft|Overdraft}} limit', '£8,000'], ['Sales', '£44,000 a month', 'Drinks £31,000 and food £13,000, after {{vat|VAT}}'], ['Wages', '£16,000 a month', 'Most of the staff are part-time'], ['Rent, energy and bills', '£10,500 a month'], ['Last time anyone counted the stock', 'Nobody remembers', 'All 11 staff share one till login']],
      fcNote: 'Month-end bank balance if nothing changes: Barleymow loses £2,000 a month. On this forecast, it goes past its limit in month 6.',
      notes: [['The brewery’s rep says malt, gas and lorry drivers all cost more now. I asked if our prices were safe, and there was a very long pause.', 'Donna, landlady']],
      rule: 'If the balance ends any month below −£8,000, the bank pulls the overdraft and Barleymow goes into {{administration|administration}}.',
      job: 'Keep Barleymow going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£3,500'], ['Overdraft limit', '−£8,000'], ['Sales', '£44,000 a month'], ['Food and drink bought', '£19,500 a month'], ['Food and drink sold', 'Should use £15,500'], ['Missing', '£4,000 of drink a month'], ['Tills', 'One login for all 11 staff'], ['Loss', '£2,000 a month']],
      diag: {
        quiet: ['Fewer people are going out to the pub these days', 'Quiet nights', 'bad', 'Not this', 'True in plenty of towns, but not here. Barleymow takes £44,000 a month, more than it did last year. There are plenty of people at the bar.'],
        vanish: ['Stock is disappearing before anyone pays for it', 'Vanishing stock', 'good', 'Spot on', 'Barleymow buys £19,500 of food and drink a month and sells what should take £15,500. More than a quarter of its drink never reaches the till. Plug that leak, and a £2,000 loss becomes a £2,000 profit.'],
        dear: ['Its beer and spirits cost far too much to buy in', 'Dear drink', 'meh', 'Half right', 'The drink bill does look big: £14,700 a month for £31,000 of sales. But the brewery’s prices are normal. It only looks dear because Barleymow pays for £4,000 of drink a month that it never sells.'],
        staff: ['It has too many staff behind the bar on quiet nights', 'High wages', 'bad', 'Not this', 'Wages are £16,000 a month, about what a pub this busy needs. It’s the stock bill that doesn’t add up.']
      },
      judge: { vanish: 'You named the real problem: stock is disappearing before anyone pays for it.', dear: 'Half right. Drink looks dear because so much of it disappears.', quiet: 'The real problem was vanishing stock, not quiet nights.', staff: 'The real problem was vanishing stock, not wages.' },
      moves: {
        happy: { t: 'Start a happy hour', short: 'Happy hour', d: 'Cheaper drinks from five to seven on weekdays, to fill the quiet hours. It should bring in £2,200 more sales a month.', w: 'Now' },
        cctv: { t: 'Put cameras over the bar', short: 'Cameras', d: '£3,600 now for cameras above the tills and the cellar door. The bar staff aren’t happy about it.', w: 'Now', who: 'your bar staff' },
        count: { t: 'Count the stock every week', short: 'Stock counts', d: 'A stocktaker counts every barrel and bottle on Mondays, and checks it against what the tills say was sold. £475 a month.', w: 'From month 1', term: ['shrinkage', 'What’s shrinkage?'] },
        beer: { t: 'Switch to a cheaper brewery', short: 'Cheaper brewery', d: 'Its drinks cost 7% less, and it’ll fix the price for a year. Regulars will have to say goodbye to their usual pint.', w: 'Now' },
        sack: { t: 'Sack the bar manager', short: 'Sack the manager', d: 'You’re almost sure who’s behind it. Let them go today, with no warnings and no investigation.', w: 'Now', term: ['unfair', 'Can you do that?'], who: 'your staff' },
        quiz: { t: 'Start a weekly quiz night', short: 'Quiz night', d: 'Quiz, pies and prizes every Tuesday. It should bring in £1,800 more sales a month, and costs £600 to run.', w: 'From month 1' },
        logins: { t: 'Give all 11 staff their own till login', short: 'Till logins', d: 'Every drink is rung in under somebody’s name, and a free one needs a reason. £900 to set up, then £80 a month.', w: 'From month 1' },
        prices: { t: 'Put 30p on a pint', short: 'Dearer drinks', d: 'From £5.20 to £5.50, and about 6% on everything else behind the bar.', w: 'Now', term: ['ped', 'What’s price elasticity?'] }
      },
      clash: { 'happy|prices': 'a happy hour cuts prices, and this puts them up' },
      cb: [{
        text: 'The brewery has put its prices up by 8%. It says malt, gas and lorry drivers all cost more.', status: 'Month 3: dearer beer', past: 'The brewery put its prices up by 8% in month 3.',
        line(h, past) {
          if (h('beer')) return past ? 'You’d already moved to a brewery with a fixed price, so you didn’t pay a penny more.' : 'You’ve already moved to a brewery with a fixed price, so you don’t pay a penny more.';
          const x = at(h);
          if ((h('count') || h('logins') || h('cctv')) && x.extra < idle.extra) return past ? `With less going missing, it added ${gbp(x.extra)} a month to the drink bill, not ${gbp(idle.extra)}.` : `With less going missing, it adds ${gbp(x.extra)} a month to the drink bill, not ${gbp(idle.extra)}.`;
          return past ? `It added ${gbp(x.extra)} a month to the drink bill, and ${gbp(x.gone * P.rise)} of that was for drink nobody ever paid for.` : `It adds ${gbp(x.extra)} a month to the drink bill, and ${gbp(x.gone * P.rise)} of that is for drink nobody will ever pay for.`;
        }
      }],
      marks({ seen }) { return seen ? [{ at: 3, label: 'Dearer beer' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, x = at(has), gone = gbp(x.gone), found = has('count') || has('logins');
        switch (id) {
          case 'count':
            if (!ok) return ['good', 'Right idea', `The counts were working: what went missing fell from £4,000 a month to ${gone}. But your other move left too little cash.`];
            return has('logins') ? ['good', 'Fixed it', `Every Monday the count showed what had gone, and from which night. With a name on every sale, it was easy to ask why. What went missing fell from £4,000 a month to ${gone}.`]
              : ['good', 'The key move', `Once everyone knew somebody was counting, what went missing fell from £4,000 a month to ${gone}. But with all 11 staff sharing one login, it was hard to say where the rest went.`];
          case 'logins':
            if (!ok) return ['good', 'Right idea', `With a name on every sale, free pints for friends dried up, and what went missing fell to ${gone} a month. But your other move left too little cash.`];
            return has('count') ? ['good', 'Smart extra', 'With a name on every sale, free pints for friends dried up almost overnight. The count showed what was missing, and the logins showed who to ask.']
              : ['good', 'Half the fix', `With a name on every sale, free pints for friends dried up, and what went missing fell from £4,000 a month to ${gone}. But nobody was counting the barrels, so nobody could find the rest.`];
          case 'cctv': return ['meh', ok ? 'Helped, at a price' : 'Not enough', 'The cameras stopped bottles going out of the back door, about £3 in every £10 that went missing. But a camera can’t spot a heavy measure or a mistake, it cost £3,600, and honest staff felt spied on.'];
          case 'beer': return ['meh', ok ? 'Hardly helped' : 'Not enough', `It saved about ${near(-x.extra)} a month and dodged the price rise. But some regulars wanted their usual pint, and the sales that left with them cost £1,700 a month. ${found || has('cctv') ? 'It’s better to stop drink vanishing than to buy cheaper drink.' : 'And cheaper beer went missing just as fast.'}`];
          case 'sack': return ['bad', ok ? 'A hunch isn’t proof' : 'Made it worse', 'It was never just one person, so stock kept going missing. Covering the shifts cost £600 a month, and settling a claim for {{unfair|unfair dismissal}} cost £7,500 in month 4.'];
          case 'quiz': return [ok ? 'good' : 'meh', ok ? 'A nice extra' : 'Not enough', `Quiz night filled the quietest evening of the week, and made about £550 a month after pies, prizes and extra staff. ${found ? 'More customers are worth having once you stop pouring away what they pay for.' : `But ${gone} of drink was still vanishing every month, so it was like topping up a bucket with a hole in it.`}`];
          case 'happy': return ['bad', ok ? 'Busier, not richer' : 'Made it worse', 'It added £2,200 of sales a month but used £2,300 more stock, because regulars who’d have paid full price just came in earlier. And the busier the bar, the more went missing.'];
          case 'prices': return ['meh', ok ? 'Helped a little' : 'Not enough', 'People bought about 6% fewer drinks (PED −1.1), so dearer pints added only about £400 a month. Nobody pays an extra 30p for a pint that’s given away.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, £4,000 of drink kept vanishing every month. Then the brewery’s prices went up, so even the drink nobody paid for cost more, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the brewery put its prices up in month 3. The long pause in Donna’s note was the warning. When the things you buy get dearer, the things you waste get dearer too. Plans that had already plugged the leak hardly noticed.',
      lesson: ['You can’t fix what you don’t count', ['Barleymow wasn’t short of customers. It was paying for £4,000 of drink a month that nobody bought. That’s called {{shrinkage|shrinkage}}: theft, freebies, waste and honest mistakes. No bill ever arrives for it, so nobody notices until somebody counts.', 'The two halves of the fix need each other. A count tells you what’s missing, and a name on every sale tells you why. More customers, dearer pints or cheaper beer all just pour more into a leaky barrel.']],
      best: ideal => `Count the stock every week, and give every member of staff their own till login. The count shows what’s missing and the logins show where it went, so £9 in every £10 of the leak stops. When the brewery’s prices go up, you’re paying only for drink you sell. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'stock counts and till logins',
      words: ['shrinkage', 'unfair', 'contribution', 'ped', 'vat', 'cashflow'],
      terms: {
        shrinkage: ['Shrinkage', 'Stock a business has paid for that goes missing before it’s sold: stolen, broken, given away or miscounted. Shops and pubs plan for a little of it, and look for the cause when it’s a lot.'],
        unfair: ['Unfair dismissal', 'Sacking someone without a fair reason, or without following a fair process. Staff can take the business to an employment tribunal, and most claims end with the business paying compensation.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.1, a 6% price rise loses a little over 6% of sales, so revenue hardly moves. Demand is just price elastic.']
      },
      profitTail: lostTail,
      everyone: 'staff, regulars and suppliers'
    };
  })();

  /* ================= Tuesday ================= */
  const tue = (() => {
    const at = (has, cb = every) => C.tue8.model({ has, cb }), P = C.tue8.calc, paid = has => at(has).slice(1).reduce((a, x) => a + x.claim, 0);
    return {
      day: 'Tuesday', dd: 'Tue', num: 57, level: 'Steady', pips: 2, wk: '', mins: 5,
      company: 'Thimblewick Fabrics', name: 'Thimblewick', art: 'fabric', chart: { lo: -30000, hi: 20000 },
      pills: ['Fabric shop', '4 staff', 'Trading 19 years', 'Half its sales gone'],
      hook: 'The street outside is a building site, and the café next door has already given up. Can you keep this shop open?',
      lede: 'Thimblewick sells fabric, buttons and patterns on Cable Street. For 19 years people have popped in on their way to somewhere else. Then, two months ago, the council dug up the road to lay tram tracks.',
      feature: { h: 'Behind the barriers', p: 'There’s nowhere to park, the bus stop has moved, and the shop is hidden behind a metal fence. The council says the works will finish in month 3. Sales have nearly halved, but the bills haven’t changed at all.',
        rows: [['Before', 'Sales each month', '£24,000', 'in'], ['Now', 'Sales each month', '£13,000', 'in'], ['Each month', 'Wages, rent, rates and bills', '−£10,400']] },
      numbers: [['Cash in the bank', '£5,000'], ['{{overdraft|Overdraft}} limit', '£10,000'], ['Fabric, thread and patterns', '45p in every £1', 'So 55p is left to pay the other bills'], ['Before the works', 'Made £2,800 a month'], ['Now', 'Loses £3,250 a month'], ['The council’s tram works fund', '60% of lost profit', 'Up to £17,000, but you have to ask for it']],
      fcNote: 'Month-end bank balance if the works finish in month 3, as the council says. On this forecast, Thimblewick just about hangs on.',
      notes: [['One of the tram crew came in for a button. There’s an old water main under Cable Street, apparently, and it isn’t on any of their maps.', 'Bea, shop assistant']],
      rule: 'If the balance ends any month below −£10,000, the bank pulls the overdraft and Thimblewick goes into {{administration|administration}}.',
      job: 'Keep Thimblewick going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£5,000'], ['Overdraft limit', '−£10,000'], ['Sales', '£13,000 a month, was £24,000'], ['Fabric and thread', '45p in every £1'], ['Wages, rent and bills', '£10,400 a month'], ['Loss', '£3,250 a month'], ['Tram works', 'Due to finish in month 3'], ['Tram works fund', '60% of lost profit, if you ask']],
      diag: {
        sew: ['Fewer people want to make their own clothes now', 'A fading hobby', 'bad', 'Not this', 'Sales had grown for three years before the works began, and people still ring to ask how they can get to the shop.'],
        rent: ['Its rent and wages are too high for its size', 'High costs', 'bad', 'Not this', 'They’re £10,400 a month, and for years the shop paid them and still made £2,800. The bills haven’t changed. The street has.'],
        place: ['It depends far too much on people who happen to walk past', 'Passing trade', 'meh', 'Half right', 'It does, and that’s why the works hurt so much. But for 19 years passing trade paid every bill. What changed is that people can’t walk past any more.'],
        works: ['The tram works have cut off its customers', 'The tram works', 'good', 'Spot on', 'Sales were £24,000 a month until the road was dug up, and they’ve nearly halved since. There’s nothing wrong with the shop. It’s an {{external|external factor}}: something the business didn’t cause and can’t stop.']
      },
      judge: { works: 'You named the real problem: the tram works have cut off its customers.', place: 'Half right. Passing trade paid the bills for 19 years, until the works stopped people passing.', sew: 'The real problem was the tram works, not sewing.', rent: 'The real problem was the tram works, not the rent and wages.' },
      moves: {
        sale: { t: 'Sell old stock at half price', short: 'Half-price sale', d: 'Clear out the back room for £3,500 now. Customers who stock up today won’t need more fabric for a while.', w: 'Now' },
        claim: { t: 'Claim from the tram works fund', short: 'Claim the fund', d: 'It pays back 60% of the profit you’ve lost, about two months later. An accountant will prove your losses for £800.', w: 'Money from month 3', term: ['compensation', 'What’s compensation?'] },
        close: { t: 'Shut until the works are over', short: 'Shut for now', d: 'Let the staff go with £3,800 of redundancy pay, and save £5,700 a month on wages and bills. Rent and rates still have to be paid.', w: 'From month 2', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' },
        court: { t: 'Take the council to court', short: 'Sue the council', d: 'A solicitor will demand every penny you’ve lost. £3,000 in each of months 1 and 2, and it could take a year.', w: 'Months 1 and 2' },
        classes: { t: 'Run sewing classes in the shop', short: 'Sewing classes', d: 'People learn to make a bag or a skirt. £1,500 now for sewing machines and tables, then about £900 a month after paying the teacher.', w: 'From month 1' },
        stall: { t: 'Take a stall in the indoor market', short: 'Market stall', d: 'It’s ten minutes’ walk away and full of shoppers. £1,200 for shelves and a card machine, then £900 a month in rent.', w: 'From month 1', term: ['footfall', 'What’s footfall?'] },
        online: { t: 'Sell fabric online', short: 'Online shop', d: 'Build a website and post fabric all over the country. £4,000 now. Orders start in month 2, and it’ll take time to get known.', w: 'From month 2' },
        signs: { t: 'Put up “We’re open” signs', short: 'Open signs', d: 'Banners on the fence and boards at both ends of the street. £500 now, to win back about £900 of sales a month.', w: 'Now' }
      },
      clash: { 'close|stall': 'you’d have no staff left to run the stall', 'close|sale': 'a shop that’s shut can’t hold a sale', 'close|signs': 'a shop that’s shut can’t say it’s open', 'close|classes': 'there’s nowhere to hold a class if the shop is shut' },
      cb: [{
        text: 'The crew has hit an old water main. The works won’t finish this month after all, and now the pavement is shut too.', status: 'Month 3: the works overrun', past: 'The works overran in month 3, and the pavement shut too.',
        line(h, past) {
          if (h('close')) return past ? 'Your shop was already shut, but now it couldn’t open again in month 4.' : 'Your shop is already shut, but now it can’t open again in month 4.';
          const out = [past ? `The shop’s sales fell to about ${gbp(at(h)[4].shop)} a month.` : `The shop’s sales fall to about ${gbp(at(h)[4].shop)} a month, with no end in sight.`];
          if (h('stall')) out.push(past ? 'The market stall was nowhere near it, and stayed as busy as ever.' : 'The market stall is nowhere near it, and it’s as busy as ever.');
          if (h('claim')) out.push(past ? 'The fund paid 60% of the extra lost profit too, two months later.' : 'The fund will pay 60% of the extra lost profit too, in two months’ time.');
          return out.join(' ');
        }
      }],
      marks({ seen }) { return seen ? [{ at: 3, label: 'Works overrun' }] : [{ at: 3, label: 'Works should finish', dim: true }]; },
      verdict(id, r, has) {
        const ok = r.survived, early = r.breach && r.breach <= 3;
        switch (id) {
          case 'claim':
            if (!ok) return ['good', 'Right idea', 'The fund pays about two months late, and your other move used up the cash before most of it arrived.'];
            return ['good', has('stall') ? 'Fixed it' : 'The key move', `An £800 accountant’s bill brought back ${gbp(paid(has))} by month 6. The fund was there all along, but it only paid the shops that asked.`];
          case 'stall':
            if (!ok) return ['good', has('court') ? 'Right idea' : 'Nearly', `By month 3 the stall was making ${gbp(P.stall[3] * P.margin - P.stallRent)} a month after stock and rent, wherever the diggers went. ${has('court') ? 'But your solicitor had already spent the cash.' : 'But the shop on Cable Street was still losing more than that.'}`];
            return ['good', has('claim') ? 'Smart extra' : 'Smart move', `If customers can’t get to the shop, take the shop to the customers. By month 3 the stall was making ${gbp(P.stall[3] * P.margin - P.stallRent)} a month after stock and rent, and the closed pavement made no difference to it.`];
          case 'sale': return ok ? ['meh', 'Bought some time', 'It raised £3,500 when you needed it. But customers stocked up, so sales were £1,200 lower in each of months 2 and 3, and you can only clear the back room once.'] : ['meh', 'Only a stopgap', 'It raised £3,500 in month 1, but customers stocked up, so sales were £1,200 lower in each of the next two months. The road was still shut when the money ran out.'];
          case 'close': return ['bad', ok ? 'Cost more than it saved' : 'Made it worse', 'Rent and rates don’t stop when you lock the door. Shutting saved £5,700 a month on wages and bills, but it gave up sales that were still paying towards the rent, and it cost £3,800 in redundancy pay. The people who knew the shop best lost their jobs.'];
          case 'court': return ['bad', 'Too slow, too dear', 'A court case takes a year or more, and Thimblewick didn’t have a year. The £6,000 went on letters. Meanwhile the council already had a fund that paid in two months.'];
          case 'classes': return ['meh', ok ? 'Helped a little' : 'Not enough', `People will cross a building site for something they’ve booked. Classes made £900 a month${early ? '' : ', until the pavement shut and half of them stopped coming'}. They gave people a reason to come, but they couldn’t move the shop away from the diggers.`];
          case 'online': return ['meh', ok ? 'Good, but slow' : 'Too slow', `Online orders didn’t care about the road, and they were growing every month. But the website cost £4,000 before it sold a thing. ${ok ? 'By month 6 it still hadn’t quite paid that back.' : 'It needed longer than Thimblewick had.'}`];
          case 'signs': return ['meh', ok ? 'Worth doing' : 'Not enough', 'Some customers really had thought you were shut, so £500 of signs brought back £900 of sales a month. Worth every penny, but a sign can’t fill in a hole in the road.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, everything depended on the road opening in month 3. The works overran instead, the pavement shut, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the crew hit an old water main in month 3. Bea’s note was the warning. Big building jobs often overrun, so a plan that only works if somebody else is on time isn’t much of a plan. The stall and the fund didn’t need the road to open.',
      lesson: ['Plan for what you can’t control', ['Thimblewick did nothing wrong. Some of the hardest knocks are {{external|external}}: road works, bad weather, new laws. Its rent and wages are {{fixedcosts|fixed costs}}, so when sales nearly halved, the bills stayed exactly the same.', 'Shutting the door feels careful, but the rent doesn’t stop. Every sale that earns more than its stock costs still helps to pay it. That’s its {{contribution|contribution}}. So find another way to reach customers, ask for the help you’re owed, and check the plan still works if everything takes longer than promised.']],
      best: ideal => `Take a stall in the indoor market, and claim from the tram works fund. The stall sells where people can still walk, and the fund pays back 60% of the profit the works took. Neither needs the road to open on time. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the market stall and the tram works fund',
      words: ['external', 'fixedcosts', 'contribution', 'footfall', 'compensation', 'redundancy'],
      terms: {
        footfall: ['Footfall', 'The number of people who walk past or into a shop. More footfall usually means more sales, which is why shops on busy streets pay higher rents.'],
        compensation: ['Compensation', 'Money paid to make up for a loss. When a city digs up a road for months, it sometimes sets money aside for the shops that lose trade. They have to show what they’ve lost to get it.']
      },
      profitTail: lostTail,
      everyone: 'staff, customers and suppliers'
    };
  })();

  /* ================= Wednesday ================= */
  const wed = (() => {
    const at = (has, cb = every) => C.wed8.model({ has, cb }), P = C.wed8.calc;
    /* what it costs to win one customer in month m: adverts, plus the money off the first box */
    const win = (has, m) => { const x = at(has)[m]; return gbp(x.ads / x.join + x.first); };
    return {
      day: 'Wednesday', dd: 'Wed', num: 58, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Whiskerbox', name: 'Whiskerbox', art: 'catbox', chart: { lo: -40000, hi: 20000 },
      pills: ['Cat box by post', '3 staff', 'Trading 2 years', '920 subscribers'],
      hook: 'Hundreds of cat owners sign up every month, and it’s never made a penny. What’s wrong with being popular?',
      lede: 'Every month Whiskerbox posts a box of toys and treats to 920 very spoilt cats. Its adverts are everywhere, and 240 new people sign up each month. It has never made a profit, and growing hasn’t helped.',
      feature: { h: 'Winning a customer', p: 'It spends £6,400 a month on online adverts, and gives new customers their first box at half price. That’s £34.57 to win each one. Then about one in four customers leaves every month, so the average one stays for 3.8 boxes.',
        rows: [['To win one', 'Adverts £26.67, half-price box £7.90', '−£34.57'], ['Each box', 'Left after toys, packing and postage', '£7.40', 'in'], ['In all', '3.8 boxes before they leave', '£28.46', 'in']] },
      numbers: [['Cash in the bank', '£10,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['A box', '£15.80 after {{vat|VAT}}', 'It costs £8.40 to fill, pack and post'], ['Subscribers', '920', '240 join each month, and about 240 leave'], ['Wages, storage and website', '£3,000 a month'], ['Loss', '£4,500 a month']],
      fcNote: 'Month-end bank balance if nothing changes: Whiskerbox loses about £4,500 a month. On this forecast, it goes past its limit in month 6.',
      notes: [['The site we advertise on is changing how it sells adverts. Its email says we’ll “love it”, which worries me.', 'Zara, marketing']],
      rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Whiskerbox goes into {{administration|administration}}.',
      job: 'Keep Whiskerbox going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£10,000'], ['Overdraft limit', '−£15,000'], ['Subscribers', '920, paying £15.80 a box'], ['Left from each box', '£7.40'], ['Join each month', '240'], ['Leave each month', '26%, about 240'], ['Adverts', '£6,400 a month'], ['Loss', '£4,500 a month']],
      diag: {
        winning: ['It pays more to win a customer than they bring in', 'Costly customers', 'good', 'Spot on', 'Each new customer costs £34.57 to win and brings in £28.46 before they leave. So Whiskerbox loses about £6 on every one of them, and the more it wins, the more it loses.'],
        bored: ['Cat owners are getting tired of subscription boxes', 'Falling demand', 'bad', 'Not this', '240 people sign up every month. Finding customers isn’t the problem. Paying £35 for each of them is.'],
        leaving: ['Its customers don’t stay with it for nearly long enough', 'Customers leaving', 'meh', 'Half right', 'One in four leaves every month, which is a lot. But that would be fine if each one didn’t cost £35 to win. You have to put the two numbers side by side to see the problem.'],
        post: ['Its boxes cost far too much to pack and post', 'Costly boxes', 'bad', 'Not this', 'A box costs £8.40 and sells for £15.80 after VAT. That leaves £7.40, which is healthy. The money goes before the first box is packed.']
      },
      judge: { winning: 'You named the real problem: a customer costs more to win than they bring in.', leaving: 'Half right. People do leave quickly, but the real problem is what each one costs to win.', bored: 'The real problem was the cost of winning customers, not demand.', post: 'The real problem was the cost of winning customers, not the boxes.' },
      moves: {
        free: { t: 'Give the first box away free', short: 'Free first box', d: 'It’s half price now. A free one should bring in about 30% more new customers.', w: 'Now' },
        double: { t: 'Double the adverts', short: 'Double adverts', d: 'Spend £12,800 a month instead of £6,400. It should bring in 400 new customers a month instead of 240.', w: 'Every month' },
        keep: { t: 'Let people skip a month or pick toys', short: 'Skip or swap', d: 'Customers can pause, skip a month, or tell you what their cat likes. £1,500 now, and 20p more to pack each box. Fewer people should leave.', w: 'From month 1', term: ['retention', 'What’s retention?'] },
        trap: { t: 'Make it harder to cancel', short: 'Hard to cancel', d: 'No more button. Anyone who wants to leave has to ring up, between ten and four on a weekday.', w: 'Now', who: 'your customers' },
        cheaper: { t: 'Fill the box with cheaper toys', short: 'Cheaper toys', d: 'It cuts what each box costs you from £8.40 to £6.80.', w: 'Now' },
        trim: { t: 'Cut the adverts and the half-price box', short: 'Trim the adverts', d: 'Keep only the adverts that work best, for £2,400 a month, and charge full price from the start. About 130 people a month should still join.', w: 'Now', term: ['cac', 'What’s it cost to win a customer?'] },
        price: { t: 'Put the price up by £3 a box', short: 'Dearer boxes', d: 'From £18.95 to £21.95 a month. After VAT, that’s £2.50 more for you on every box.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        shops: { t: 'Sell boxes to pet shops', short: 'Pet shops', d: 'Shops buy them in bulk and sell them on, so you only make £2.80 a box. £2,500 now for stands and samples.', w: 'From month 2' }
      },
      clash: { 'double|trim': 'you can spend more on adverts or less, not both', 'free|trim': 'trimming means the first box is full price' },
      cb: [{
        text: 'The site Whiskerbox advertises on has changed how it sells adverts. The same ones now cost 40% more.', status: 'Month 3: adverts get dearer', past: 'The same adverts cost 40% more from month 3.',
        line(h, past) {
          const x = at(h)[3], more = x.ads - x.ads / (1 + P.adUp), was = P.ads * P.adUp;
          if (h('trim')) return past ? `But you’d already cut back, so it cost ${gbp(more)} a month more, not ${gbp(was)}.` : `But you’ve already cut back, so it costs ${gbp(more)} a month more, not ${gbp(was)}.`;
          return past ? `That was ${gbp(more)} a month more, for the same number of customers. Each one now cost ${win(h, 3)} to win.` : `That’s ${gbp(more)} a month more, for the same number of customers. Each one now costs ${win(h, 3)} to win.`;
        }
      }],
      marks({ seen }) { return seen ? [{ at: 3, label: 'Dearer adverts' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = r.breach || 6, x = at(has)[last], rest = id => at(h => h !== id && has(h))[last];
        switch (id) {
          case 'trim': return ['good', has('keep') ? 'Fixed it' : 'The key move', `You stopped paying for people who were never going to stay. Winning a customer cost ${win(has, 1)} instead of £35, and even when advert prices went up it was ${win(has, 6)}, not £45.${has('keep') ? '' : ` But more people still left than joined, so there were only ${num(x.subs)} subscribers by month 6.`}`];
          case 'keep':
            if (!ok) return ['good', 'Right idea', `Far fewer people left once they could skip a month or choose. But you were still paying ${win(has, 1)} to win each new one, and ${win(has, 6)} once advert prices went up.`];
            return ['good', has('trim') ? 'Smart extra' : 'Half the fix', `People had been leaving because toys piled up or the cat wasn’t interested. Once they could skip a month or choose, far fewer left. ${has('trim') ? 'The average customer now stays about eight months, not four.' : 'But you were still paying too much to win each new one.'}`];
          case 'free': return ['bad', ok ? 'The wrong people' : 'Made it worse', '30% more people signed up, but lots of them only wanted the free box and left straight after it. Each customer cost more to win, and stayed for less time.'];
          case 'double': {
            const more = x.join - rest('double').join;
            return ['bad', 'Made it worse', `Doubling the adverts didn’t double the customers. It brought in ${num(more)} more a month for £6,400, or ${gbp(P.ads / more)} each, because the keenest cat owners had already seen them. ${has('keep') ? 'They might have paid that back in a year. Whiskerbox had six months.' : 'More customers who each lose you money just lose it faster.'}`];
          }
          case 'trap': return ['bad', ok ? 'It won’t last' : 'Backfired', 'It kept people in for a couple of months. Then came angry reviews, refunds and £900 a month of complaints, and a fifth fewer people dared to sign up. New rules say leaving a subscription has to be as easy as joining it.'];
          case 'cheaper': return ['bad', ok ? 'Not worth it' : 'Not enough', 'It saved £1.60 a box, but the toys fell apart in a day and more customers left every month. A cheaper box is no use to people who’ve stopped buying it.'];
          case 'price': return ['meh', ok ? 'Hardly helped' : 'Not enough', `Each box made £2.50 more, but more people left and fewer joined. By month ${last} that meant ${num(rest('price').subs - x.subs)} fewer subscribers, so the extra money didn’t go as far as you’d hoped.`];
          case 'shops':
            if (!ok) return ['good', 'Not enough', 'Pet shops don’t need adverts or half-price boxes, but their orders take months to build up. Meanwhile you were still paying far too much for every new customer online.'];
            return ['good', 'A useful extra', `Pet shops don’t need adverts or half-price boxes. By month 6 they were taking ${P.shop[6]} boxes a month, worth ${gbp(P.shop[6] * P.shopMargin)} to you. ${has('trim') ? 'It took a while to build, but it’s steady money.' : 'But online, you were still paying far too much for every new customer.'}`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, Whiskerbox paid £35 to win customers who brought in £28. Then adverts got dearer, each one cost £45, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: adverts got 40% dearer in month 3. Zara’s note was the warning. If nearly all your customers come from one website, it can put its prices up whenever it likes. The fewer new customers you had to buy, the less it hurt.',
      lesson: ['Do the sums for one customer', ['Whiskerbox looked like it was growing, but it lost £6 on each customer. What it costs to win one is called {{cac|customer acquisition cost}}, and what they bring in before they leave is their {{ltv|lifetime value}}. When the first is bigger, growing faster only loses money faster.', 'You can fix it from both ends: pay less to win people, and give them reasons to stay. That second part is {{retention|retention}}, and it’s usually far cheaper than finding somebody new. Locking the door isn’t the same thing.']],
      best: ideal => `Cut the adverts and the half-price box, and let people skip a month or pick their toys. A customer costs half as much to win and stays twice as long, so each one makes money at last. When advert prices jump, you need far fewer of them. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'fewer adverts and a box people can skip',
      words: ['cac', 'ltv', 'retention', 'subscription', 'vat', 'ped'],
      terms: {
        cac: ['Customer acquisition cost', 'Everything a business spends to win new customers, divided by how many it wins. £6,400 of adverts for 240 customers is £26.67 each, before any money off.'],
        ltv: ['Customer lifetime value', 'What a customer brings in, after the cost of serving them, from the day they join until the day they leave. A healthy business wants it to be about three times what they cost to win.'],
        retention: ['Customer retention', 'Keeping the customers you already have. It’s usually much cheaper than winning new ones, because you’ve already paid to find them.'],
        subscription: ['Subscription', 'Paying a regular amount, usually every month, for something until you cancel it. The business gets steady income, as long as people stay.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. When customers can cancel with one click, demand is usually price elastic: put the price up, and a lot of them do.']
      },
      profitTail: lostTail,
      everyone: 'staff, customers and suppliers'
    };
  })();

  /* ================= Thursday ================= */
  const thu = (() => {
    const K = C.thu8, P = K.calc, at = has => K.model({ has, cb: every }), weeks = has => K.strike({ has, cb: every });
    const words = { 0.5: 'half a week', 1: 'a week', 1.5: 'a week and a half', 2: 'two weeks', 2.5: 'two and a half weeks', 3: 'three weeks', 3.5: 'three and a half weeks' };
    const cut = has => has('stockpile') ? 1 - P.pileCut : 1, cost = has => weeks(has) / 4 * (P.sales - P.mats - P.wages) * cut(has), lost = has => at(has)[4].lost * cut(has);
    return {
      day: 'Thursday', dd: 'Thu', num: 59, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Hartshill Tiles', name: 'Hartshill', art: 'tiles', chart: { lo: -60000, hi: 40000 },
      pills: ['Tile factory', '40 factory staff', 'Trading 60 years', 'Overtime has stopped'],
      hook: 'Orders are good and the kilns are hot, but the factory floor has gone very quiet. What are they not telling you?',
      lede: 'Hartshill has made wall and floor tiles for 60 years. Orders are steady, and it should make about £5,000 a month. But its 40 factory workers have stopped doing overtime, and orders have started going out late.',
      feature: { h: 'Two years, no rise', p: 'Shop prices have gone up by 7% in two years, and pay at Hartshill hasn’t moved. Twice the workers’ {{union|union}} asked for a meeting, and twice it got a letter back saying “not at this time”. Now nobody stays late to finish an order.',
        rows: [['Each month', 'Tiles sold, less every cost', '£5,000', 'in'], ['This month', 'Late orders: money off and fast couriers', '−£3,500'], ['Each month', 'Late orders cost even more', '−£500 more']] },
      numbers: [['Cash in the bank', '£12,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Tiles sold', '£232,000 a month'], ['Clay, glaze and gas', '£84,000 a month'], ['Factory wages', '£110,000 a month', '40 people'], ['Lorries, office, rent and repairs', '£33,000 a month']],
      fcNote: 'Month-end bank balance if things carry on as they are. On this forecast, Hartshill looks safe. But by month 5, late orders cost more than it makes.',
      notes: [['The canteen was packed at lunch for a union meeting. When I walked in to get my sandwiches, everybody stopped talking.', 'Colin, kiln supervisor']],
      rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Hartshill goes into {{administration|administration}}.',
      job: 'Keep Hartshill going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£12,000'], ['Overdraft limit', '−£25,000'], ['Tiles sold', '£232,000 a month'], ['Factory wages', '£110,000 for 40 people'], ['Last pay rise', 'Two years ago'], ['Overtime', 'Nobody will do it'], ['Late orders', '£3,500, and £500 worse each month'], ['Profit', '£1,500 this month, and falling']],
      diag: {
        imports: ['Its tiles cost more than the imported ones', 'Cheap imports', 'bad', 'Not this', 'They do, and they always have. Builders still order £232,000 a month, because Hartshill can match any colour and deliver in a week. At least, it could.'],
        late: ['Orders are going out later and later, and customers are getting cross', 'Late orders', 'meh', 'Half right', 'They are, and it already costs £3,500 a month. But that’s a symptom. The kilns work and the orders are there. It’s people who’ve stopped staying late to finish them.'],
        ignored: ['Staff feel ignored after two years without a pay rise', 'Unhappy staff', 'good', 'Spot on', 'Their union asked to talk twice, and got a letter twice. So 40 people have stopped doing anything extra, which is often the last step before a {{industrial|strike}}. Late orders are just the part you can see.'],
        kilns: ['Its old kilns burn through far too much gas', 'Old kilns', 'bad', 'Not this', 'Clay, glaze and gas take 36p of every £1 of tiles, about the same as last year. The kilns are fine. Ask the people who load them.']
      },
      judge: { ignored: 'You named the real problem: staff who feel ignored after two years without a rise.', late: 'Half right. Orders are late because staff have stopped doing overtime.', imports: 'The real problem was unhappy staff, not imports.', kilns: 'The real problem was unhappy staff, not the kilns.' },
      moves: {
        refuse: { t: 'Tell staff there’s no money for a rise', short: 'Say no', d: 'One more letter: no rise this year, and the matter is closed. It costs nothing.', w: 'Now', who: 'your staff' },
        talks: { t: 'Meet a group of staff every month', short: 'Monthly meetings', d: 'Six people chosen by the workers sit down with the bosses, in work time, to talk about pay, shifts and anything else. £700 a month.', w: 'From month 1', term: ['bargaining', 'What’s collective bargaining?'] },
        agency: { t: 'Line up agency workers', short: 'Agency workers', d: 'Pay an agency a £5,000 deposit in month 2, so it can send people to run the kilns if there’s ever a strike.', w: 'Month 2', who: 'your staff' },
        stockpile: { t: 'Fill the warehouse with spare tiles', short: 'Spare tiles', d: 'Make extra while you can, in case there’s trouble. £8,000 more on clay and gas in each of months 1 and 2.', w: 'Months 1 and 2' },
        bonus: { t: 'Pay everyone a one-off £400', short: 'One-off bonus', d: '£16,000 now, for all 40 workers, to say thank you. Nobody’s pay goes up.', w: 'Now' },
        prices: { t: 'Put tile prices up by 4%', short: 'Dearer tiles', d: 'To build up some cash before anybody asks for more money.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        share: { t: 'Promise a share of the profits', short: 'Profit share', d: 'From next year, staff will get 10% of whatever Hartshill makes. £1,500 now for a solicitor to set it up.', w: 'Next year' },
        deal: { t: 'Offer a 5% pay rise', short: '5% rise', d: 'For all 40 workers, starting now. It adds £5,500 a month to the wage bill, which is more than Hartshill makes today.', w: 'From month 1' }
      },
      clash: { 'refuse|talks': 'you can’t close the matter and hold meetings about it', 'refuse|deal': 'you can’t refuse a rise and offer one', 'refuse|bonus': 'you can’t say there’s no money and then hand out £16,000' },
      cb: [{
        text: 'Hartshill’s workers have voted on whether to go on strike.', status: 'Month 3: the strike vote', past: 'Hartshill’s workers voted on a strike in month 3.',
        line(h, past) {
          const w = weeks(h), end = h('deal') ? '' : past ? ' They came back for a 6% rise.' : ' They’ll only come back for a 6% rise.';
          if (!w) return past ? 'With a 5% rise and a seat at the table, they voted no.' : 'With a 5% rise and a seat at the table, they’ve voted no. The kilns keep running.';
          return past ? `They voted yes, and were out for ${words[w]}. It cost ${gbp(cost(h))} that month.${end}` : `They’ve voted yes, and they’re out for ${words[w]}. It costs ${gbp(cost(h))} this month.${end}`;
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: weeks(has) ? 'Strike' : 'No strike' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, w = words[weeks(has)];
        switch (id) {
          case 'deal':
            if (!ok) return ['good', 'Right idea', 'A rise was overdue, and it got orders moving again. But your other move made the strike longer, and the cash ran out.'];
            return has('talks') ? ['good', 'Fixed it', 'A 5% rise put right two years of falling behind, and staff started doing overtime again. It cost £5,500 a month, but a strike would have cost £19,000, and a 6% rise at the end of it.']
              : ['good', 'Half the fix', `Staff were glad of the rise, and late orders halved. But it came in a letter, like everything else. Nobody had asked them about anything, so they still walked out for ${w} instead of two.`];
          case 'talks':
            if (!ok) return ['good', 'Right idea', 'Listening got people doing overtime again. But your other move left too little cash to see it through.'];
            return has('deal') ? ['good', 'Smart extra', `Round a table, both sides gave something. Staff got their rise. In return, they agreed new shifts that get orders out on time without overtime, and that saves ${gbp(P.flex)} a month.`]
              : ['good', 'Half the fix', `People started doing overtime again as soon as somebody listened. But talking about pay isn’t the same as paying more, so they still walked out for ${w} instead of two.`];
          case 'refuse': return ['bad', 'Made it worse', `Being told no a third time was the last straw. They walked out for ${w} instead of two. It cost ${gbp(cost(has))}, then ${gbp(lost(has))} a month from customers who’d gone elsewhere. And you paid a 6% rise in the end.`];
          case 'agency': return ['bad', ok ? 'Wasted, and worse' : 'Made it worse', 'Agencies aren’t allowed to send workers to do the jobs of people on strike, so the £5,000 was wasted. When staff found out you’d tried, they stayed out for half a week longer.'];
          case 'stockpile': return ['meh', ok ? 'Softened the blow' : 'Not enough', 'A full warehouse kept some orders going out, and cut what the strike cost by about a third. But it tied up £16,000 to get through a row that didn’t have to happen.'];
          case 'bonus': return ['meh', ok ? 'Only a sweetener' : 'Not enough', 'Staff were glad of £400, and the strike was half as long as it would have been. But £16,000 is nearly three months of a 5% rise, and a bonus doesn’t help with next month’s rent.'];
          case 'prices': return ['bad', ok ? 'Didn’t pay' : 'Backfired', 'Builders can get tiles anywhere (PED −1.6), so 4% dearer meant 6% fewer sold. It cost about £800 a month, and did nothing for the people who make them.'];
          case 'share': return ['meh', ok ? 'Right idea, wrong time' : 'Not enough', 'Sharing profits can make people care about every order. But Hartshill hardly has any profit to share, and next year is a long way off when your pay is two years behind.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, two years of being ignored ended in a two-week strike. It cost £19,000, some customers never came back, and staff still got a 6% rise. The balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: a strike vote in month 3. The silent canteen in Colin’s note was the warning. A strike is hardly ever a surprise to the people on the factory floor. First the overtime stops, then the talking stops.',
      lesson: ['Listen before the talking stops', ['Pay matters, but so does being heard. Herzberg called pay a {{hygiene|hygiene factor}}: a fair wage doesn’t make anyone love their job, but an unfair one makes them miserable. Two years of letters did the rest.', 'A rise on its own didn’t stop the strike, and nor did talking on its own. Together they made a deal, because each side gave the other something. Staff got 5%, and Hartshill got shifts that end late orders. That’s {{productivity|productivity}} paying for pay, and it’s what {{bargaining|collective bargaining}} is for.']],
      best: ideal => `Offer a 5% rise, and meet a group of staff every month. The rise puts right two years of falling behind. The meetings turn it into a deal: in return, staff agree new shifts that save ${gbp(P.flex)} a month. They vote against a strike, and the kilns never stop. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'a 5% rise and monthly meetings',
      words: ['union', 'industrial', 'bargaining', 'hygiene', 'productivity', 'ped'],
      terms: {
        union: ['Trade union', 'A group that workers join so they can speak with one voice about pay, safety and conditions. One worker is easy to ignore. Forty aren’t.'],
        industrial: ['Industrial action', 'Workers putting pressure on their employer, for example by refusing overtime or going on strike. In the UK, a strike needs a vote first, and the employer must be warned.'],
        bargaining: ['Collective bargaining', 'When people chosen by the workers agree pay and conditions with the employer for everyone at once. A good deal gives both sides something.'],
        hygiene: ['Hygiene factors', 'Herzberg’s name for things like pay, safety and fair treatment. Getting them right doesn’t motivate people, but getting them wrong makes them unhappy.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.6, a 4% price rise loses about 6% of sales, so revenue falls. Demand is price elastic.']
      },
      profitTail: lostTail,
      everyone: 'staff, customers and suppliers'
    };
  })();

  /* ================= Friday ================= */
  const fri = (() => {
    const at = (has, cb = every) => C.fri8.model({ has, cb }), P = C.fri8.calc, p = v => `${(v * 100).toFixed(1).replace(/\.0$/, '')}p`;
    return {
      day: 'Friday', dd: 'Fri', num: 60, level: 'Hard', pips: 4, wk: '', mins: 6,
      company: 'Babelbrook Translations', name: 'Babelbrook', art: 'translate', chart: { lo: -50000, hi: 40000 },
      pills: ['Translators', '7 staff', '120 freelancers', 'Trading 15 years'],
      hook: 'It sells words in 40 languages, and every month it sells fewer. Who’s doing the translating now?',
      lede: 'Babelbrook turns websites, brochures and manuals into 40 languages, with the help of 120 freelance translators. It also does {{certified|certified translation}} for courts and hospitals. For six months, orders for everyday work have been falling.',
      feature: { h: 'The ten-second rival', p: 'A customer with a brochure used to ring Babelbrook. Now many paste it into a free AI tool, get a decent answer in ten seconds, and only ring when it really matters. A clumsy brochure is embarrassing. A mistake on a medicine label is dangerous.',
        rows: [['Everyday', '480,000 words a month at 11p', '£52,800', 'in'], ['Each month', 'Everyday words lost', '−8%'], ['Certified', '60,000 words a month at 19p', '£11,400', 'in']] },
      numbers: [['Cash in the bank', '£22,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Everyday words', '4.5p left from each', 'Customers pay 11p, and translators get 6.5p'], ['Certified words', '8p left from each', 'Customers pay 19p for a checked, signed translation'], ['Wages, office and software', '£27,000 a month'], ['Biggest customer', 'Sunlark Holidays', '110,000 everyday words a month, mostly hotel pages']],
      fcNote: 'Month-end bank balance if everyday words keep falling by 8% a month. On this forecast, Babelbrook stays inside its limit, but it loses more every month.',
      notes: [['Sunlark Holidays asked if our translators use AI. I said they never do. They said, “Oh. We’ve started to.”', 'Marta, project manager']],
      rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Babelbrook goes into {{administration|administration}}.',
      job: 'Keep Babelbrook going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£22,000'], ['Overdraft limit', '−£20,000'], ['Everyday words', '480,000 a month, falling 8%'], ['Left from each', '4.5p'], ['Certified words', '60,000 a month'], ['Left from each', '8p'], ['Other costs', '£27,000 a month'], ['Sunlark Holidays', '110,000 of the everyday words']],
      diag: {
        abroad: ['Companies aren’t selling abroad as much as before', 'Less trade abroad', 'bad', 'Not this', 'They sell abroad as much as ever, and more of it online. All those words still get translated. They just don’t come to Babelbrook.'],
        ai: ['Cheap AI now does most of what it sells', 'Cheap AI', 'good', 'Spot on', 'Everyday work is 480,000 of the 540,000 words Babelbrook sells each month, and a free tool now does it well enough for most people. That’s {{disruption|disruption}}. Its work hasn’t got worse. The rival has got nearly free.'],
        dear: ['It charges more for every word than its rivals do', 'High prices', 'meh', 'Half right', 'Next to a free tool, 11p a word looks dear. But other agencies charge about the same, and they’re losing customers too. You can’t win a price war against something that’s free.'],
        slow: ['Its freelance translators are too slow and make mistakes', 'Poor quality', 'bad', 'Not this', 'Customers rate the work highly, and it’s nearly always on time. They aren’t leaving because it’s bad. They’re leaving because “good enough” is free.']
      },
      judge: { ai: 'You named the real problem: cheap AI now does most of what it sells.', dear: 'Half right. It only looks dear because the new rival is free.', abroad: 'The real problem was cheap AI, not trade abroad.', slow: 'The real problem was cheap AI, not the translators.' },
      moves: {
        match: { t: 'Cut the price to 8p a word', short: 'Cut the price', d: 'It’s 11p now. You’d still pay translators 6.5p, but fewer customers might leave.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        promise: { t: 'Promise never to use AI', short: '“No AI” promise', d: 'Every word by a human, and proud of it. £1,500 for a campaign to tell everybody.', w: 'Now' },
        certify: { t: 'Go after certified work', short: 'Certified work', d: 'Courts, hospitals and drug companies need somebody qualified to sign their name. £5,500 now for the paperwork and a sales push. Orders start in month 3.', w: 'From month 3', term: ['niche', 'What’s a niche?'] },
        build: { t: 'Build your own AI translator', short: 'Build an AI', d: '£16,000 to a software firm in each of months 1 and 2, then £1,500 a month to run it.', w: 'Ready in month 3' },
        cut: { t: 'Make two project managers redundant', short: 'Cut two jobs', d: '£8,000 of redundancy pay now, then £5,000 a month saved. Everybody else shares out their customers.', w: 'Now', term: ['redundancy', 'What’s redundancy?'], who: 'your staff' },
        contract: { t: 'Sign customers up for a year', short: 'Year-long deals', d: 'Anyone who promises to stay for twelve months gets 15% off. About 60% of everyday work should be covered.', w: 'Now' },
        hybrid: { t: 'Let AI draft and humans check', short: 'AI drafts, humans check', d: 'Translators correct a draft instead of starting from nothing, so you can charge 7.5p a word and pay them 3.4p. £6,000 for training now, then £800 a month.', w: 'From month 2', term: ['productivity', 'What’s productivity?'] },
        office: { t: 'Give up the office', short: 'No office', d: 'Everyone works from home. £6,000 to end the lease early, then £2,400 a month saved from month 3.', w: 'From month 3' }
      },
      clash: { 'match|hybrid': 'checked AI drafts already have their own, lower price', 'promise|hybrid': 'you can’t promise never to use AI and then use it', 'promise|build': 'you can’t promise never to use AI and then build one', 'match|contract': 'customers get a lower price or a discount for a year, not both' },
      cb: [{
        text: 'Sunlark Holidays, your biggest customer, wants to stop paying for everyday translation and use a free AI tool.', status: 'Month 3: Sunlark wants out', past: 'Sunlark Holidays wanted to switch to a free AI tool in month 3.',
        line(h, past) {
          if (h('contract')) return past ? 'It had signed up for a year, so it had to stay.' : 'But it has signed up for a year, so it has to stay for now.';
          if (h('hybrid')) return past ? 'It kept you on to check the pages that matter, so you lost 50,000 words a month, not 110,000.' : 'It’s keeping you on to check the pages that matter, so you lose 50,000 words a month, not 110,000.';
          const x = at(h)[3], v = gbp(P.big * (x.price - x.cost));
          return past ? `That took 110,000 words a month, worth ${v} after paying the translators.` : `That’s 110,000 words a month gone, worth ${v} after paying the translators.`;
        }
      }],
      marks({ seen, has }) {
        const out = seen ? [{ at: 3, label: 'Sunlark wants out' }] : [];
        if (has('hybrid')) out.push({ at: 2, label: 'AI drafts start', dim: !!seen });
        else if (has('certify') && !seen) out.push({ at: 3, label: 'New certified work' });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived, end = at(has)[6];
        switch (id) {
          case 'hybrid':
            if (!ok) return ['good', 'Right idea', 'Checked AI drafts were cheap enough to win customers back. But your other move left too little cash to wait for them.'];
            return ['good', has('certify') ? 'Fixed it' : 'The key move', `A draft in seconds, and a person responsible for every word. You made ${p(end.price - end.cost)} a word ${has('contract') ? 'after the discount' : 'instead of 4.5p'}, at a price customers would pay again. They came back: ${num(end.words)} words in month 6${has('contract') ? '' : ', even after Sunlark cut back'}.`];
          case 'certify':
            if (!ok) return ['good', 'Right idea', 'Certified work pays well, but the orders only start in month 3, and your other move left too little cash to wait for them.'];
            return ['good', has('hybrid') ? 'Smart extra' : 'Smart move', `Where a mistake could lose a court case or hurt a patient, people still want a human name at the bottom. By month 6 there were 110,000 more certified words a month, worth ${gbp(P.cert[6] * (P.sPrice - P.sCost))} after paying the translators.`];
          case 'match': return ['bad', ok ? 'A race to the bottom' : 'Made it worse', 'You can’t beat free on price. Customers left a little more slowly, but each word now made 1.5p instead of 4.5p. You kept the work and gave away the profit.'];
          case 'promise': return ['meh', ok ? 'Pleased a few' : 'Not enough', 'Some customers loved it, so everyday words fell a little more slowly. But most people don’t mind who translates a hotel page, as long as it’s quick and cheap.'];
          case 'build': return ['bad', ok ? 'Wrong race' : 'Far too dear', 'You spent £32,000 building something not quite as good as the tool your customers already had for free. You can use new technology without inventing it.'];
          case 'cut': return ['meh', ok ? 'Saved money, lost work' : 'Made it worse', `It saved £5,000 a month. But they were the people customers rang, and with nobody to ring, ${num(P.jobsFall * P.gen)} more words left every month.`];
          case 'contract': return ['meh', ok ? 'Bought a year' : 'Not enough', `It held on to the words, Sunlark’s included. But the discount cost you about 1p on every word, out of the ${has('hybrid') ? '4.1p' : '4.5p'} you make. And in a year’s time they can all leave anyway.`];
          case 'office': return ['meh', ok ? 'A sensible saving' : 'Not enough', 'Nobody missed the office, and by month 5 it had paid for the cost of leaving. Worth doing. But a cheaper office doesn’t bring back a single word.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, everyday words kept falling by 8% a month. Then Sunlark took another 110,000 away in one go, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: Sunlark wanted out in month 3. Marta’s note was the warning. When your biggest customer has already started using the thing that could replace you, it’s only a matter of time. Plans that gave customers a reason to stay lost far less.',
      lesson: ['Sell what the machine can’t', ['AI didn’t make Babelbrook’s work any worse. It made most of it nearly free. That’s {{disruption|disruption}}, and the same thing happened to photo film, maps and travel agents. Cutting the price, or promising never to change, only means losing more slowly.', 'Two things still worked. Use the new tool yourself, so people do in minutes what used to take hours. And move towards a {{niche|niche}} where mistakes are expensive and somebody has to sign their name. The machine writes the draft. People still pay for someone they can trust.']],
      best: ideal => `Let AI draft and humans check, and go after certified work. The first makes everyday translation cheap enough to win customers back. The second sells what a free tool can’t: somebody qualified who’ll sign their name. When Sunlark wants out, both are already growing. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'checked AI drafts and certified work',
      words: ['disruption', 'niche', 'productivity', 'certified', 'concentration', 'ped'],
      terms: {
        certified: ['Certified translation', 'A translation signed by a qualified person who promises it’s accurate. Courts, hospitals and passport offices ask for one, because somebody has to be responsible if it’s wrong.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. A price cut only pays if it wins back enough customers, and here nearly all the ones who leave are going to something free.']
      },
      profitTail: lostTail,
      everyone: 'staff, translators and customers'
    };
  })();

  /* ================= Saturday ================= */
  const sat = (() => {
    /* what the kiln earns in a normal month with these moves */
    const P = C.sat8.calc, earn = has => C.sat8.model({ has, cb: none })[2].earn, base = earn(none), gain = (has, id) => earn(has) - earn(h => h !== id && has(h));
    return {
      day: 'Saturday', dd: 'Sat', num: 61, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
      company: 'Emberfold Pottery', name: 'Emberfold', art: 'pottery', chart: { lo: -50000, hi: 30000 },
      pills: ['Pottery', '6 staff', 'Trading 11 years', 'One kiln, always full'],
      hook: 'The kiln never goes cold and the shops want more than it can make. So how is it losing money?',
      lede: 'Emberfold makes mugs, bowls and huge garden planters by hand. All of them have to go through its one kiln, which is full every single time. It still loses about £5,400 a month.',
      feature: { h: 'Room in the kiln', p: 'Isla, the owner, loves the big planters, because each one makes £40 after clay, glaze and firing. So they take up nearly half of the kiln. A mug only makes £9, so mugs are used to fill the gaps.',
        rows: [['Planter', 'Takes up 11 spaces in the kiln', 'Makes £40', 'in'], ['Bowl', 'Takes up 3 spaces', 'Makes £18', 'in'], ['Mug', 'Takes up 1 space', 'Makes £9', 'in']] },
      numbers: [['Cash in the bank', '£14,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['The kiln', '2,160 spaces a month', '24 firings, with 90 spaces in each'], ['Made each month', '477 mugs, 231 bowls, 90 planters'], ['Shops would take', '1,200 mugs, 520 bowls, 110 planters'], ['Wages, rent and bills', '£17,500 a month']],
      fcNote: 'Month-end bank balance if nothing changes. On this forecast, Emberfold stays inside its limit, but by month 6 there’s only £1,300 to spare.',
      notes: [['The kiln took two hours longer than usual to get hot on Monday. I gave it a pat, and it got there in the end.', 'Rafe, potter']],
      rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Emberfold goes into {{administration|administration}}.',
      job: 'Keep Emberfold going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£14,000'], ['Overdraft limit', '−£20,000'], ['Kiln', '2,160 spaces a month, always full'], ['Planter', '£40, takes 11 spaces'], ['Bowl', '£18, takes 3 spaces'], ['Mug', '£9, takes 1 space'], ['Shops would take', '1,200 mugs, 520 bowls, 110 planters'], ['Wages, rent and bills', '£17,500 a month']],
      diag: {
        few: ['Too few shops want to buy handmade pottery', 'Falling demand', 'bad', 'Not this', 'Shops would take 1,200 mugs a month, and Emberfold makes 477. There are far more orders than pots.'],
        clay: ['Clay, glaze and electricity cost far too much these days', 'High costs', 'bad', 'Not this', 'They’re already taken off the £40, £18 and £9. Every pot makes money. The kiln just isn’t making enough of the right ones.'],
        small: ['Its kiln is too small for all the orders it gets', 'Too little space', 'meh', 'Half right', 'The kiln is full, and a bigger one would help one day. But look at what’s in it. Planters take up 46% of the space and earn 30% of the money. There’s far more to be made from the kiln it has.'],
        wrong: ['It fills its only kiln with the wrong pots', 'The wrong mix', 'good', 'Spot on', 'A planter makes £40, but it takes up 11 spaces, so it earns £3.64 a space. A bowl earns £6 a space, and a mug earns £9. When space is the thing you’re short of, that’s the number that counts.']
      },
      judge: { wrong: 'You named the real problem: the kiln is full of the wrong pots.', small: 'Half right. The kiln is full, but mostly of the pots that earn least for their space.', few: 'The real problem was what goes in the kiln, not demand.', clay: 'The real problem was what goes in the kiln, not costs.' },
      moves: {
        bigger: { t: 'Make more planters', short: 'More planters', d: 'They make £40 each, more than any other pot. Fire as many as the shops will take, 110 a month instead of 90.', w: 'Now' },
        potter: { t: 'Hire another potter', short: 'Another potter', d: 'One more pair of hands at the wheel, for £2,200 a month.', w: 'From month 1', term: ['bottleneck', 'What’s a bottleneck?'] },
        service: { t: 'Get the kiln serviced', short: 'Kiln service', d: 'An engineer checks every part, for £1,600. The kiln misses one firing while it’s done.', w: 'Now' },
        mugs: { t: 'Fill the kiln with mugs first', short: 'Mugs first', d: 'Make every mug the shops will take, then bowls. Only make planters if there’s any space left.', w: 'Now', term: ['limitingfactor', 'What’s a limiting factor?'] },
        shops: { t: 'Find more shops to sell to', short: 'More shops', d: '£1,200 for samples and a sales trip, then £300 a month for an agent. They’d want about 300 mugs and 60 bowls a month.', w: 'From month 1' },
        kiln: { t: 'Buy a second kiln', short: 'Second kiln', d: '£13,000 now and £13,000 in month 4. It’s up and running in month 5, and doubles your space.', w: 'Month 5' },
        prices: { t: 'Put prices up by 5%', short: 'Dearer pots', d: 'Shops would order about 15% less, but they already want more than you can make.', w: 'Now' },
        night: { t: 'Fire the kiln at night too', short: 'Night firings', d: 'Seven more firings a month, at £190 each for power and overtime.', w: 'From month 1', term: ['capacity', 'What’s capacity?'] }
      },
      clash: { 'bigger|mugs': 'the kiln can’t put planters first and mugs first' },
      cb: [{
        text: 'The metal elements that heat Emberfold’s kiln are eleven years old, and this month they were due to give out.', status: 'Month 3: the old elements', past: 'The kiln’s old elements were due to give out in month 3.',
        line(h, past) {
          if (h('service')) return past ? 'The engineer had already changed them, so the kiln never missed a firing.' : 'But the engineer has already changed them, so the kiln hasn’t missed a firing.';
          return past ? 'They burned out in the middle of a firing. The kiln stood cold for ten days, so you lost eight firings and paid £2,800 for new ones.' : 'They’ve burned out in the middle of a firing. The kiln stands cold for ten days, so you lose eight firings and pay £2,800 for new ones.';
        }
      }],
      marks({ seen, has }) {
        const out = seen ? [{ at: 3, label: has('service') ? 'Old elements' : 'Kiln breaks down' }] : [];
        if (has('kiln')) out.push({ at: 5, label: 'Second kiln', dim: true });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived, per = v => gbp(Math.abs(v));
        switch (id) {
          case 'mugs':
            if (!ok) return ['good', 'Right idea', `Putting mugs first took what the kiln earned from ${gbp(base)} a month to ${gbp(earn(h => h === 'mugs'))}. But your other move left too little cash.`];
            return ['good', has('night') ? 'Fixed it' : 'The key move', `A mug earns £9 for the space it takes up, and a planter only £3.64. The same kiln, with the same 24 firings, went from earning ${gbp(base)} a month to ${gbp(earn(h => h === 'mugs'))}.`];
          case 'night': return [ok ? 'good' : 'meh', has('mugs') && ok ? 'Smart extra' : ok ? 'Helped' : 'Not enough', `Seven more firings a month cost £1,330 and brought in ${gbp(gain(has, 'night'))}. ${has('mugs') ? 'With the right pots inside, the kiln was worth keeping hot all night.' : 'But every firing was still carrying planters that earn £3.64 a space, when a mug earns £9.'}`];
          case 'bigger': return ['bad', ok ? 'Took up the space' : 'Made it worse', `A planter makes the most money, but it needs eleven spaces to do it. The extra ones pushed bowls and mugs out, so the kiln earned ${per(gain(has, 'bigger'))} a month less.`];
          case 'potter': return ['bad', ok ? 'Not needed' : 'Made it worse', 'Pots were already queuing for the kiln. Another pair of hands only made the queue longer, for £2,200 a month.'];
          case 'service': return [ok ? 'good' : 'meh', has('mugs') && ok ? 'Smart insurance' : ok ? 'Money well spent' : 'Not enough', `The engineer found the old elements nearly worn through and changed them. That £1,600 saved ten cold days and a £2,800 repair.${has('mugs') ? '' : ' But a healthy kiln was still full of the wrong pots.'}`];
          case 'kiln': return ['bad', ok ? 'Too soon' : 'Far too dear', `${ok ? 'The second kiln doubled your space from month 5. But it cost £26,000, and Emberfold only got that far because of your stake.' : `A second kiln would have doubled your space in month 5. But with £26,000 to find for it, Emberfold ran out of money in month ${r.breach}.`} Get the most out of the kiln you have before you pay for another.`];
          case 'shops': return has('mugs') ? ['meh', ok ? 'Helped a little' : 'Not enough', `With mugs going first, the new orders pushed out some bowls, and the kiln earned ${gbp(gain(has, 'shops'))} a month more. The agent took £300 of that. With no more room in the kiln, new customers can’t do much.`]
            : ['bad', ok ? 'Didn’t help' : 'Made it worse', 'Shops already wanted more than twice as many mugs as you made. The new orders joined the same queue for the same full kiln, and the agent still had to be paid.'];
          case 'prices': return [ok ? 'good' : 'meh', ok ? 'Helped' : 'Not enough', `Shops wanted more than you could make, so losing a few orders hardly mattered. Dearer pots brought in ${gbp(gain(has, 'prices'))} a month more.${has('mugs') ? ' Night firings would have made you three times that.' : ' It’s a good trick when you’re full, but the kiln was still full of the wrong pots.'}`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, the kiln stayed full of planters that hardly earned their space. Then it broke down for ten days in month 3, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the kiln’s elements were due to give out in month 3. Rafe’s note was the warning. When everything has to go through one machine, a bad week for the machine is a bad week for the whole business. A service, or some money in the bank, would have softened it.',
      lesson: ['Use the scarce thing well', ['Isla looked at what each pot made and picked the planter. But she could sell more of everything. The thing she couldn’t get more of was space in the kiln, her {{limitingfactor|limiting factor}}. So the right sum is {{contribution|contribution}} per space, and by that sum a mug beats a planter nearly two and a half times over.', 'Everything queues for the {{bottleneck|bottleneck}}. Another potter, more shops or more planters only made the queue longer. First put the right pots in, then pay for more firings. In that order, each firing is worth nearly three times what it costs.']],
      best: ideal => `Fill the kiln with mugs first, and fire it at night too. Mugs and bowls earn far more for their space than planters, so the kiln you already have earns ${gbp(earn(h => h === 'mugs') - base)} a month more. Then each extra firing is worth paying for. Even ten days without a kiln can’t sink it. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'mugs first and night firings',
      words: ['limitingfactor', 'bottleneck', 'contribution', 'capacity', 'opportunity'],
      terms: {},
      profitTail: lostTail,
      everyone: 'staff, shops and suppliers'
    };
  })();

  /* ================= Sunday ================= */
  const sun = (() => {
    const at = (has, cb = every) => C.sun8.model({ has, cb }), P = C.sun8.calc;
    return {
      day: 'Sunday', dd: 'Sun', num: 62, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
      company: 'Hollowmere Estate', name: 'Hollowmere', art: 'estate', chart: { lo: -80000, hi: 40000 },
      pills: ['Country house', '26 staff', 'Family owned', 'Six sidelines'],
      hook: 'Weddings, gin, goats and paintball: the big house will try anything to pay its bills. So why does the loss keep growing?',
      lede: 'Hollowmere has 60 rooms, a leaking roof and a very long drive. To pay for it all, the Ashcombe family has started six businesses in six years. The same four managers run every one of them, often on the same day.',
      feature: { h: 'Six sidelines', p: 'Each one was somebody’s good idea at the time. Two of them make money, four of them lose it, and all six share the same four managers. On a busy Saturday, the wedding planner is also in charge of the goats.',
        rows: [['Weddings', 'But £400 less every month', '+£9,000', 'in'], ['Glamping', 'Eight pods, nearly always full', '+£8,000', 'in'], ['The rest', 'Farm shop, gin, petting farm, paintball', '−£10,500']] },
      numbers: [['Cash in the bank', '£18,000'], ['{{overdraft|Overdraft}} limit', '£18,000'], ['The house and grounds', '£13,500 a month', 'Heating, repairs, gardens and insurance'], ['Farm shop and gin', '−£6,500 a month', '£2,600 lost on the shop, £3,900 on the gin'], ['Petting farm and paintball', '−£4,000 a month', '£2,300 lost on the animals, £1,700 on the paint'], ['Managers', '4 people', 'Each looks after a bit of everything']],
      fcNote: 'Month-end bank balance if nothing changes: Hollowmere loses £7,000 a month, and a little more every time. On this forecast, it goes past its limit in month 5.',
      notes: [['There’s bird flu at a farm over the hill. If it gets any closer, we’ll have to shut the petting farm.', 'Wilf, petting farm'], ['The hotel by the motorway is doing up its old barn. I saw fairy lights going in.', 'Saskia, weddings']],
      rule: 'If the balance ends any month below −£18,000, the bank pulls the overdraft and Hollowmere goes into {{administration|administration}}.',
      job: 'Take Hollowmere through the next six months, and keep as much profit and goodwill as you can. Today you can pick up to three moves.',
      glance: [['Cash now', '£18,000'], ['Overdraft limit', '−£18,000'], ['Weddings', '+£9,000, down £400 a month'], ['Glamping', '+£8,000 a month'], ['The other four', '−£10,500 a month'], ['House and grounds', '−£13,500 a month'], ['Bird flu', 'At a farm over the hill'], ['The hotel by the motorway', 'Doing up its barn']],
      diag: {
        spread: ['It runs six sidelines at once, and most of them lose money', 'Spread too thin', 'good', 'Spot on', 'Weddings and glamping make £17,000 a month. The other four lose £10,500 and eat up the managers’ time, so even the good ones get worse: weddings slip by £400 more every month.'],
        house: ['The old house costs a fortune to heat, repair and insure every month', 'The old house', 'meh', 'Half right', 'It does: £13,500 a month. But weddings and glamping would pay for all of it, with £3,500 to spare. It’s the other four sidelines that drag Hollowmere under.'],
        trips: ['Fewer families are going out for the day now', 'Fewer visitors', 'bad', 'Not this', 'The car park is full most weekends. People come. They just can’t spend enough to pay for four sidelines that nobody has time to run well.'],
        weddings: ['Couples can’t afford big country weddings now', 'Fewer weddings', 'bad', 'Not this', 'Weddings make £9,000 a month, more than anything else here. They’re slipping because nobody has time to answer the phone.']
      },
      judge: { spread: 'You named the real problem: six sidelines, spread too thin.', house: 'Half right. The house is expensive, but two of the sidelines could pay for it if the other four stopped losing money.', trips: 'The real problem was too many sidelines, not too few visitors.', weddings: 'The real problem was too many sidelines, not weddings.' },
      moves: {
        golf: { t: 'Build an adventure golf course', short: 'Adventure golf', d: '18 holes and a dragon, for £19,000 in each of months 1 and 2. It should make £1,200 a month from month 4.', w: 'From month 4' },
        trim: { t: 'Cut every budget by 15%', short: '15% off everything', d: 'The same cut for the house and all six sidelines. It saves £2,600 a month, and nobody can say it isn’t equal.', w: 'Now', who: 'your staff' },
        midweek: { t: 'Sell midweek weddings', short: 'Midweek weddings', d: 'A cheaper day for couples who don’t mind a Tuesday. £2,500 now for photos, a brochure and wedding fairs. It could make £4,500 a month, if somebody has time to run it.', w: 'From month 3' },
        borrow: { t: 'Borrow against the lake field', short: 'Borrow £25,000', d: '£25,000 now, less £2,000 of fees. You pay back £700 a month from month 2.', w: 'Now', term: ['loan', 'How do loans work?'] },
        boss: { t: 'Hire a commercial director', short: 'Commercial director', d: 'Somebody senior to pull all six sidelines together, for £5,500 a month.', w: 'From month 2' },
        focus: { t: 'Close the four that lose money', short: 'Close four', d: 'Move their staff to weddings and glamping. £9,000 now to end contracts, then £5,000 a month saved, because you’re keeping everybody. Stock and equipment sell for £8,000 in month 3.', w: 'From month 2', term: ['corebusiness', 'What’s a core business?'] },
        parking: { t: 'Charge £4 to park', short: 'Parking charge', d: 'It should bring in about £1,100 a month from day visitors.', w: 'Now', who: 'your visitors' },
        painting: { t: 'Sell the portrait on the stairs', short: 'Sell the portrait', d: 'The fourth Earl, in oils, with a spaniel. An auction house expects £14,000 for him in month 3.', w: 'Month 3' },
        pods: { t: 'Add six more glamping pods', short: 'Six more pods', d: '£7,000 now for paths and drains, then £1,500 a month to lease them. Each pod can make £1,000 a month, if somebody has time to look after the guests.', w: 'From month 2' },
        rent: { t: 'Let someone else run the shop and gin', short: 'Rent out two', d: '£2,500 of legal fees now. From month 4 they pay you £1,000 a month, and any losses are theirs.', w: 'From month 4' }
      },
      clash: { 'focus|rent': 'you can close the shop and the gin or rent them out, not both', 'focus|golf': 'you can’t cut back to two sidelines and start another' },
      cb: [{
        text: 'Bird flu has been found nearby, and every petting farm in the area has to shut its gates.', status: 'Month 2: bird flu', past: 'Bird flu shut every petting farm in the area from month 2.',
        line(h, past) {
          if (h('focus')) return past ? 'You’d already closed yours, so it didn’t cost you a penny.' : 'You’ve just closed yours, so it doesn’t cost you a penny.';
          return past ? 'The animals still had to be fed, with no visitors to pay for it: £1,900 a month more.' : 'The animals still have to be fed, with no visitors to pay for it: £1,900 a month more.';
        }
      }, {
        text: 'The hotel by the motorway has opened its wedding barn, £2,000 a day cheaper than Hollowmere.', status: 'Month 4: a rival barn', past: 'The hotel by the motorway opened a cheaper wedding barn in month 4.',
        line(h, past) {
          if (h('midweek')) return past ? 'Couples on a budget could already get a cheaper day with you, midweek. You lost £2,000 a month, not £4,000.' : 'Couples on a budget can already get a cheaper day with you, midweek. You lose £2,000 a month, not £4,000.';
          return past ? 'Couples on a budget went there instead, and you lost £4,000 a month.' : 'Couples on a budget are going there instead, and you lose £4,000 a month.';
        }
      }],
      marks({ seen, has }) {
        const out = [];
        if (seen >= 1) out.push({ at: 2, label: 'Bird flu' });
        if (seen >= 2) out.push({ at: 4, label: 'Rival barn' });
        if (has('golf') && seen < 2) out.push({ at: 4, label: 'Golf opens', dim: true });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived, sound = ok && !r.saved, all = has('focus') && has('midweek') && has('pods'), early = r.breach && r.breach < 3;
        switch (id) {
          case 'focus':
            if (!ok) return ['good', 'Right idea', 'Closing four sidelines was right. But it takes time to pay off, and your other moves cost more than it saved.'];
            return ['good', all ? 'Fixed it' : 'The key move', 'Two sidelines instead of six. It saved £5,000 a month and nobody lost their job. Better still, somebody finally had time to answer the phone, so weddings stopped slipping.'];
          case 'midweek':
            if (early) return ['good', 'Too late to help', 'Midweek weddings only start in month 3, and Hollowmere ran out of cash before that.'];
            if (!has('focus')) return ['meh', ok ? 'Half done' : 'Not enough', 'There were plenty of couples for a cheaper Tuesday. But the same four managers were still running six sidelines, so they could only take on enough to make £2,000 a month, not £4,500.'];
            if (!ok) return ['good', 'Right idea', 'Midweek weddings sold well once people had time to run them. But the rest of the plan left too little cash.'];
            return ['good', all ? 'Smart extra' : 'Smart move', 'With time to run them, midweek weddings made £4,500 a month. And when the hotel opened its cheaper barn, you already had a cheaper day to offer.'];
          case 'pods':
            if (!has('focus')) return ['meh', ok ? 'Half done' : 'Not enough', 'The new pods filled up, but nobody had time to welcome guests or fix the showers, and the reviews said so. They made £3,500 a month instead of £6,000, before the lease.'];
            if (!ok) return ['good', 'Right idea', 'Six more pods were worth £4,500 a month after the lease. But the rest of the plan left too little cash.'];
            return ['good', all ? 'Smart extra' : 'Smart move', 'The eight pods were nearly always full, so six more filled up fast. With people to look after them, they made £6,000 a month for a £1,500 lease.'];
          case 'golf': return ['bad', ok ? 'One more thing' : 'Made it worse', r.breach && r.breach < 4 ? `A seventh sideline for the same four managers. The money ran out in month ${r.breach}, before anybody had hit a single ball.` : 'A seventh sideline for the same four managers. It took £38,000, and at £1,200 a month it would need nearly three years to pay that back. The dragon was very good.'];
          case 'trim': return ['bad', ok ? 'Equal, not fair' : 'Not enough', `${has('focus') ? 'With the gin and the goats gone, the cut fell on the two sidelines that make money.' : 'The cut fell on weddings, which make money, as hard as on the gin, which doesn’t.'} Fewer flowers and fewer staff meant fewer bookings${r.breach && r.breach < 5 ? '.' : ', and by month 5 weddings were losing more each month than the whole cut saved.'}`];
          case 'borrow': return ['meh', ok ? 'Bought time' : 'Only bought time', `The £23,000 kept Hollowmere going for longer. ${!has('focus') ? 'But it still lost money on four sidelines every month, and now it had £700 a month to pay back as well.' : sound ? 'But it has to be paid back, and the two good sidelines didn’t need it.' : 'But it has to be paid back, and nearly all of it went on the new director.'}`];
          case 'boss': return ['bad', ok ? 'Another cost' : 'Made it worse', `${has('focus') ? 'With only two sidelines left to run, there wasn’t much to pull together.' : 'You can’t manage your way out of having too much to manage.'} The director cost £5,500 a month, and by month 5 had found £600 a month of savings.`];
          case 'parking': return ['meh', ok ? 'Small change' : 'Not enough', has('focus') ? 'It brought in £1,100 a month. A few people grumbled at the gate, but most were coming for a wedding or the weekend.' : 'It brought in £1,100 a month, but families who used to drop in stopped coming, and the farm shop and the animals lost £700 of that.'];
          case 'painting': return ['meh', ok ? 'You can only do it once' : 'Not enough', early ? 'The auction isn’t until month 3, and Hollowmere ran out of cash before that.' : `The fourth Earl fetched £14,000 in month 3. ${!has('focus') ? 'But Hollowmere was losing more than that every two months, and you can only sell him once.' : sound ? 'It was a cushion you didn’t really need, and he won’t be back.' : 'That paid for two and a half months of the new director, and you can only sell him once.'}`];
          case 'rent': return ['meh', ok ? 'Half the answer' : 'Not enough', r.breach && r.breach < 4 ? 'It would have taken two losses off your hands. But the lawyers needed until month 4, and Hollowmere didn’t last that long.' : 'From month 4 somebody else paid for the shop and the gin, which was worth £7,500 a month to you. But the petting farm and the paintball still lost money, and still took up everybody’s time.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, four managers kept running six sidelines. Bird flu shut the petting farm, the hotel’s barn took weddings, and the balance went past the limit in month ${r.breach}.`,
      clue: 'Both warnings came true. In month 2 the bird flu Wilf had heard about shut the petting farm. In month 4 the barn Saskia had spotted opened its doors. A business with six sidelines gets six kinds of bad news, and four managers can’t deal with all of it.',
      lesson: ['Do fewer things better', ['Starting something new is called {{diversify|diversification}}, and it can spread risk. But every new idea needs time and money, and Hollowmere had only four managers. The {{opportunity|opportunity cost}} of an afternoon with the goats was a wedding nobody rang back about.', 'Closing something is hard, because people remember what it cost to start. That money is a {{sunkcost|sunk cost}}: it’s gone whether you carry on or not. Ask what each sideline will earn from now on. Then put your people behind the ones that work, your {{corebusiness|core business}}.']],
      best: ideal => `Close the four that lose money, sell midweek weddings, and add six more glamping pods. Closing four frees up people as well as money, and that’s what makes the other two moves work. Bird flu can’t touch you, and the hotel’s barn takes half as many weddings. The balance never goes below ${gbp(ideal.lowOwn)}, and by month 4 Hollowmere is making £5,000 a month.`,
      bestName: 'two sidelines, midweek weddings and more pods',
      words: ['diversify', 'opportunity', 'sunkcost', 'corebusiness', 'delegation', 'loan'],
      terms: {
        corebusiness: ['Core business', 'The thing a business does best and makes most of its money from. When a company has spread itself too thin, going back to it is often how the rescue starts.'],
        sunkcost: ['Sunk cost', 'Money you’ve already spent and can’t get back. It shouldn’t affect what you do next, but people find that very hard.']
      },
      profitTail: lostTail,
      everyone: 'staff, visitors and neighbours'
    };
  })();

  return { terms, days: { mon8: mon, tue8: tue, wed8: wed, thu8: thu, fri8: fri, sat8: sat, sun8: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS8;
