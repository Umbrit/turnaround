/* Turnaround: the words for the tenth week of Daily Cases. Every company and person here is made up.
   Same shape as words.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. Figures in the verdicts are worked out from cases10.js. */
const WORDS10 = (f, CASES) => {
  const { gbp, num = v => Math.round(v).toLocaleString('en-GB') } = f;
  const C = Object.fromEntries(CASES.map(K => [K.id, K]));
  const every = () => true, none = () => false;
  const near = (v, to = 50) => gbp(Math.round(v / to) * to);
  const lostTail = (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`;

  /* glossary words used on more than one day this week (earlier weeks' shared words work here too) */
  const terms = {
    asymmetric: ['Asymmetric information', 'When one side of a deal knows more than the other. A seller knows what’s really in the product, and the buyer has to take their word for it. Scores, labels and reviews help to even things up.']
  };

  /* ================= Monday ================= */
  const mon = (() => {
    const at = has => C.mon10.model({ has, cb: every }), P = C.mon10.calc, left = P.margin;
    return {
      day: 'Monday', dd: 'Mon', num: 70, level: 'Gentle', pips: 1, wk: '', mins: 5,
      company: 'Slurpsmith Noodles', name: 'Slurpsmith', art: 'noodles', chart: { lo: -20000, hi: 20000 },
      pills: ['Noodle bar', '9 staff', 'Trading 6 years', 'Losing regulars'],
      hook: 'There’s a new sticker in the window, and regulars have started crossing the road. What does it say?',
      lede: 'Slurpsmith has sold big, steaming bowls of noodles on the same street for six years. Two months ago the council’s inspector looked round the kitchen and gave it 1 out of 5 for hygiene. The sticker is in the window. Behind it, there are plenty of free tables.',
      feature: { h: 'The inspector’s list', p: 'The fridge door doesn’t shut, so the fridge was far too warm. Raw chicken was sitting on the shelf above the salad. And somebody had already ticked every box on the cleaning chart, right up to Sunday. The inspector came on a Tuesday.',
        rows: [['Before the visit', 'Sales each month', '£38,000', 'in'], ['Now', 'Sales each month', '£29,000', 'in'], ['The fridge', 'Should be 8°C at most', '13°C']] },
      numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£12,000'], ['Sales', '£29,000 a month', 'Falling by another £1,000 every month'], ['Delivery apps', 'Both have dropped it', 'One won’t list anywhere that scores under 2, and the other wants a 3'], ['Ingredients and boxes', '36p in every £1', 'So 64p is left to pay the other bills'], ['Wages, rent and energy', '£20,100 a month', 'Nine people work there'], ['Loss', '£1,540 a month', 'It made £4,220 a month before the inspector came']],
      fcNote: 'Month-end bank balance if nothing changes: sales keep slipping by £1,000 a month. On this forecast, Slurpsmith goes past its limit in month 6.',
      notes: [['A reporter from the Gazette came in for lunch. They took a photo of their chicken ramen, and then one of our sticker.', 'Tariq, waiter']],
      rule: 'If the balance ends any month below −£12,000, the bank pulls the overdraft and Slurpsmith goes into {{administration|administration}}.',
      job: 'Keep Slurpsmith going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£12,000'], ['Hygiene score', '1 out of 5'], ['Sales', '£29,000 a month, was £38,000'], ['Costs of each £1 sold', '36p'], ['Wages, rent and energy', '£20,100 a month'], ['Loss', '£1,540 a month and growing'], ['Delivery apps', 'Won’t list a 1']],
      diag: {
        kitchen: ['Its kitchen isn’t clean enough, and now everybody knows', 'The kitchen', 'good', 'Spot on', 'A warm fridge, raw chicken above the salad, and a cleaning chart that nobody believes. Customers can’t see any of that from their table. The score told them.'],
        rivals: ['Too many new takeaways have opened on the same street this year', 'Too many rivals', 'bad', 'Not this', 'Two have opened, and both were there before the inspector came. Slurpsmith still sold £38,000 a month. The fall started the week the sticker went up.'],
        sticker: ['A bad score in the window is frightening customers away', 'The sticker', 'meh', 'Half right', 'It is. But the sticker is only the messenger. The fridge really was too warm, and the chicken really was above the salad. Change what the inspector finds, and the sticker will change too.'],
        dear: ['Its noodles cost more than people want to pay', 'Dear noodles', 'bad', 'Not this', 'The same bowls at the same prices sold £9,000 a month more just two months ago. The menu hasn’t changed. What people know about the kitchen has.']
      },
      judge: { kitchen: 'You named the real problem: the kitchen isn’t clean enough, and now everybody knows.', sticker: 'Half right. The sticker only told people what was already true.', rivals: 'The real problem was the kitchen, not the new takeaways.', dear: 'The real problem was the kitchen, not the price.' },
      moves: {
        hide: { t: 'Take the sticker out of the window', short: 'Hide the sticker', d: 'It’s the first thing people see. Without it, about £1,200 a month more should come in off the street.', w: 'Now', who: 'customers who felt tricked' },
        hours: { t: 'Close on Mondays and Tuesdays', short: 'Close two days', d: 'The two quietest days bring in £5,800 a month. You’d save £3,000 on wages and energy, and some of those customers would come on another day.', w: 'Now', who: 'staff who lost hours' },
        visit: { t: 'Ask for a new inspection', short: 'New inspection', d: 'Pay the council £220, and an inspector will come back in the next two months. They won’t say when. What they find is your new score.', w: 'Before month 3' },
        paint: { t: 'Give the front a fresh look', short: 'New front', d: '£4,500 for a new sign, fresh paint and some lanterns, so people notice something other than the sticker.', w: 'From month 2' },
        chef: { t: 'Sack the head chef', short: 'Sack the chef', d: 'It was their kitchen. £2,600 of notice pay now, and £700 a month more for an agency chef.', w: 'Now', who: 'a team that felt blamed' },
        clean: { t: 'Put the kitchen right', short: 'Clean kitchen', d: '£6,000 for a deep clean, a new fridge, food safety training for all nine staff, and a checklist that somebody checks.', w: 'Now' },
        bikes: { t: 'Do your own deliveries', short: 'Own deliveries', d: '£1,800 for two bikes and a website, then £1,700 a month for riders. Your own website won’t ask what you scored.', w: 'From month 1' },
        deal: { t: 'Two for one on quiet nights', short: 'Two for one', d: 'Two bowls for the price of one on Mondays and Tuesdays, to get people back through the door.', w: 'Now' }
      },
      clash: { 'hours|deal': 'you can’t run a Monday deal if you’re shut on Mondays' },
      cb: [{
        text: 'The Gazette has printed every low hygiene score in town, with photos. It’s the most-read story of the month.', status: 'Month 3: in the paper', past: 'In month 3 the Gazette printed every low hygiene score in town.',
        line(h, past) {
          if (h('clean') && h('visit')) return past ? 'But the inspector had already been back, and Slurpsmith had a 5. It was the good news at the end of the story, and that brought in £1,500 of sales a month.' : 'But the inspector has already been back, and Slurpsmith has a 5. It’s the good news at the end of the story, and that brings in £1,500 of sales a month.';
          if (h('hide')) return past ? 'Next to Slurpsmith’s 1 was a photo of the empty space where its sticker used to be. That cost it £5,500 of sales a month.' : 'Next to Slurpsmith’s 1 is a photo of the empty space where its sticker used to be. That costs it £5,500 of sales a month.';
          if (h('clean')) return past ? 'Your kitchen was spotless by then. But nobody had been back to check, so you were still on the list, and it cost £2,500 of sales a month.' : 'Your kitchen is spotless now. But nobody has been back to check, so you’re still on the list, and it costs £2,500 of sales a month.';
          return past ? 'Slurpsmith was third on the list, and it cost £2,500 of sales a month.' : 'Slurpsmith is third on the list, and it costs £2,500 of sales a month.';
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('clean') && has('visit') ? 'Back with a 5' : 'In the paper' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, clean = has('clean'), visit = has('visit'), x = at(has);
        const both = clean && visit;
        switch (id) {
          case 'clean':
            if (both) return ['good', 'Fixed it', `The inspector turned up without warning, opened the new fridge, read the checklist, and gave you a 5. Both delivery apps put you back on. By month 6 sales had climbed from £29,000 a month to ${gbp(x[6].sales)}, more than before.`];
            if (ok) return ['good', 'Right, but slow', `The kitchen was spotless within weeks. But the council took until month 5 to come back, so for four months Slurpsmith was still a 1. Then you got your 5, and by month 6 sales were ${gbp(x[6].sales)} a month.`];
            return ['good', 'Right idea', `The kitchen was spotless within weeks. But nobody had been back to check it, so Slurpsmith was still a 1. The money ran out in month ${r.breach}, before the inspector came.`];
          case 'visit':
            if (both) return ['good', 'Smart extra', 'It was the best £220 you ever spent. Without it, the council wouldn’t have come back until month 5, and Slurpsmith would have been on the Gazette’s list with a 1.'];
            return ['bad', 'Same kitchen, same score', 'The inspector came back, opened the same warm fridge, and gave you the same 1. You paid £220 to be told twice.'];
          case 'hide':
            return ['bad', ok ? 'Got found out' : 'Made it worse', 'It worked for two months. But anyone can look up a score on their phone, and the Gazette did. People can forgive a bad score. They don’t like finding out that you hid it.'];
          case 'hours': return ['meh', ok ? 'A small saving' : 'Not enough', `It saved £3,000 a month on wages and energy, and lost ${near(P.hoursLost * left, 100)} a month after ingredients. So you were £800 a month better off. ${clean ? 'It helped to pay for the fridge.' : 'But a bad score doesn’t get better because you’re shut on Mondays.'}`];
          case 'paint': return ['meh', ok ? 'Looked nicer' : 'Not enough', `Lanterns and a new sign brought in £1,200 of sales a month. ${ok ? 'After ingredients, that hadn’t paid back the £4,500 by month 6.' : 'After ingredients, that’s less than £800 a month, and it had cost £4,500.'} ${clean ? 'Behind the lanterns, it was the new kitchen that did the real work.' : has('hide') ? 'And a new sign can’t change what people find when they look you up.' : 'And more people walked up to the window, which is where the sticker was.'}`];
          case 'chef': return ['bad', ok ? 'Blamed the wrong person' : 'Made it worse', `The chef had asked for a new fridge three times. ${clean ? 'You sacked them, and then you bought one.' : 'You sacked them, and the fridge door still doesn’t shut.'} It cost £2,600, then £700 a month, and the rest of the team wondered who’d be next.`];
          case 'bikes': {
            const last = ok ? 6 : r.breach, extra = P.own[last] * left - P.riders;
            if (clean) return ['meh', 'Kept you going', `Your own website brought in ${gbp(P.own[4])} of sales a month by month 4, and that kept the lights on until the inspector came. Once you had a 5, the delivery apps took most of the orders back.`];
            return ['meh', r.saved ? 'Helped a little' : ok ? 'Kept you going' : 'Not enough', `By month ${last} your own website was worth about ${near(extra, 100)} a month after ingredients and riders${ok && !r.saved ? ', and that kept the lights on' : ''}. But it was still the same kitchen, and everything else was still shrinking.`];
          }
          case 'deal': return ['bad', ok ? 'Busy, and poorer' : 'Made it worse', `A quarter more people came on Mondays and Tuesdays. But they paid a lot less each, and they ate just as many noodles. It lost ${near(-x[1].deal, 100)} a month. People hadn’t stayed away because of the price.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, the fridge stayed warm and the sticker stayed at 1. In month 3 the Gazette told everyone who hadn’t noticed, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the Gazette printed every low hygiene score in town. Tariq’s note was the warning. When a reporter takes a photo of your lunch and then one of your sticker, the story isn’t about lunch. The only good answer was to have a new score before it came out.',
      lesson: ['Fix the kitchen, not the sticker', ['You know what’s in your fridge. Your customers don’t. When one side knows more than the other, it’s called {{asymmetric|asymmetric information}}, and it’s the reason hygiene scores exist. Hiding the sticker keeps customers in the dark. Fixing the kitchen gives them something good to find out.', 'Nearly four in five places that sell food have a 5, so a 1 really stands out. The good news is that it isn’t for ever. You can put things right, pay for another visit and win back your {{reputation|reputation}} in a few months. But do it in that order. A new inspection of the same old kitchen just gets you the same score.']],
      best: ideal => `Put the kitchen right, then pay £220 for a new inspection. The inspector comes back before month 3, finds nothing to write down, and gives Slurpsmith a 5. Both delivery apps put it back on. When the Gazette prints its list, Slurpsmith is the good news at the end. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the clean kitchen and a new inspection',
      words: ['asymmetric', 'reputation', 'compliance', 'contribution', 'fixedcosts', 'overheads'],
      terms: {
        reputation: ['Reputation', 'What customers and others think of a business. It takes years to build, it can be lost in a day, and the only way to get it back is to deserve it.']
      },
      profitTail: lostTail,
      everyone: 'staff and customers'
    };
  })();

  /* ================= Tuesday ================= */
  const tue = (() => {
    const at = (has, cb = every) => C.tue10.model({ has, cb }), P = C.tue10.calc;
    const extra = (x, m) => x[m].marking * P.rise / (1 + P.rise);
    return {
      day: 'Tuesday', dd: 'Tue', num: 71, level: 'Steady', pips: 2, wk: '', mins: 5,
      company: 'Swotosaurus Revision', name: 'Swotosaurus', art: 'dino', chart: { lo: -20000, hi: 40000 },
      pills: ['Revision app', 'Team of 3', '60,000 fans', '900 who pay'],
      hook: 'A dinosaur that helps with revision has 60,000 fans, and it’s running out of money. How?',
      lede: 'Swotosaurus is a revision app with a cartoon dinosaur that marks your practice answers and roars when you get one right. Pupils love it, and 60,000 of them use it for free. Another 900 pay £6.99 a month for mock exams and a revision plan.',
      feature: { h: 'A penny for a roar', p: 'When you type in an answer, the dinosaur doesn’t mark it. Another company’s AI does, and it charges Swotosaurus 1p a time. That sounds like nothing. But the average free user has 12 answers marked every month, and there are 60,000 of them.',
        rows: [['Each month', 'From the 900 who pay', '£4,455', 'in'], ['Each month', 'Marking for the 60,000 who don’t', '−£7,200'], ['Each month', 'Marking for the 900 who do', '−£270']] },
      numbers: [['Cash in the bank', '£32,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['Free users', '60,000', 'Another 2,000 join every month'], ['People who pay', '900', 'Each £6.99 leaves £4.95 after {{vat|VAT}} and the app store’s share'], ['Marking', '1p an answer', 'So a free user costs about 12p a month'], ['Wages and servers', '£8,000 a month', 'Two founders and a part-time teacher'], ['Loss', '£11,015 a month']],
      fcNote: 'Month-end bank balance if nothing changes: 2,000 more free users join every month, and very few of them pay. On this forecast, Swotosaurus goes past its limit in month 5.',
      notes: [['The company that does our marking has invited us to a webinar. It’s called “Exciting changes to our pricing”.', 'Greta, founder']],
      rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Swotosaurus goes into {{administration|administration}}.',
      job: 'Keep Swotosaurus going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£32,000'], ['Overdraft limit', '−£15,000'], ['Free users', '60,000, and 2,000 more a month'], ['Each free user', 'Costs 12p a month'], ['People who pay', '900, at £6.99 a month'], ['Each one who pays', 'Leaves £4.95 a month'], ['Wages and servers', '£8,000 a month'], ['Loss', '£11,015 a month']],
      diag: {
        users: ['It still doesn’t have enough users to make any money', 'Too few users', 'bad', 'Not this', 'It has 60,000, and that’s the trouble. Each free user costs 12p a month, so another 20,000 of them would add £2,400 a month to the bills.'],
        marking: ['The company that marks its answers charges it far too much for each one', 'Dear marking', 'meh', 'Half right', 'It’s the biggest bill, but 1p is a fair price for marking an answer. The trouble is how many there are: about 720,000 a month from people who pay nothing.'],
        free: ['Every free user costs it money, and hardly any of them pay', 'Free users cost money', 'good', 'Spot on', 'For every £1 that comes in from people who pay, it spends £1.60 on marking for people who don’t. And every month 2,000 more of them join. The more popular it gets, the more it loses.'],
        cheap: ['£6.99 a month is too little to ask for a revision app', 'Too cheap', 'bad', 'Not this', 'It’s about what other revision apps charge. The people who pay aren’t the problem. Each one brings in £4.95 and costs 30p to mark.']
      },
      judge: { free: 'You named the real problem: every free user costs it money, and hardly any of them pay.', marking: 'Half right. The price is fair, but it’s paying for 720,000 free answers a month.', users: 'The real problem was that free users cost money, not that there were too few.', cheap: 'The real problem was that free users cost money, not the price of £6.99.' },
      moves: {
        growth: { t: 'Advertise for more users', short: 'More users', d: '£8,000 of adverts in the videos that pupils watch. They should bring in 20,000 more free users, and 250 more who pay.', w: 'From month 1' },
        invest: { t: 'Sell a share to an investor', short: 'Investor', d: 'An investor pays £25,000 for 15% of the company. The lawyers cost £2,500.', w: 'Now', term: ['equity', 'What’s equity finance?'] },
        cap: { t: 'Limit the free answers', short: 'Free limit', d: 'Free users get 4 answers marked a month, instead of as many as they like. After that they can pay, or wait. About one in eight will leave.', w: 'Now', term: ['freemium', 'What’s freemium?'] },
        dearer: { t: 'Charge £9.99 a month', short: '£9.99 a month', d: 'Up from £6.99. About a third of the people who pay will stop.', w: 'Now' },
        ads: { t: 'Show adverts to free users', short: 'Adverts', d: 'A short video between questions. Advertisers pay about 2p a month for each free user, and one in ten will leave.', w: 'Now', who: 'pupils trying to concentrate' },
        wall: { t: 'Close the free version', short: 'No free version', d: 'From now on everybody pays £6.99, or says goodbye to the dinosaur.', w: 'Now', who: 'pupils who can’t afford it' },
        schools: { t: 'Sell it to schools', short: 'School licences', d: '£900 a year covers a whole year group. You’ll need somebody to visit schools, for £1,400 a month, and schools take a while to decide.', w: 'From month 2', term: ['b2b', 'What’s B2B?'] },
        fix: { t: 'Fix the price of marking', short: 'Fixed price', d: 'Sign up for 12 months at 1p an answer. You have to buy at least £7,000 of marking a month, even if you don’t use it.', w: 'Now' }
      },
      clash: { 'cap|wall': 'you can’t limit a free version that’s closed', 'growth|wall': 'there’d be no free version for new users to join', 'ads|wall': 'there’d be no free users to see the adverts' },
      cb: [{
        text: 'The company that does the marking has put its price up by half, from 1p an answer to 1.5p. It’s calling this “an exciting new chapter”.', status: 'Month 3: dearer marking', past: 'In month 3 the price of marking an answer went up by half.',
        line(h, past) {
          const x = at(h), more = near(extra(x, 3), 100);
          if (h('fix')) {
            if (h('cap') || h('wall')) return past ? `Your price was fixed, so nothing changed. But you were still paying for £7,000 of marking a month, and using ${h('wall') ? 'hardly any' : 'less than half'} of it.` : `Your price is fixed, so nothing changes. But you’re still paying for £7,000 of marking a month, and using ${h('wall') ? 'hardly any' : 'less than half'} of it.`;
            const saved = near(x[3].answers * P.each * P.rise, 100);
            return past ? `Your price was fixed for 12 months, and that saved you ${saved} in month 3 alone.` : `Your price is fixed for 12 months, and that saves you ${saved} this month alone.`;
          }
          if (h('wall')) return past ? `With no free answers left to mark, it added only ${more} to the bill.` : `With no free answers left to mark, it adds only ${more} to the bill.`;
          if (h('cap')) return past ? `With only four free answers each, it added ${more} to that month’s bill. Without the limit, it would have been about ${near(extra(at(y => y !== 'cap' && h(y)), 3), 100)}.` : `With only four free answers each, it adds ${more} to this month’s bill. Without the limit, it would be about ${near(extra(at(y => y !== 'cap' && h(y)), 3), 100)}.`;
          return past ? `It added ${more} to that month’s bill, and nearly all of it was for people who don’t pay.` : `It adds ${more} to this month’s bill, and nearly all of it is for people who don’t pay.`;
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('fix') ? 'Price stays fixed' : 'Dearer marking' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, cap = has('cap'), wall = has('wall'), x = at(has);
        const without = m => at(y => y !== m && has(y));
        switch (id) {
          case 'cap': {
            const base = `The marking bill fell from £7,470 a month to ${near(x[1].answers * P.each, 100)} overnight. And the keenest pupils now had a reason to pay: by month 6, ${num(x[6].pay)} of them did.`;
            if (has('fix')) return ['good', 'Right idea, wrong deal', `You needed only a third as much marking, and the keenest pupils started to pay. But you’d signed up to buy £7,000 of it a month, whether you used it or not.`];
            if (has('schools')) return ['good', 'Fixed it', base];
            const gap = r.own[5] - r.own[6];
            return ['good', 'The key move', `${base} ${gap > 100 ? `That nearly closed the gap, but in month 6 Swotosaurus still lost ${near(gap, 100)}.` : 'That closed the gap.'}`];
          }
          case 'schools':
            if (cap) return ['good', 'Smart extra', `Half the pupils already had the dinosaur on their phones, so teachers were easy to talk to. By month 6 nine schools were signing up every month, and each paid ${gbp(P.schoolFee)} for the year up front.`];
            if (wall) return ['good', ok ? 'Found new customers' : 'Right idea', `By month 6 nine schools were signing up every month, and they brought in more than twice as much as all your other customers put together. It would have been easier if pupils could still try the dinosaur for free.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', `By month ${last}, ${['no', 'no', 'three', 'five', 'seven', 'eight', 'nine'][last]} schools were signing up every month, and each paid ${gbp(P.schoolFee)} for the year up front. But marking still cost ${near(x[last].marking, 100)} a month, and nearly all of it was for people who paid nothing.`];
          case 'growth': {
            if (cap) {
              const back = P.growth - (C.tue10.profit({ has: y => y !== 'growth' && has(y), cb: every }) - C.tue10.profit({ has, cb: every }));
              return ['meh', 'Right idea, too soon', `With a limit in place, new users were worth having at last. But in six months they’d earned back only ${near(back, 100)} of the £8,000 you spent on finding them.`];
            }
            const n = last < 3 ? 1 : last, cost = P.growthFree * (has('ads') ? 1 - P.adsLeave : 1) * P.answers * P.each * (!has('fix') && n >= 3 ? 1 + P.rise : 1);
            return ['bad', ok ? 'Paid to lose more' : 'Made it worse', `The adverts worked, and that was the trouble. They brought in 20,000 more free users, and by month ${n} it cost ${near(cost, 100)} a month to mark their answers. The extra people who paid brought in about ${near(P.growthPay * (has('dearer') ? P.pricePay * P.priceWorth : P.worth), 100)}.`];
          }
          case 'invest':
            if (cap) return ['meh', 'You didn’t need it', 'With a limit on free answers, you never came close to running out of cash. So you gave away 15% of the company, for good, and got a bigger bank balance that you had no use for.'];
            if (wall) return ['meh', 'Hid the problem', 'It made the bank balance look healthy. But every month fewer people were paying, and now 15% of what was left belonged to somebody else.'];
            return ['meh', ok ? 'Bought some time' : 'Not enough', `It bought ${ok && !r.saved ? 'the time you needed' : 'a couple of months'}. But most of the £25,000 went the same way as everything else, on marking free answers. An investor can fill the bucket. They can’t mend the hole in it.`];
          case 'dearer': {
            const less = without('dearer')[last].income - x[last].income;
            return ['bad', ok ? 'Went backwards' : 'Made it worse', `The people who stayed paid more, but a third of them left. In month ${last} you took ${near(less, 10)} less than you would have at £6.99. ${wall ? 'There was nothing free left to come back to, either.' : cap ? 'And pupils who’d used up their four free answers looked at £9.99, and decided to wait for next month.' : 'And it did nothing about the 60,000 who pay nothing at all.'}`];
          }
          case 'ads': return ['meh', ok ? 'A small help' : 'Not enough', `Advertisers paid about ${near(x[Math.min(last, 4)].ads, 100)} a month. A few more people paid £6.99 to make the adverts stop. But one pupil in ten gave up on the dinosaur, and nobody likes a burger advert in the middle of fractions.`];
          case 'wall': {
            if (has('fix')) return ['bad', 'Paid for nothing', `You closed the free version to stop paying for marking, and then signed up to buy £7,000 of it a month. By month ${last} you needed less than ${near(x[last].answers * P.each + 50, 100)}.`];
            return ['meh', ok ? 'Survived by shrinking' : 'Not enough', `The marking bill almost vanished, and so did nearly all of the 60,000. ${num(x[1].pay)} people paid in month 1. But with nothing to try for free, hardly anybody new joined, and by month ${last} it was down to ${num(x[last].pay)}.`];
          }
          case 'fix': {
            if (cap || wall) return ['bad', 'Paid for nothing', `You promised to buy £7,000 of marking a month, and then stopped needing it. By month ${last} you were using ${near(x[last].answers * P.each, 100)} of it, and paying for the rest anyway.`];
            const saved = x[last].answers * P.each * P.rise;
            return ['meh', ok ? 'Softened the blow' : 'Not enough', last < 3 ? 'The money ran out before the price of marking had even gone up.' : `When the price went up by half, yours didn’t. By month ${last} that was saving you ${near(saved, 100)} a month. But a penny is still a lot of money when you pay it ${near(x[last].answers, 10000).slice(1)} times a month.`];
          }
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, 2,000 more free users joined every month, and hardly any of them paid. In month 3 marking went up by half, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the price of marking went up by half. Greta’s webinar was the warning. When a supplier says that its prices are changing, and that it’s exciting, it’s exciting for the supplier. Swotosaurus was buying three quarters of a million answers a month, at a price that somebody else gets to choose.',
      lesson: ['Free has to pay its way', ['Giving away a basic version and charging for a better one is called {{freemium|freemium}}. Music, games and photo apps all do it. But most of them get only 2 to 5 in every 100 people to pay. That’s fine if a free user costs you almost nothing. It isn’t if every one of them costs you 12p a month.', 'The free limit fixed two things at once. Free users cost less, and the keenest ones had a good reason to pay. Schools were a third way out: find somebody else who’ll pay for what your users love. One famous music app gets about four in ten of its users to pay. Its free version is good enough to love, and just annoying enough to escape from.']],
      best: ideal => `Limit free users to four answers a month, and sell the app to schools. The marking bill falls by two thirds, and the keenest pupils start to pay. Schools pay for a whole year up front. When marking goes up by half in month 3, it hardly matters. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the free limit and school licences',
      words: ['freemium', 'b2b', 'variable', 'supplierpower', 'equity', 'vat'],
      terms: {
        freemium: ['Freemium', 'A basic version that’s free, and a better one that you pay for. It works if free users cost next to nothing, or if enough of them end up paying.'],
        b2b: ['B2B (business to business)', 'Selling to organisations instead of to the public. There are fewer customers and they take longer to decide, but each one is worth a lot more.'],
        equity: ['Equity finance', 'Raising money by selling a share of the business. You never pay it back, but the new owner gets part of the profit, and a say in how it’s run, for good.']
      },
      profitTail: lostTail,
      everyone: 'pupils, parents and teachers'
    };
  })();

  /* ================= Wednesday ================= */
  const wed = (() => {
    const at = (has, cb = every) => C.wed10.model({ has, cb }), P = C.wed10.calc;
    return {
      day: 'Wednesday', dd: 'Wed', num: 72, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Inkling & Oak', name: 'Inkling & Oak', art: 'studio', chart: { lo: -25000, hi: 45000 },
      pills: ['Design studio', '6 designers', 'Trading 5 years', 'Always busy'],
      hook: 'It’s booked solid, its clients love it, and it has never once said no. So where does all the money go?',
      lede: 'Inkling & Oak designs websites for small businesses: bakeries, vets, one very fussy wedding singer. Its six designers are busy from Monday morning to Friday night. It loses £4,400 a month.',
      feature: { h: 'One small change', p: 'A website is planned to take 90 hours. But clients can have as many changes as they like, so they keep asking. Last month a bakery wanted a new logo, then the old logo back, then a croissant that follows your mouse around the screen. That job took 151 hours. The price didn’t change.',
        rows: [['Every website', 'What the client pays', '£5,400', 'in'], ['The plan', 'Hours for each website', '90'], ['This month', 'Hours it really takes', '144']] },
      numbers: [['Cash in the bank', '£9,000'], ['{{overdraft|Overdraft}} limit', '£18,000'], ['Designers’ time', '720 hours a month', 'Six people, not counting meetings, emails and holidays'], ['Each website', 'Takes 144 hours', 'And 4 more every month, as clients tell their friends how helpful you are'], ['Dropped jobs', '1 in every 10', 'The client gives up halfway, and never pays'], ['Wages and studio', '£28,700 a month'], ['Loss', '£4,400 a month', 'It finishes five websites a month, but wants to finish six']],
      fcNote: 'Month-end bank balance if nothing changes: every website takes a little longer than the last. On this forecast, Inkling & Oak goes past its limit in month 5.',
      notes: [['Harbourline is our biggest client, and it’s got a new marketing boss. They’d like a “quick chat” about our design. Just the colours, the logo and all of the words.', 'Nico, designer']],
      rule: 'If the balance ends any month below −£18,000, the bank pulls the overdraft and Inkling & Oak goes into {{administration|administration}}.',
      job: 'Keep Inkling & Oak going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£9,000'], ['Overdraft limit', '−£18,000'], ['Each website', 'Sells for £5,400'], ['Planned time', '90 hours'], ['Real time', '144 hours, and 4 more each month'], ['Designers’ time', '720 hours a month'], ['Orders', 'About 6 websites a month'], ['Never paid for', '1 job in 10']],
      diag: {
        slow: ['Its designers work too slowly to hit the targets they’re set', 'Slow designers', 'bad', 'Not this', 'They’d be done in 90 hours if the design stayed still. It isn’t the drawing that takes so long. It’s the redrawing.'],
        extras: ['It gives away hours of extra work on every single job', 'Free extras', 'good', 'Spot on', 'A 90-hour job takes 144, so 54 hours of every website are given away. That’s more than a third of everything its designers do. Nobody ever decided to work for free. They just never said when to stop.'],
        cheap: ['£5,400 isn’t enough to charge for a website', 'Low prices', 'meh', 'Half right', 'At 144 hours, £5,400 is only £37.50 an hour, and an hour costs about £40 to provide. But at 90 hours it’s £60. The price is fine for the job that was planned. It’s the job that keeps growing.'],
        clients: ['There isn’t enough work coming in to keep six people busy', 'Too little work', 'bad', 'Not this', 'Everybody is flat out. Clients want six websites a month, and the studio only manages to finish five.']
      },
      judge: { extras: 'You named the real problem: it gives away hours of extra work on every single job.', cheap: 'Half right. The price is fine for 90 hours. It isn’t for 144.', slow: 'The real problem was free extra work, not slow designers.', clients: 'The real problem was free extra work, not a lack of clients.' },
      moves: {
        stages: { t: 'Get paid in stages', short: 'Paid in stages', d: 'Clients pay at the end now. Instead, ask for a deposit before you start, half when the design is agreed, and the rest before it goes live.', w: 'New jobs from month 1' },
        dearer: { t: 'Put prices up by 15%', short: '15% dearer', d: 'A website goes from £5,400 to £6,210. About one client in five will go somewhere else.', w: 'Now' },
        weekend: { t: 'Ask everyone to work weekends', short: 'Weekend work', d: 'Just until you’ve caught up. Your designers are paid a salary, so it won’t cost you a penny.', w: 'From month 1', who: 'very tired designers' },
        big: { t: 'Take on a £30,000 contract', short: 'The big contract', d: 'A chain of gyms wants 750 hours of work, spread over five months. It pays for all of it at the end.', w: 'Paid in month 5' },
        freelance: { t: 'Bring in freelancers', short: 'Freelancers', d: 'Another 100 hours a month, at £42 an hour.', w: 'Now' },
        rounds: { t: 'Agree what’s included', short: 'Clear agreement', d: 'Every client signs one page: two rounds of changes are included in the price, and after that it’s £55 an hour.', w: 'From month 1' },
        kit: { t: 'Sell ready-made designs', short: 'Ready-made designs', d: 'The client picks one of ten designs, and you change the words and the photos. £3,200 each, planned at 50 hours. They cost £2,500 to build.', w: 'From month 2' },
        hire: { t: 'Hire a seventh designer', short: 'Seventh designer', d: '£3,900 a month, for another 120 hours of work once they’ve settled in.', w: 'From month 1' }
      },
      clash: { 'big|kit': 'the gyms want something designed just for them' },
      cb: [{
        text: 'Harbourline’s new boss has seen the finished website. It’s lovely, they say. Now they’d like to start again from the beginning.', status: 'Month 3: start again', past: 'In month 3 Harbourline’s new boss wanted to start again from the beginning.',
        line(h, past) {
          if (h('rounds')) return past ? 'But Harbourline had signed your agreement, and this was a lot more than two rounds of changes. So it paid £5,400 for a second website.' : 'But Harbourline has signed your agreement, and this is a lot more than two rounds of changes. So it’s paying £5,400 for a second website.';
          return past ? 'Nobody had ever agreed how many changes were too many. It took 240 hours over two months, and you couldn’t charge for any of them.' : 'Nobody ever agreed how many changes are too many. It’ll take 240 hours over the next two months, and you can’t charge for any of them.';
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('rounds') ? 'A second order' : '240 free hours' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, rounds = has('rounds'), x = at(has), same = at(none);
        switch (id) {
          case 'rounds': {
            const each = has('kit') ? 'The ready-made websites took 68 hours each instead of more than 80' : `By month 6 a website took ${x[6].each} hours, when it would have taken ${same[6].each}`;
            const paid = `The few who wanted more paid for it, and that came to ${near(x[6].extra, 100)} a month.`;
            if (has('stages')) return ['good', 'Fixed it', `Most clients were happy with two rounds of changes. Nobody had ever told them there was a limit. ${each}, so the same six people finished six a month instead of four. ${paid}`];
            return ['good', 'The key move', `Most clients were happy with two rounds of changes. Nobody had ever told them there was a limit. ${each}. ${paid} But one job in ten still got dropped halfway, and you were never paid for those.`];
          }
          case 'stages': {
            const kept = at(y => y !== 'stages' && has(y))[last].lost - x[last].lost;
            if (rounds) return ['good', 'Smart extra', `Deposits brought £12,000 in sooner. And when a client gave up halfway, you’d already been paid for most of what you’d done. By month 6 that was saving you ${near(kept, 100)} a month.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', `Money came in sooner, and a dropped job didn’t hurt so much. By month ${last} that was saving you ${near(kept, 100)} a month. But every website still took longer than the one before, and nobody paid for the extra hours.`];
          }
          case 'dearer':
            if (rounds) return ['meh', 'Sent work away', 'Each website brought in £810 more, but one client in five went somewhere else. With a clear agreement, your designers had time for six websites a month. Now only five clients a month were asking.'];
            return ['meh', ok ? 'Slowed it down' : 'Not enough', `Each website brought in ${gbp(x[last].price - (has('kit') ? P.kitPrice : P.price))} more. And with fewer clients, the team could almost keep up for a while. But every job still took longer than the last, so the extra money was soon eaten up. The easy clients were paying for the fussy ones.`];
          case 'weekend': return ['bad', ok ? 'Wore everyone out' : 'Made it worse', last < 4 ? 'You got a bit more done at first. But tired people make mistakes, and the changes kept coming on Saturdays too.' : 'You got more done for two months. Then people got ill, made mistakes and started to look for other jobs. By month 4 your team was doing less than it had before you asked.'];
          case 'big': {
            if (r.breach && r.breach < 5) return ['bad', 'Paid too late', `The gyms took 150 hours a month, a fifth of your team’s time, and weren’t due to pay until month 5. The money ran out in month ${r.breach}.`];
            if (r.saved) return ['meh', 'Paid too late', 'The gyms took 150 hours a month and paid nothing until month 5. Without your stake, Inkling & Oak would never have seen the £30,000.'];
            return ['meh', 'Too close for comfort', `The gyms took 150 hours a month and paid nothing until month 5. By then the balance had been down to ${near(r.lowOwn, 100)}. And at £40 an hour, they paid less than your other clients did once everybody had signed the agreement.`];
          }
          case 'freelance': return rounds ? ['meh', 'Not needed', 'They were good. But once clients had signed the agreement, your own six people could finish six websites a month by themselves. You paid £4,200 a month for help you didn’t need.']
            : ['bad', ok ? 'Paid to lose more' : 'Made it worse', `An hour from a freelancer costs £42. But with all the free changes and the dropped jobs, by month ${last} an hour on one of your websites brought in only ${gbp(x[last].price * (1 - P.dropped * (has('stages') ? 1 - P.saved : 1)) / x[last].each)}. The more hours you bought, the more you lost.`];
          case 'hire': return rounds ? ['meh', 'Not needed', 'They fitted in well. But once clients had signed the agreement, your first six people could finish six websites a month by themselves. There wasn’t enough left for a seventh to do.']
            : ['bad', ok ? 'Seven busy people' : 'Made it worse', 'You had more hours, and your clients used them up. The seventh designer gave away just as much free work as the other six, and cost £3,900 a month.'];
          case 'kit':
            if (rounds) return ['meh', 'Busier, not better', 'With only two rounds of changes, each one took 68 hours, and you sold nine a month. But nine at £3,200 bring in less than six at £5,400 would have.'];
            return ['meh', ok ? 'Same old habit' : 'Not enough', `Clients loved the ready-made designs. They just wanted one small change, and then another. So by month ${last} a 50-hour job took ${x[last].each} hours, for ${gbp(P.price - x[last].price)} less than you used to charge.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, nobody ever said no. When Harbourline wanted to start again, that was free as well, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: Harbourline wanted to start again. Nico’s note about a “quick chat” was the warning. A new boss nearly always wants something new. With nothing in writing, there was no way to say that this was too much. With one signed page, the same conversation ended in a second order.',
      lesson: ['Say yes, and say how much', ['When a job keeps growing after the price has been agreed, it’s called {{scope|scope creep}}. No single change is big enough to argue about, so nobody does. But they add up. At Inkling & Oak it was 54 hours on every website, and that’s more than a third of everything its designers did.', 'A clear agreement isn’t rude. Most clients like to know what they’re getting, and they stay inside it. The few who want more can have it, and they pay for it themselves. Putting up everybody’s price does the opposite: the easy clients end up paying for the fussy ones.']],
      best: ideal => `Agree what’s included, and get paid in stages. Two rounds of changes are enough for nearly everyone, so by month 6 a website takes ${at(x => ['rounds', 'stages'].includes(x))[6].each} hours, and the same six people finish six a month. When Harbourline wants to start again, it buys a second website. The balance goes up every single month, from £9,000 to ${gbp(ideal.own[6])}.`,
      bestName: 'the clear agreement and being paid in stages',
      words: ['scope', 'deposit', 'productivity', 'capacity', 'opportunity', 'baddebt'],
      terms: {
        scope: ['Scope creep', 'When a job slowly gets bigger after the price has been agreed, one small change at a time. The cure is to agree what’s included before anybody starts.'],
        deposit: ['Deposit', 'Part of the price, paid before the work starts. It brings cash in sooner, and it shows that the customer is serious.']
      },
      profitTail: lostTail,
      everyone: 'designers and clients'
    };
  })();

  /* ================= Thursday ================= */
  const thu = (() => {
    const at = (has, cb = every) => C.thu10.model({ has, cb }), P = C.thu10.calc, pct = v => Math.round(v * 100);
    return {
      day: 'Thursday', dd: 'Thu', num: 73, level: 'Tricky', pips: 3, wk: '', mins: 5,
      company: 'Meadowsuds', name: 'Meadowsuds', art: 'suds', chart: { lo: -30000, hi: 25000 },
      pills: ['Green cleaning', '8 staff', 'Trading 9 years', 'Losing its shelf'],
      hook: 'One bottle tells the whole truth. The one next to it has a dolphin on the front. Guess which one sells better.',
      lede: 'Meadowsuds makes washing-up liquid and laundry liquid from plants, in recycled bottles. It explains all of this on the back, in very small writing. Eight months ago a rival called Planet Sparkle turned up on the shelf beside it, and Meadowsuds has been losing sales ever since.',
      feature: { h: 'Forests and dolphins', p: 'Planet Sparkle’s bottle has a forest, a dolphin and a rainbow on it. It says “eco-kind”, “powered by nature” and “100% planet-friendly”. It doesn’t say what any of that means. Tip it into a bowl, and it’s ordinary washing-up liquid from an ordinary factory.',
        rows: [['Before the rival', 'Sales each month', '£80,000', 'in'], ['Now', 'Sales each month', '£62,000', 'in'], ['On Planet Sparkle', 'Claims with any proof', '0 out of 3']] },
      numbers: [['Cash in the bank', '£12,000'], ['{{overdraft|Overdraft}} limit', '£24,000'], ['Sales', '£62,000 a month', 'Falling by another £1,500 every month'], ['Price', '£2.80 a bottle', 'Planet Sparkle is £2.20'], ['Ingredients, bottles and delivery', '58p in every £1', 'So 42p is left to pay the other bills'], ['Wages, unit and vans', '£30,000 a month', 'Eight people'], ['Loss', '£3,960 a month', 'It made £3,600 a month before Planet Sparkle came along']],
      fcNote: 'Month-end bank balance if nothing changes: sales keep slipping by £1,500 a month. On this forecast, Meadowsuds stays inside its limit, but only just.',
      notes: [['I was in one of our shops today. Somebody in a suit bought one of everything on the green shelf, took a photo of every label, and asked for a receipt.', 'Vera, sales']],
      rule: 'If the balance ends any month below −£24,000, the bank pulls the overdraft and Meadowsuds goes into {{administration|administration}}.',
      job: 'Keep Meadowsuds going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£12,000'], ['Overdraft limit', '−£24,000'], ['Sales', '£62,000 a month, was £80,000'], ['Costs of each £1 sold', '58p'], ['Wages, unit and vans', '£30,000 a month'], ['Loss', '£3,960 a month and growing'], ['A bottle', '£2.80. The rival’s is £2.20'], ['The label', 'All the good news is on the back']],
      diag: {
        dear: ['It costs 60p more than the bottle next to it on the shelf', 'Too dear', 'bad', 'Not this', 'It does. But there have always been cheaper bottles on that shelf, and people paid a bit more for something better. Now they can’t see which one is better.'],
        rival: ['A rival is taking its customers with claims that it can’t prove', 'An unfair rival', 'meh', 'Half right', 'It is, and that’s unfair. But it only works because Meadowsuds hasn’t proved anything either. If Planet Sparkle vanished tomorrow, somebody else could buy a picture of a dolphin.'],
        care: ['Shoppers don’t care about the planet as much as they used to', 'Nobody cares now', 'bad', 'Not this', 'If they didn’t care, the bottle with the forest and the dolphin wouldn’t be flying off the shelf. People still want to buy something green. They think they just did.'],
        tell: ['Shoppers can’t tell which green products really are green', 'Can’t tell them apart', 'good', 'Spot on', 'From the front, the honest bottle and the other one look much the same. If anything, the other one looks greener. What makes Meadowsuds better is in tiny writing on the back, and nobody has ever checked it.']
      },
      judge: { tell: 'You named the real problem: shoppers can’t tell which green products really are green.', rival: 'Half right. It only works because Meadowsuds hasn’t proved anything either.', dear: 'The real problem was that shoppers couldn’t tell what was really green, not the price.', care: 'The real problem was that shoppers couldn’t tell what was really green. They still cared.' },
      moves: {
        vague: { t: 'Cover your own bottle in leaves', short: 'Leafy labels', d: '£2,000 for new labels with a forest, a puffin and “100% eco-friendly” in big letters. It works for them.', w: 'From month 1', who: 'customers who believed the label' },
        refill: { t: 'Put refill machines in shops', short: 'Refill machines', d: 'Customers bring back an empty bottle and fill it up for less. £8,000 for machines in 20 shops. With no bottle to pay for, 52p of each £1 is left.', w: 'From month 2' },
        cheaper: { t: 'Cut the price by 12%', short: '12% cheaper', d: 'From £2.80 a bottle to £2.46, so it’s closer to Planet Sparkle.', w: 'Now', term: ['ped', 'What’s price elasticity?'] },
        adverts: { t: 'Advertise more', short: 'Adverts', d: '£4,500 a month for posters and videos about how much you love the planet.', w: 'Every month' },
        proof: { t: 'Prove every claim you make', short: 'Proof', d: '£7,500 for lab tests, an official eco-label, and new labels that say exactly what’s inside and who checked it.', w: 'From month 2', term: ['ecolabel', 'What’s an eco-label?'] },
        swap: { t: 'Switch to a cheaper recipe', short: 'Cheaper recipe', d: 'Use fewer plants, and more ingredients made from oil. It saves 6p in every £1, and most people won’t read the back.', w: 'Now', who: 'customers who chose you for the plants' },
        trade: { t: 'Sell to offices and schools', short: 'Offices and schools', d: 'Five-litre bottles for their cleaners. £1,800 for samples, then £700 a month for deliveries. 23p of each £1 is left after costs.', w: 'From month 1' },
        report: { t: 'Report Planet Sparkle', short: 'Report the rival', d: 'Send the regulator a thick folder about its claims. That’s about £600 of your staff’s time, and nobody can say how long it’ll take.', w: 'Now' }
      },
      clash: { 'vague|proof': 'you can’t make vague claims and prove them too', 'proof|swap': 'the tests would find out about the new recipe' },
      cb: [{
        text: 'The regulator has banned green claims that nobody can prove. Shops are clearing their shelves of anything that says “eco” and can’t say why.', status: 'Month 3: prove it', past: 'In month 3 the regulator banned green claims without proof, and shops cleared their shelves.',
        line(h, past) {
          if (h('proof')) return past ? 'Planet Sparkle disappeared overnight. Meadowsuds had proof for every word on its label, so it got the space, and soon sold £8,000 a month more.' : 'Planet Sparkle disappears overnight. Meadowsuds has proof for every word on its label, so it gets the space, and will soon be selling £8,000 a month more.';
          if (h('vague')) return past ? 'That included your puffin. It cost £4,500 to take the labels off again, and £13,000 of sales a month.' : 'That includes your puffin. It costs £4,500 to take the labels off again, and £13,000 of sales a month.';
          return past ? 'Meadowsuds really was green, but it couldn’t prove it either. It got cleared off with all the rest, and lost £9,000 of sales a month.' : 'Meadowsuds really is green, but it can’t prove it either. It gets cleared off with all the rest, and loses £9,000 of sales a month.';
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('proof') ? 'It had proof' : 'Off the shelf' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, proof = has('proof'), x = at(has);
        switch (id) {
          case 'proof': {
            if (has('cheaper')) return ['good', 'Right idea', `The proof did its job, and Meadowsuds got Planet Sparkle’s space on the shelf. But your lower price left too little from every bottle to pay the bills. ${ok ? 'Only your stake kept it going.' : `The money ran out in month ${r.breach}.`}`];
            const up = `Sales stopped falling as soon as the new labels went on. Then shops cleared out everything that couldn’t prove itself, and yours was the bottle that was left. By month 6 shops were selling ${near(x[6].sales, 100)} of it a month, up from £62,000.`;
            if (has('refill')) return ['good', 'Fixed it', up];
            return ['good', 'The key move', `${up} ${has('adverts') ? 'But the adverts used up nearly all of the extra.' : 'But at 42p in the £1, that only just pays the bills.'}`];
          }
          case 'refill': {
            const sold = near(x[last].refill, 100);
            if (proof) return ['good', 'Smart extra', `A refill is cheaper for the customer, and leaves more for you, because there’s no bottle to pay for. By month 6 refills were adding ${sold} of sales a month. With an eco-label on the machine, people knew it wasn’t just for show.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', `By month ${last} refills were adding ${sold} of sales a month, and more than half of it was left after costs. But most people still buy a bottle, and on the shelf next to the machine nobody could tell yours from the others.`];
          }
          case 'vague': return ['bad', ok ? 'Joined the pretenders' : 'Made it worse', 'It worked for two months. Then the regulator asked for proof, and all you had was a puffin. You were the one brand on that shelf that could have proved it, and you’d chosen to look like all the others.'];
          case 'cheaper': return ['bad', ok ? 'Gave money away' : 'Made it worse', `You sold ${pct(-P.ped * P.cut)}% more bottles (PED ${String(P.ped).replace('-', '−')}). But each one left ${pct(P.cut / P.margin)}% less to pay the bills with, so you were worse off every month. ${proof ? 'And people who could see the proof would have paid the full price.' : 'And Planet Sparkle was still cheaper.'}`];
          case 'adverts': return ['bad', ok ? 'Money for nothing' : 'Made it worse', `Each £4,500 of adverts brought in ${gbp(P.adSales[6])} of sales a month at most, and that’s only ${near(P.adSales[6] * P.margin, 100)} after costs. Your adverts said that you love the planet. So did everybody else’s.`];
          case 'swap': return ['meh', ok ? 'Saved money, lost the point' : 'Not enough', `It saved about ${near(x[Math.min(3, last)].take - at(y => y !== 'swap' && has(y))[Math.min(3, last)].take, 100)} a month. But being made from plants was the whole point of Meadowsuds. When the regulator asked for proof, you’d just thrown away the best proof you had.`];
          case 'trade': {
            const got = P.trade[last] * P.tradeMargin - P.tradeVan;
            return ['meh', ok ? 'A small extra' : 'Not enough', `School cleaners want a big bottle and a low price. By month ${last} they were buying ${gbp(P.trade[last])} a month, but at 23p in the £1, and with the extra deliveries, that was worth only about ${near(got, 100)}.${proof ? '' : ' And it did nothing for the bottles in the shops.'}`];
          }
          case 'report': return ['meh', 'Right, but no help', `The regulator thanked you for the folder, and put it with all the others. When it did act, in month 3, it asked everybody for proof, ${proof ? 'and you were one of the few who had some. That would have happened without the folder.' : 'and that included you.'}`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, shoppers kept choosing the bottle with the dolphin. In month 3 the regulator asked everybody for proof, Meadowsuds didn’t have any, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the regulator banned green claims without proof. Vera’s note was the warning. Somebody who takes a photo of every label and asks for a receipt isn’t doing their shopping. The new rule was terrible news for anyone who couldn’t prove it, and the best news in years for anyone who could.',
      lesson: ['If it’s better, prove it', ['Making something look greener than it is has a name: {{greenwashing|greenwashing}}. It works because of {{asymmetric|asymmetric information}}. The maker knows what’s in the bottle, and all the shopper has is the label. When people can’t tell good from bad, the cheap one wins, and being honest just costs you money.', 'An {{ecolabel|eco-label}} fixes that, because somebody independent has done the checking. It isn’t cheap, but a firm that’s only pretending can’t get one. And pretending is getting riskier. In Britain the regulator can now fine a firm that misleads its customers up to 10% of its {{turnover10|turnover}}.']],
      best: ideal => `Prove every claim, and put refill machines in shops. Sales stop falling as soon as the new labels are on. When shops clear out everything that can’t prove itself, Meadowsuds gets Planet Sparkle’s space on the shelf. And refills leave more of every £1. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'proof and refill machines',
      words: ['greenwashing', 'asymmetric', 'ecolabel', 'ped', 'competition', 'external'],
      terms: {
        greenwashing: ['Greenwashing', 'Making a product or a business look better for the environment than it really is, with vague words, pretty pictures or facts that leave out the bad bits.'],
        ecolabel: ['Eco-label', 'A mark that a product can carry only if an independent organisation has tested it. The Nordic Swan and the EU’s flower are two well-known ones.'],
        turnover10: ['Turnover', 'All the money a business takes from selling things, before any costs come off. It’s also called revenue or sales.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −1.3, cutting the price by 12% sells about 16% more. But if each sale then leaves much less profit, you can still end up worse off.']
      },
      profitTail: lostTail,
      everyone: 'staff, shops and customers'
    };
  })();

  /* ================= Friday ================= */
  const fri = (() => {
    const at = (has, cb = every) => C.fri10.model({ has, cb }), P = C.fri10.calc;
    return {
      day: 'Friday', dd: 'Fri', num: 74, level: 'Hard', pips: 4, wk: '', mins: 6,
      company: 'The Neon Heron', name: 'Neon Heron', art: 'heron', chart: { lo: -35000, hi: 25000 },
      pills: ['Nightclub', 'Room for 700', 'Open 21 years', 'Quieter every month'],
      hook: 'The lights still flash and the floor still shakes. So where has everybody gone?',
      lede: 'The Neon Heron has been the biggest night out in town for 21 years. It has room for 700 people, a giant pink heron over the door, and a floor that your shoes stick to. Five years ago 4,900 people came every month. Now it’s 2,800.',
      feature: { h: 'Fifty phone calls', p: 'Cleo, who runs the door, rang fifty people who used to come every week. Some save up for one big festival now. Some don’t drink. Some can’t face paying for a taxi home. And a lot of them said that they still love the music, but they’re over 30, and they’d like to be in bed by eleven.',
        rows: [['Five years ago', 'Customers each month', '4,900'], ['Now', 'Customers each month', '2,800'], ['Open', 'Nights each week', '2 out of 7']] },
      numbers: [['Cash in the bank', '£14,000'], ['{{overdraft|Overdraft}} limit', '£28,000'], ['Customers', '2,800 a month', 'And 100 fewer every month'], ['Each customer', 'Leaves £13', 'From tickets and drinks, after {{vat|VAT}} and the cost of the drinks'], ['Rent and rates', '£13,000 a month', 'The same whether it’s open or shut'], ['Staff, security and DJs', '£19,500 a month'], ['Power, insurance and licences', '£5,900 a month'], ['Loss', '£2,000 a month', 'And £1,300 more every month']],
      fcNote: 'Month-end bank balance if nothing changes: 100 fewer people come every month. On this forecast, Neon Heron stays inside its limit, but it falls faster all the time.',
      notes: [['The last night bus didn’t turn up again on Saturday. That’s three times this month. I walked home with my shoes in my hand.', 'Cleo, front door']],
      rule: 'If the balance ends any month below −£28,000, the bank pulls the overdraft and Neon Heron goes into {{administration|administration}}.',
      job: 'Keep Neon Heron going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£14,000'], ['Overdraft limit', '−£28,000'], ['Customers', '2,800 a month, was 4,900'], ['Each customer', 'Leaves £13'], ['Bills', '£38,400 a month'], ['Loss', '£2,000 a month and growing'], ['Open', 'Friday and Saturday nights'], ['Other clubs in town', 'None. They’ve all closed']],
      diag: {
        fewer: ['People just don’t go out clubbing as much as they used to', 'Fewer nights out', 'good', 'Spot on', 'A night out costs more, fewer people drink, and a lot of meeting up happens on a phone. It’s the same all over the country. Neon Heron hasn’t done anything wrong. The world outside has changed, and it’s still open at the same times for the same people.'],
        rivals: ['Other clubs in town are stealing its customers with better nights', 'Rival clubs', 'bad', 'Not this', 'Five years ago there were three other clubs in town. All of them have closed. Neon Heron is the last one left, and it still has more space on the dance floor every month.'],
        music: ['Its lights and sound are old, so people have got bored of it', 'Old lights', 'bad', 'Not this', 'They’re four years old, and they’re still the best in town. The people who come love it. They just come once a month now, instead of once a week.'],
        empty: ['Its building is only used on two nights out of every seven', 'An empty building', 'meh', 'Half right', 'It is, and the rent never takes a night off. That’s a big clue about what to do next. But empty Tuesdays aren’t new. What’s new is the empty space on a Saturday night.']
      },
      judge: { fewer: 'You named the real problem: people just don’t go out clubbing as much as they used to.', empty: 'Half right. Empty Tuesdays aren’t new. Fewer people on a Saturday night is.', rivals: 'The real problem was that people go out less, not other clubs.', music: 'The real problem was that people go out less, not old lights.' },
      moves: {
        daytime: { t: 'Run daytime discos for over-30s', short: 'Daytime discos', d: 'Saturdays from 2 until 7: all the old favourites, and home in time for tea. £2,500 to launch, then £3,300 a month for staff and DJs.', w: 'From month 1' },
        refit: { t: 'Buy new lights and sound', short: 'New lights', d: '£13,000 in each of months 1 and 2. The firm that sells them says you’ll get a tenth more customers.', w: 'From month 3' },
        cheap: { t: 'Open on Thursdays with £2 drinks', short: '£2 Thursdays', d: 'Something for the students. £3,200 a month for staff and security.', w: 'From month 1', who: 'the neighbours' },
        dj: { t: 'Book a famous DJ', short: 'Famous DJ', d: '£9,500 for one Saturday night. All 700 tickets will sell in minutes.', w: 'Month 2' },
        friday: { t: 'Close on Fridays', short: 'Close Fridays', d: 'Saturday is the bigger night. This saves £7,600 a month on staff, security and DJs.', w: 'Now', who: 'staff who lost their Fridays' },
        coach: { t: 'Run a free coach home', short: 'Free coach', d: '£3,000 a month for a coach that takes people home at the end of every night.', w: 'From month 1' },
        hire: { t: 'Hire the club out in the week', short: 'Weekday hire', d: 'Dance classes, band practice, choirs and quiz nights, at £360 a time. £1,200 for a small stage and a website, then £900 a month for someone to run it.', w: 'From month 1' },
        soft: { t: 'Serve better alcohol-free drinks', short: 'Alcohol-free drinks', d: 'One customer in four doesn’t drink, and all they can buy is warm cola. £1,500 for fridges and training.', w: 'From month 1' }
      },
      clash: { 'cheap|friday': 'it makes no sense to open an extra night and close one' },
      cb: [{
        text: 'The bus company has scrapped the last night bus. After midnight, the only ways home are a taxi or a very long walk.', status: 'Month 3: no night bus', past: 'In month 3 the bus company scrapped the last night bus.',
        line(h, past) {
          const now = at(h)[3].crowd, was = at(h, none)[3].crowd, lost = num(Math.round((was - now) / 10) * 10);
          if (h('coach')) return past ? `But your free coach was waiting outside, so most people stayed to the end. You lost ${lost} customers a month, instead of a quarter of them.` : `But your free coach is waiting outside, so most people stay to the end. You lose ${lost} customers a month, instead of a quarter of them.`;
          const base = past ? `A quarter of the night crowd went with it. That was ${lost} customers a month.` : `A quarter of the night crowd goes with it. That’s ${lost} customers a month.`;
          if (h('daytime')) return `${base} ${past ? 'But the over-30s went home at seven, when there are plenty of buses.' : 'But the over-30s go home at seven, when there are plenty of buses.'}`;
          if (h('hire')) return `${base} ${past ? 'But the choir on Wednesdays didn’t notice.' : 'But the choir on Wednesdays doesn’t notice.'}`;
          return base;
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('coach') ? 'Free coach waits' : 'No night bus' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, day = has('daytime'), hire = has('hire'), x = at(has), other = y => at(z => z !== y && has(z));
        const worth = P.worth + (has('soft') ? P.soft : 0);
        switch (id) {
          case 'daytime': {
            const made = near(x[last].dayTake - P.dayCost, 100);
            if (!ok) return ['good', 'Right idea', `By month ${last} the discos were making ${made} a month after costs, and nobody needed a night bus. But your other move had already used up the cash.`];
            const base = `It turned out that plenty of people never stopped loving the music. They’d only stopped staying up for it. By month 6, ${num(x[6].day)} of them came every month, and the discos made ${made} after costs.`;
            if (hire) return ['good', 'Fixed it', base];
            return ['good', 'The key move', `${base} ${has('cheap') ? 'But some of that went on paying for £2 Thursdays.' : 'But from Monday to Thursday the building was still empty, and you were still paying for it.'}`];
          }
          case 'hire': {
            const n = x[last].hires, got = gbp(n * P.hirePay);
            if (day) return ['good', 'Smart extra', `Dance classes on Mondays, a choir on Wednesdays, and band practice in between. By month 6 the club was hired out ${n} times a month. That brought in ${got}, from a building you were already paying for.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', `By month ${last} the club was hired out ${n} times a month. That brought in ${got}, from a building you were already paying for. But the big nights pay most of the bills, and they were still getting quieter.`];
          }
          case 'cheap': return ['bad', ok ? 'Paid to be busy' : 'Made it worse', `The students came. But at £2 a drink, each of them left only ${'£' + P.cheapWorth.toFixed(2)}, and that didn’t even cover the staff. By month ${last} it was losing ${near(P.cheapCost - x[last].cheap * P.cheapWorth, 100)} a month, and the neighbours were finding cups in their flower beds.`];
          case 'refit': {
            if (last < 4) return ['bad', 'Made it worse', `They looked amazing. But they cost £26,000, and Neon Heron didn’t have it. The money ran out in month ${last}, just as people were starting to notice them.`];
            const more = x[last].crowd - other('refit')[last].crowd;
            return ['bad', ok ? 'Too dear to work' : 'Made it worse', `They looked amazing, and by month ${last} they were bringing in about ${num(Math.round(more / 10) * 10)} more people a month. That was worth ${near(more * worth, 100)}, so £26,000 of lights would take ${Math.ceil(2 * P.refit / (more * worth))} months or more to earn back.`];
          }
          case 'dj': return ['meh', 'One great night', 'All 700 tickets sold, people queued round the block, and it still lost £750. The next Saturday there were 340 people in again. One famous name can fill a club once. It can’t change what people do every week.'];
          case 'friday': {
            const lost = near((other('friday')[last].crowd - x[last].crowd) * worth, 100);
            return ['meh', ok ? 'Hardly worth it' : 'Not enough', `It saved £7,600 a month. But only about a third of the Friday crowd came on Saturday instead, so by month ${last} you were missing out on ${lost} a month from tickets and drinks. And the rent doesn’t take Fridays off.`];
          }
          case 'coach': {
            const kept = x[last].crowd - other('coach')[last].crowd, gain = kept * worth;
            if (ok && !r.saved) return ['good', 'Got people home', `When the last night bus went, yours was still running. By month 6 it was keeping about ${num(Math.round(kept / 10) * 10)} people a month who’d have left early or stayed at home. That’s worth ${near(gain, 100)}, for a £3,000 coach. But it can’t bring back people who’ve stopped going out.`];
            return ['meh', 'Not enough', last < 4 ? 'Most people stayed to the end when the night bus went. But there were fewer of them every month, and your other move had used up the cash.' : `When the last night bus went, yours was still running, and it was worth ${near(gain, 100)} a month for a £3,000 coach. But it can’t bring back people who’ve stopped going out.`];
          }
          case 'soft': {
            const got = near((x[last].crowd + x[last].day) * P.soft, 100);
            return [ok && !r.saved ? 'good' : 'meh', r.saved ? 'Helped a little' : ok ? 'An easy win' : 'Not enough', `People who don’t drink bought more, stayed longer, and brought their friends. By month ${last} it was worth ${got} a month, for £1,500 of fridges. ${day || hire ? 'It’s a small thing, but it all adds up.' : 'But there were still fewer people to serve every month.'}`];
          }
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, 100 fewer people came every month. Then the night bus went, and a quarter of the rest went with it. The balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: the last night bus was scrapped. Cleo’s long walk home was the warning. When a bus keeps failing to turn up, somebody is deciding whether to keep it. A club that only makes money after dark depends on how people get home. A disco that ends at seven doesn’t.',
      lesson: ['When the world changes, use what you’ve got', ['Britain has lost more than a quarter of its clubs and late-night venues since 2020. That’s a {{trend|social trend}}, and new lights can’t turn it round. When something this big changes, don’t ask how to get the old days back. Ask who still wants something you’ve got.', 'Neon Heron had a big room and the best sound in town, and it used them for two nights a week. The rent is a {{fixedcosts|fixed cost}}, so every extra booking helps to pay it. Daytime discos for over-30s have been selling out all over the country, in the very same rooms that are too quiet at midnight.']],
      best: ideal => `Run daytime discos for over-30s, and hire the club out in the week. Neither of them depends on how many people stay out late, or on how they get home. When the night bus goes, the crowd shrinks but the balance hardly moves, and by month 5 it’s going up again. It never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'daytime discos and weekday hire',
      words: ['trend', 'external', 'fixedcosts', 'capacity', 'ansoff', 'contribution'],
      terms: {
        trend: ['Social trend', 'A slow change in how people live, like drinking less, moving online or having smaller families. One business can’t stop it. It can only decide what to do about it.']
      },
      profitTail: lostTail,
      everyone: 'staff, customers and neighbours'
    };
  })();

  /* ================= Saturday ================= */
  const sat = (() => {
    const at = (has, cb = every) => C.sat10.model({ has, cb }), P = C.sat10.calc;
    return {
      day: 'Saturday', dd: 'Sat', num: 75, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
      company: 'Hedgepip', name: 'Hedgepip', art: 'hedgehog', chart: { lo: -30000, hi: 25000 },
      pills: ['Kitchen gadgets', '7 staff', 'Launched 11 months ago', 'Sales falling'],
      hook: 'It’s a lemon squeezer shaped like a hedgehog. It’s brilliant, and somebody else is getting rich from it.',
      lede: 'Edie invented Hedgepip’s only product at the kitchen table: a lemon squeezer shaped like a hedgehog, with spikes that catch the pips. Shops sold 6,000 a month, at £12 each. Then Dunmarsh, a big supermarket, brought out a hedgehog of its own.',
      feature: { h: 'The other hedgehog', p: 'It has the same smile, the same spikes and the same little feet, and it costs £4.99. Edie rang up to complain. “Is your design registered?” asked Dunmarsh’s lawyer. It isn’t. You can still do it, but only in the first 12 months after you start selling. Hedgepip started 11 months ago.',
        rows: [['Edie’s hedgehog', 'Price in the shops', '£12.00'], ['Dunmarsh’s hedgehog', 'Price in the shops', '£4.99'], ['To register it', 'Time left', '1 month']] },
      numbers: [['Cash in the bank', '£12,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Sales', '4,300 a month', 'It was 6,000 two months ago, and it’s falling by 300 a month'], ['Each squeezer', 'Leaves £4.10', 'Shops pay £7.40 for it, and it costs £3.30 to make and post'], ['Wages', '£15,200 a month', 'Seven people'], ['Unit, machines and power', '£4,300 a month'], ['Loss', '£1,870 a month', 'It made £5,100 a month before the other hedgehog']],
      fcNote: 'Month-end bank balance if nothing changes: it sells 300 fewer every month. On this forecast, Hedgepip stays inside its limit, but the balance is falling faster and faster.',
      notes: [['Somebody abroad has ordered one squeezer. They didn’t ask what it cost. They asked for the exact measurements.', 'Arlo, orders']],
      rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Hedgepip goes into {{administration|administration}}.',
      job: 'Keep Hedgepip going for six months, and keep as much of its profit and goodwill as you can.',
      glance: [['Cash now', '£12,000'], ['Overdraft limit', '−£25,000'], ['Sales', '4,300 a month, was 6,000'], ['Each squeezer', 'Leaves £4.10'], ['Wages and unit', '£19,500 a month'], ['Loss', '£1,870 a month and growing'], ['The copy', '£4.99, at Dunmarsh'], ['The design', 'Never registered. One month left']],
      diag: {
        dear: ['£12 is too much to ask for a lemon squeezer', 'Too dear', 'bad', 'Not this', 'Shops sold 6,000 a month at £12, and some people bought one for every aunt they had. It only looks dear next to the same thing for £4.99.'],
        copy: ['A supermarket is selling a copy for less than half the price', 'A cheap copy', 'meh', 'Half right', 'It is, and that’s where the sales have gone. But ask why it’s allowed to. If Dunmarsh stopped tomorrow, anybody with a factory could do the same thing next week.'],
        protect: ['It never protected its design, so anyone is free to copy it', 'No protection', 'good', 'Spot on', 'Edie spent two years on the spikes, and nobody ever spent an afternoon on the form. Until the design is registered, there’s very little to stop Dunmarsh, or anyone else, from making the same hedgehog.'],
        fad: ['The craze for clever kitchen gadgets is over, and it won’t be back', 'The craze is over', 'bad', 'Not this', 'Put Hedgepip and Dunmarsh together, and more hedgehogs are being sold than ever before. People still want one. They’re just buying the other one.']
      },
      judge: { protect: 'You named the real problem: it never protected its design, so anyone is free to copy it.', copy: 'Half right. There’s a copy because nothing stops anyone from making one.', dear: 'The real problem was that nothing protected the design, not the price.', fad: 'The real problem was that nothing protected the design, not the end of a craze.' },
      moves: {
        cheaper: { t: 'Cut the price', short: 'Cut the price', d: 'Sell it to shops for £2.50 less, so that they can charge about £8. That leaves you £1.60 on each one. You should sell about a third more.', w: 'Now' },
        licence: { t: 'Offer Dunmarsh a licence', short: 'Licence deal', d: 'It would pay you 65p for every hedgehog it sells, for the right to use your design. £2,400 for a lawyer to do the talking.', w: 'From month 3', term: ['licensing', 'What’s a licence?'] },
        court: { t: 'Take Dunmarsh to court', short: 'Go to court', d: 'Edie is furious, and one lawyer thinks you could win. £4,200 a month, and a case like this can take 18 months.', w: 'Every month' },
        two: { t: 'Launch a second invention', short: 'The armadillo', d: 'An orange squeezer shaped like an armadillo. £9,000 in each of months 1 and 2 for the moulds.', w: 'From month 3' },
        thinner: { t: 'Use thinner plastic', short: 'Thinner plastic', d: 'It saves 80p on every squeezer, and you can’t tell by looking at it.', w: 'Now', who: 'customers with broken hedgehogs' },
        adverts: { t: 'Advertise the original', short: 'Adverts', d: '“The real hedgehog. Don’t get stuck with a fake.” £3,600 a month.', w: 'Every month' },
        register: { t: 'Register the design', short: 'Register it', d: '£1,600 for the drawings, the forms and a lawyer to check them. Then nobody can make or sell that hedgehog without asking you.', w: 'From month 3', term: ['registered', 'What’s a registered design?'] },
        shops: { t: 'Sell to gift shops', short: 'Gift shops', d: 'Gift shops and garden centres like a nice box more than a low price. £2,200 for samples and stands, and each one leaves £3.20.', w: 'From month 1' }
      },
      clash: { 'court|licence': 'you can’t take Dunmarsh to court and make a deal with it' },
      cb: [{
        text: 'A dozen sellers abroad have started selling hedgehog squeezers online, for £2.99. They’re using your photos.', status: 'Month 3: a dozen copies', past: 'In month 3 a dozen sellers abroad put copies online for £2.99.',
        line(h, past) {
          const few = num(P.online * P.taken);
          if (h('register')) return past ? `But your design was registered by then, so one form got nearly all of them taken down. It cost you ${few} sales a month, instead of ${num(P.online)}.` : `But your design is registered now, so one form gets nearly all of them taken down. It costs you ${few} sales a month, instead of ${num(P.online)}.`;
          return past ? `The website asked if your design was registered. It wasn’t, so the copies stayed up, and they cost you ${num(P.online)} sales a month.` : `The website asks if your design is registered. It isn’t, so the copies stay up, and they cost you ${num(P.online)} sales a month.`;
        }
      }],
      marks({ seen, has }) { return seen ? [{ at: 3, label: has('register') ? 'Copies taken down' : 'A dozen copies' }] : []; },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, reg = has('register'), x = at(has), other = y => at(z => z !== y && has(z));
        switch (id) {
          case 'register': {
            if (has('court') || has('cheaper')) return ['good', 'Right idea', `It worked, and Dunmarsh had to take its hedgehog off the shelves. But ${has('court') ? 'you were paying £4,200 a month to argue about something that the form had already settled' : 'at £1.60 each, you couldn’t sell enough of them to pay the bills'}. ${ok ? 'Only your stake kept Hedgepip going.' : `The money ran out in month ${last}.`}`];
            if (has('licence')) return ['good', 'Fixed it', 'Dunmarsh’s lawyer asked the same question again, and this time the answer was yes. Now the supermarket had to stop selling its hedgehog, or pay for it. And when a dozen copies appeared online, one form got nearly all of them taken down.'];
            return ['good', 'The key move', `Dunmarsh had to take its hedgehog off the shelves, and when more copies appeared online, one form got nearly all of them taken down. ${has('thinner') ? `By month 6 you were selling ${num(x[6].sold)} a month. It would have been more, but the thinner ones kept coming back.` : `By month 6 your sales were back up to ${num(x[6].sold)} a month. They weren’t 6,000, because lots of people had already bought their hedgehog at Dunmarsh.`}`];
          }
          case 'licence':
            if (reg) return ['good', 'Smart extra', `Paying 65p was a lot cheaper for Dunmarsh than throwing away a warehouse full of hedgehogs. By month 6 it was selling ${num(x[6].licensed)} a month, and that brought you ${gbp(x[6].licensed * P.royalty)} a month for doing nothing at all.`];
            return ['bad', ok ? 'Nothing to sell' : 'Made it worse', 'Dunmarsh’s lawyer was very polite. Nothing was registered, so why would it pay for something that it could already use for free? You spent £2,400 to be told no.'];
          case 'court': {
            const spent = near(P.court * last, 100);
            return ['bad', ok ? 'Winning too slowly' : 'Made it worse', `By month ${last} it had cost ${spent}, and nobody had even met a judge. ${reg ? 'Registering the design had already made Dunmarsh stop.' : 'And with nothing registered, it was much harder to prove that you were right.'} You can be right, and still go bust before a judge says so.`];
          }
          case 'two':
            if (!ok && last < 4) return ['bad', 'Too dear, too soon', `The moulds cost £18,000 before you’d sold a single armadillo, and the money ran out in month ${last}.`];
            if (reg) return ['good', 'A second chance', `This time you filled in the form first. By month 6 you were selling ${num(x[6].two)} armadillos a month, and nobody had copied one. It’s a good idea that takes a while to pay for itself: the moulds cost £18,000.`];
            return ['meh', ok ? 'Copied again' : 'Not enough', `The armadillo came out in month 3, and the first copies turned up in month 4. By month ${last} you were selling ${num(x[last].two)} a month, when it should have been ${num(P.twoSold[last])}. A second idea with no protection is just another one to copy.`];
          case 'cheaper': return ['bad', ok ? 'Gave money away' : 'Made it worse', `You sold about a third more, but each one left £1.60 instead of £4.10. ${reg && last > 3 ? 'And once the copies had gone, there was no need to be cheaper than them.' : 'And Dunmarsh’s hedgehog was still £3 cheaper. You can’t win a price war against a supermarket.'}`];
          case 'thinner': {
            const lost = P.thinBack[last];
            return ['bad', ok ? 'Broke a promise' : 'Made it worse', `It saved ${near(P.thinSave * at(has)[2].sold, 100)} a month at first. Then the spikes started to snap, and shops sent them back. By month ${last} it had cost you ${num(lost)} sales a month. The one thing you had over the copies was that yours was better made.`];
          }
          case 'adverts': {
            const more = x[last].sold - other('adverts')[last].sold;
            return ['bad', ok ? 'Money for nothing' : 'Made it worse', `Each £3,600 of adverts sold about ${num(Math.round(more / 10) * 10)} more hedgehogs, and that’s worth only ${near(more * x[last].left, 100)}. ${reg ? 'Getting rid of the copies did a lot more, and it cost £1,600.' : 'They also told everybody that there was a cheaper one.'}`];
          }
          case 'shops': {
            const sold = x[last].shops, got = near(sold * P.shopLeft, 100);
            if (reg) return ['good', 'A nice extra', `People buying a present don’t want the £4.99 one. By month 6 gift shops were taking ${num(sold)} a month, and that was worth ${got}.`];
            return [ok && !r.saved ? 'good' : 'meh', ok ? 'Half the answer' : 'Not enough', `People buying a present don’t want the £4.99 one. By month ${last} gift shops were taking ${num(sold)} a month, and that was worth ${got}. But everywhere else, the copies were still winning.`];
          }
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, Dunmarsh kept on selling your hedgehog. Then a dozen others joined in, and there was nothing you could do to stop them. The balance went past the limit in month ${r.breach}.`,
      clue: 'So the curveball came: a dozen copies turned up online. Arlo’s strange order was the warning. Somebody who wants to squeeze a lemon doesn’t need the exact measurements. Somebody who wants to make ten thousand of them does.',
      lesson: ['Protect it before you sell it', ['Hedgepip’s most valuable thing isn’t its machines or its stock. It’s an idea. Ideas that belong to somebody are called {{ip|intellectual property}}: a {{registered|registered design}} protects how something looks, a patent protects how it works, and a trade mark protects its name. In Britain it costs less than £100 to register a design, if you do it yourself.', 'Once it’s yours, you can say no. Or you can say yes, and charge for it. The inventor of a famous bagless vacuum cleaner built 5,127 of them before getting it right, and made sure it was patented. When a much bigger rival copied it, the rival ended up paying £4 million.']],
      best: ideal => `Register the design before the 12 months run out, then offer Dunmarsh a licence. Now it has to stop selling its hedgehog or pay you 65p for each one, and paying is cheaper. When a dozen copies turn up online, one form gets nearly all of them taken down. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'the registered design and the licence deal',
      words: ['ip', 'registered', 'licensing', 'competition', 'contribution', 'sunkcost'],
      terms: {
        ip: ['Intellectual property', 'Something you’ve created that the law treats as yours: an invention, a design, a name, a song or a piece of writing. Other people need your permission to use it.'],
        registered: ['Registered design', 'Legal protection for how a product looks, for up to 25 years. You have to apply within 12 months of first showing it to the public.'],
        licensing: ['Licensing', 'Letting another business use your design, name or invention, in return for a fee or a share of each sale. The share is called a royalty.']
      },
      profitTail: lostTail,
      everyone: 'staff, shops and customers'
    };
  })();

  /* ================= Sunday ================= */
  const sun = (() => {
    const at = (has, cb = every) => C.sun10.model({ has, cb }), P = C.sun10.calc;
    const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const should = P.fares + P.school + P.council - P.run, lost = P.agencyMax * P.agency + (P.short - P.agencyMax) * P.gap;
    return {
      day: 'Sunday', dd: 'Sun', num: 76, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
      company: 'Tarnside Buses', name: 'Tarnside', art: 'bus', chart: { lo: -40000, hi: 35000 },
      pills: ['Country buses', '9 buses', '12 drivers', 'Owner retiring'],
      hook: 'A lake, a lot of sheep, and a bus stop in the rain. The 8.15 hasn’t turned up again. What’s going wrong?',
      lede: `Tarnside runs nine buses round a lake: six school runs, the main road, and four village routes that the council pays for. Dougal has owned it for 31 years, is 67, and would like to go fishing. It should make ${gbp(should)} a month. It loses ${gbp(lost - should)}.`,
      feature: { h: 'The missing 8.15', p: 'It takes 18 drivers to run every bus on the timetable. Tarnside has 12. Another three come from an agency 70 miles away, which takes a cut and charges for their hotel. Nobody can fill the last three places. Last Tuesday the 8.15 never came, and eleven children waited an hour in the rain.',
        rows: [['Every bus running', 'Drivers it needs', '18'], ['Now', 'Drivers it has', '12'], ['Each month', 'What being short costs', '−' + gbp(lost)]] },
      numbers: [['Cash in the bank', '£18,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Fares and school runs', '£67,000 a month', '£41,000 from passengers, and £26,000 for the six school runs'], ['The council', 'Pays £20,000 a month', 'To keep four village routes going'], ['Running costs', '£75,700 a month', 'If it had all 18 drivers'], ['Agency drivers', '£8,400 a month extra', 'Three of them, at £2,800 more than its own drivers'], ['Buses that don’t run', '£9,000 a month', 'Lost fares and fines, at £3,000 for each place nobody fills']],
      fcNote: 'Month-end bank balance if nothing changes: it loses £6,100 every month. On this forecast, Tarnside stays inside its limit for six months, but not for much longer.',
      notes: [['The council has sent us a survey. It asks which bus you’d miss the least.', 'Tilda, timetables'], ['That new warehouse by the motorway is after drivers. The advert says £3 an hour more than we get, and it’s on the side of our own number 6.', 'Lorna, driver']],
      rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Tarnside goes into {{administration|administration}}.',
      job: 'Keep Tarnside going for six months, and keep as much of its profit and goodwill as you can. Today you can pick up to three moves.',
      glance: [['Cash now', '£18,000'], ['Overdraft limit', '−£25,000'], ['Drivers', 'Needs 18, has 12'], ['With 18 drivers', 'It would make £11,300 a month'], ['Being short of drivers', 'Costs £17,400 a month'], ['Loss', '£6,100 a month'], ['Village routes', '4, paid for by the council'], ['Dougal', '67, and ready to retire']],
      diag: {
        quiet: ['Too few people live in the villages to fill a bus', 'Empty buses', 'bad', 'Not this', 'They don’t, and that’s why the council pays for those routes. The buses that lose the most money aren’t the quiet ones. They’re the ones that never leave the yard.'],
        council: ['It gets almost a quarter of its money from the council, and that could stop', 'Council money', 'meh', 'Half right', 'It’s a real risk, and worth planning for. But the council still pays on time every month, and Tarnside is losing money anyway.'],
        fuel: ['Its fares haven’t kept up with the price of diesel', 'Dear diesel', 'bad', 'Not this', 'At today’s fares and today’s diesel prices, Tarnside would make £11,300 a month. It just needs somebody to drive every bus.'],
        drivers: ['It’s short of drivers, and filling the gaps costs a fortune', 'Short of drivers', 'good', 'Spot on', 'It needs 18 and has 12. Agency drivers and missing buses cost £17,400 a month between them. Put a driver in every bus, and a loss of £6,100 a month turns into a profit of £11,300.']
      },
      judge: { drivers: 'You named the real problem: it’s short of drivers, and filling the gaps costs a fortune.', council: 'Half right. It’s a risk, but it isn’t why Tarnside is losing money today.', quiet: 'The real problem was the missing drivers, not the quiet villages.', fuel: 'The real problem was the missing drivers, not the price of diesel.' },
      moves: {
        fares: { t: 'Put fares up by 10%', short: 'Dearer fares', d: 'Passengers pay £41,000 a month between them. About seven in every hundred will stop getting the bus.', w: 'Now', term: ['ped', 'What’s price elasticity?'], who: 'passengers' },
        villages: { t: 'Stop the village buses', short: 'Stop village buses', d: 'Pay £15,000 to end the council’s contract early. You’d lose £23,000 a month from the council and passengers, and save £16,500. It frees four drivers.', w: 'From month 2', who: 'four villages with no bus' },
        train: { t: 'Train three new drivers', short: 'Train three', d: 'Local people who’ve never driven a bus. £2,200 each for lessons and tests, and £1,100 a month each in part-time pay while they learn.', w: 'Driving by month 3' },
        runs: { t: 'Bid for two more school runs', short: 'More school runs', d: 'They bring in £8,400 a month between them, and cost £6,400 to run. You’d need two more drivers.', w: 'From month 2' },
        electric: { t: 'Buy two electric buses', short: 'Electric buses', d: 'A deposit of £24,000 in each of months 1 and 2. They’d save £2,600 a month on diesel and repairs.', w: 'From month 3' },
        pay: { t: 'Pay drivers £2 an hour more', short: 'Higher pay', d: '£5,200 a month. It should bring in a new driver or two, and make it harder for the others to leave.', w: 'Now' },
        book: { t: 'Swap village buses for minibuses', short: 'Bookable minibuses', d: 'People book a seat by phone or on an app, and a minibus fetches them. £7,500 to set up. It needs two fewer drivers than big buses that run half empty.', w: 'From month 2' },
        spare: { t: 'Sell the two spare buses', short: 'Sell spare buses', d: '£26,000 now. But when a bus breaks down, there’ll be nothing to send instead. That costs about £1,700 a month.', w: 'Now' },
        trust: { t: 'Sell the firm to its staff', short: 'Staff ownership', d: 'A trust buys Tarnside for everybody who works there. £5,500 for lawyers now, then £1,500 a month to Dougal for the shares.', w: 'From month 2', term: ['eot', 'What’s employee ownership?'] },
        tours: { t: 'Run lake tours at weekends', short: 'Lake tours', d: 'Use the spare buses to show visitors the lake. £1,900 a month for fuel, a guide and overtime.', w: 'From month 1' }
      },
      clash: { 'book|villages': 'there’d be no village routes left for the minibuses', 'spare|tours': 'the tours need the spare buses' },
      cb: [{
        text: 'The council is short of money again. It’s cutting what it pays for big buses on quiet routes.', status: 'Month 3: council cuts', past: 'In month 3 the council cut what it pays for big buses on quiet routes.',
        line(h, past) {
          if (h('villages')) return past ? 'You’d already handed those routes back, so there was nothing left to cut.' : 'You’ve already handed those routes back, so there’s nothing left to cut.';
          if (h('book')) return past ? 'Your minibuses cost less and carried more people. So the council took £2,500 a month from Tarnside, instead of £6,000.' : 'Your minibuses cost less and carry more people. So the council takes £2,500 a month from Tarnside, instead of £6,000.';
          return past ? 'That was £6,000 a month less for Tarnside.' : 'That’s £6,000 a month less for Tarnside.';
        }
      }, {
        text: 'The new warehouse by the motorway has opened. It pays drivers £3 an hour more than Tarnside did, and there are no schoolchildren.', status: 'Month 4: the warehouse', past: 'In month 4 the new warehouse opened, paying drivers £3 an hour more than Tarnside did.',
        line(h, past) {
          if (h('trust')) return past ? 'Your drivers all had a look round. But they owned a bus company now, and nobody left.' : 'Your drivers all have a look round. But they own a bus company now, and nobody leaves.';
          if (h('pay')) return past ? 'After your pay rise it was only £1 more, so just one driver left.' : 'After your pay rise it’s only £1 more, so just one driver leaves.';
          return past ? 'Three of your drivers left on the same day.' : 'Three of your drivers leave on the same day.';
        }
      }],
      marks({ seen, has }) {
        const out = [];
        if (seen >= 1) out.push({ at: 3, label: has('villages') ? 'Nothing to cut' : 'Council cuts' });
        if (seen >= 2) out.push({ at: 4, label: has('trust') ? 'Nobody leaves' : has('pay') ? 'One driver leaves' : 'Three drivers leave' });
        return out;
      },
      verdict(id, r, has) {
        const ok = r.survived, last = ok ? 6 : r.breach, x = at(has), now = x[last], other = y => at(z => z !== y && has(z));
        const trust = has('trust'), book = has('book'), pay = has('pay'), all = has('train') && book && trust;
        /* how much a move was saving on agency drivers and missing buses, in the last month Tarnside was still going */
        const helped = y => near(other(y)[last].lost - now.lost, 100);
        const still = now.short ? `Tarnside was still ${words[now.short]} short` : '';
        /* how things stood at the end, once the warehouse had taken its share */
        const end = !now.short ? 'By then there was a driver for every bus.' : last > 3 && !trust ? `But ${pay ? 'one driver' : 'three drivers'} left for the warehouse, and by month ${last} Tarnside was ${words[now.short]} short.` : `But ${still}.`;
        const spent = `But your other moves had already used up the cash, and it ran out in month ${last}.`;
        switch (id) {
          case 'train': {
            if (last < 3) return ['good', 'Right idea', `They’d have been driving by month 3. ${spent}`];
            if (all) return ['good', 'Fixed it', `All three passed, and by month 3 they were driving. With the minibuses, and with nobody leaving, Tarnside had a driver for every bus for the first time in years. Being short used to cost ${gbp(lost)} a month. Now it cost nothing.`];
            return ['good', ok ? 'The key move' : 'Right idea', `All three passed, and by month 3 they were driving. That saved ${helped('train')} a month on agency drivers and missing buses. ${end}`];
          }
          case 'book': {
            if (last < 2) return ['good', 'Right idea', `The first minibus was due in month 2. ${spent}`];
            const base = `Big buses that ran half empty became small ones that ran full. That freed two drivers${last < 3 ? '' : ', and when the council made its cuts, it took £2,500 a month instead of £6,000'}.`;
            if (all) return ['good', 'Smart extra', `${base} People at the top of the valley got picked up at their own gate.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', `${base} ${last < 3 ? spent : end}`];
          }
          case 'trust': {
            if (last < 4) return ['good', 'Right idea', `It gives people a very good reason to stay. ${spent}`];
            const base = 'When the warehouse opened, your drivers had a look round, and nobody left. It’s hard to walk out on a firm that’s partly yours. One old driver even came back.';
            if (all) return ['good', 'Smart extra', `${base} Dougal gets paid out of what Tarnside makes, and goes fishing on Thursdays.`];
            return ['good', ok ? 'Half the answer' : 'Right idea', `${base} ${still ? `But ${still}, and somebody still had to fill those places.` : end}`];
          }
          case 'pay': {
            if (last < 3) return ['meh', 'Not enough', `One new driver joined. ${spent}`];
            const joined = P.payJoin[last] === 1 ? 'One new driver' : 'Two new drivers', gap = other('pay')[last].lost - now.lost;
            if (trust) return ['meh', ok ? 'Didn’t need it' : 'Not enough', `${joined} joined, but nobody was going to leave anyway. By month ${last} it was saving ${helped('pay')} a month on agency drivers and missing buses, and the pay rise cost £5,200.`];
            if (last < 4) return ['meh', 'Not enough', `${joined} joined. ${gap > 0 ? `That saved ${helped('pay')} a month on agency drivers and missing buses, and the pay rise cost £5,200.` : 'But you’d already found a driver for every bus, so it cost £5,200 a month and saved nothing.'}`];
            return [ok && !r.saved ? 'good' : 'meh', ok ? 'Kept most of them' : 'Not enough', `${joined} joined, and when the warehouse opened, only one left instead of three. By month ${last} that was saving ${helped('pay')} a month on agency drivers and missing buses, for £5,200 of pay. ${ok && !r.saved ? 'But a warehouse can always offer another pound.' : 'It was worth doing, but it couldn’t fix everything on its own.'}`];
          }
          case 'fares': return ['meh', ok ? 'A small extra' : 'Not enough', 'Seven passengers in every hundred stopped coming, and the rest paid more. After all that, it added less than £1,000 a month. People will pay a bit more for a bus. They won’t pay for one that doesn’t come.'];
          case 'villages': {
            if (last < 2) return ['bad', 'Made it worse', 'The £15,000 went out before a single driver was free to help. The money ran out in month 1.'];
            return ['meh', ok ? 'It worked, at a price' : 'Not enough', `It freed four drivers, and by month ${last} that was saving ${helped('villages')} a month on agency drivers and missing buses. But it cost £15,000 to get out of the contract, and four villages lost their only way to get to school, the shops and the doctor.`];
          }
          case 'runs': {
            if (last < 2) return ['bad', 'Made it worse', 'The new runs hadn’t even started when the money ran out.'];
            const more = near(now.lost - other('runs')[last].lost, 100);
            return ['bad', ok ? 'More work, no drivers' : 'Made it worse', `It looked like an easy £2,000 a month. But you were already short, and now you needed two more drivers. By month ${last} that was costing ${more} a month in agency drivers and missing buses.`];
          }
          case 'electric': return ok ? ['meh', 'Too dear for now', 'They’re clean, quiet and cheap to run. But £48,000 of deposits to save £2,600 a month takes a year and a half to earn back. And they can’t drive themselves.']
            : ['bad', 'Too dear, too soon', `They’re clean, quiet and cheap to run. But they cost £48,000 before the first one arrived, and the money ran out in month ${last}. And they can’t drive themselves.`];
          case 'spare': return ['meh', ok ? 'Quick cash, slow cost' : 'Not enough', `£26,000 made the bank balance look a lot healthier. But every time a bus broke down, there was nothing to send instead, and that cost £1,700 a month. You can only sell a bus once${still ? ', and it didn’t find you a single driver' : ''}.`];
          case 'tours': return ['meh', ok ? 'A small extra' : 'Not enough', last < 3 ? 'Visitors liked it. But the money ran out before the tours had made any.' : `Visitors loved it, and the sheep didn’t mind. But after fuel, a guide and overtime, it made only ${gbp(P.tours[last] - P.toursCost)} a month by month ${last}.`];
        }
        return ['meh', '', ''];
      },
      noMoves: r => `With no moves, there were still six places that nobody was there to fill. The council cut its money, three drivers left on the same day, and the balance went past the limit in month ${r.breach}.`,
      clue: 'So two curveballs came. First the council cut what it pays for quiet routes, and its survey was the warning. Nobody asks which bus you’d miss the least unless they’re about to cut one. Then the warehouse opened. Its advert for drivers had been going round the lake for weeks, on the side of your own bus.',
      lesson: ['Grow your own drivers, and give them a reason to stay', ['When everybody needs the same skilled people, paying a bit more only moves them around. Training makes new ones. It’s slower and it costs money first, so firms put it off, and then pay an agency much more. Thinking ahead about who you’ll need is called {{workforce|workforce planning}}.', 'Keeping people matters just as much. A rival can always beat your pay. It’s much harder to beat owning part of the firm. Several British bus and coach companies have been sold to their own staff through {{eot|employee ownership}}, and it answers a question that has finished off plenty of family firms: who takes over when the owner retires?']],
      best: ideal => `Train three local drivers, swap the big village buses for minibuses that people can book, and sell the firm to its staff. By month 3 there’s a driver for every bus. The council cuts less, and when the warehouse opens, nobody leaves. The balance never goes below ${gbp(ideal.lowOwn)}.`,
      bestName: 'training, the minibuses and staff ownership',
      words: ['workforce', 'eot', 'turnover', 'productivity', 'ped', 'external'],
      terms: {
        workforce: ['Workforce planning', 'Working out how many people a business will need, and with which skills, and then finding or training them before the gaps appear.'],
        eot: ['Employee ownership', 'When a trust buys a business on behalf of everybody who works there. The old owner is usually paid over several years, out of the profits.'],
        ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.7, a 10% rise in fares loses 7% of passengers, so revenue goes up, but only by about 2%.']
      },
      profitTail: lostTail,
      everyone: 'drivers, passengers and the council'
    };
  })();

  return { terms, days: { mon10: mon, tue10: tue, wed10: wed, thu10: thu, fri10: fri, sat10: sat, sun10: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS10;
