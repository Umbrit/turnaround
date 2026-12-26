/* Turnaround: the words for the ninth week of Daily Cases. Every company and person here is made up.
   Same shape as words.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. Figures in the verdicts are worked out from cases9.js. */
const WORDS9 = (f, CASES) => {
  const { gbp, num = v => Math.round(v).toLocaleString('en-GB') } = f;
  const C = Object.fromEntries(CASES.map(K => [K.id, K]));
  const every = () => true, none = () => false;
  const near = (v, to = 50) => gbp(Math.round(v / to) * to);
  const lostTail = (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`;

  /* glossary words used on more than one day this week (earlier weeks' shared words work here too) */
  const terms = {
    brand: ['Brand identity', 'Everything that lets customers know a brand in half a second: its colours, shape, name and logo. It takes years to build and is easy to throw away.'],
    sunkcost: ['Sunk cost', 'Money that’s already been spent and can’t be got back. It shouldn’t affect what you do next, because it’s gone whichever option you choose.'],
    contingency: ['Contingency plan', 'A plan for what you’ll do if something goes badly wrong, written and tested before it happens. Hope for the best, plan for the worst.'],
    gig: ['Gig economy', 'Work done job by job through an app, with no fixed hours. It’s flexible, but people paid this way can miss out on holiday pay, sick pay and the minimum wage.'],
    compliance: ['Compliance', 'Making sure a business follows the law and the rules of its industry. Breaking them can cost far more than keeping to them.'],
    wip: ['Work in progress', 'Products a business has started but not finished. It’s paid for the materials and the work, but it can’t sell them yet, so its cash is stuck.'],
    jointventure: ['Joint venture', 'When two businesses set up or run something together, and share the cost, the risk and the profit.']
  };

  /* ================= Monday ================= */
  const mon = (() => {
    const at = has => C.mon9.model({ has, cb: every })[6], P = C.mon9.calc;
    return {
      day: 'Monday', dd: 'Mon', num: 63, level: 'Gentle', pips: 1, wk: '', mins: 5,
      company: 'Buttercup Custard', name: 'Buttercup', art: 'custard', chart: { lo: -40000, hi: 25000 },
      pills: ['Custard powder', '7 staff', 'Since 1931', 'Sales falling fast'],
      hook: 'The recipe hasn’t changed since 1931. So why has nearly a third of its sales vanished in four months?',
      lede: 'Buttercup has sold the same custard powder, in the same yellow tin, since 1931. Four months ago a design agency gave it a stylish new look: a soft grey pouch, with the name in tiny letters. Sales have been falling ever since.',
      feature: { h: 'The new grey pouch', p: 'Last week a customer rang the factory to ask why it had stopped making Buttercup. It hasn’t, said the office: look for the grey pouch next to the gravy. “I’ve seen that,” said the caller. “That’s not it.”',
        rows: [['Yellow tin', 'Sales each month', '£62,000', 'in'], ['Grey pouch', 'Sales each month', '£43,000', 'in'], ['Once', 'The bill for the new look', '−£60,000']] },
      numbers: [['Cash in the bank', '£9,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Sales', '£43,000 a month', 'Falling by another £1,000 every month'], ['Ingredients, packets and delivery', '45p in every £1', 'So 55p is left to pay the other bills'], ['Wages and the factory', '£28,000 a month', 'Seven people, and most have been there for years'], ['Loss', '£4,350 a month', 'It made £6,100 a month before the new look']],
      fcNote: 'Month-end bank balance if nothing changes: sales keep slipping by £1,000 a month. On this forecast, Buttercup goes past its limit in month 6.',
      notes: [['The buyer at Fairbasket, our biggest supermarket, has asked for our sales figures twice this week. They’ve never asked before.', 'Winston, sales']],
      rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Buttercup goes into {{administration|administration}}.',
      job: 'Keep Buttercup going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£9,000'], ['Overdraft limit', '−£25,000'], ['Sales', '£43,000 a month, was £62,000'], ['Costs of each £1 sold', '45p'], ['Wages and factory', '£28,000 a month'], ['Loss', '£4,350 a month and growing'], ['New look', 'Cost £60,000, four months ago']],
      diag: {
        puddings: ['People don’t make puddings at home as often as they used to', 'Fewer puddings', 'bad', 'Not this', 'Tastes don’t change this much in four months. The other custards on the shelf are selling as well as ever, and some are selling better.'],
        making: ['Each packet of custard powder costs too much to make', 'High costs', 'bad', 'Not this', 'Ingredients, packets and delivery take 45p of every £1, the same as last year. With the same costs, Buttercup made £6,100 a month when it sold £62,000.'],
        spent: ['It spent £60,000 on a new look that it couldn’t afford', 'The designer’s bill', 'meh', 'Half right', 'That hurt, but it’s spent, and it isn’t why the bank balance keeps falling. Buttercup loses £4,350 a month because it sells £19,000 less custard a month than it did.'],
        look: ['Its loyal customers don’t recognise it any more', 'The new look', 'good', 'Spot on', 'Most people never read the label. They just reach for the yellow tin. The custard is the same and so is the price, but the tin has gone, and nearly a third of the sales went with it.']
      },
      judge: { look: 'You named the real problem: loyal customers don’t recognise it any more.', spent: 'Half right. The bill hurt, but the falling sales hurt far more.', puddings: 'The real problem was the new look, not puddings.', making: 'The real problem was the new look, not the cost of making it.' },
      moves: {
        ads: { t: 'Advertise the new look', short: 'New-look adverts', d: 'Posters and online adverts, until shoppers learn to spot the grey pouch. £5,000 a month.', w: 'Every month' },
        jobs: { t: 'Cut two jobs on the packing line', short: 'Two job cuts', d: 'It’s quieter now, so let two of the seven go. £5,000 of redundancy pay, then £4,200 a month saved.', w: 'From month 2', term: ['redundancy', 'What’s redundancy?'], who: 'your packing team' },
        sorry: { t: 'Say sorry, and tell your story', short: 'Say sorry', d: 'Write to customers and newspapers about 90 years of Buttercup, and admit the new look was a mistake. £2,500 for letters, stickers and recipe cards.', w: 'Now' },
        cheaper: { t: 'Cut the price by 10%', short: '10% cheaper', d: 'Shoppers might give the new Buttercup a try if it costs less than the custard next to it.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        flavours: { t: 'Launch two new flavours', short: 'New flavours', d: 'Chocolate custard and banana custard. £8,000 now for recipes, printing and free samples.', w: 'From month 2' },
        tin: { t: 'Bring back the yellow tin', short: 'Yellow tin', d: '£9,000 to make new tins and scrap the grey pouches. They’ll be in the shops from month 2.', w: 'From month 2', term: ['brand', 'What’s brand identity?'] },
        own: { t: 'Make own-brand custard for Fairbasket', short: 'Own-brand custard', d: 'The supermarket will buy £9,000 a month with its own name on the packet. Only 20p of each £1 is left after costs.', w: 'From month 2', term: ['ownbrand', 'What’s an own brand?'] },
        kitchens: { t: 'Sell big bags to kitchens', short: 'Bags for kitchens', d: 'Hotels, schools and care homes get through a lot of custard. £1,500 for samples, and 25p of each £1 is left after costs.', w: 'From month 1' }
      },
      clash: { 'ads|tin': 'you can’t advertise the new look and bring back the old one' },
      cb: [{
        text: 'Fairbasket has finished checking its custard shelf. Anything that shoppers walk straight past is losing half its space.', status: 'Month 3: the shelf', past: 'In month 3 Fairbasket cut the space for products that shoppers walked past.',
        line(h, past) {
          if (h('tin')) return past ? 'Shoppers could spot the yellow tin from the end of the aisle, so Buttercup kept its whole shelf.' : 'Shoppers can spot the yellow tin from the end of the aisle, so Buttercup keeps its whole shelf.';
          return past ? 'Buttercup’s grey pouch lost half its shelf, and £7,000 of sales a month went with it.' : 'Buttercup’s grey pouch loses half its shelf, and £7,000 of sales a month go with it.';
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('tin') ? 'Kept its shelf' : 'Half the shelf gone' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, tin = has('tin'), x = at(has), sold = x.shop * (has('cheaper') ? (1 - P.cut) * (1 - P.ped * P.cut) : 1);
        switch (id) {
          case 'tin':
            if (has('sorry')) return ['good', 'Fixed it', `Shoppers knew it the moment they saw it. By month 6 sales had climbed from £43,000 a month to ${gbp(x.shop)}, more than before the grey pouch.`];
            if (has('jobs')) return ['good', 'The key move', `Shoppers knew it the moment they saw it, and the orders came back. But with two fewer people on the packing line, the factory couldn’t make more than ${gbp(P.most)} of custard a month.`];
            return ['good', 'The key move', `Shoppers knew it the moment they saw it, and by month 6 ${has('own') || has('flavours') || has('cheaper') ? 'Buttercup' : 'shop'} sales were ${near(sold, 100)} a month. But some old customers had already switched, and nobody had told them the tin was back.`];
          case 'sorry':
            return tin ? ['good', 'Smart extra', `Newspapers love a story about custard and a mistake put right. Old customers went looking for the tin, and by month 6 the £2,500 was bringing in an extra ${gbp(P.storyTin[6])} of sales a month.`]
              : ['meh', ok ? 'Hardly helped' : 'Not enough', 'You told everyone the pouch was a mistake, and then carried on selling it. It added only about £1,000 of sales a month.'];
          case 'ads': return ['bad', ok ? 'Money for nothing' : 'Made it worse', 'Each £5,000 of adverts brought in £4,000 of sales a month at most, which is worth £2,200 after costs. It’s very hard to advertise your way out of a look that people don’t recognise.'];
          case 'jobs':
            if (tin) return ['meh', 'Cut too far', `It saved £4,200 a month. But when the tin came back, five people couldn’t pack as much custard as shops wanted, so sales stuck at ${gbp(P.most)} a month. And two people lost their jobs for a mistake they didn’t make.`];
            return ['meh', ok ? 'Only bought time' : 'Not enough', `It saved £4,200 a month, so the cash lasted longer. But sales ${ok ? 'kept falling' : 'were still falling'}, and two people lost their jobs for a mistake they didn’t make.`];
          case 'cheaper': return ['bad', ok ? 'Gave money away' : 'Made it worse', `10% off sold only 6% more packets (PED −0.6), so every month brought in less than before. ${tin ? 'People came back for the tin. They’d never complained about the price.' : 'People hadn’t left because of the price. They just couldn’t find it.'}`];
          case 'flavours': return ['meh', ok ? 'A small extra' : 'Not enough', tin ? 'Banana went down well. The new flavours added £3,500 of sales a month in the end, but by month 6 they’d only just earned back their £8,000.' : 'The new flavours added up to £3,500 of sales a month. But they sat in the same grey pouch that people walked past, and it would take until month 6 just to earn back the £8,000.'];
          case 'own': return ['meh', ok ? 'A little help' : 'Not enough', `Fairbasket bought £9,000 a month, but at 20p in the £1 that’s only £1,800. And shoppers who found cheap custard next to Buttercup bought ${gbp(P.ownLost)} less of the real thing. In the end it added about £400 a month.`];
          case 'kitchens': return [tin ? 'good' : 'meh', ok ? 'A nice extra' : 'Not enough', tin || ok ? 'A school cook doesn’t mind what the bag looks like. Sales to kitchens grew to £6,000 a month, but at 25p in the £1 that’s only £1,500 to pay the bills with.' : 'A school cook doesn’t mind what the bag looks like, and orders grew every month. But at 25p in the £1, even £5,500 of sales leaves less than £1,400 to pay the bills with.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, shoppers kept walking past the grey pouch. In month 3 Fairbasket cut its shelf in half, sales fell even faster, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: Fairbasket cut the space for anything that shoppers walked past. Winston’s note was the warning. When a buyer who never asks for sales figures asks twice in a week, they’re deciding who gets the shelf. With the yellow tin back, there was nothing to decide.',
      lesson: ['Don’t hide what people love', ['Buttercup’s most valuable thing wasn’t in the recipe. It was a yellow tin that people had reached for since they were children, without ever reading the label. That’s {{brand|brand identity}}. The pouch looked stylish, but it threw 90 years of it away.', 'It happens to big names too. In 2009 one of America’s best-known orange juices swapped its carton for a plain one, lost a fifth of its sales in two months, and changed it back. The £60,000 is a {{sunkcost|sunk cost}}. It’s gone either way, so it’s no reason to keep a look that isn’t working.']],
      best: ideal => `Bring back the yellow tin, and say sorry with a good story. Shoppers can find Buttercup again, old customers hear that it’s back, and Fairbasket has no reason to cut its shelf. By month 6 it sells ${gbp(at(x => ['tin', 'sorry'].includes(x)).shop)} a month, more than before the grey pouch. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the yellow tin and saying sorry',
      words: ['brand', 'sunkcost', 'contribution', 'ped', 'ownbrand', 'turnover'],
      terms: {
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.6, cutting the price by 10% sells only 6% more, so revenue goes down. Demand is price inelastic.'],
        ownbrand: ['Own brand', 'A product a supermarket sells under its own name, usually for less. Someone else makes it, often a company whose own brand is on the same shelf.']
      },
      profitTail: lostTail,
      everyone: 'staff, customers and shops'
    };
  })();

  /* ================= Tuesday ================= */
  const tue = (() => {
    const at = (has, cb = every) => C.tue9.model({ has, cb }), P = C.tue9.calc;
    /* what a change of prices adds to an ordinary month, compared with doing nothing in the same month */
    const adds = (id, m = 6) => at(x => x === id)[m].take - at(none)[m].take;
    return {
      day: 'Tuesday', dd: 'Tue', num: 64, level: 'Steady', pips: 2, wk: '', mins: 5,
      company: 'Orpheum Picture House', name: 'Orpheum', art: 'cinema', chart: { lo: -20000, hi: 20000 },
      pills: ['Cinema', '2 screens', 'Open since 1934', 'Waiting for a big film'],
      hook: 'On Saturday there was a queue down the street. On Tuesday there were three people and a pigeon. What would you change?',
      lede: 'The Orpheum has shown films on the same corner since 1934. It has two screens, red velvet curtains, and an organ that nobody can play. It loses £3,100 a month, and everyone is counting on one big film to save it.',
      feature: { h: 'Saturday or Tuesday?', p: 'A ticket is £9, whatever the day. On Saturday night people get turned away at the door. From Monday to Thursday, more than nine seats in ten are empty. The heating, the staff and the projector cost the same either way.',
        rows: [['Monday to Thursday', 'Customers each month', '1,100'], ['Friday to Sunday', 'Customers each month', '2,900'], ['Each month', 'Wages, rent and power', '−£29,500']] },
      numbers: [['Cash in the bank', '£9,000'], ['{{overdraft|Overdraft}} limit', '£10,000'], ['Each £9 ticket', 'Leaves £4.50', 'After {{vat|VAT}}, and the film company’s 40% share'], ['Popcorn and drinks', '£2.10 a customer', 'What’s left after paying for them'], ['Customers', '4,000 a month', 'So tickets and snacks bring in £26,400'], ['Loss', '£3,100 a month']],
      fcNote: 'Month-end bank balance if nothing changes. It counts on Starfall 3, the biggest film of the year, bringing in 2,000 extra customers in month 3.',
      notes: [['They’re filming the end of Starfall 3 all over again. I read it on a fan page, so it must be true.', 'Theo, projectionist']],
      rule: 'If the balance ends any month below −£10,000, the bank pulls the overdraft and Orpheum goes into {{administration|administration}}.',
      job: 'Keep the Orpheum going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£9,000'], ['Overdraft limit', '−£10,000'], ['Ticket', '£9, every day'], ['Each customer', 'Leaves £6.60 with snacks'], ['Monday to Thursday', '1,100 customers a month'], ['Friday to Sunday', '2,900 customers a month'], ['Loss', '£3,100 a month'], ['Starfall 3', 'Due in month 3']],
      diag: {
        home: ['People would rather stay at home and stream a film', 'Home streaming', 'bad', 'Not this', 'Plenty of people do. But 4,000 a month still come here, and at weekends some can’t get in. They like the Orpheum. They just all like it on the same nights.'],
        oneprice: ['It charges the same on empty nights as on full ones', 'One price all week', 'good', 'Spot on', '£9 is a bargain on Saturday, when people get turned away, and dear on a wet Tuesday, when there are 200 seats going spare. A seat that’s empty when the film starts can never be sold again.'],
        empty: ['Nearly all its seats are empty from Monday to Thursday', 'Empty weekdays', 'meh', 'Half right', 'They are, and that’s where the money is hiding. But why would anybody pay a Saturday price on a Tuesday? The empty seats are what you see. The price is what’s behind them.'],
        share: ['Film companies take far too much of each ticket', 'The film company’s share', 'bad', 'Not this', 'They take 40%, and even more in a big film’s first weeks. Every cinema pays it, including the ones that make a profit.']
      },
      judge: { oneprice: 'You named the real problem: it charges the same on empty nights as on full ones.', empty: 'Half right. The seats are empty because a Tuesday costs as much as a Saturday.', home: 'The real problem was one price all week, not streaming.', share: 'The real problem was one price all week, not the film company’s share.' },
      moves: {
        bet: { t: 'Bet on the big film', short: 'Bet on Starfall 3', d: 'Pay the film company £6,000 now to show Starfall 3 on both screens from day one. It should bring in half as many people again.', w: 'Now' },
        offpeak: { t: 'Cheap weekdays, dearer weekends', short: 'Day-by-day prices', d: '£5.50 from Monday to Thursday, and £10.50 from Friday to Sunday.', w: 'Now', term: ['peak', 'What’s off-peak pricing?'] },
        shut: { t: 'Close from Monday to Wednesday', short: 'Close three days', d: 'Save £3,000 a month on wages and power. Some of your staff will lose half their hours.', w: 'Now', who: 'your staff' },
        snacks: { t: 'Charge more for popcorn', short: 'Dearer popcorn', d: 'Put 10% on popcorn, sweets and drinks. That’s about 25p more from each customer.', w: 'Now', who: 'your regulars' },
        club: { t: 'Start a film club', short: 'Film club', d: 'Members pay £25 a year and get £1.50 off every ticket. About 240 people should join in the first two months.', w: 'From month 1' },
        events: { t: 'Put on events on quiet nights', short: 'Quiet-night events', d: 'Comedy, live theatre on the big screen, old favourites, and parent-and-baby mornings. £1,800 for stage lights and posters.', w: 'From month 1' },
        rise: { t: 'Put £1 on every ticket', short: '£1 on tickets', d: 'From £9 to £10, every day of the week.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        seats: { t: 'Fit forty reclining seats', short: 'Reclining seats', d: 'Big leather seats with footrests in screen one, at £3 more a ticket. £14,000 in each of months 1 and 2.', w: 'From month 3' }
      },
      clash: { 'offpeak|rise': 'they’re two different ways to set your prices', 'offpeak|shut': 'there’s no point in cheap weekdays if you’re shut for three of them', 'events|shut': 'quiet nights are when you’d be shut' },
      cb: [{
        text: 'Starfall 3 has been put back by six months. They’re filming the ending again. Without it, weekends are quieter everywhere.', status: 'Month 3: no Starfall', past: 'In month 3, Starfall 3 was put back by six months.',
        line(h, past) {
          const n = num(at(h, none)[3].star), out = [];
          if (h('bet')) out.push(past ? 'The film company kept your £6,000, and will show the film when it’s ready.' : 'The film company is keeping your £6,000 until the film is ready.');
          else out.push(past ? `That was ${n} customers you’d been counting on in month 3 alone.` : `That’s ${n} customers you were counting on this month alone.`);
          if (h('offpeak')) out.push(past ? 'But the weekday crowds hadn’t come for Starfall, and they kept coming.' : 'But your weekday crowds didn’t come for Starfall, and they’re still coming.');
          else if (h('events')) out.push(past ? 'But comedy night didn’t need a spaceship, and sold out anyway.' : 'But comedy night doesn’t need a spaceship, and it’s sold out anyway.');
          return out.join(' ');
        }
      }],
      marks({ seen }) { return seen ? [{ at: 3, label: 'No Starfall' }] : [{ at: 3, label: 'Starfall 3 due', dim: true }]; },
      verdict(id, r, has) {
        const ok = r.survived, early = r.breach && r.breach < 3, x = at(has);
        switch (id) {
          case 'offpeak':
            if (!ok) return ['good', 'Right idea', `Weekday customers were already up from 1,100 a month to ${num(x[r.breach].week)}. But your other move left too little cash to see it through.`];
            return ['good', has('events') ? 'Fixed it' : 'The key move', `By month 6 twice as many people came from Monday to Thursday. At weekends only one in twenty stayed away, and everyone else paid £1.50 more. Together that added about ${near(adds('offpeak'), 100)} a month${has('events') ? '.' : ', which almost covered the bills on its own.'}`];
          case 'events':
            if (!ok) return ['good', 'Right idea', early ? 'People came, and they’d have kept coming. But events take months to build up, and your other move left too little cash to get there.' : `By month ${r.breach} events were making ${gbp(P.ev[r.breach])} a month after costs. But your other move had already used up the cash.`];
            return ['good', has('offpeak') ? 'Smart extra' : 'Half the answer', `Comedy on Tuesdays and old favourites on Thursdays gave people a reason to come that didn’t depend on any film company. By month 6 events made ${gbp(P.ev[6])} a month after costs.${has('offpeak') ? '' : ' But on every other quiet night, a £9 ticket still kept the seats empty.'}`];
          case 'rise': return ['meh', ok ? 'Changed nothing' : 'Not enough', `At weekends few people minded the extra £1. On weekdays 13% stopped coming. One cancelled out the other, and it added less than ${gbp(100)} a month.`];
          case 'shut': return ['bad', ok ? 'Lost more than it saved' : 'Made it worse', 'It saved £3,000 a month on wages and power, but lost £5,400 a month of tickets and snacks. And the rent is the same whether the doors are open or shut.'];
          case 'snacks': return ['meh', ok ? 'A small extra' : 'Not enough', `Another 25p a head added about ${near(at(has)[ok ? 6 : r.breach].take - at(y => y !== 'snacks' && has(y))[ok ? 6 : r.breach].take, 100)} a month. A few regulars started bringing their own sweets. ${has('offpeak') ? 'With more people through the doors, it was worth a bit more than before.' : 'It earns more from the people who come, but does nothing for the seats that are empty.'}`];
          case 'club': return ['meh', ok ? 'Quick cash, slow cost' : 'Not enough', `The first members paid £6,000 in two months, which felt great. But ${ok || r.breach > 3 ? 'after that their cheaper tickets cost' : 'their cheaper tickets cost'} £900 a month, and only £500 a month came in from new members. Most of them were already coming anyway.`];
          case 'bet': return early ? ['bad', 'Made it worse', 'The £6,000 went out long before the film was due. With your other move on top, there wasn’t enough cash left to find out if the bet would pay off.'] : ['bad', ok ? 'Lost the bet' : 'Made it worse', 'The film was put back by six months, and your £6,000 went with it. Even a sure thing can be late, and this was money you needed for wages.'];
          case 'seats': return ok ? ['meh', 'Too dear for now', `People loved them. They added about ${near(adds('seats'), 100)} a month, so the £28,000 will take more than a year to earn back. It’s a good idea for a cinema that can afford to wait.`]
            : ['bad', 'Too dear, too soon', `£28,000 is more than a cinema that loses £3,100 a month can find. The money ran out in month ${r.breach}, before anyone had put their feet up.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, everything depended on one film. When Starfall 3 was put back, there was nothing else to bring people in, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: Starfall 3 was put back by six months. Theo’s note about filming the ending again was the warning. When a whole plan depends on one thing going right, ask what you’ll do if it doesn’t. Cheap Tuesdays and comedy nights didn’t need a spaceship.',
      lesson: ['Charge less when it’s quiet', ['An empty cinema seat is like an empty seat on a train: once it’s left, you can’t sell it. One more customer on a quiet night costs you almost nothing, so £5.50 is a lot better than an empty seat at £9. That’s {{peak|off-peak pricing}}, and trains, gyms and hotels all use it.', 'It works because the two crowds are different. If Saturday is your only free night, you’ll still come at £10.50. If it’s a film or the sofa on a Tuesday, the price matters a lot more: in other words, demand is {{ped|price elastic}}. One price for both crowds is the wrong price for each of them.']],
      best: ideal => `Charge £5.50 from Monday to Thursday and £10.50 at weekends, and fill the quiet nights with events. Twice as many people come in the week, few weekend customers mind the extra £1.50, and none of it depends on Starfall 3. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'day-by-day prices and quiet-night events',
      words: ['peak', 'ped', 'capacity', 'fixedcosts', 'contribution', 'vat'],
      terms: {
        peak: ['Peak and off-peak pricing', 'Charging more at busy times and less at quiet ones. It’s a kind of price discrimination: different customers pay different prices for the same thing.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. On weekdays, a 39% cut doubles the crowd: price elastic. At weekends, a 17% rise loses only 5% of it: price inelastic.']
      },
      profitTail: lostTail,
      everyone: 'staff and customers'
    };
  })();

  /* ================= Wednesday ================= */
  const wed = (() => {
    const at = (has, cb = every) => C.wed9.model({ has, cb }), P = C.wed9.calc;
    return {
      day: 'Wednesday', dd: 'Wed', num: 65, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Slumberwold Mattresses', name: 'Slumberwold', art: 'mattress', chart: { lo: -40000, hi: 25000 },
      pills: ['Mattress shops', '3 showrooms', 'Trading 14 years', 'Sale ends Sunday, again'],
      hook: 'Its half-price sale has been “ending this Sunday” for two years. So why does it make less money every month?',
      lede: 'Slumberwold sells mattresses from three showrooms and a website. Every one of them is half price: “was £899, now £449”. Nobody who works there can remember selling one for £899.',
      feature: { h: 'The endless sale', p: 'A clock on the website counts down the last few hours of the sale. When it gets to zero, it starts again. And to sell the same 200 mattresses, each sale has to look better than the one before, so the price drops by another £6 every month.',
        rows: [['On every label', 'The “before” price', '£899'], ['This month', 'What people pay', '£449'], ['In two years', 'Number sold at £899', '0']] },
      numbers: [['Cash in the bank', '£20,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Each mattress', 'Leaves £120', '£374 after {{vat|VAT}}, less £254 to buy and deliver it'], ['Showrooms, wages and website', '£19,000 a month'], ['Adverts', '£8,000 a month', '“Hurry! Sale must end Sunday!”'], ['Loss', '£3,000 this month', 'And £1,000 more every month']],
      fcNote: 'Month-end bank balance if nothing changes: it sells 200 a month, but the price keeps slipping. On this forecast, Slumberwold stays inside its limit, just.',
      notes: [['A sofa shop in town has had a letter about its “was” prices. By the way, our countdown clock has said “two hours left” since the day I started.', 'Imran, website']],
      rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Slumberwold goes into {{administration|administration}}.',
      job: 'Keep Slumberwold going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£20,000'], ['Overdraft limit', '−£20,000'], ['Sales', '200 mattresses a month'], ['Price', '£449, and £6 less each month'], ['Each mattress', 'Leaves £120'], ['Bills', '£27,000 a month with adverts'], ['The sale', 'Two years old']],
      diag: {
        crowd: ['There are too many other mattress shops selling online', 'Too many rivals', 'bad', 'Not this', 'There are plenty. But Slumberwold still sells 200 a month, the same as last year. It isn’t losing customers to anyone. It just has to cut the price again every month to keep them.'],
        thin: ['Its discounts are so big that they leave too little profit', 'Big discounts', 'meh', 'Half right', 'Each mattress leaves £120, and that shrinks by £5 a month. But ask why the discount has to keep growing. Customers have learned that there’s always a better one next month.'],
        trust: ['Nobody believes its prices, so they wait for a better one', 'Nobody believes it', 'good', 'Spot on', 'A sale that never ends isn’t a sale, and customers have worked that out. “Half price” doesn’t hurry them any more, so it takes a bigger cut each month to sell the same number. And a “before” price that nobody ever paid is against the law.'],
        make: ['It pays too much to buy and deliver each mattress', 'Dear mattresses', 'bad', 'Not this', '£254 is a fair price for a decent mattress, delivered to your bedroom. The cost isn’t rising. The price is falling.']
      },
      judge: { trust: 'You named the real problem: nobody believes its prices, so they wait for a better one.', thin: 'Half right. The discounts keep growing because nobody believes the prices.', crowd: 'The real problem was that nobody believed its prices, not rivals.', make: 'The real problem was that nobody believed its prices, not the cost of a mattress.' },
      moves: {
        bigger: { t: 'Make it 60% off', short: '60% off', d: 'Change the “before” price to £1,079, and take another £18 off the real one. It should sell 10% more mattresses.', w: 'Now' },
        shut: { t: 'Close two of the three showrooms', short: 'Close two shops', d: '£9,000 to end the leases and pay off the staff, then £6,000 a month saved. One sale in five starts in those two shops.', w: 'Savings from month 2', term: ['redundancy', 'What’s redundancy?'], who: 'your showroom staff' },
        trial: { t: 'Let people try it for 100 nights', short: '100-night trial', d: 'If they don’t sleep well, you collect it and give the money back. £2,500 to set up. About 6 in every 100 will come back, at £130 each.', w: 'From month 1' },
        monthly: { t: 'Let customers pay monthly', short: 'Pay monthly', d: 'A lender pays you at once, and the customer pays the lender. It keeps £32 of every mattress sold that way. You should sell 11% more.', w: 'Now' },
        honest: { t: 'Set one honest price, all year', short: 'One honest price', d: '£449, every day. No “before” price, no clock and no sale. You’ll sell fewer at first, but save £2,500 a month on sale adverts.', w: 'Now', term: ['reference', 'What’s a “before” price?'] },
        lawyer: { t: 'Pay a lawyer to fix the small print', short: 'Small print', d: '£4,000 to find some wording that lets you keep the “was £899” labels.', w: 'Now' },
        duvet: { t: 'Give away a free duvet', short: 'Free duvet', d: 'A £60 duvet with every mattress. It costs you £24, and should help you sell 9% more.', w: 'Now' },
        foam: { t: 'Switch to cheaper foam', short: 'Cheaper foam', d: 'It feels just the same in the showroom, and it saves £24 on every mattress.', w: 'Now' }
      },
      clash: { 'bigger|honest': 'you can’t have a bigger sale and no sale', 'honest|lawyer': 'an honest price doesn’t need any small print' },
      cb: [{
        text: 'The consumer watchdog has ruled on fake sales. A “before” price has to be one that people really paid, and shops that broke the rule must pay customers back.', status: 'Month 3: fake sales', past: 'In month 3 the consumer watchdog cracked down on fake sales.',
        line(h, past) {
          const x = at(h)[3];
          if (h('honest')) return past ? 'It looked at your website, found one price and no clock, and moved on to the next shop.' : 'It looks at your website, finds one price and no clock, and moves on to the next shop.';
          const drop = Math.round(P.news[3] * (h('trial') ? P.newsTrial : 1) * 100);
          return past ? `It cost Slumberwold ${gbp(x.fine)} in penalties and refunds. The story was all over the news, and sales dropped by ${drop}%.` : `It costs Slumberwold ${gbp(x.fine)} in penalties and refunds. The story is all over the news, and sales drop by ${drop}%.`;
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('honest') ? 'All clear' : 'Penalty and refunds' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, x = at(has), late = last >= 4;
        switch (id) {
          case 'honest':
            if (has('trial')) return ['good', 'Fixed it', `Bargain hunters went elsewhere, and sales dipped to ${x[1].n} in month 1. By month 6 they were up to ${x[6].n}, all at £449, and the price had stopped slipping. When the watchdog called, there was nothing to find.`];
            return ['good', 'The key move', `Sales dipped to ${x[1].n} in month 1, because there was no sale to rush for. The price stopped slipping, and the watchdog found nothing to complain about. ${has('foam') ? 'But good news about the price travelled more slowly than bad news about the foam.' : `By month 6 you sold ${x[6].n} a month. It would have been quicker with a good reason to choose Slumberwold.`}`];
          case 'trial':
            if (has('honest')) return ['good', 'Smart extra', 'An honest price told people they weren’t being tricked. A hundred nights took away the worry of choosing badly. By month 6 it was selling 26% more mattresses, and only 6 in every 100 came back.'];
            return ['meh', ok ? 'Helped a little' : 'Not enough', `It sold about 8% more, and a fair offer kept some customers on your side when the news broke. But people don’t trust a promise that’s printed next to a fake price.`];
          case 'foam': return ['bad', ok ? 'Cheap and saggy' : 'Made it worse', `It saved £24 a mattress until they started to sag. The reviews were painful, and by month ${last} it was selling ${Math.round(P.foamLost * (last - 1) * 100)}% fewer because of it.${has('honest') ? ' It’s hard to be the honest mattress shop with a dishonest mattress.' : has('trial') ? ' And now people had 100 nights to notice.' : ''}`];
          case 'duvet': return ['bad', ok ? 'Generous, but dear' : 'Made it worse', 'It sold 9% more mattresses, but each one left £24 less. Nine more customers in every hundred can’t pay for a hundred and nine duvets.'];
          case 'monthly': return ['meh', ok ? 'Busier, not richer' : 'Not enough', 'It sold 11% more mattresses, and half of all buyers paid monthly. But the lender kept £32 of each of those, which ate up everything the extra sales brought in.'];
          case 'shut': return ['meh', ok ? 'Hardly worth it' : 'Not enough', `It saved £6,000 a month, but one sale in five went too, because people like to lie on a mattress before they buy it. That’s about ${near((has('honest') ? P.honest[4] : P.sales) * P.shutLost * (P.price - P.cost), 500)} a month gone, and it cost £9,000 to do.`];
          case 'lawyer': return ['bad', ok ? 'Money for nothing' : 'Made it worse', 'The watchdog doesn’t read small print. It asks what an ordinary shopper would believe, and an ordinary shopper would believe that somebody once paid £899. That was £4,000 for a longer label.'];
          case 'bigger': return ['bad', ok ? 'Asking for trouble' : 'Made it worse', `For two months it sold 10% more, and made less on every one. Then the watchdog asked who had ever paid £1,079. A bigger fake discount meant a bigger bill: ${gbp(P.fine + P.fineBig)}.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, the sale carried on and the price kept slipping. In month 3 the watchdog asked who had ever paid £899, the bill was £14,000, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the watchdog ruled on fake sales. Imran’s note was the warning. When a shop down the road gets a letter about something you do too, yours is probably in the post. It’s much cheaper to put things right before it arrives.',
      lesson: ['A sale that never ends isn’t a sale', ['“Was £899” is called a {{reference|reference price}}. It’s there to make £449 look cheap. It works once or twice, but after two years customers had learned to wait, so every sale needed a deeper cut than the last. Getting caught breaking {{compliance|consumer law}} was only the final bill.', 'Being honest isn’t free. In 2012 a famous American store scrapped its endless sales, and a quarter of its sales vanished in a year, because shoppers missed the bargains. That’s why one honest price needs a better reason to buy. A hundred nights to change your mind is something no countdown clock can offer.']],
      best: ideal => `Set one honest price and let people try a mattress for 100 nights. Sales dip at first, then climb to ${at(x => ['honest', 'trial'].includes(x))[6].n} a month because people trust the price and can’t lose. When the watchdog rules on fake sales, there’s nothing to find. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'one honest price and the 100-night trial',
      words: ['reference', 'compliance', 'contribution', 'brand', 'competition', 'vat'],
      terms: {
        reference: ['Reference price', 'The “before” price a shop shows to make today’s price look like a bargain. By law, it has to be a price the product really sold for, and for a fair amount of time.']
      },
      profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
      everyone: 'staff and customers'
    };
  })();

  return { terms, days: { mon9: mon, tue9: tue, wed9: wed } };
};
if (typeof module !== 'undefined') module.exports = WORDS9;
