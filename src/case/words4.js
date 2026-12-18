/* Turnaround: the words for the fourth week of Daily Cases. Every company and person here is made up.
   Same shape as words3.js. {{id|text}} marks a glossary word: the screens turn it into a button that opens its definition.
   Text here is written by us and treated as trusted HTML. */
const WORDS4 = (f, CASES) => {
  const { gbp } = f;
  const at = r => `${gbp(r.own[r.roomM])} in month ${r.roomM}`;

  /* glossary words any day this week can use (earlier weeks' shared words work here too) */
  const terms = {
    productivity: ['Productivity', 'How much a business makes for each worker or hour. Machines and better methods raise it, so the same wages produce more.'],
    workingcapital: ['Working capital', 'The money a business needs to run day to day: paying for stock and wages before customers pay it. Too little, and a profitable business can still run out of cash.'],
    lifecycle: ['Product life cycle', 'The stages a product goes through: launch, growth, maturity and decline. Sales rise, level off and eventually fall, unless the product is renewed.'],
    franchise: ['Franchise', 'A deal where a business, the franchisor, lets others run outlets under its name and methods. The franchisees pay fees and a share of their sales.']
  };

  /* ================= Monday ================= */
  const mon = {
    day: 'Monday', dd: 'Mon', num: 28, level: 'Gentle', pips: 1, wk: '', mins: 5,
    company: 'Piper & Pine Pens', name: 'Piper & Pine', art: 'pens', chart: { lo: -40000, hi: 60000 },
    pills: ['Pen maker', '14 staff', 'Trading 31 years', 'Sales falling'],
    hook: 'Its best-known pen sold well for 31 years. Now sales fall every month. Can it be saved, or replaced?',
    lede: 'Piper & Pine makes ballpoint pens in a small factory. The Piper Classic is in schools, offices and shops across the country, but fewer people write by hand each year.',
    feature: { h: 'The fading pen', p: 'Ballpoints make four-fifths of Piper & Pine’s sales, and sales fall faster every month. Cheap imports and tablets take a bite each time. The pen hasn’t changed in 20 years.',
      rows: [['Each month', 'Pen sales, less wages and bills', '+£1,000', 'in'], ['Month 2', 'Ballpoint sales fall by £2,000 a month', '−£2,000'], ['Month 6', 'By now they’re down £10,000 a month', '−£10,000']] },
    numbers: [['Cash in the bank', '£8,000'], ['{{overdraft|Overdraft}} limit', '£15,000'], ['The Piper Classic', 'On sale for 31 years', 'Four-fifths of sales'], ['Ballpoint sales', 'Falling, a little more each month', 'Down £2,000 a month more each time'], ['Brightmart', 'Buys 40% of the pens', 'A supermarket chain'], ['Cheaper pens', 'Cheap imports', 'Half the price of a Piper Classic']],
    fcNote: 'Month-end bank balance if the Piper Classic keeps fading at this rate. On this forecast, Piper & Pine goes past its limit in month 6.',
    notes: [['Brightmart’s buyer asked me last week what else we have. I said nothing. She went quiet.', 'Jo, who sells to the shops'], ['Schools and offices still buy our pens by the box. We’ve never gone after them properly.', 'Bram, in the factory']],
    rule: 'If the balance ends any month below −£15,000, the bank pulls the overdraft and Piper & Pine goes into {{administration|administration}}.',
    job: 'Keep Piper & Pine going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£8,000'], ['Overdraft limit', '−£15,000'], ['Pen sales, less wages and bills', '+£1,000 a month'], ['Ballpoint sales', 'Down £2,000 a month more each month'], ['Brightmart', '40% of sales'], ['Schools and offices', 'Never properly sold to']],
    diag: {
      lifecycle: ['Its main pen is past its peak and fading', 'Product life cycle', 'good', 'Spot on', 'The Piper Classic is in decline: sales fall every month, and nothing has been done to renew it. Left alone, it will keep fading.'],
      rivals: ['Cheap imported pens are undercutting it', 'Competition', 'meh', 'Half right', 'Cheap imports do take some sales. But they’re one cause of a fading product: even without them, fewer people write by hand each year.'],
      staff: ['Its pen makers aren’t making enough pens', 'Low output', 'bad', 'Not this', 'The factory makes plenty of pens. There’s no shortage of pens: there are fewer people buying them.'],
      quality: ['Its pens are worse than they used to be', 'Poor quality', 'bad', 'Not this', 'Customers say the Piper Classic still writes well. Quality hasn’t slipped: the market has moved on.']
    },
    judge: { lifecycle: 'You named the real problem: a product in decline.', rivals: 'Half right. Cheap rivals hurt, but the real problem was a product in decline.', staff: 'The real problem was a product in decline, not output.', quality: 'The real problem was a product in decline, not quality.' },
    moves: {
      refresh: { t: 'Relaunch the pen in new colours, with refills', short: 'Relaunch the pen', d: '£6,000 for design and moulds now. A refillable pen in new colours should add about £6,500 a month from month 3.', w: 'From month 3', term: ['extension', 'What’s an extension strategy?'] },
      bulk: { t: 'Sell by the box to schools and offices', short: 'Schools and offices', d: '£2,000 of free samples now. Bulk orders should add about £3,500 a month from month 3.', w: 'From month 3', term: ['lifecycle', 'What’s a product life cycle?'] },
      abroad: { t: 'Exhibit at a trade fair abroad', short: 'Trade fair abroad', d: '£8,000 for a stand and travel now. Overseas orders could add £3,000 a month from month 4.', w: 'From month 4' },
      cutprice: { t: 'Cut the price of every pen', short: 'Cut prices', d: 'Lower prices to fight the imports. Piper & Pine takes £2,500 a month less than before, and most buyers were already buying.', w: 'Now' },
      ads: { t: 'Advertise the Piper Classic', short: 'Advertising', d: '£4,000 now. Reminding people about a pen they know brings in about £1,000 a month from month 2.', w: 'Now' },
      drop: { t: 'Close the ballpoint line', short: 'Drop the ballpoint', d: '£3,000 of closing costs now. Five people lose their jobs, and the pens that still sell are gone too: £1,500 a month worse off.', w: 'Now', who: 'your pen makers' },
      cheaper: { t: 'Switch to cheaper plastic', short: 'Cheaper plastic', d: 'Saves £1,500 a month from month 2. Customers notice flimsier pens by month 4, and sales slip by £2,500 a month.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'cheaper|refresh': 'a cheaper pen would undo a relaunch built on being better' },
    cb: [{
      text: 'Brightmart has dropped Piper & Pine from its shelves. Sales to the chain, £4,000 a month, are gone.', status: 'Month 3: Brightmart drops the pen', past: 'Brightmart dropped Piper & Pine in month 3.',
      line(h, past) {
        if (h('bulk')) return past ? 'But schools and offices were already ordering, so the loss was only about £1,500 a month.' : 'But schools and offices are already ordering, so the loss is only about £1,500 a month.';
        return past ? 'It cost £4,000 a month, with no other customers ready to replace it.' : 'It costs £4,000 a month, with no other customers ready to replace it.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Brightmart drops the pen' }];
      return has('refresh') || has('bulk') ? [{ at: 3, label: 'New sales begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'refresh':
          if (has('bulk')) return ['good', 'Fixed it', 'The relaunch gave an old pen a second life: new colours and refills added £6,500 a month from month 3. A life cycle can be extended, not just endured.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The relaunch added £6,500 a month from month 3, and gave the old pen a second life.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'bulk':
          if (has('refresh')) return ['good', 'Fixed it', 'Schools and offices bought by the box, £3,500 a month from month 3. And when Brightmart dropped the pen, they were customers it still had.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Schools and offices bought by the box, £3,500 a month, and kept buying when Brightmart dropped the pen. But the pen itself was still fading.'];
        case 'abroad': return ['meh', ok ? 'Slow money' : 'Not enough', 'The trade fair cost £8,000 in month 1 and brought £3,000 a month from month 4. A new market for a pen that’s fading at home helps, but it’s slow and costly.'];
        case 'cutprice': return ['bad', 'Made it worse', 'Most buyers were already buying the pen, so a lower price just gave away £2,500 a month. A price cut can’t renew a product people are leaving.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'Adverts for the Piper Classic cost £4,000 and brought in only £1,000 a month. People knew the pen: they just weren’t buying as many.'];
        case 'drop': return ['bad', 'Made it worse', 'Closing the ballpoint line cost £3,000, put five people out of work, and lost the pens that still sold. It gave up on the product rather than renewing it.'];
        case 'cheaper': return ['bad', ok ? 'False saving' : 'Made it worse', 'Cheaper plastic saved £1,500 a month, but customers noticed the flimsier pens by month 4 and sales slipped by £2,500. Saving money on a fading product sped up the fade.'];
        case 'loan':
          if (has('refresh') || has('bulk')) return ['meh', 'Not needed', 'With new sales coming in, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Piper & Pine through, but the pen was still fading.'] : ['bad', 'Too slow', `The loan landed in month 3, but sales kept falling, and Piper & Pine went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the Piper Classic kept fading and the balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Jo had sensed it. Brightmart dropped the pen in month 3, taking £4,000 a month with it. Plans that had found other customers, like schools and offices, took a much smaller hit.',
    lesson: ['Renew a fading product before it’s gone', ['Every product has a {{lifecycle|life cycle}}: launch, growth, maturity, decline. The Piper Classic was in decline, and Piper & Pine had done nothing for 20 years. An {{extension|extension strategy}}, new colours and refills, gave it a second life.', 'Finding new customers, like schools and offices, spread the risk, and softened the blow when a big chain walked away. Price cuts, cheaper plastic and closing the line all gave up on the pen.']],
    best: ideal => `Relaunch the pen in new colours with refills, and sell by the box to schools and offices. Together they add £10,000 a month from month 3, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'the relaunch and selling to schools and offices',
    words: ['lifecycle', 'extension', 'loan'],
    terms: {
      extension: ['Extension strategy', 'A way to give a product a longer life when its sales begin to fall: new designs, new uses, new markets or new customers.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'pen makers, customers and suppliers'
  };

  /* ================= Tuesday ================= */
  const tue = {
    day: 'Tuesday', dd: 'Tue', num: 29, level: 'Steady', pips: 2, wk: '', mins: 5,
    company: 'Wobbleberry Yoghurt', name: 'Wobbleberry', art: 'yoghurt', chart: { lo: -40000, hi: 40000 },
    pills: ['Children’s yoghurt', '11 staff', 'Trading 3 years', 'In 400 corner shops'],
    hook: 'Children love its cartoon adverts. But who actually pays for the yoghurt, and where do they shop?',
    lede: 'Wobbleberry makes fruit yoghurt in colourful pots for children. It sells in 400 corner shops, and spends a lot on cartoon adverts on children’s channels.',
    feature: { h: 'The wrong audience?', p: 'Wobbleberry spends £3,000 a month on cartoon adverts that children love. But it’s parents who put the pots in the basket, and most parents buy their shopping in supermarkets and online, where Wobbleberry isn’t sold.',
      rows: [['Each month', 'Yoghurt sales, less ingredients, wages and bills', '−£2,000'], ['Each month', 'Cartoon adverts for children', '−£3,000'], ['Each month', 'Balance, before anything else', '−£5,000']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Shops', '400 corner shops', 'No supermarkets'], ['Adverts', '£3,000 a month', 'Cartoons on children’s channels'], ['Who chooses', 'Parents, in seven buys in ten', 'A survey from the trade body'], ['Where parents buy', 'Mostly supermarkets', 'And online']],
    fcNote: 'Month-end bank balance if Wobbleberry carries on as it is. On this forecast, Wobbleberry goes past its limit in month 6.',
    notes: [['Our cartoon is a hit with children. But no parent has ever asked me for Wobbleberry by name.', 'Tess, who answers customer emails'], ['A big rival, Yumbo, is bringing out yoghurt pouches. They’ve got cartoons too.', 'Rav, who visits the shops']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Wobbleberry goes into {{administration|administration}}.',
    job: 'Keep Wobbleberry going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£20,000'], ['Yoghurt sales, less costs', '−£2,000 a month'], ['Cartoon adverts', '£3,000 a month'], ['Sold in', '400 corner shops'], ['Who chooses', 'Parents, 7 buys in 10'], ['Rival', 'Yumbo, with pouches']],
    diag: {
      target: ['It advertises to children, but parents choose', 'Target market', 'good', 'Spot on', 'Wobbleberry’s adverts reach children, but parents decide what goes in the basket, and parents shop where Wobbleberry isn’t sold. The marketing mix is aimed at the wrong people.'],
      price: ['Its pots cost too much for what’s inside', 'Pricing', 'bad', 'Not this', 'A pot costs about the same as its rivals’, and the few parents who buy it don’t complain. Price isn’t what’s stopping sales.'],
      product: ['The yoghurt doesn’t taste good enough', 'Poor product', 'bad', 'Not this', 'The children who try it love it. The product isn’t the trouble: reaching the people who buy it is.'],
      rivals: ['Rival yoghurts spend more on advertising', 'Competition', 'meh', 'Half right', 'Bigger brands do outspend Wobbleberry. But more of the wrong adverts wouldn’t help: spending is aimed at children rather than parents.']
    },
    judge: { target: 'You named the real problem: it’s aimed at the wrong people.', rivals: 'Half right. Rivals spend more, but the real problem was aiming at the wrong audience.', price: 'The real problem was the wrong audience, not the price.', product: 'The real problem was the wrong audience, not the yoghurt.' },
    moves: {
      research: { t: 'Survey parents about what they want', short: 'Market research', d: '£3,000 now for a survey. It should find a few quick fixes worth £1,500 a month from month 3.', w: 'From month 3', term: ['marketresearch', 'What’s market research?'] },
      supermarket: { t: 'Get Wobbleberry into two supermarket chains', short: 'Supermarkets', d: '£6,000 in listing fees now. Supermarket sales should add about £5,000 a month from month 3.', w: 'From month 3', term: ['marketingmix', 'What’s the marketing mix?'] },
      redirect: { t: 'Aim the adverts at parents', short: 'Advert for parents', d: 'Stop the cartoons: £3,000 a month saved. A £1,500 advert for parents, “no added sugar”, adds about £2,500 a month from month 2.', w: 'From month 2', term: ['targetmarket', 'What’s a target market?'] },
      cutprice: { t: 'Cut the price of every pot', short: 'Cut prices', d: 'Lower prices to win shoppers. Wobbleberry takes £2,000 a month less, and parents weren’t seeing the pots anyway.', w: 'Now' },
      multipack: { t: 'Launch a family multipack', short: 'Family multipack', d: '£2,000 for new packaging now. Larger packs sell well to parents: about £1,200 a month from month 2.', w: 'From month 2' },
      sponsor: { t: 'Sponsor a children’s football team', short: 'Sponsor a team', d: '£5,000 for the shirts and banners. About £500 a month of extra sales from month 2.', w: 'Now' },
      tv: { t: 'Buy a prime-time TV advert', short: 'TV advert', d: '£12,000 now for one big advert. It could add £3,000 a month from month 2.', w: 'Now' },
      newflavour: { t: 'Launch a new flavour', short: 'New flavour', d: '£6,000 to develop it now. It adds about £2,000 a month from month 3.', w: 'From month 3' }
    },
    clash: { 'redirect|sponsor': 'sponsoring a children’s team is aimed at the children, not the parents', 'sponsor|tv': 'you only need one big advertising spend' },
    cb: [{
      text: 'Yumbo has launched cartoon yoghurt pouches. Wobbleberry’s sales to children fall by £2,500 a month.', status: 'Month 3: Yumbo’s pouches', past: 'Yumbo launched cartoon pouches in month 3.',
      line(h, past) {
        if (h('redirect')) return past ? 'It cost only about £500 a month: Wobbleberry’s adverts were now aimed at parents, who didn’t care about Yumbo’s cartoons.' : 'It costs only about £500 a month: Wobbleberry’s adverts are now aimed at parents, who don’t care about Yumbo’s cartoons.';
        return past ? 'It cost £2,500 a month, because children’s attention was exactly what Wobbleberry was fighting over.' : 'It costs £2,500 a month, because children’s attention is exactly what Wobbleberry is fighting over.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Yumbo’s pouches' }];
      return has('supermarket') || has('redirect') ? [{ at: 3, label: 'Sales begin' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'redirect':
          if (has('supermarket')) return ['good', 'Fixed it', 'The adverts now reached parents, the people who decide, and stopped the £3,000 a month of cartoons. When Yumbo launched, parents didn’t care.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Aiming at parents stopped the £3,000 a month of cartoons and added £2,500 a month of new sales.${r.parts.cash < 30 ? ` On its own, though, the balance still sank to ${at(r)}.` : ''}`];
        case 'supermarket':
          if (has('redirect')) return ['good', 'Fixed it', 'Supermarkets put Wobbleberry where parents shop. £6,000 of listing fees paid back in £5,000 a month from month 3.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Supermarkets put Wobbleberry where parents shop: about £5,000 a month from month 3. But the cartoon adverts were still aimed at the wrong people.'];
        case 'research': return ['meh', ok ? 'Slow money' : 'Not enough', 'The survey told Wobbleberry what the cartoons hadn’t: parents chose. But £3,000 in month 1, for £1,500 a month from month 3, was slow, and it didn’t act on what it found.'];
        case 'cutprice': return ['bad', 'Made it worse', 'A lower price gave away £2,000 a month to shoppers who were already buying, and didn’t reach any new parents.'];
        case 'multipack': return ['meh', ok ? 'A small gain' : 'Not enough', 'Family multipacks suit parents, and added £1,200 a month. But with no supermarkets, few parents saw them.'];
        case 'sponsor': return ['bad', 'Wrong people', 'The football team gave a few more sales, £500 a month, for £5,000. It was another way of reaching children.'];
        case 'tv': return ['bad', ok ? 'Expensive' : 'Made it worse', 'A £12,000 TV advert gave £3,000 a month, but parents still couldn’t find Wobbleberry in the shops they use.'];
        case 'newflavour': return ['meh', ok ? 'Slow money' : 'Not enough', 'A new flavour cost £6,000 now and added £2,000 a month from month 3. Nobody had complained about the flavours: they just couldn’t find the yoghurt.'];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the cartoons kept costing £3,000 a month for sales that didn’t come. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Rav was right and Yumbo launched cartoon pouches. Wobbleberry’s children’s sales fell by £2,500 a month, unless its adverts had already moved to parents, who weren’t watching the cartoons.',
    lesson: ['Reach the people who decide', ['Wobbleberry’s {{marketingmix|marketing mix}} was aimed at children, but its {{targetmarket|target market}} was parents. Cartoon adverts and corner shops reached the wrong people in the wrong places, so the product had no chance.', 'Aiming the adverts at parents, and putting the yoghurt in supermarkets, matched the promotion and the place to the people who pay. Cheaper prices, a TV advert and a new flavour tried to fix everything but that.']],
    best: ideal => `Aim the adverts at parents and get Wobbleberry into two supermarket chains. The new adverts save £3,000 a month and add £2,500, supermarkets add £5,000, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'adverts aimed at parents and supermarkets',
    words: ['marketingmix', 'targetmarket', 'marketresearch'],
    terms: {
      marketingmix: ['Marketing mix', 'The choices a business makes about its product, price, promotion (advertising) and place (where it’s sold). They work best when they all aim at the same customer.'],
      targetmarket: ['Target market', 'The group of customers a business aims at. Wobbleberry’s buyers are parents, even though the product is for children.'],
      marketresearch: ['Market research', 'Finding out what customers want and where they buy, through surveys, interviews or sales data. It’s only worth the cost if the business acts on what it finds.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'parents, children and staff'
  };

  /* ================= Wednesday ================= */
  const wed = {
    day: 'Wednesday', dd: 'Wed', num: 30, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Cobbleway Footwear', name: 'Cobbleway', art: 'boot', chart: { lo: -50000, hi: 40000 },
    pills: ['Boot maker', '35 staff', 'Trading 18 years', '8% sent back'],
    hook: 'One pair in every twelve comes back with a split sole or a leaking seam. Where should the fix start?',
    lede: 'Cobbleway makes hard-wearing walking boots in a small factory. Hikers love the style, but too many pairs fail, and every failure costs a refund.',
    feature: { h: 'The boots that come back', p: 'About 8% of Cobbleway’s boots are sent back for splitting soles or leaking seams. Each return costs a refund and a replacement, and the cost grows every month as last winter’s sales come back under the guarantee.',
      rows: [['Each month', 'Boot sales, less leather, wages and bills', '+£1,000', 'in'], ['Month 1', 'Refunds and replacements', '−£2,000'], ['Month 6', 'Refunds and replacements, by now', '−£7,000']] },
    numbers: [['Cash in the bank', '£6,000'], ['{{overdraft|Overdraft}} limit', '£20,000'], ['Boots sent back', '8% of pairs', 'Splitting soles and leaking seams'], ['Cost of returns', '£2,000 a month, rising', 'Up to £7,000 by month 6'], ['Checks', 'None before dispatch', 'Staff trust the machines'], ['Glue and leather', 'Cheapest on offer', 'The same supplier for 18 years']],
    fcNote: 'Month-end bank balance if the faults carry on. On this forecast, Cobbleway stays inside its limit, but only just, and it falls every month.',
    notes: [['The sole glue has been drying too fast since we changed the tin size last year. Half my team doesn’t know what to look for.', 'Noor, who runs the sole room'], ['A review site called FootFirst has been sniffing around. A hiker emailed them.', 'Kit, marketing']],
    rule: 'If the balance ends any month below −£20,000, the bank pulls the overdraft and Cobbleway goes into {{administration|administration}}.',
    job: 'Keep Cobbleway going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£6,000'], ['Overdraft limit', '−£20,000'], ['Boot sales, less costs', '+£1,000 a month'], ['Returns', '£2,000 a month, up to £7,000'], ['Faulty boots', '8% of pairs'], ['Checks before dispatch', 'None']],
    diag: {
      quality: ['Too many boots are faulty when they leave', 'Quality', 'good', 'Spot on', 'Eight in every hundred pairs fail, and nothing is done to stop them being made wrongly. Every return costs a refund and a replacement.'],
      demand: ['Hikers don’t want hard-wearing boots now', 'Falling demand', 'bad', 'Not this', 'Sales are steady, and hikers love the style. What they don’t love is a sole that splits.'],
      price: ['Its boots are priced too low to make money', 'Pricing', 'bad', 'Not this', 'Prices are in line with rivals’, and customers don’t complain about the price. They complain about the faults.'],
      costs: ['Leather, wages and refunds cost it far too much', 'High costs', 'meh', 'Half right', 'Costs are heavy, and the refunds are a big part of them. But refunds are a result of the faults, not the cause.']
    },
    judge: { quality: 'You named the real problem: faulty boots.', costs: 'Half right. Costs are high, but the real problem was faulty boots.', demand: 'The real problem was faulty boots, not demand.', price: 'The real problem was faulty boots, not the price.' },
    moves: {
      inspect: { t: 'Check every pair before it leaves', short: 'Inspect every pair', d: 'Two inspectors, £2,500 a month, catch about the same amount in faulty boots from month 2. It treats faults after they’re made.', w: 'From month 2', term: ['qc', 'What’s quality control?'] },
      qa: { t: 'Train every machinist to check their own work', short: 'Quality at source', d: '£4,000 for training now. Fewer faults are made in the first place: about £5,500 a month less in returns from month 3.', w: 'From month 3', term: ['qa', 'What’s quality assurance?'] },
      supplier: { t: 'Switch to better leather and glue', short: 'Better materials', d: 'Materials cost £1,500 a month more. Soles and seams last longer: about £5,500 a month less in returns from month 3.', w: 'From month 3' },
      warranty: { t: 'Stop refunds: repair boots only', short: 'No more refunds', d: 'Save £2,000 a month by only repairing returns. Customers who wanted their money back will feel cheated.', w: 'Now', who: 'your customers' },
      ads: { t: 'Advertise the boots to hikers', short: 'Advertising', d: '£4,000 now. About £1,000 a month of extra sales from month 2.', w: 'Now' },
      range: { t: 'Launch a new range of trainers', short: 'New range', d: '£7,000 for design and samples. The new range adds about £2,000 a month from month 3.', w: 'From month 3' },
      abroad: { t: 'Make the boots in a cheaper factory abroad', short: 'Cheaper factory', d: 'Saves £3,000 a month from month 2. Faulty pairs rise: returns cost £3,500 a month more from month 3.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£20,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £700 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'inspect|qa': 'inspectors would check work that the machinists are already checking', 'warranty|qa': 'quality at the source only works if faults are admitted, not hidden' },
    cb: [{
      text: 'FootFirst, a hiking review site, has given Cobbleway two stars. Sales fall by £3,000 a month.', status: 'Month 3: a two-star review', past: 'FootFirst gave Cobbleway two stars in month 3.',
      line(h, past) {
        if (h('qa') || h('supplier')) return past ? 'Because the faults were already being fixed, the damage was only about £1,500 a month.' : 'Because the faults are already being fixed, the damage is only about £1,500 a month.';
        return past ? 'It cost £3,000 a month, as hikers read it and chose another boot.' : 'It costs £3,000 a month, as hikers read it and choose another boot.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'FootFirst’s review' }];
      return has('qa') || has('supplier') ? [{ at: 3, label: 'Fewer faults' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'qa':
          if (has('supplier')) return ['good', 'Fixed it', 'Training the machinists meant fewer faults were made at all, £5,500 a month less in returns from month 3. Noor’s team learned what to look for in the glue.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Training the machinists meant fewer faults were made at all, £5,500 a month less in returns from month 3.${r.parts.cash < 30 ? ` On its own, though, the balance still sank to ${at(r)}.` : ''}`];
        case 'supplier':
          if (has('qa')) return ['good', 'Fixed it', 'Better leather and glue cost £1,500 a month, but soles and seams stopped failing: £5,500 a month less in returns from month 3.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Better materials cost £1,500 a month and cut returns by £5,500 a month. But the machinists still didn’t know what to look for.'];
        case 'inspect': return ['meh', ok ? 'A cost, not a cure' : 'Not enough', 'Inspectors cost £2,500 a month and caught about the same in faulty boots. It found faults after they were made: the fix didn’t get any cheaper, and no one learned why they happened.'];
        case 'warranty': return ['bad', 'Made it worse', 'Stopping refunds saved £2,000 a month, but customers who wanted their money back felt cheated, and the two-star review was the result.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'The adverts brought in £1,000 a month. More hikers buying boots that split wasn’t going to help.'];
        case 'range': return ['meh', ok ? 'Slow money' : 'Not enough', 'A new range cost £7,000 now and added £2,000 a month from month 3. It put the same factory, with the same faults, behind a new product.'];
        case 'abroad': return ['bad', ok ? 'False saving' : 'Made it worse', 'The cheaper factory saved £3,000 a month, but more pairs failed: returns went up by £3,500 a month. Cutting the cost of making boots badly made them worse.'];
        case 'loan':
          if (has('qa') || has('supplier')) return ['meh', 'Not needed', 'With the faults fixed, the loan only added interest: about £600 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Cobbleway through, but the faults carried on.'] : ['bad', 'Too slow', `The loan landed in month 3, but the returns kept growing, and Cobbleway went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the faults carried on and the refunds kept growing. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Kit was right and FootFirst published its review. Two stars cost £3,000 a month in sales, though less for plans that were already fixing the faults.',
    lesson: ['Build quality in, don’t inspect it in', ['Checking every pair at the end, {{qc|quality control}}, finds faults after they’re made, and still costs a refund when one slips through. {{qa|Quality assurance}} trains people to prevent faults at every stage, and better materials stop them being built in.', 'The returns were a symptom. Stopping refunds hid the faults and angered customers, and a cheaper factory made more of them.']],
    best: ideal => `Train every machinist to check their own work, and switch to better leather and glue. Returns fall by £11,000 a month from month 3, for £1,500 a month more in materials, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'quality at source and better materials',
    words: ['qc', 'qa', 'loan'],
    terms: {
      qc: ['Quality control', 'Checking products for faults at the end, or at set points, and removing the bad ones. It catches problems but doesn’t stop them being made.'],
      qa: ['Quality assurance', 'Building quality into every stage of making a product, with trained people checking their own work. It prevents faults rather than finding them afterwards.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'customers, machinists and suppliers'
  };

  /* ================= Thursday ================= */
  const thu = {
    day: 'Thursday', dd: 'Thu', num: 31, level: 'Tricky', pips: 3, wk: '', mins: 5,
    company: 'Rolling Hills Caravans', name: 'Rolling Hills', art: 'caravan', chart: { lo: -50000, hi: 40000 },
    pills: ['Caravan dealer', '12 staff', 'Trading 9 years', 'Big loan'],
    hook: 'A big bank loan, and a rate that can change any day. What happens when the bank raises it?',
    lede: 'Rolling Hills sells and hires out caravans from a hillside site. It borrowed £800,000 to buy the site and build the showroom, and the interest rate on the loan moves with the bank’s own rate.',
    feature: { h: 'The loan with a moving rate', p: 'The bank charges 4.8% a year on £800,000, which is £3,200 a month. But the rate is variable: it moves when the central bank’s rate moves. Buyers, who also borrow to buy a caravan, will hold back if rates rise.',
      rows: [['Each month', 'Caravan sales, less wages and bills', '+£2,500', 'in'], ['Each month', 'Interest on the £800,000 loan', '−£3,200'], ['Each month', 'Balance, before anything changes', '−£700']] },
    numbers: [['Cash in the bank', '£5,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Bank loan', '£800,000', 'At 4.8%, a variable rate'], ['Interest', '£3,200 a month', 'Paid on the first of each month'], ['Fix the rate', '£3,000 to fix it', 'Locks in today’s rate for five years'], ['Spare field', 'Worth £40,000', 'Rented out for £400 a month']],
    fcNote: 'Month-end bank balance with the rate as it is today. On this forecast, Rolling Hills stays inside its limit. But the notes below say the rate may not stay as it is.',
    notes: [['The bank’s own rate has gone up the last two meetings. The man at the bank says he wouldn’t be surprised by another.', 'Ali, who does the accounts'], ['Our buyers nearly all borrow to pay for a caravan. When their loans get dearer, they wait.', 'Poppy, the sales manager']],
    rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Rolling Hills goes into {{administration|administration}}.',
    job: 'Keep Rolling Hills going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£5,000'], ['Overdraft limit', '−£25,000'], ['Sales, less wages and bills', '+£2,500 a month'], ['Interest', '£3,200 a month, variable'], ['Fixing the rate', '£3,000'], ['Spare field', 'Worth £40,000']],
    diag: {
      interest: ['A variable-rate loan leaves it open to rate rises', 'Interest rate risk', 'good', 'Spot on', 'Rolling Hills’ largest cost, £3,200 a month, moves with interest rates. A rise would raise its bills and cut its buyers’ spending, both at once.'],
      demand: ['Fewer people want to buy caravans these days', 'Falling demand', 'bad', 'Not this', 'Sales are steady, and the lot is busy at weekends. It’s the cost of borrowing that’s at risk, not the number of buyers.'],
      staff: ['It pays too many people to sell too few vans', 'Staffing', 'bad', 'Not this', 'The team is small, and every salesperson pays for themselves. Staffing isn’t the problem.'],
      costs: ['Its running costs are too high for its sales', 'High costs', 'meh', 'Half right', 'Costs are heavy, and interest is the biggest. But it’s one cost, and one that could be made safer, not a general overspend.']
    },
    judge: { interest: 'You named the real problem: a loan open to rate rises.', costs: 'Half right. Costs are heavy, but the real problem was interest rate risk.', demand: 'The real problem was interest rate risk, not demand.', staff: 'The real problem was interest rate risk, not staffing.' },
    moves: {
      fix: { t: 'Fix the interest rate for five years', short: 'Fix the rate', d: 'A £3,000 fee now locks in 4.8%. If rates rise, you keep paying £3,200 a month, and save £2,000 a month compared with the variable rate.', w: 'Now', term: ['fixedrate', 'What’s a fixed rate?'] },
      sellland: { t: 'Sell the spare field', short: 'Sell the field', d: 'Raises £40,000 in month 2. You lose £400 a month of rent from month 3.', w: 'Month 2', term: ['asset', 'What’s an asset?'] },
      refinance: { t: 'Move the loan to a different bank', short: 'Move the loan', d: '£4,000 in fees now. The new bank charges less: £700 a month saved from month 2, but at a variable rate.', w: 'From month 2' },
      ads: { t: 'Advertise the caravans', short: 'Advertising', d: '£4,000 now. About £1,000 a month of extra sales from month 2.', w: 'Now' },
      finance: { t: 'Offer buyers a finance deal', short: 'Finance deal for buyers', d: 'A low-rate deal for buyers, paid for by Rolling Hills: £1,500 a month. It sells about £4,500 a month more from month 3.', w: 'From month 3' },
      cutstock: { t: 'Sell off four caravans at a discount', short: 'Sell stock cheaply', d: 'Raises £20,000 in month 2. Without the four vans, about £1,800 a month of sales are lost from month 3.', w: 'Month 2' },
      cutprice: { t: 'Cut every price by 8%', short: 'Cut prices', d: 'To tempt buyers. Rolling Hills takes £2,500 a month less than before.', w: 'Now' },
      loan: { t: 'Take out a second bank loan', short: 'Second loan', d: '£25,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £850 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'fix|refinance': 'you can only do one thing with the same loan' },
    cb: [{
      text: 'The bank has put its rate up by three points. Rolling Hills’ interest rises by £2,000 a month, and buyers are holding back: sales are £4,500 a month lower from month 3.', status: 'Month 2: interest rates rise', past: 'The bank raised its rate by three points in month 2.',
      line(h, past) {
        const out = [];
        if (h('fix')) out.push(past ? 'Your fixed rate protected the loan: interest stayed at £3,200 a month.' : 'Your fixed rate protects the loan: interest stays at £3,200 a month.');
        else out.push(past ? 'The loan’s interest rose by £2,000 a month.' : 'The loan’s interest rises by £2,000 a month.');
        if (h('finance')) out.push(past ? 'And your finance deal kept most buyers: sales fell by only £500 a month.' : 'And your finance deal keeps most buyers: sales fall by only £500 a month.');
        else out.push(past ? 'Buyers held back, as Poppy had said: sales fell by £4,500 a month.' : 'Buyers hold back, as Poppy said: sales fall by £4,500 a month.');
        return out.join(' ');
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 2, label: 'Rates rise' }];
      return has('fix') ? [{ at: 2, label: 'Rate fixed' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'fix':
          if (has('finance')) return ['good', 'Fixed it', 'Fixing the rate for £3,000 meant the bank’s rise cost nothing: £2,000 a month saved against the variable rate. Rolling Hills’ biggest cost stopped moving.'];
          return ['good', ok ? 'The key move' : 'Right idea', `Fixing the rate for £3,000 meant the bank’s rise cost nothing: £2,000 a month saved against the variable rate.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}, as buyers held back.` : ''}`];
        case 'finance':
          if (has('fix')) return ['good', 'Fixed it', 'The finance deal kept buyers buying: it cost £1,500 a month and held sales up, £4,500 a month from month 3. Rolling Hills paid to keep its customers’ loans cheap.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'The finance deal kept buyers buying: £4,500 a month more from month 3, for £1,500 a month. But the loan’s interest still rose with the bank’s rate.'];
        case 'sellland': return ['meh', ok ? 'Bought time' : 'Not enough', 'Selling the field raised £40,000 in month 2 and lost £400 a month of rent. It gave breathing space but didn’t protect the loan or the buyers.'];
        case 'refinance': return ['bad', ok ? 'A false saving' : 'Made it worse', 'The new bank charged £700 a month less, but at a variable rate, and the £4,000 of fees came first. When rates rose, the loan was just as open.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'The adverts brought in £1,000 a month. Buyers who can’t afford the finance aren’t helped by more adverts.'];
        case 'cutstock': return ['bad', ok ? 'Wrong battle' : 'Made it worse', 'Selling four caravans raised £20,000, but cost £1,800 a month of sales from month 3. Nothing about the loan had changed.'];
        case 'cutprice': return ['bad', 'Made it worse', 'Cutting prices took £2,500 a month straight off the sales, and buyers who were waiting for cheaper finance still waited.'];
        case 'loan':
          if (has('fix') || has('finance')) return ['meh', 'Not needed', 'With the rate fixed or the buyers kept, the second loan only added interest: about £800 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Rolling Hills through, but another loan on top of a variable-rate one added to the risk.'] : ['bad', 'Too slow', `The loan landed in month 3, but a dearer loan and slower sales had already hit, and Rolling Hills went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the bank’s rate rise raised the interest and cut sales at once. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: the bank raised its rate by three points, as Ali had warned. Plans with a fixed rate didn’t pay a penny more in interest. Plans with a finance deal kept most of their buyers, who had held back as Poppy had said.',
    lesson: ['Don’t leave your biggest cost to chance', ['A {{varrate|variable-rate}} loan means the bill can change without notice. When rates rose, Rolling Hills’ interest went up, and its buyers, who borrow too, stopped buying. Both costs hit at once.', 'Fixing the rate protected the {{interest|interest}} bill, and a finance deal kept the buyers coming. Moving to another variable loan, selling stock, and cutting prices didn’t touch the real risk.']],
    best: ideal => `Fix the interest rate and offer buyers a finance deal. Fixing saves £2,000 a month once the bank’s rate rises, the deal holds sales up by £4,000 a month, and the balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'fixing the rate and a finance deal for buyers',
    words: ['interest', 'varrate', 'fixedrate', 'asset', 'loan'],
    terms: {
      interest: ['Interest rate', 'The price of borrowing money, shown as a percentage of the loan each year. When it rises, loans cost more, and people borrow and spend less.'],
      varrate: ['Variable-rate loan', 'A loan whose interest rate moves with the bank’s own rate. It can get cheaper, but it can also get dearer without warning.'],
      asset: ['Asset', 'Something a business owns that has value, like a field, a building or a machine. Selling one raises cash, but the business loses whatever it earned from it.'],
      fixedrate: ['Fixed rate', 'An interest rate that stays the same for an agreed period, whatever happens to the bank’s rate. It costs a fee, but it makes the bills certain.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'buyers, staff and the bank'
  };

  /* ================= Friday ================= */
  const fri = {
    day: 'Friday', dd: 'Fri', num: 32, level: 'Hard', pips: 4, wk: '', mins: 6,
    company: 'Flapjack Express', name: 'Flapjack Express', art: 'flapjack', chart: { lo: -50000, hi: 60000 },
    pills: ['Franchise', '12 franchisees', 'Trading 8 years', 'Leaving one by one'],
    hook: 'Its franchisees pay a share of their sales, and one by one they’re walking away. What do they want?',
    lede: 'Flapjack Express sells its flapjack café brand to franchisees, who run the cafés. Each one pays 8% of its sales to head office, and head office pays for the brand, the recipes and the supplies.',
    feature: { h: 'Franchisees on the way out', p: 'Twelve franchisees each pay about £1,500 a month in royalties. A franchisee has been leaving every month, and each one takes its royalties with it. Head office’s costs stay the same.',
      rows: [['Each month', 'Royalties, less head office costs', '+£1,000', 'in'], ['Month 2', 'A franchisee leaves: royalties lost', '−£1,500'], ['Month 6', 'Five have gone by now: royalties lost', '−£7,500']] },
    numbers: [['Cash in the bank', '£10,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Franchisees', '12 outlets', 'About £1,500 a month in royalties each'], ['Royalty', '8% of each outlet’s sales', 'Some say it’s too high'], ['Support', 'None', 'A phone number and a manual'], ['Mo', 'Runs four outlets', 'A third of the chain']],
    fcNote: 'Month-end bank balance if franchisees keep leaving at today’s rate. On this forecast, Flapjack Express stays inside its limit, but its balance falls every month and the trend is clear.',
    notes: [['Franchisees have told me they feel on their own. Nobody visits, and the adverts don’t help them. It isn’t the royalty so much as feeling like a cash machine.', 'Lena, who answers the phone'], ['Mo has been to a lawyer. I think he’s looking at starting something of his own.', 'Dev, who handles the supplies']],
    rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Flapjack Express goes into {{administration|administration}}.',
    job: 'Keep Flapjack Express going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£10,000'], ['Overdraft limit', '−£25,000'], ['Royalties, less head office', '+£1,000 a month'], ['Franchisees', '12, leaving about one a month'], ['A franchisee', '£1,500 a month'], ['Support', 'None'], ['Mo', 'A third of the chain']],
    diag: {
      franchisees: ['Franchisees are leaving, and take royalties too', 'Franchisee retention', 'good', 'Spot on', 'Each franchisee that leaves takes £1,500 a month in royalties, and head office’s costs stay the same. Franchisees feel unsupported, so they go.'],
      demand: ['Fewer people are buying flapjacks these days', 'Falling demand', 'bad', 'Not this', 'The outlets are busy, and flapjacks sell well. It’s franchisees leaving, not customers.'],
      food: ['Its flapjacks cost too much to make', 'High food costs', 'bad', 'Not this', 'Food costs are in line with the trade, and franchisees don’t complain about them. They complain about feeling alone.'],
      costs: ['Head office costs too much for what it does', 'High overheads', 'meh', 'Half right', 'Head office does spend more than it brings in at times. But cutting it would make the support even worse, and franchisees are already leaving over that.']
    },
    judge: { franchisees: 'You named the real problem: franchisees leaving.', costs: 'Half right. Head office is dear, but the real problem was franchisees leaving.', demand: 'The real problem was franchisees leaving, not demand.', food: 'The real problem was franchisees leaving, not food costs.' },
    moves: {
      cutroyalty: { t: 'Cut the royalty from 8% to 6%', short: 'Cut the royalty', d: 'It stops franchisees leaving, so you keep their royalties, but every outlet pays £500 a month less: about £6,000 a month in all.', w: 'Now', term: ['royalty', 'What’s a royalty?'] },
      support: { t: 'Set up a support team for franchisees', short: 'Support team', d: 'Visits, training and marketing help for £3,000 a month. It stops a good share of franchisees leaving: £1,200 more royalties kept each month.', w: 'From month 2', term: ['franchise', 'What’s a franchise?'] },
      recruit: { t: 'Recruit new franchisees', short: 'New franchisees', d: '£3,000 of adverts now. Two new franchisees pay £10,000 each in fees in months 3 and 4, and £2,500 a month in royalties from month 5.', w: 'From month 3' },
      buyback: { t: 'Buy back the weakest outlets', short: 'Buy back outlets', d: '£15,000 now for two outlets that struggle. Running them adds £1,000 a month from month 3, but head office staff move to the shop floor.', w: 'Now', who: 'your head office staff' },
      supplies: { t: 'Charge franchisees more for supplies', short: 'Dearer supplies', d: 'Franchisees must buy from head office: £2,000 a month more. Some leave over it: £500, then £1,000, and so on.', w: 'From month 2' },
      waive: { t: 'Waive royalties for struggling outlets', short: 'Waive royalties', d: 'Three months with no royalty for the weakest outlets: £4,000 a month. It keeps some from leaving.', w: 'Months 1 to 3' },
      ads: { t: 'Run a national advertising campaign', short: 'National advert', d: '£6,000 now. Extra sales for every outlet, so about £1,500 a month more in royalties from month 2.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£30,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,000 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'cutroyalty|supplies': 'a lower royalty and dearer supplies cancel each other out', 'buyback|recruit': 'buying back outlets and recruiting new franchisees send opposite messages' },
    cb: [{
      text: 'Mo has left to start his own café chain, taking four outlets with him. Royalties are £5,500 a month lower from month 3.', status: 'Month 3: Mo leaves', past: 'Mo left with four outlets in month 3.',
      line(h, past) {
        if (h('support')) return past ? 'Your support team had worked: only one of his four outlets left, and the royalties lost were £1,500 a month.' : 'Your support team has worked: only one of his four outlets leaves, and the royalties lost are £1,500 a month.';
        return past ? 'All four went, and royalties fell by £5,500 a month.' : 'All four go, and royalties fall by £5,500 a month.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 3, label: 'Mo leaves' }, ...(has('recruit') ? [{ at: 5, label: 'New outlets open' }] : [])];
      return has('recruit') ? [{ at: 5, label: 'New outlets open' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'support':
          if (has('recruit')) return ['good', 'Fixed it', 'The support team made franchisees feel looked after, and many stayed. When Mo left, only one of his four outlets went with him.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The support team cost £3,000 a month, and kept franchisees from leaving. When Mo left, only one of his four outlets went with him.${r.parts.cash < 30 ? ` On its own, though, the balance still sank to ${at(r)}.` : ''}`];
        case 'recruit':
          if (has('support')) return ['good', 'Fixed it', 'Two new franchisees paid £20,000 in fees, and £2,500 a month in royalties from month 5. With the support team in place, new outlets were more likely to stay.'];
          return [ok ? 'good' : 'meh', ok ? 'A smart move' : 'Too slow', 'Two new franchisees paid £20,000 in fees, and £2,500 a month in royalties from month 5. But with nothing done about why franchisees left, the new ones were likely to leave too.'];
        case 'cutroyalty': return ['bad', 'Made it worse', 'The royalty cut kept franchisees, but gave away £6,000 a month, and the real complaint, feeling alone, was never addressed. Mo left anyway.'];
        case 'buyback': return ['bad', 'Made it worse', '£15,000 of cash went on two outlets that struggled, and head office’s own staff were pulled away from supporting the others.'];
        case 'supplies': return ['bad', 'Backfired', 'Dearer supplies added £2,000 a month, but more franchisees left over it, so the royalty losses grew. Raising prices on people who feel unsupported speeded the exits.'];
        case 'waive': return ['meh', ok ? 'A short fix' : 'Not enough', 'Waiving royalties cost £4,000 a month for three months and kept a few outlets. It gave no reason for them to stay when the waiver ended.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'The national adverts cost £6,000 and added £1,500 a month in royalties. It helped the outlets, but did nothing about franchisees feeling alone.'];
        case 'loan':
          if (has('support')) return ['meh', 'Not needed', 'With franchisees staying, the loan only added interest: about £900 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Flapjack Express through, but franchisees were still leaving.'] : ['bad', 'Too slow', `The loan landed in month 3, but Mo left and royalties fell, and Flapjack Express went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, franchisees kept leaving and Mo took four outlets. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Dev was right and Mo left to start his own chain, taking four outlets and £5,500 a month in royalties. Plans with a support team kept most of his outlets.',
    lesson: ['A franchise lives on its franchisees', ['A {{franchise|franchise}} only works if franchisees stay. Each one that left took a {{royalty|royalty}} with it, while head office’s costs stayed the same. They weren’t leaving over the 8%: they were leaving because they felt alone.', 'A support team gave them a reason to stay, and recruiting new franchisees added fees and royalties. Cutting the royalty, dearer supplies and buying back outlets all failed to answer why franchisees were walking away.']],
    best: ideal => `Set up a support team for franchisees and recruit new ones. The team keeps royalties of up to £6,000 a month and holds Mo’s outlets, and the new franchisees add £20,000 in fees. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a support team and new franchisees',
    words: ['franchise', 'royalty', 'loan'],
    terms: {
      royalty: ['Royalty', 'A share of sales paid to the owner of a brand or idea, for the right to use it. Flapjack Express franchisees pay 8% of their sales.']
    },
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'franchisees, customers and staff'
  };

  /* ================= Saturday ================= */
  const sat = {
    day: 'Saturday', dd: 'Sat', num: 33, level: 'Hardest', pips: 5, wk: 'Hardest', mins: 6,
    company: 'Gleamway Car Wash', name: 'Gleamway', art: 'carwash', chart: { lo: -50000, hi: 40000 },
    pills: ['Car wash', '12 staff', 'Trading 6 years', 'Wages going up'],
    hook: 'A wage rise is coming, and a rival is opening down the road. How does a car wash get through both?',
    lede: 'Gleamway washes cars by hand. A team of twelve works the lanes all day, and drivers queue on sunny weekends. Its staff are paid the legal minimum.',
    feature: { h: 'The wage rise', p: 'The national minimum wage goes up 10% next month. For Gleamway, with a wage bill of £50,000, it’s £5,000 a month more. Washes are done by hand, so more washes mean more people.',
      rows: [['Each month', 'Washes, less water, wax and bills', '+£1,000', 'in'], ['Month 2 on', 'Wage rise for 12 staff', '−£5,000'], ['Month 2 on', 'Balance after the rise', '−£4,000']] },
    numbers: [['Cash in the bank', '£8,000'], ['{{overdraft|Overdraft}} limit', '£25,000'], ['Staff', '12, on the minimum wage', 'Wage bill £50,000 a month'], ['A hand wash', '£8', 'Hand wax £14'], ['A tunnel wash', 'Two staff, not twelve', 'Washes a car in four minutes'], ['{{ped|Price elasticity}} of drivers', '−0.5', 'Few other washes nearby']],
    fcNote: 'Month-end bank balance once the wage rise starts in month 2. On this forecast, Gleamway stays inside its limit, but the balance falls every month from then on.',
    notes: [['The tunnel wash on the retail park does a car in four minutes with two people. We take eleven minutes with four.', 'Gus, lane supervisor'], ['Someone has put planning permission in for a new car wash down the road. They’re called Bubbles.', 'Yasmin, the owner']],
    rule: 'If the balance ends any month below −£25,000, the bank pulls the overdraft and Gleamway goes into {{administration|administration}}.',
    job: 'Keep Gleamway going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£8,000'], ['Overdraft limit', '−£25,000'], ['Washes, less costs', '+£1,000 a month'], ['Wage rise', '£5,000 a month from month 2'], ['A tunnel wash', 'Two staff, not twelve'], ['Bubbles', 'A rival, opening soon']],
    diag: {
      productivity: ['Too much is done by hand, so wage rises hit hard', 'Low productivity', 'good', 'Spot on', 'Twelve people wash the cars one by one. When the minimum wage rises, every extra pound goes through twelve pay packets. Machines wash more cars for fewer wages.'],
      demand: ['Fewer drivers are bothering to wash their cars', 'Falling demand', 'bad', 'Not this', 'Cars queue at weekends, and sales are steady. Demand isn’t the problem.'],
      prices: ['Its washes are priced too low for rising costs', 'Pricing', 'meh', 'Half right', 'A rise in price would help, but only by a little. Drivers aren’t very price sensitive, but the bigger lever is how many people it takes to wash each car.'],
      staff: ['Its staff aren’t fast enough on each car', 'Slow staff', 'bad', 'Not this', 'The team works hard. Washing by hand just takes more people than a machine, however hard they work.']
    },
    judge: { productivity: 'You named the real problem: too much done by hand.', prices: 'Half right. Prices could rise, but the real problem was productivity.', demand: 'The real problem was productivity, not demand.', staff: 'The real problem was productivity, not speed.' },
    moves: {
      automate: { t: 'Buy an automatic tunnel wash', short: 'Buy a tunnel wash', d: '£30,000 now. Six fewer staff are needed: about £5,500 a month saved from month 3. Six people lose their jobs.', w: 'From month 3', who: 'your car wash staff', term: ['productivity', 'What’s productivity?'] },
      leasewash: { t: 'Lease an automatic tunnel wash', short: 'Lease a tunnel wash', d: '£4,000 to fit it, and £2,000 a month to lease. About £5,500 a month saved from month 3, as staff who leave aren’t replaced.', w: 'From month 3', term: ['lease', 'What’s leasing?'] },
      raise: { t: 'Raise prices by 6%', short: 'Raise prices', d: 'Drivers aren’t very price sensitive (PED −0.5), so most stay: about £1,800 a month more from month 2.', w: 'From month 2', term: ['ped', 'What’s price elasticity?'] },
      membership: { t: 'Launch a £19 a month wash club', short: 'Wash club', d: 'Unlimited washes for £19 a month. Regulars pay every month, whether they come or not: about £2,500 a month more from month 2.', w: 'From month 2' },
      cuthours: { t: 'Close an hour earlier every day', short: 'Close earlier', d: 'Saves £600 a month after lost washes. Four staff lose hours.', w: 'From month 2', who: 'your car wash staff' },
      ads: { t: 'Advertise on local radio', short: 'Advertising', d: '£3,000 now. About £900 a month of extra washes from month 2.', w: 'Now' },
      detailing: { t: 'Add a hand-polish service', short: 'Hand polish', d: '£2,000 for kit and training now. It earns about £1,200 a month from month 2.', w: 'From month 2' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£25,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £850 a month from month 4.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'automate|leasewash': 'you only need one tunnel wash', 'raise|membership': 'at a higher price, a £19 wash club would lose money on regulars' },
    cb: [{
      text: 'Bubbles Car Wash has opened down the road, with a tunnel wash and a £4 introductory wash. Gleamway loses about £5,000 a month from month 4.', status: 'Month 4: Bubbles opens', past: 'Bubbles Car Wash opened in month 4.',
      line(h, past) {
        if (h('membership')) return past ? 'But your wash club members were paying monthly, so most stayed: only about £1,500 a month was lost.' : 'But your wash club members pay monthly, so most stay: only about £1,500 a month is lost.';
        return past ? 'Drivers tried the £4 wash, and many didn’t come back: about £5,000 a month lost.' : 'Drivers try the £4 wash, and many don’t come back: about £5,000 a month lost.';
      }
    }],
    marks({ seen, has }) {
      if (seen) return [{ at: 4, label: 'Bubbles opens' }];
      return has('leasewash') || has('automate') ? [{ at: 3, label: 'Tunnel wash starts' }] : [];
    },
    verdict(id, r, has) {
      const ok = r.survived;
      switch (id) {
        case 'leasewash':
          if (has('membership')) return ['good', 'Fixed it', 'The leased tunnel wash did the work of six people, saving £5,500 a month from month 3. Nobody was made redundant: leavers just weren’t replaced.'];
          return ['good', ok ? 'The key move' : 'Right idea', `The leased tunnel wash did the work of six people, saving £5,500 a month from month 3, for £2,000 a month.${r.parts.cash < 30 ? ` On its own, though, the balance still dipped to ${at(r)}.` : ''}`];
        case 'membership':
          if (has('leasewash')) return ['good', 'Fixed it', 'Wash club members paid every month. When Bubbles opened, most stayed loyal: £1,500 a month lost instead of £5,000.'];
          return ['good', ok ? 'A smart move' : 'Right idea', 'Wash club members paid every month, and most stayed when Bubbles opened. But the wage bill was still rising.'];
        case 'automate': return ['meh', ok ? 'Right idea, dear way' : 'Too costly', 'The tunnel wash saved £5,500 a month, but £30,000 now took most of the overdraft, and six people lost their jobs. Leasing would have done the same job for £4,000.'];
        case 'raise': return ['meh', ok ? 'A small gain' : 'Not enough', 'Drivers barely noticed 6% more, and it added £1,800 a month. But it only covered a third of the wage rise.'];
        case 'cuthours': return ['bad', ok ? 'Small saving' : 'Not enough', 'Closing an hour earlier saved £600 a month. Four staff lost hours, and the hour with the most drivers on the way home was gone.'];
        case 'ads': return ['meh', ok ? 'Slow money' : 'Not enough', 'The radio adverts cost £3,000 and brought in £900 a month. It wasn’t going to cover a £5,000 wage rise.'];
        case 'detailing': return ['meh', ok ? 'A small gain' : 'Not enough', 'The hand polish earned about £1,200 a month. It’s labour-heavy work, so each pound of it also meant more wages.'];
        case 'loan':
          if (has('leasewash') || has('membership')) return ['meh', 'Not needed', 'With the wage bill coming down, the loan only added interest: about £800 over the six months.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Gleamway through, but wages were still rising.'] : ['bad', 'Too slow', `The loan landed in month 3, but Bubbles and the wage rise had already hit, and Gleamway went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the wage rise took £5,000 a month and then Bubbles opened. The balance went past the limit in month ${r.breach}.`,
    clue: 'So the curveball came: Bubbles opened in month 4, as Yasmin had been warned. A £4 introductory wash took about £5,000 a month, unless Gleamway had signed its regulars to a monthly wash club.',
    lesson: ['Raise productivity when wages rise', ['Hand-washing is {{productivity|low productivity}}: each car needs several people, so a rise in the {{minwage|minimum wage}} lands on twelve pay packets. A machine washes more cars per worker, which keeps the cost of each wash down.', 'Leasing the tunnel wash did that without a big payment, and the wash club tied regulars in before a rival arrived. A price rise helped a little, and cutting hours only made the team smaller.']],
    best: ideal => `Lease a tunnel wash and launch a wash club. The tunnel wash saves £5,500 a month from month 3, and the club adds £2,500 and holds regulars when Bubbles opens. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'a leased tunnel wash and a wash club',
    words: ['productivity', 'minwage', 'lease', 'ped'],
    terms: {
      minwage: ['National minimum wage', 'The lowest hourly pay an employer is allowed to give, set by the government. When it rises, firms that rely on many low-paid workers feel it most.'],
      ped: ['Price elasticity of demand', 'How much demand changes when the price changes. At −0.5, a 6% rise loses only about 3% of washes, so drivers mostly pay it.']
    },
    peopleWho: 'your car wash staff',
    profitTail: (r, E) => ` Doing nothing would have lost ${gbp(-E.FLOOR)}.`,
    everyone: 'drivers, staff and the owner'
  };

  /* ================= Sunday ================= */
  const sun = {
    day: 'Sunday', dd: 'Sun', num: 34, level: 'Big case', pips: 4, wk: 'Big case', mins: 8,
    company: 'Mistletoe & Co', name: 'Mistletoe', art: 'gift', chart: { lo: -100000, hi: 120000 },
    pills: ['Online gift shop', '9 staff', 'Trading 4 years', 'Christmas is everything'],
    hook: 'The bills come in the autumn and the money comes at Christmas. Can an online gift shop get to the big weeks?',
    lede: 'Mistletoe & Co sells hampers and luxury gifts online. Nearly all its year happens in two months, when everyone shops for Christmas.',
    feature: { h: 'The stock before the sales', p: 'Mistletoe buys £70,000 of stock in the first three months, long before a single Christmas order arrives. Sales of £60,000 in month 4 and £75,000 in month 5 are what make the year. Until then, the balance only falls.',
      rows: [['Months 1 to 3', 'Buying gift stock', '−£70,000'], ['Each month', 'Staff, website and rent', '−£9,000'], ['Months 4 and 5', 'Christmas sales', '+£135,000', 'in']] },
    numbers: [['Cash in the bank', '£0'], ['{{overdraft|Overdraft}} limit', '£50,000'], ['Stock', '£70,000 over three months', 'Bought on credit from Hamper Direct'], ['Running costs', '£9,000 a month', 'Staff, website and rent'], ['Christmas sales', '£135,000 in two months', 'Months 4 and 5'], ['Website', 'Cheap shared hosting', 'Has slowed down before']],
    fcNote: 'Month-end bank balance with no help before Christmas. On this forecast, Mistletoe goes past its limit in month 3, long before the sales arrive.',
    notes: [['Hamper Direct’s accounts person hinted last week that they may want cash up front for the next order. Their bank has been tightening things.', 'Imogen, who orders the stock'], ['The website crashed for half an hour on our busiest day last year. We lost about two hundred orders.', 'Callum, who looks after the website']],
    rule: 'If the balance ends any month below −£50,000, the bank pulls the overdraft and Mistletoe goes into {{administration|administration}}.',
    job: 'Get Mistletoe through to Christmas and keep as much profit and goodwill as you can. Today you can pick up to three moves.',
    glance: [['Cash now', '£0'], ['Overdraft limit', '−£50,000'], ['Stock', '£70,000, months 1 to 3'], ['Running costs', '£9,000 a month'], ['Christmas sales', '£135,000, months 4 and 5'], ['Website', 'Shared hosting, crashed before']],
    diag: {
      peak: ['Its whole year rides on a few weeks of Christmas', 'Peak season risk', 'good', 'Spot on', 'Mistletoe earns almost everything in months 4 and 5, but pays for it months earlier. One late supplier, a crashed website or a bad week in December hits the whole year.'],
      cashflow: ['The bills arrive months before the Christmas money', 'Cash flow', 'meh', 'Half right', 'The timing is the reason the forecast fails. But it’s one part of a bigger risk: everything depends on a few weeks that can’t be rerun.'],
      price: ['Its gifts cost too much for what they are', 'Pricing', 'bad', 'Not this', 'Customers pay the prices happily at Christmas, and orders are strong. Pricing isn’t what’s in the way.'],
      range: ['It sells too few kinds of gift to attract shoppers', 'Product range', 'bad', 'Not this', 'The range is popular, and Christmas orders are strong. A wider range wouldn’t fix paying for the stock early.']
    },
    judge: { peak: 'You named the real problem: everything rides on Christmas.', cashflow: 'Half right. Timing hurt, but the real problem was relying on a few weeks.', price: 'The real problem was the Christmas peak, not prices.', range: 'The real problem was the Christmas peak, not the range.' },
    moves: {
      presell: { t: 'Sell Christmas gift boxes in advance', short: 'Advance gift boxes', d: 'Customers pay £12,000 in each of months 2 and 3, for boxes delivered in month 5. It brings £24,000 early, and £21,000 less at Christmas.', w: 'Months 2 and 3', term: ['workingcapital', 'What’s working capital?'] },
      sor: { t: 'Get stock on sale or return', short: 'Sale or return', d: 'Hamper Direct lets Mistletoe pay only for what it sells. £12,000 less is paid in each of months 1 and 2, and £13,000 in each of months 4 and 5.', w: 'Months 1 to 5', term: ['saleorreturn', 'What’s sale or return?'] },
      courier: { t: 'Sign a second courier', short: 'Second courier', d: '£2,000 to set up now, and £1,500 a month dearer in months 4 and 5. Faster deliveries save about £2,500 of lost orders in each of those months.', w: 'Months 4 and 5' },
      hosting: { t: 'Pay for stronger web hosting', short: 'Stronger hosting', d: '£3,000 now. It stops the site crashing on the busiest days.', w: 'Now' },
      insure: { t: 'Buy business interruption insurance', short: 'Insurance', d: '£4,000 now. It pays £14,000 if the website crashes at the busiest time.', w: 'Now', term: ['insurance', 'What’s insurance?'] },
      temps: { t: 'Ask the warehouse team to cover the Christmas rush', short: 'No temps: overtime', d: 'Instead of hiring temporary packers, ask the team to work longer. It saves £3,000 a month in months 4 and 5, but they’ll be exhausted.', w: 'Months 4 and 5', who: 'your warehouse team' },
      ads: { t: 'Advertise on social media', short: 'Advertising', d: '£6,000 now. About £6,000 of extra sales in each of months 4 and 5.', w: 'Now' },
      freedelivery: { t: 'Offer free delivery on every order', short: 'Free delivery', d: 'Costs £9,000 in each of months 4 and 5, and brings about £6,000 of extra orders in each.', w: 'Months 4 and 5' },
      extrarange: { t: 'Add a luxury gift range', short: 'Luxury range', d: '£10,000 of extra stock now. It brings about £8,500 in each of months 4 and 5.', w: 'Now' },
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: '£40,000 at 9%. Approval takes eight weeks, so it lands in month 3. Repayments of £1,500 a month from month 4, plus fees.', w: 'Month 3', term: ['loan', 'How do loans work?'] }
    },
    clash: { 'sor|extrarange': 'luxury stock isn’t available on sale or return', 'hosting|insure': 'with the site fixed, there’s nothing for the insurance to cover' },
    cb: [{
      text: 'Hamper Direct has asked Mistletoe to pay up front for the last stock order. £12,000 more must be paid in month 3.', status: 'Month 3: Hamper Direct wants cash', past: 'Hamper Direct demanded cash up front in month 3.',
      line(h, past) {
        if (h('sor')) return past ? 'But on sale or return, Mistletoe only paid for what it sold, so the demand cost nothing extra.' : 'But on sale or return, Mistletoe only pays for what it sells, so the demand costs nothing extra.';
        return past ? 'It was £12,000 more cash out, in the month the bank balance was already lowest.' : 'It’s £12,000 more cash out, in the month the bank balance is already lowest.';
      }
    }, {
      text: 'The website has crashed for six hours on the busiest day of the year. About £20,000 of orders were lost.', status: 'Month 5: the website crashes', past: 'The website crashed on the busiest day in month 5.',
      line(h, past) {
        if (h('hosting')) return past ? 'Stronger hosting held up: the site stayed online and no orders were lost.' : 'Stronger hosting holds up: the site stays online and no orders are lost.';
        if (h('insure')) return past ? 'It cost £20,000 of orders, but the insurance paid £14,000 towards it.' : 'It costs £20,000 of orders, but the insurance pays £14,000 towards it.';
        return past ? 'Callum had warned them: £20,000 of orders were lost.' : 'Callum had warned them: £20,000 of orders are lost.';
      }
    }],
    marks({ seen, has }) {
      const out = [];
      if (seen >= 1) out.push({ at: 3, label: 'Cash demanded' });
      if (seen >= 2) out.push({ at: 5, label: 'Website crashes' });
      if (!seen) out.push({ at: 4, label: 'Christmas sales begin' });
      return out;
    },
    verdict(id, r, has) {
      const ok = r.survived, all = has('presell') && has('sor') && has('hosting');
      switch (id) {
        case 'presell':
          if (!ok) return ['good', 'Right idea', 'Selling boxes in advance brought £24,000 in early, but your other moves left too little to survive the autumn.'];
          return ['good', all ? 'Fixed it' : 'The key move', 'Gift boxes sold in advance brought £24,000 in months 2 and 3, just when the bank balance was falling. It gave Mistletoe working capital from its customers rather than its bank.'];
        case 'sor':
          if (!ok) return ['good', 'Right idea', 'Sale or return would have eased the cash, but your plan didn’t hold up elsewhere.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'Sale or return meant Mistletoe paid only for what sold. £24,000 less went out before Christmas, and when Hamper Direct demanded cash, it didn’t matter.'];
        case 'hosting':
          if (!ok) return ['good', 'Right idea', 'Stronger hosting would have saved the busiest day, but the plan didn’t last that far.'];
          return ['good', all ? 'Fixed it' : 'Smart move', 'For £3,000, the site stayed up on the busiest day. Callum had warned about it: no orders were lost, where £20,000 would have gone.'];
        case 'courier': return ['meh', ok ? 'A small gain' : 'Not enough', 'The second courier cost £2,000, and £1,500 a month more in months 4 and 5, to save £2,500 a month of lost orders. It helped delivery, but it didn’t fix what went wrong.'];
        case 'insure': return ['meh', ok ? 'Second best' : 'Not enough', 'Insurance cost £4,000 and paid £14,000 when the site crashed. But it paid after the damage, where better hosting would have stopped the damage.'];
        case 'temps': return ['bad', ok ? 'Risky' : 'Not enough', 'Making the warehouse team cover the rush saved £3,000 a month, but they were exhausted, and packing mistakes grew in the busiest weeks.'];
        case 'ads': return ['meh', ok ? 'A small gain' : 'Too late', 'Adverts cost £6,000 now and brought £12,000 in months 4 and 5. They did nothing for the cash crunch before then.'];
        case 'freedelivery': return ['bad', 'Made it worse', 'Free delivery cost £18,000 over the two months, and brought in only £12,000 of extra orders. Customers were happy to pay for delivery at Christmas.'];
        case 'extrarange': return ['bad', ok ? 'Wrong time' : 'Made it worse', 'A luxury range tied up £10,000 of stock now, when cash was tightest, to make £17,000 later. It couldn’t help Mistletoe get through the autumn.'];
        case 'loan':
          if (all) return ['meh', 'Not needed', 'With the stock eased and early sales in, the loan only added interest and fees: about £4,000.'];
          return ok ? ['meh', 'Bought time', 'The loan landed in month 3 and carried Mistletoe to Christmas, but left it open to every risk, and the fees ate £4,000.'] : ['bad', 'Too slow', `The loan landed in month 3, but Mistletoe was still paying out, and it went under in month ${r.breach}.`];
      }
      return ['meh', '', ''];
    },
    noMoves: r => `With no moves, the stock bills arrived long before the sales. The balance went past the limit in month ${r.breach}.`,
    clue: 'Both warnings came true. In month 3 Hamper Direct, which had been hinting about cash, demanded payment up front. In month 5 the website crashed on the busiest day, as Callum had warned. Plans on sale or return, and with stronger hosting, were ready for both.',
    lesson: ['Fund the build-up and protect the peak', ['Mistletoe’s {{workingcapital|working capital}} was tied up in stock for months before Christmas, so the forecast failed long before the {{peakseason|peak season}} arrived. Advance boxes brought cash in from customers, and sale or return stopped the stock draining it.', 'The two biggest threats on the Christmas weeks needed their own answer. Better hosting stopped the crash. Loans and free delivery would have added costs without protecting the peak.']],
    best: ideal => `Sell gift boxes in advance, get the stock on sale or return, and pay for stronger hosting. The cash comes early, nothing is paid for until it sells, and the site doesn’t crash. The balance never goes below ${gbp(ideal.lowOwn)}.`,
    bestName: 'advance boxes, sale or return and stronger hosting',
    words: ['workingcapital', 'peakseason', 'saleorreturn', 'insurance', 'loan'],
    terms: {
      peakseason: ['Peak season', 'The short time of year when most of a business’s sales happen. It must be ready for it, with stock, staff and systems, long before the money arrives.'],
      saleorreturn: ['Sale or return', 'A deal where a shop pays a supplier only for the goods it sells, and sends the rest back. It costs the supplier more, but it frees the shop’s cash.'],
      insurance: ['Insurance', 'Paying a small, certain amount to cover a big, uncertain loss. An insurer pays out if the thing you’ve insured against happens, but it can’t stop it happening.']
    },
    peopleWho: 'your warehouse team',
    profitTail: (r, E) => ` Doing nothing would have earned ${gbp(E.FLOOR)}, if Mistletoe had lived to collect it.`,
    everyone: 'customers, staff and suppliers'
  };

  return { terms, days: { mon4: mon, tue4: tue, wed4: wed, thu4: thu, fri4: fri, sat4: sat, sun4: sun } };
};
if (typeof module !== 'undefined') module.exports = WORDS4;
