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
      words: ['brand', 'sunkcost', 'contribution', 'ped', 'ownbrand', 'fixedcosts'],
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
      profitTail: lostTail,
      everyone: 'staff and customers'
    };
  })();

  /* ================= Thursday ================= */
  const thu = (() => {
    const at = (has, cb = every) => C.thu9.model({ has, cb }), P = C.thu9.calc;
    /* what a rider's hour costs for each drop, once they're paid by the hour */
    const perDrop = dph => '£' + (P.hour / dph).toFixed(2), each = x => perDrop(x.dph);
    const paired = P.planned + P.batchDph;   // drops an hour with proper contracts and two orders a trip
    const net = x => x.fees - x.pay - x.leave * P.find;
    return {
      day: 'Thursday', dd: 'Thu', num: 66, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Zipwheel Couriers', name: 'Zipwheel', art: 'courier', chart: { lo: -40000, hi: 45000 },
      pills: ['Food delivery', '60 riders', 'Trading 5 years', 'Breaking even'],
      hook: 'Hot food, fast bikes, and a forecast that hardly moves. So why does a quarter of the team leave every month?',
      lede: 'Zipwheel’s 60 riders carry 20,000 meals a month from restaurants to front doors. It calls them “partners”, not staff. It just about breaks even, and 15 of those partners leave every month.',
      feature: { h: 'An hour with Luca', p: 'Luca logged in at two o’clock and waited outside a burger bar. One order came. It took 25 minutes and paid £4.10. Luca has to wear the uniform, can’t send a friend instead, and gets fewer orders after saying no to one. The waiting isn’t paid.',
        rows: [['Each drop', 'What the restaurant pays', '£5.90', 'in'], ['Each drop', 'What the rider gets', '£4.10'], ['Each hour', 'What riders make, counting the waiting', 'About £9']] },
      numbers: [['Cash in the bank', '£24,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['Orders', '20,000 drops a month', 'Late food loses it another 300 every month'], ['Office, app and insurance', '£31,500 a month'], ['Riders leaving', '15 of the 60, every month', 'Finding and training each new one costs £300'], ['Profit', 'None', 'It breaks even, for now']],
      fcNote: 'Month-end bank balance if nothing changes: orders slip a little every month as food turns up late. On this forecast, Zipwheel never even uses its overdraft.',
      notes: [['Three of our longest-serving riders have asked for a list of every hour they’ve been logged in. Very politely, and in writing.', 'Esme, rider support']],
      rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Zipwheel goes into {{administration|administration}}.',
      job: 'Keep Zipwheel going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£24,000'], ['Overdraft limit', '−£30,000'], ['Orders', '20,000 drops a month'], ['Restaurant pays', '£5.90 a drop'], ['Rider gets', '£4.10 a drop, about £9 an hour'], ['Riders', '60, and 15 leave each month'], ['Office and app', '£31,500 a month'], ['Profit', 'Breaks even']],
      diag: {
        rights: ['Its riders work like staff, but get none of the rights', 'Riders without rights', 'good', 'Spot on', 'They wear the uniform, work when the app needs them and can’t send anyone else. In the eyes of the law that makes them {{worker|workers}}, who must get the minimum wage and paid holiday. About £9 an hour and no holiday isn’t close.'],
        fees: ['It charges restaurants too little for each delivery', 'Low fees', 'bad', 'Not this', '£5.90 a drop is about what its rivals charge, and restaurants already grumble about it. A few pence more won’t make a quarter of the riders stay.'],
        leaving: ['A quarter of its riders leave and have to be replaced every month', 'Riders leaving', 'meh', 'Half right', 'They do, and new riders don’t know the streets, so food turns up cold. But ask why they go. They make about £9 an hour, with no holiday pay and nothing at all when they’re ill.'],
        slow: ['Its app is slow, so restaurants are switching to rivals', 'A slow app', 'bad', 'Not this', 'The app does its job. Food is late because a quarter of the riders are in their first month and still learning the streets.']
      },
      judge: { rights: 'You named the real problem: riders work like staff, but get none of the rights.', leaving: 'Half right. They leave because they work like staff without the rights.', fees: 'The real problem was how riders are treated, not the fees.', slow: 'The real problem was how riders are treated, not the app.' },
      moves: {
        fee: { t: 'Charge restaurants 50p more', short: '50p on each drop', d: 'From £5.90 to £6.40 a drop. About one order in ten will go to a rival.', w: 'Now' },
        joining: { t: 'Pay new riders to join', short: 'Joining bonus', d: '£200 for everyone who signs up, and £1,500 of adverts now. More riders means fewer late orders.', w: 'Now' },
        batch: { t: 'Carry two orders on each trip', short: 'Two orders a trip', d: 'New software pairs up orders going the same way. £5,000 now, then £900 a month. The second drop on a trip pays riders 70p less.', w: 'From month 2' },
        letter: { t: 'Get riders to sign that they’re self-employed', short: 'Self-employed letter', d: 'A solicitor writes it for £1,500. Every rider signs it, or can’t log in.', w: 'Now', term: ['selfemployed', 'What’s self-employed?'] },
        cut: { t: 'Cut the pay by 40p a drop', short: 'Pay cut', d: 'From £4.10 to £3.70. It saves about £8,000 a month, and more riders will leave.', w: 'Now', who: 'your riders' },
        contracts: { t: 'Give every rider a proper contract', short: 'Proper contracts', d: '£15 an hour with holiday pay included, sick pay, and shifts planned around busy times. £6,000 now to set up, and to make up some of what riders missed.', w: 'From month 2', term: ['worker', 'What rights do workers have?'] },
        bikes: { t: 'Lease electric bikes for everyone', short: 'Electric bikes', d: 'Riders go faster and get less tired. £5,400 a month for 60 bikes.', w: 'From month 1' },
        tips: { t: 'Let customers tip in the app', short: 'Tips', d: '£2,000 to add a tip button. Riders keep every penny, so a few more should stay.', w: 'From month 1' }
      },
      clash: { 'cut|contracts': 'a proper contract means paying riders more, not less', 'letter|contracts': 'one says riders work for you, and the other says they don’t' },
      cb: [{
        text: 'An employment tribunal has decided that delivery riders like yours are workers. They must get the minimum wage and holiday pay for every hour they’re logged in.', status: 'Month 3: the tribunal', past: 'In month 3 a tribunal decided that riders like yours are workers.',
        line(h, past) {
          if (h('contracts')) return past ? 'Your riders already had contracts, so nothing changed. The three who’d asked for their hours had dropped their case.' : 'Your riders already have contracts, so nothing changes. The three who asked for their hours have dropped their case.';
          const more = near(at(h)[3].pay - at(h, none)[3].pay, 100), note = h('letter') ? 'Nobody asked to see the letter. ' : '';
          return note + (past ? `The three riders who’d asked for their hours were owed £24,000, and the lawyers cost £4,000. Paying everyone by the hour cost another ${more} a month.` : `The three riders who asked for their hours are owed £24,000, and the lawyers cost £4,000. Paying everyone by the hour costs another ${more} a month.`);
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('contracts') ? 'Case dropped' : 'Back pay' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, x = at(has), con = has('contracts'), two = has('batch');
        switch (id) {
          case 'contracts':
            if (!ok) return ['good', 'Right idea', `Riders stopped leaving, and the tribunal had nothing to say. But every drop now cost ${each(x[last])} in wages instead of £4.10, and your other move left too little cash to pay for it.`];
            if (two) return ['good', 'Fixed it', `Only 5 riders left each month instead of 15. Food turned up hot, restaurants came back, and orders grew to ${num(x[6].drops)} a month. When the tribunal ruled, you were already paying what it asked for.`];
            return ['good', 'The key move', `Only 5 riders left each month instead of 15, food turned up hot, and the tribunal had nothing to say. But every drop now cost ${each(x[6])} in wages instead of £4.10. ${has('fee') ? 'The extra 50p from restaurants just about covered it.' : 'It needed a way for riders to spend less time waiting.'}`];
          case 'batch':
            if (con) return ['good', 'Smart extra', `Two orders a trip meant ${paired.toFixed(1)} drops an hour instead of ${P.planned}. So at ${gbp(P.hour)} an hour, each drop cost ${each(x[6])} in wages. That’s less than the £4.10 you were paying before, and the riders earned far more.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', `Riders carried more and waited less, which is what made hourly pay affordable at all. But you only started paying by the hour when a tribunal made you, and by then there was £24,000 of back pay to find.`];
          case 'fee': return [ok ? 'good' : 'meh', ok ? 'Helped pay for it' : 'Not enough', `You lost one order in ten, but made 50p more on all the rest. ${ok ? `By month 6 it was worth about ${near(net(x[6]) - net(at(y => y !== 'fee' && has(y))[6]), 500)} a month.` : 'It brought in more money every month, but not nearly enough to pay for the tribunal’s ruling.'}`];
          case 'joining': return ['bad', con ? 'No longer needed' : ok ? 'Filling a leaky bucket' : 'Not enough', con ? 'With proper contracts hardly anyone was leaving, so there was hardly anyone to pay it to. The adverts and bonuses cost more than the few extra orders brought in.' : 'It cost £3,000 a month in bonuses, and a quarter of the riders still left. You were paying people to join a job that wasn’t worth keeping.'];
          case 'letter': return ['bad', ok ? 'Money for nothing' : 'Made it worse', 'Every rider signed it, because they had to. The tribunal took no notice. It looks at how people really work, not at what a letter calls them.'];
          case 'cut': return ['bad', ok ? 'A false saving' : 'Made it worse', 'It saved £8,000 a month at first. But 23 riders left each month instead of 15, and late food lost you hundreds more orders. Then the tribunal ruled, and the saving had to go straight back to the riders.'];
          case 'bikes': return con ? ['meh', 'A useful extra', `Faster riders brought the wages for each drop down from ${perDrop(P.planned)} to ${each(x[6])}. But the bikes cost £5,400 a month, which used up well over half of the saving.`]
            : ['meh', ok ? 'A small help' : 'Not enough', 'Riders got less tired, so 10 left each month instead of 15. But that saved £1,500 a month, and the bikes cost £5,400. They only started to earn their keep once you had to pay by the hour.'];
          case 'tips': return ['meh', ok ? 'A nice touch' : 'Not enough', con ? 'Riders liked it, and so did customers. But with proper contracts they were already staying, so it changed very little.' : 'Some customers tipped, and 12 riders left each month instead of 15. But a tip isn’t a wage. It’s up to the customer, and it doesn’t count towards the minimum.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, riders kept leaving, and three of them went to a tribunal. It ordered back pay, and hourly pay for everyone. The balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: a tribunal decided that riders like yours are workers. The polite request for a list of hours was the warning. People who want to prove what they’re owed start by asking for the records. Putting it right before a judge tells you to is fairer, and it’s cheaper too.',
      lesson: ['Calling it self-employed doesn’t make it so', ['The {{gig|gig economy}} can suit everybody, if people really are free: to say no, to send a friend, to set their own price. Zipwheel’s riders weren’t. The law looks at how someone works, not at what they’ve signed. In 2021 Britain’s top court said the same about drivers for a famous taxi app, and 70,000 of them got holiday pay.', 'Doing right by people cost more an hour, so it had to come with a better way of working. Planned shifts and two orders a trip brought the wages for each drop down to ' + perDrop(paired) + ', less than Zipwheel paid when it was cutting corners. That’s {{productivity|productivity}}.']],
      best: ideal => `Give every rider a proper contract, and carry two orders on each trip. Riders stay, food arrives hot and restaurants come back. Each drop costs less in wages than before, even though every rider earns more. When the tribunal rules, there’s nothing to change. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'proper contracts and two orders a trip',
      words: ['gig', 'worker', 'selfemployed', 'tribunal', 'productivity', 'turnover'],
      terms: {
        worker: ['Worker (employment status)', 'Someone who does the work themselves, for a business that controls how it’s done. Workers must get at least the minimum wage, paid holiday and rest breaks. Employees get even more rights.'],
        selfemployed: ['Self-employed', 'Running your own business: choosing your hours, setting your prices, and being free to send someone else. Self-employed people don’t get the minimum wage or holiday pay.'],
        tribunal: ['Employment tribunal', 'A kind of court that settles arguments between people and the businesses they work for, about things like pay, holiday, discrimination and unfair dismissal.']
      },
      profitTail: lostTail,
      everyone: 'riders, restaurants and customers'
    };
  })();

  /* ================= Friday ================= */
  const fri = (() => {
    const at = (has, cb = every) => C.fri9.model({ has, cb }), P = C.fri9.calc, level = C.fri9.level;
    return {
      day: 'Friday', dd: 'Fri', num: 67, level: 'Hard', pips: 4, wk: '', mins: 6,
      company: 'Tollgate Haulage', name: 'Tollgate', art: 'lorry', chart: { lo: -50000, hi: 60000 },
      pills: ['Road haulage', '20 lorries', 'Family firm, 41 years', 'Making a profit'],
      hook: 'It’s busy, it makes a profit, and there’s money in the bank. So what should be keeping its owner awake?',
      lede: 'Tollgate’s 20 lorries carry everything from bricks to breakfast cereal. One family has run it for 41 years. It makes about £5,000 a month, and the forecast goes up in a nice straight line. Look harder.',
      feature: { h: 'The office computer', p: 'Every job, address, driver’s hours and invoice is on one computer, under Mags’s desk. It’s nine years old. Seven people share the same password, and it’s “tollgate1”. Nobody can remember the last time anyone made a copy.',
        rows: [['On one computer', 'Jobs, drivers and invoices', 'All of them'], ['Password', 'Shared by seven people', 'tollgate1'], ['Safe copies', 'Last made', 'Nobody knows']] },
      numbers: [['Cash in the bank', '£24,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['Sales', '£196,000 a month', '20 lorries, at £9,800 each'], ['Diesel, tolls and tyres', '32p in every £1'], ['Drivers, leases, repairs and the yard', '£128,300 a month', 'The same whether the lorries move or not'], ['Profit', 'About £5,000 a month']],
      fcNote: 'Month-end bank balance if nothing changes: Tollgate makes a small, steady profit. On this forecast, it never even uses its overdraft.',
      notes: [['Four emails from “the bank” this morning, all asking us to log in and check something. I think Kev clicked on one.', 'Mags, transport office']],
      rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Tollgate goes into {{administration|administration}}.',
      job: 'Keep Tollgate going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£24,000'], ['Overdraft limit', '−£30,000'], ['Sales', '£196,000 a month'], ['Diesel, tolls and tyres', '32p in every £1'], ['Other bills', '£128,300 a month'], ['Profit', 'About £5,000 a month'], ['Jobs and invoices', 'All on one computer'], ['Safe copies', 'None that anyone can find']],
      diag: {
        empty: ['Its lorries drive a third of their miles with nothing on board', 'Empty miles', 'bad', 'Not this', 'That’s normal for hauliers, and it’s worth filling a few. But Tollgate makes a profit even with the empty miles. They won’t stop all 20 lorries on the same morning.'],
        slow: ['Its office computer is nine years old and badly out of date', 'An old computer', 'meh', 'Half right', 'It is, and old software is easier to break into. But a brand new computer with the same shared password and no copies would be nearly as big a risk.'],
        copies: ['Everything it needs is on one computer, with no copies', 'No safe copies', 'good', 'Spot on', 'If that computer stops, nobody knows what to collect, where to take it or who owes what. Twenty lorries and £196,000 a month depend on it, and there’s no {{contingency|contingency plan}}.'],
        diesel: ['A jump in the price of diesel would wipe out all its profit', 'Diesel prices', 'bad', 'Not this', 'It would hurt, but it would hurt every haulier at once, and most of them pass it on to customers. It wouldn’t stop the business overnight.']
      },
      judge: { copies: 'You named the real problem: everything it needs is on one computer, with no copies.', slow: 'Half right. The age of the computer matters less than having no copies.', empty: 'The real problem was one computer with no copies, not empty miles.', diesel: 'The real problem was one computer with no copies, not diesel.' },
      moves: {
        loads: { t: 'Find loads for the drive home', short: 'Return loads', d: 'Lorries often come home empty. £3,000 to join a load-matching website, which should build up to £3,500 a month.', w: 'From month 1' },
        server: { t: 'Buy a faster office computer', short: 'Faster computer', d: '£15,000, with everything moved across from the old one. It should save about £700 a month of wasted time.', w: 'Now' },
        backup: { t: 'Keep safe copies of everything', short: 'Safe copies', d: 'A copy goes somewhere nobody can reach from the office, every night. £2,200 to set up, then £350 a month to keep testing that it works.', w: 'From month 1', term: ['backup', 'What’s a backup?'] },
        lorries: { t: 'Add three more lorries', short: 'Three more lorries', d: 'Lease them and hire the drivers for £6,400 a month each. It’ll take a while to find enough work for them.', w: 'From month 1' },
        insure: { t: 'Buy cyber insurance', short: 'Cyber insurance', d: '£950 a month. The small print says it only pays out if you keep safe copies or use two-step logins.', w: 'From month 1' },
        fuel: { t: 'Add a fuel surcharge', short: 'Fuel surcharge', d: '2% on every bill, to get ahead of the next rise in diesel. Some customers will shop around.', w: 'Now' },
        signin: { t: 'Give everyone their own two-step login', short: 'Two-step logins', d: 'A password, then a code on their phone, plus an hour of training on fake emails. £800 to set up, then £150 a month.', w: 'From month 1', term: ['phishing', 'What’s a fake email?'] },
        office: { t: 'Hire an office manager', short: 'Office manager', d: '£3,900 a month to sort out the paperwork. Fewer mistakes on bills should be worth about £900 a month.', w: 'From month 2' }
      },
      clash: {},
      cb: [{
        text: 'Criminals are attacking haulage firms. They break in, lock every file on the office computer, and ask for £90,000 to unlock it. Tollgate is on their list.', status: 'Month 3: files locked', past: 'In month 3 criminals attacked haulage firms and locked their files.',
        line(h, past) {
          const lv = level(h);
          if (lv === 'both') return past ? 'Kev’s stolen password was no use without the code on his phone. They got into one old laptop, and you’d wiped it and put it right from your safe copy by lunchtime.' : 'Kev’s stolen password is no use without the code on his phone. They get into one old laptop, and you wipe it and put it right from your safe copy by lunchtime.';
          if (lv === 'backup') return past ? 'They got in with Kev’s password. Your safe copy had the lorries moving again in five days. But they’d also written to customers with new bank details, and £12,000 of payments went to them.' : 'They get in with Kev’s password. Your safe copy has the lorries moving again in five days. But they’ve also written to customers with new bank details, and £12,000 of payments go to them.';
          if (lv === 'signin') return past ? 'Kev’s password was no use without the code on his phone, so they got in through an old program instead. With no copies, it took ten days to rebuild everything from paper.' : 'Kev’s password is no use without the code on his phone, so they get in through an old program instead. With no copies, it takes ten days to rebuild everything from paper.';
          return past ? 'They got in with Kev’s password. Every job, address and invoice was gone, and nobody knew what to load or where to take it. The lorries stood still for three weeks.' : 'They get in with Kev’s password. Every job, address and invoice is gone, and nobody knows what to load or where to take it. The lorries stand still for three weeks.';
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: level(has) === 'both' ? 'Half a day lost' : 'Files locked' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, lv = level(has), x = at(has);
        switch (id) {
          case 'backup':
            if (lv === 'both') return ['good', 'Fixed it', 'The one laptop they got into was wiped, restored and working by lunchtime. The lorries lost half a day. Without a safe copy, it would have been ten.'];
            return ['good', ok ? 'The key move' : 'Right idea', `Every job and invoice was back in five days instead of three weeks, which saved about ${near(at(none)[3].lost - at(y => y === 'backup')[3].lost, 1000)} of work in month 3 alone. But the criminals still had Kev’s password, and they used it to steal £12,000 of customers’ payments.`];
          case 'signin':
            if (lv === 'both') return ['good', 'Smart extra', 'A stolen password was no use without the code on Kev’s phone. That kept the criminals away from the invoices and the customer list, for about £150 a month.'];
            return ['good', ok ? 'Half the answer' : 'Right idea', 'Kev’s stolen password was no use, so nobody touched the customers’ payments. But no lock is perfect. They found another way in, and with no safe copies it took ten days to rebuild everything from paper.'];
          case 'loads': return ok ? ['good', 'A nice extra', `A full lorry on the way home earns money on miles you were already paying for. By month 6 it made ${gbp(x[6].loads)} a month.`]
            : ['meh', 'Not enough', 'It had started to pay. But a lorry needs to know where it’s going, and when the files were locked, the return loads stopped with everything else.'];
          case 'server':
            if (lv === 'none') return ['bad', ok ? 'A faster way to lose it' : 'Made it worse', 'It was quicker, but it had the same shared password and still no copies. The criminals locked it just as easily, and £15,000 of your cushion had already gone.'];
            return ['meh', ok ? 'Not the problem' : 'Not enough', 'It was quicker, and saved about £700 a month. But speed was never the danger, and £15,000 would have been a very useful cushion in month 3.'];
          case 'lorries': return ['bad', ok ? 'Growing at the wrong time' : 'Made it worse', 'Three more lorries meant £19,200 a month of new bills, and there was never quite enough work to cover them. When the files were locked, it just meant three more lorries standing still.'];
          case 'insure':
            if (lv === 'none') return ['bad', ok ? 'Paid nothing' : 'Not enough', 'The insurer asked for proof of safe copies or two-step logins. There wasn’t any, so it didn’t pay a penny. It was all there in the small print.'];
            if (!ok) return ['meh', 'Too slow', 'It would have paid out in month 5. But a claim takes time to settle, and the bills from the attack arrived in month 3.'];
            return ['meh', 'Softened the blow', `It paid out ${gbp(P.payoutCare * (P.rescue[lv] + (lv === 'backup' ? P.fraud : 0)))} in month 5, half the bill for the attack. But it cost £950 a month, and insurance can’t drive a lorry.`];
          case 'fuel': return ['meh', ok ? 'A small extra' : 'Not enough', `It brought in £3,900 in the first month. Then customers shopped around, and ${ok ? 'from month 4 it was worth less than £400 a month' : 'it was worth less every month'}.`];
          case 'office': return ['meh', ok ? 'Didn’t pay for itself' : 'Not enough', `Bills went out on time and with fewer mistakes, worth about £900 a month. But that doesn’t cover £3,900 of pay${lv === 'none' ? ', and there were no bills to send once the files were locked.' : '.'}`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, one stolen password was all it took. The lorries stood still for three weeks, customers went elsewhere, and the balance went past the limit in month ${r.breach}. The forecast never saw it coming.`,
      clue: 'So the curveball came: criminals locked the files of haulage firms, and Tollgate was on the list. Mags’s note was the warning. Fake emails are how most of these attacks begin, and somebody always clicks one. It isn’t about never making a mistake. It’s about making sure that one mistake can’t stop everything.',
      lesson: ['Plan for the day it all stops', ['Some dangers never show up in a forecast, because a forecast only knows what you tell it. A {{contingency|contingency plan}} starts with a different question: what one thing could stop us tomorrow, and what would we do next?', 'In 2023 a haulage firm that had been going for 158 years closed after criminals guessed a single password. It had 500 lorries, and 700 people lost their jobs. For Tollgate, safe copies and two-step logins cost £5,500 over six months. That’s about what it loses if its lorries stand still for a day.']],
      best: ideal => `Keep safe copies of everything, and give everyone their own two-step login. When the criminals come, the stolen password is no use, and the one laptop they reach is fixed by lunchtime. The lorries lose half a day instead of three weeks. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'safe copies and two-step logins',
      words: ['contingency', 'ransomware', 'phishing', 'backup', 'insurance', 'fixedcosts'],
      terms: {
        backup: ['Backup', 'A copy of a business’s files, kept somewhere separate so that nothing can damage both at once. It only counts if somebody checks that it can be put back.'],
        ransomware: ['Ransomware', 'Software that criminals use to lock a business’s files. They ask for money to unlock them, and paying doesn’t always work.'],
        phishing: ['Phishing', 'Fake messages that look as if they’re from a bank or a boss, sent to trick people into giving away a password or clicking a dangerous link.'],
        insurance: ['Insurance', 'Paying a regular fee so that an insurer covers the cost if something goes wrong. It only pays if you’ve kept to its conditions, so the small print matters.']
      },
      profitTail: lostTail,
      everyone: 'drivers and customers'
    };
  })();

  /* ================= Saturday ================= */
  const sat = (() => {
    const at = (has, cb = every) => C.sat9.model({ has, cb }), P = C.sat9.calc, total = has => at(has).slice(1).reduce((a, x) => a + x.done, 0);
    return {
      day: 'Saturday', dd: 'Sat', num: 68, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
      company: 'Wildroam Campers', name: 'Wildroam', art: 'camper', chart: { lo: -80000, hi: 200000 },
      pills: ['Camper vans', '14 staff', 'Trading 8 years', 'Plenty of orders'],
      hook: 'It has more orders than it can keep up with, and nowhere left to park. So where has all the money gone?',
      lede: 'Wildroam turns plain vans into campers with beds, sinks and pop-up roofs. People happily pay £48,000 for one. It has customers, skilled fitters and a good name, and it’s about to run out of cash.',
      feature: { h: 'Eleven in the yard', p: 'Wildroam buys a van the day each order comes in. Right now there are 11 in the yard, and every one is half built. Three are waiting for a roof. Two have no sink. One has been waiting nine weeks for a door handle. Fitters hop from van to van, doing whatever they have the parts for.',
        rows: [['Each month', 'Vans started', '3 or 4'], ['Each month', 'Campers finished', '3'], ['In the yard', 'Half-built vans', '11']] },
      numbers: [['Cash in the bank', '£28,000'], ['{{overdraft|Overdraft}} limit', '£40,000'], ['Each camper', 'Sells for £48,000', 'Customers pay £5,000 when you buy the van, and the rest when it’s finished'], ['Making one', 'Costs £32,000', 'A van for £23,000 and £9,000 of parts, so £16,000 is left'], ['Wages and workshop', '£53,000 a month'], ['Pop-up roofs', 'All from one factory in Germany']],
      fcNote: 'Month-end bank balance if nothing changes: it buys more vans than it finishes, every single month. On this forecast, Wildroam goes past its limit in month 5.',
      notes: [['I rang the roof factory about our next delivery. The answerphone says they’re “moving to bigger premises”. It doesn’t say when.', 'Suki, workshop']],
      rule: 'If the balance ends any month below −£40,000, the bank pulls the overdraft and Wildroam goes into {{administration|administration}}.',
      job: 'Keep Wildroam going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£28,000'], ['Overdraft limit', '−£40,000'], ['Each camper', 'Sells for £48,000, leaves £16,000'], ['Paid when it’s finished', '£43,000 of the £48,000'], ['Started', '3 or 4 a month'], ['Finished', '3 a month'], ['In the yard', '11, all half built'], ['Wages and workshop', '£53,000 a month']],
      diag: {
        stuck: ['Its cash is stuck in vans it has started but not finished', 'Cash in the yard', 'good', 'Spot on', 'It has spent £27,000 on each of the 11 vans in the yard, and customers won’t pay the rest until they’re finished. That’s £297,000 of {{wip|work in progress}}. Each new van adds to the pile, and makes all the others wait longer.'],
        orders: ['Not enough people want to spend this much on a camper', 'Too few orders', 'bad', 'Not this', 'Three or four orders come in every month, which is more than it finishes. More orders would make it worse, because each one buys another van to stand in the yard.'],
        roof: ['Every pop-up roof it needs comes from one single factory abroad', 'One roof factory', 'meh', 'Half right', 'That’s a real risk, and worth fixing. But only three of the 11 vans are waiting for a roof. The other eight are waiting for sinks, door handles and somebody to finish them.'],
        cheap: ['It doesn’t charge enough for the work that goes into a camper', 'Low prices', 'bad', 'Not this', 'Each one leaves £16,000 after the van and the parts, so four a month would easily pay the £53,000 of bills. It only finishes three.']
      },
      judge: { stuck: 'You named the real problem: its cash is stuck in vans it has started but not finished.', roof: 'Half right. One roof factory is a risk, but most of the 11 vans are waiting for something else.', orders: 'The real problem was half-built vans, not orders.', cheap: 'The real problem was half-built vans, not prices.' },
      moves: {
        unit: { t: 'Rent a bigger workshop', short: 'Bigger workshop', d: 'Room for eight more vans, so you can start one more every month. £6,000 a month of extra rent.', w: 'From month 1' },
        fitters: { t: 'Hire two more fitters', short: 'Two more fitters', d: '£5,800 a month. They should help you finish one more camper every other month.', w: 'From month 1' },
        loan: { t: 'Borrow £50,000 from the bank', short: 'Bank loan', d: 'Paid back over four years, at £1,290 a month with interest.', w: 'Now' },
        second: { t: 'Find a second roof maker', short: 'Second roof maker', d: 'A firm in Wales can make them for £500 more each. £3,000 now for the moulds.', w: 'From month 2', term: ['supplierpower', 'What’s supplier power?'] },
        dearer: { t: 'Charge 5% more', short: '5% dearer', d: 'New customers pay £50,400. Everyone who has already ordered pays the old price.', w: 'New orders only' },
        stock: { t: 'Buy six spare roofs', short: 'Spare roofs', d: '£14,400 now, to keep on a shelf. Long vans and short vans need different ones, so you’ll have to guess.', w: 'Now' },
        flow: { t: 'Finish vans before you buy more', short: 'Finish first', d: 'Buy no vans this month. After that, never have more than five on the go, and only start one when every part for it is on the shelf.', w: 'From month 1', term: ['wip', 'What’s work in progress?'] },
        sell: { t: 'Sell four of the half-built vans', short: 'Sell four vans', d: 'Another firm will pay £22,000 each. Four customers get their £5,000 back, and start their wait again somewhere else.', w: 'Now', who: 'four customers who’d waited months' }
      },
      clash: { 'second|stock': 'with a second roof maker, you don’t need a shelf full of spares', 'unit|flow': 'one makes room for more half-built vans, and the other clears them out' },
      cb: [{
        text: 'The German factory that makes Wildroam’s pop-up roofs is moving to its bigger premises. It won’t send any roofs for ten weeks.', status: 'Month 3: no roofs', past: 'In month 3 the German roof factory moved, and sent nothing for ten weeks.',
        line(h, past) {
          const M = at(h), n = M[3].done, words = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
          if (h('second')) return past ? `The Welsh firm needed a few weeks to speed up, so you finished ${words[n]} campers that month. Then its roofs kept coming, and so did your campers.` : `The Welsh firm needs a few weeks to speed up, so you finish ${words[n]} campers this month. After that, its roofs keep coming.`;
          if (h('flow') && h('stock')) return past ? 'Every van in the yard already had its roof, and four of your spares fitted the next ones. That kept your fitters busy into month 5.' : 'Every van in the yard already has its roof, and four of your spares fit the next ones. That should keep your fitters busy into month 5.';
          if (h('flow')) return past ? `Every van in the yard already had its roof, so you finished ${words[n + M[4].done]} more campers. After that there was nothing to build, and you couldn’t start again until month 5.` : `Every van in the yard already has its roof, so you can finish ${words[n + M[4].done]} more campers. After that there’s nothing to build until the roofs come back.`;
          if (h('stock')) return past ? 'Four of your spare roofs fitted, so you could keep finishing campers for a while. But new vans were still arriving faster than campers left.' : 'Four of your spare roofs will fit, so you can keep finishing campers for a while. But new vans are still arriving faster than campers leave.';
          return past ? `You could finish only ${words[n]} campers that month, and ${words[M[4].done]} the month after. New vans kept arriving in the yard all the same.` : `You can finish only ${words[n]} campers this month, and ${words[M[4].done]} next month. New vans keep arriving in the yard all the same.`;
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('second') ? 'Roofs from Wales' : 'No roofs' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, flow = has('flow');
        switch (id) {
          case 'flow':
            if (has('second')) return ['good', 'Fixed it', `The yard went from 11 vans to 5. Fitters stopped hopping between them and finished 4 campers a month instead of 3, and each one brought in £43,000. In two months the balance went from £28,000 to ${gbp(r.own[2])}. The money had been standing in the yard all along.`];
            return ['good', 'The key move', `In two months the yard went from 11 vans to ${at(has)[2].yard}, and the balance went from £28,000 to ${gbp(r.own[2])}. But ${has('stock') ? 'four spare roofs didn’t last long' : 'when the roofs stopped, so did you'}. From month 4 to month 6 you finished only ${at(has).slice(4).reduce((a, x) => a + x.done, 0)} campers, when you could have finished 12.`];
          case 'second':
            if (flow) return ['good', 'Smart extra', `The Welsh roofs cost £500 more each, plus £3,000 for the moulds. But you finished ${total(has)} campers in six months. With only the German roofs it would have been ${total(h => h === 'flow')}, and each one leaves £16,000.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', 'You had roofs when nobody else did. But you were still starting more vans than you finished, so every month more cash went into the yard than came out of it.'];
          case 'unit': return ['bad', ok ? 'Room for more problems' : 'Made it worse', `A bigger yard just filled up with more half-built vans. By month ${ok ? 6 : r.breach} there were ${at(has)[ok ? 6 : r.breach].yard} of them, and they’d swallowed the rent, the wages and the overdraft.`];
          case 'fitters': return flow ? ['meh', 'Not much to do', 'They were good, and they were quick. But with no roofs to fit, there was nothing for them to finish. They cost £34,800 over six months, and you finished just one more camper.']
            : ['meh', ok ? 'Helped a little' : 'Not enough', 'You finished an extra camper every other month. But with so many vans on the go, there were just more people hopping between them and waiting for the same parts.'];
          case 'loan': return flow ? ['meh', 'You didn’t need it', 'Once the yard was cleared, you had more cash than you knew what to do with. The loan just sat on top of it, costing £440 a month in interest.']
            : ['meh', ok ? 'Bought some time' : 'Not enough', r.breach && r.breach <= 3 ? 'The yard swallowed all of it within three months. A loan can fill a hole, but it doesn’t stop you digging.' : 'It bought you some time, and then the yard swallowed that too. A loan can fill a hole, but it doesn’t stop you digging.'];
          case 'dearer': {
            const M = at(has).slice(1), n = M.reduce((a, x) => a + x.dear, 0);
            if (!ok) return ['meh', 'Too slow', `Everyone who’d already ordered paid the old price. With so many vans in the queue, the first camper at the new price wouldn’t be finished until month 5. The money ran out in month ${r.breach}.`];
            return ['meh', 'A small extra', `Everyone who’d already ordered paid the old price, so it took until month ${M.find(x => x.dear).m} to finish the first camper at the new one. In all, ${n} of them brought in an extra ${gbp(n * P.price * P.up)}.`];
          }
          case 'stock': return flow ? ['good', 'Bought some time', 'Four of the six fitted, so you could finish four campers when nobody else had a roof to put on. Then they ran out, and the German factory still wasn’t sending any.']
            : ['meh', ok ? 'Helped a little' : 'Not enough', 'They helped for a while when the roofs stopped. But £14,400 of roofs on a shelf is more cash standing still, and Wildroam had far too much of that already.'];
          case 'sell': return flow ? ['meh', 'Sold too soon', 'It brought in £68,000 at once. But each van had cost you £27,000, and you sold it for £22,000. If you’d finished those four instead, each would have brought in £43,000, for £5,000 more of parts.']
            : ['bad', ok ? 'Quick cash, slow loss' : 'Not enough', 'It brought in £68,000 at once. But you lost £5,000 on each van and let down four customers. And you were still starting more vans than you finished, so the yard soon filled up again.'];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, Wildroam went on buying vans it couldn’t finish. When the roofs stopped, hardly anything left the yard, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the roof factory moved, and sent nothing for ten weeks. Suki’s note about the answerphone was the warning. When only one firm makes a part you can’t do without, a small change for them is a big one for you. And with all its cash in the yard, Wildroam had nothing to wait it out with.',
      lesson: ['Stop starting, start finishing', ['A half-built camper is an expensive thing to own. You’ve paid for the van, the parts and the work, and you can’t sell any of it yet. That’s {{wip|work in progress}}. With 11 on the go and 3 finished a month, each one takes nearly four months. With 5 on the go and 4 finished, it takes about five weeks.', 'That’s the heart of {{lean|lean production}}: don’t start a job until you can finish it. It feels wrong to keep a new order waiting. But fitters who aren’t hopping about get more done, customers get their campers sooner, and the cash comes out of the yard and back into the bank.']],
      best: ideal => `Finish the vans in the yard before you buy any more, and find a second roof maker. The yard drops from 11 vans to 5, fitters finish 4 a month instead of 3, and the cash comes flooding back. When the German roofs stop, the Welsh ones keep coming. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'finishing first and a second roof maker',
      words: ['wip', 'lean', 'workingcapital', 'productivity', 'supplierpower', 'cashflow'],
      terms: {
        lean: ['Lean production', 'Making things with as little waste as possible: no piles of stock, no waiting about, and nothing started until it’s needed. Japanese car makers made it famous.']
      },
      profitTail: lostTail,
      everyone: 'staff, suppliers and customers'
    };
  })();

  /* ================= Sunday ================= */
  const sun = (() => {
    const at = (has, cb = every) => C.sun9.model({ has, cb }), P = C.sun9.calc;
    /* what a fall in the pound costs over months 2 to 6, without a fixed rate */
    const fell = has => -at(h => h !== 'hedge' && has(h)).slice(2).reduce((a, x) => a + x.fx, 0);
    const pct = v => Math.round(v * 100);
    return {
      day: 'Sunday', dd: 'Sun', num: 69, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
      company: 'Butterwick Tea Rooms', name: 'Butterwick', art: 'tearoom', chart: { lo: -50000, hi: 80000 },
      pills: ['Tea rooms', '9 in England', '4 in Melbourne', 'Trading 27 years'],
      hook: 'It’s loved at home and empty in Australia. It’s three in the morning, and the phone is ringing again. What now?',
      lede: 'Butterwick’s nine English tea rooms are famous for their cream teas. A year ago it borrowed money and opened four more in Melbourne, Australia. The English ones make £14,000 a month. The Australian ones lose all of it, and more.',
      feature: { h: 'Scones at four', p: 'In Melbourne, Butterwick has the same menu, the same china and the same opening hours as it does in Yorkshire: 10 until 6. But cafés there are full by 7am, sell brunch and very good coffee, and shut at 3. At four o’clock, when the scones come out, the street is empty.',
        rows: [['Nine in England', 'Profit each month', '£14,000', 'in'], ['Four in Melbourne', 'Loss each month', '−£18,000'], ['Each month', 'Repaying the Australian bank', '−£6,000']] },
      numbers: [['Cash in the bank', '£28,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['England', 'Makes £14,000 a month', 'And £700 less each month, as tired managers answer Melbourne’s calls all night'], ['Melbourne', 'Loses £18,000 a month', 'Each tea room takes £20,000, and loses £4,500'], ['Bank loan', '£6,000 a month', 'Borrowed in Australia, so it’s repaid in Australian dollars'], ['In all', 'Loses £10,000 a month']],
      fcNote: 'Month-end bank balance if nothing changes: Melbourne keeps losing money, and England slips a little every month. On this forecast, Butterwick goes past its limit in month 5.',
      notes: [['Melbourne’s bill for flour and butter is £300 more than last month. They ordered exactly the same amount.', 'Olive, head office'], ['Jarrah rang again. It was lunchtime there and three in the morning here. They’ve run all four on their own for a year, and they sounded worn out.', 'Martin, York tea room']],
      rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Butterwick goes into {{administration|administration}}.',
      job: 'Keep Butterwick going for six months, and keep as much of its profit and goodwill as you can. Today you can pick up to three moves.',
      glance: [['Cash now', '£28,000'], ['Overdraft limit', '−£20,000'], ['Nine in England', 'Make £14,000 a month, slipping'], ['Four in Melbourne', 'Lose £18,000 a month'], ['Loan', '£6,000 a month in Australian dollars'], ['Melbourne’s menu', 'The same as in Yorkshire'], ['Who runs Melbourne', 'Jarrah, alone'], ['In all', 'Loses £10,000 a month']],
      diag: {
        far: ['Melbourne is much too far away to run from an office in England', 'Too far away', 'meh', 'Half right', 'It’s hard work. When Melbourne is busy, head office is asleep. But a well-run tea room that nobody wants is still a tea room that nobody wants. First ask why customers aren’t coming in.'],
        same: ['It took its English tea rooms abroad without changing a thing', 'Nothing was changed', 'good', 'Spot on', 'Same menu, same china, same hours. Melbourne already has some of the best cafés in the world, and people there want brunch and great coffee at seven, not scones at four. What works at home doesn’t always travel.'],
        pound: ['The pound is too weak, so everything in Australia costs too much', 'A weak pound', 'bad', 'Not this', 'It adds to the bill. But the four tea rooms lose money in Australian dollars too, so a stronger pound would only make the losses look smaller.'],
        small: ['Four tea rooms aren’t enough to get noticed in a big city', 'Too few tea rooms', 'bad', 'Not this', 'People have noticed. They stop, read the menu, and go next door for eggs and a flat white. A fifth tea room would just be a fifth one to walk past.']
      },
      judge: { same: 'You named the real problem: it took its English tea rooms abroad without changing a thing.', far: 'Half right. Distance makes it harder, but the menu is why they’re empty.', pound: 'The real problem was that nothing had been changed for Melbourne, not the pound.', small: 'The real problem was that nothing had been changed for Melbourne, not the number of tea rooms.' },
      moves: {
        adverts: { t: 'Advertise afternoon tea in Melbourne', short: 'Adverts', d: 'Posters and videos about scones, clotted cream, and whether the jam goes on first. £6,000 a month.', w: 'Every month' },
        local: { t: 'Let Melbourne write its own menu', short: 'Local menu', d: 'Brunch, proper coffee and tables outside, open from 7 until 3. The scones can stay. £12,000 for coffee machines, menus and outdoor tables.', w: 'From month 2', term: ['adapt', 'What’s adapting?'] },
        closeall: { t: 'Close all four and come home', short: 'Close all four', d: '£24,000 in each of months 1 and 2, to end the leases and pay off the staff. The loan still has to be repaid.', w: 'Months 1 and 2', term: ['redundancy', 'What’s redundancy?'], who: 'everyone who worked in Melbourne' },
        sydney: { t: 'Open a fifth tea room in Sydney', short: 'Sydney', d: 'Get the name known in a second city. £32,000 in each of months 1 and 2.', w: 'Opens in month 3' },
        hedge: { t: 'Fix the exchange rate', short: 'Fixed rate', d: 'Pay the bank £2,000, and send money to Australia at today’s rate for six months, whatever the pound does.', w: 'Now', term: ['exchange', 'What’s an exchange rate?'] },
        partner: { t: 'Bring in a local partner', short: 'Local partner', d: 'A Melbourne café group pays £8,000 for half of the four tea rooms. It helps Jarrah run them, and takes half of any profit or loss.', w: 'From month 2', term: ['jointventure', 'What’s a joint venture?'] },
        boss: { t: 'Send your best manager out there', short: 'Send a manager', d: '£4,500 a month for pay, flights and a flat. The tea room they leave behind will miss them.', w: 'From month 1' },
        closetwo: { t: 'Close the two weakest in Melbourne', short: 'Close two', d: '£18,000 now, to end two leases and pay off the staff. Those two lose £5,400 a month each.', w: 'From month 2', who: 'half of your Melbourne staff' },
        prices: { t: 'Put up prices in England by 4%', short: 'Dearer teas at home', d: 'A cream tea goes from £12.50 to £13. The nine tea rooms take £234,000 a month between them.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        rent: { t: 'Pay rent as a share of sales', short: 'Rent from sales', d: 'Two of the four landlords will take 20% of sales instead of £6,000 a month. £1,500 for lawyers.', w: 'From month 2' }
      },
      clash: {
        'adverts|closeall': 'there’d be nothing left in Melbourne to advertise', 'local|closeall': 'there’d be nobody left in Melbourne to cook it', 'closeall|sydney': 'you can’t come home and open in Sydney', 'closeall|partner': 'there’d be nothing left to share with a partner',
        'closeall|boss': 'there’d be nothing left in Melbourne to manage', 'closeall|closetwo': 'closing all four already includes those two', 'closeall|rent': 'there’d be no rent left to pay', 'sydney|closetwo': 'it makes no sense to close two and open another'
      },
      cb: [{
        text: 'The pound has had a terrible month. An Australian dollar now costs 12% more than it did, so every bill Butterwick pays in Australia has gone up with it.', status: 'Month 2: the pound falls', past: 'In month 2 the pound fell, and every Australian dollar cost 12% more.',
        line(h, past) {
          if (h('hedge')) return past ? 'You’d fixed the rate for six months, so it made no difference to you.' : 'You’ve fixed the rate for six months, so it makes no difference to you.';
          const v = near(-at(h)[2].fx, 100);
          if (h('closeall')) return past ? `With the four tea rooms closed, only the loan was still paid in Australian dollars. That cost ${v} a month more.` : `With the four tea rooms closed, only the loan is still paid in Australian dollars. That costs ${v} a month more.`;
          if (h('partner')) return past ? `Your partner paid their half of the difference, so it cost you ${v} more that month.` : `Your partner pays their half of the difference, so it costs you ${v} more this month.`;
          return past ? `It added ${v} to that month’s bill for Melbourne.` : `It adds ${v} to this month’s bill for Melbourne.`;
        }
      }, {
        text: 'Jarrah ran Melbourne for a year with head office fast asleep whenever anything went wrong. It’s been too much for one person.', status: 'Month 4: Jarrah’s had enough', past: 'Jarrah had run Melbourne for a year with head office fast asleep whenever anything went wrong.',
        line(h, past) {
          if (h('closeall')) return past ? 'But the four tea rooms had closed, and Jarrah already had another job.' : 'But the four tea rooms have closed, and Jarrah already has another job.';
          if (h('partner')) return past ? 'But your partner’s managers had been sharing the work since month 2, so Jarrah took a holiday instead of leaving.' : 'But your partner’s managers have been sharing the work since month 2, so Jarrah takes a holiday instead of leaving.';
          if (h('boss')) return past ? 'In month 4 Jarrah resigned. The manager you’d sent kept things going, but the tea rooms still lost 10% of their sales, and finding someone new cost £6,000.' : 'Jarrah resigns. The manager you sent keeps things going, but the tea rooms still lose 10% of their sales, and finding someone new costs £6,000.';
          return past ? 'In month 4 Jarrah resigned. With nobody in charge, the tea rooms lost a quarter of their sales, and finding someone new cost £6,000.' : 'Jarrah resigns. With nobody in charge, the tea rooms lose a quarter of their sales, and finding someone new costs £6,000.';
        }
      }],
      marks({ seen, has }) {
        const out = [];
        if (seen >= 1) out.push({ at: 2, label: 'Pound falls' });
        if (seen >= 2 && !has('closeall')) out.push({ at: 4, label: has('partner') ? 'Jarrah stays' : 'Jarrah leaves' });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, x = at(has), menu = has('local'), pal = has('partner');
        switch (id) {
          case 'local':
            if (!ok) return ['good', 'Right idea', last < 3 ? 'A menu made for Melbourne was just what it needed. But your other moves left too little cash for anyone to try it.' : 'Brunch and good coffee brought people in at last. But then Jarrah left, and your other moves had used up the cash that would have seen you through.'];
            if (pal) return ['good', has('prices') ? 'Fixed it' : 'The key move', `Brunch, good coffee and tables outside changed everything. By month 6 sales in Melbourne were ${pct(x[6].up)}% higher, and the tea rooms made a profit for the first time. People still ordered the scones. They just ordered them at nine.`];
            return ['good', 'The key move', `Brunch and good coffee brought people in at last, and by month 3 sales were up ${pct(x[3].up)}%. But Jarrah was still doing it all alone. When Jarrah left, ${has('boss') ? 'the manager you’d sent stopped it falling apart, but' : 'a quarter of the sales went too, and'} it took months to recover.`];
          case 'partner':
            if (!ok) return ['good', 'Right idea', last < 2 ? 'Your partner was due to join in month 2. But your other moves had already spent more than Butterwick had.' : 'Half of the losses were now somebody else’s, and Jarrah had help at last. But your other moves had spent more than Butterwick had.'];
            if (menu) return ['good', has('prices') ? 'Smart extra' : 'The other half', 'The partner knew which suppliers to ring, and was awake when Melbourne was. Jarrah stayed, and the English managers got some sleep. Giving away half of the profit was a fair price for giving away half of the risk.'];
            return ['good', 'Half the answer', `Half of the losses were now somebody else’s. Jarrah stayed, and the English managers got some sleep. But with the same old menu, Butterwick’s half was still losing ${near(-x[6].away, 100)} a month.`];
          case 'prices':
            if (ok) return ['good', menu && pal ? 'Paid for the change' : 'Helped', 'Regulars grumbled, and nearly all of them came back. After losing a few customers, it was worth about £3,000 a month, from the part of the business that was already working.'];
            return ['meh', 'Not enough', 'After losing a few customers, it was worth about £3,000 a month. But the English tea rooms can’t keep paying for the ones in Melbourne, which lose far more than that.'];
          case 'closeall': return ok ? ['meh', 'Stopped the losses', `It cost £48,000 to leave, and everyone in Melbourne lost their job. ${r.saved ? 'Without your stake, Butterwick couldn’t have paid for it. The losses did stop. But you' : 'But the losses stopped, and the English managers got some sleep. It was safe. You also'} gave up on four good shops that only needed a different menu.`]
            : ['meh', 'Too much, too fast', `Ending four leases and paying off all the staff cost £48,000 in two months. That’s more than Butterwick had, and it ran out in month ${r.breach}.`];
          case 'closetwo': return ['meh', ok ? 'Smaller, not better' : 'Not enough', `It stopped £10,800 a month of losses, but it cost £18,000 and half of your Melbourne staff their jobs. ${menu ? 'And those two never got the chance to try the new menu.' : 'The two that were left still had the wrong menu.'}`];
          case 'sydney': return ['bad', 'Made it worse', r.saved ? 'Opening in Sydney cost £64,000, and then it lost £3,000 a month, just like the others. Only your stake kept Butterwick going. Get four right before you open a fifth.' : `Opening in Sydney cost £64,000, and Butterwick ran out of money in month ${last}, before anyone there had tasted a scone. Get four right before you open a fifth.`];
          case 'adverts': return ['bad', ok ? 'Money for nothing' : 'Made it worse', `People in Melbourne know what a scone is. They just don’t want one at that time of day. £6,000 a month of adverts brought in about ${near(x[3].n * P.sales * P.adMore[3] * (1 - P.food) * (pal ? 1 - P.partnerShare : 1), 100)} after the cost of food${pal ? ' and your partner’s half' : ''}.`];
          case 'boss': return ['meh', ok ? 'A dear pair of hands' : 'Not enough', pal ? 'They worked hard. But with a partner on the spot, there was little left for them to do, and it cost £6,000 a month once you count the tea room they’d left behind.'
            : `They worked hard, and sales went up a little. But it cost £6,000 a month once you count the tea room they’d left behind, and ${menu ? 'the new menu was doing most of the work' : 'even the best manager can’t sell a menu that people don’t want'}.`];
          case 'hedge': return ['meh', ok ? 'Steady, not better' : 'Not enough', last < 2 ? 'The money ran out before the pound had even fallen.' : last < 3 ? 'It kept the bills steady when the pound fell. But the money ran out before that could make much difference.' : `It cost £2,000, and by month ${last} it had saved about ${near(-at(h => h !== 'hedge' && has(h)).slice(2, last + 1).reduce((a, y) => a + y.fx, 0), 100)}. It’s good to know what your bills will be. But a steady exchange rate doesn’t bring anyone in for tea.`];
          case 'rent': {
            const first = x[2].rentCut * (pal ? 1 - P.partnerShare : 1), now = x[Math.min(6, last)].rentCut * (pal ? 1 - P.partnerShare : 1);
            if (last < 3) return ['meh', 'Not enough', 'It would have helped a little every month. But the money had already gone somewhere else.'];
            if (menu) return ['meh', ok ? 'Good while it’s quiet' : 'Not enough', `It saved you about ${near(first, 100)} in month 2, when the tea rooms were quiet. But rent like this goes up when your sales do. ${now <= 0 ? 'By month 6 you were paying more than the old rent.' : `${ok ? 'By month 6' : `By month ${last}`} it saved about ${near(now, 100)} a month.`}`];
            return ['meh', ok ? 'Softened the blow' : 'Not enough', `It saved you about ${near(first, 100)} a month${pal ? ', and your partner the same' : last < 4 ? '' : ', and more once Jarrah had left'}. It’s rent that goes down when you’re quiet. But it doesn’t fix why you’re quiet.`];
          }
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, Melbourne went on serving scones to an empty street. The pound fell, then Jarrah left, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So two curveballs came. The pound fell in month 2: Olive’s bigger bill for the same flour was the first sign of it. Then Jarrah had had enough, and those calls at three in the morning were the warning. A local partner softened both of them, by taking on half of the losses and half of the work.',
      lesson: ['Take your ideas, not your menu', ['Going abroad means {{adapt|adapting}}. Keep what’s really yours, like the welcome and the baking, and let local people change the rest. Even the biggest names get this wrong. In 2008 the world’s largest coffee chain shut 61 of its 84 cafés in Australia, a country that already had plenty of great coffee.', 'A {{jointventure|joint venture}} means giving up half of the profit. But it also gives away half of the risk, and brings in someone who knows the streets, the suppliers and the customers, and who’s awake when you’re asleep. That’s why so many firms go abroad with a partner.']],
      best: ideal => `Let Melbourne write its own menu, bring in a local partner, and charge 4% more in England. The tea rooms fill up at breakfast. The partner takes on half of the risk and the phone calls. And the nine English tea rooms help to pay for it all. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the local menu, the partner and dearer teas at home',
      words: ['adapt', 'jointventure', 'exchange', 'ped', 'fixedcosts', 'delegation'],
      terms: {
        adapt: ['Adapting to local markets', 'Changing a product, or how it’s sold, to suit each country. Think global, act local: it’s sometimes called glocalisation.'],
        exchange: ['Exchange rate', 'How much one currency is worth in another. When the pound falls, anything a British business pays for abroad takes more pounds.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1, a 4% price rise loses 4% of customers. Revenue hardly moves, but there’s less food to buy, so profit goes up.']
      },
      profitTail: lostTail,
      peopleWho: 'your Melbourne staff',
      everyone: 'staff, customers and landlords'
    };
  })();

  return { terms, days: { mon9: mon, tue9: tue, wed9: wed, thu9: thu, fri9: fri, sat9: sat, sun9: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS9;
