/* Shockwave: one made-up headline a day and five made-up firms. Each firm is helped (up), hurt (down)
   or barely touched (none). Monday is gentle, Saturday is the hardest. Every company here is fictional. */
const SHOCK = [
  {
    lvl: 1, topic: 'Interest rates',
    h: 'Bank of England raises interest rates from 4% to 6%',
    dek: 'Borrowing now costs more and saving pays more. Rates are expected to stay high for a year.',
    firms: [
      ['Keystone Homes', 'Builds new houses. Most buyers need a mortgage.', 'down', 'Mortgages cost more each month, so fewer people can afford a new home and demand falls.'],
      ['Grainger & Hope', 'Has £2 million spare cash in the bank and no loans.', 'up', 'It earns more interest on its cash, and it has no loans that get dearer.'],
      ['Drip Fix Plumbing', 'Mends leaks and boilers. Owes nothing.', 'none', 'A burst pipe still needs fixing, and it pays no interest. Very little changes.'],
      ['Loft & Lounge', 'Sells sofas on monthly finance deals.', 'down', 'Its customers borrow to buy, so each sofa now costs them more and sales fall.'],
      ['Basketful', 'A chain of budget supermarkets.', 'up', 'With loans and mortgages costing more, shoppers have less to spend and switch to cheaper shops.']
    ],
    lesson: 'Higher interest rates hurt borrowers and firms whose customers buy on credit. Savers and budget brands can gain.'
  },
  {
    lvl: 2, topic: 'Exchange rates',
    h: 'Pound falls 15% against the dollar and the euro',
    dek: 'Each pound now buys fewer dollars and euros than it did a month ago.',
    firms: [
      ['Thistledown Tweed', 'Weaves cloth in Scotland and sells most of it to Italy.', 'up', 'Its cloth is now cheaper for Italian buyers paying in euros, so it can sell more.'],
      ['Bramble Coffee', 'A café chain that buys its beans in dollars.', 'down', 'Each sack of beans now costs more pounds, so its costs go up.'],
      ['Minster Gate Hotel', 'A York hotel loved by American tourists.', 'up', 'A UK trip is now cheaper for Americans, so more of them come.'],
      ['Shear Genius', 'A hairdresser in Leeds with local customers.', 'none', 'It buys and sells in pounds, to people nearby. The exchange rate barely touches it.'],
      ['Sunward Holidays', 'Sells package holidays in Spain to UK families.', 'down', 'Spanish hotels and meals are priced in euros, so holidays cost more and fewer families book.']
    ],
    lesson: 'A weaker pound helps exporters and UK tourism, and hurts importers. Remember SPICED: a Strong Pound makes Imports Cheap and Exports Dear.'
  },
  {
    lvl: 3, topic: 'The economy',
    h: 'Recession: the UK economy shrinks for a second quarter',
    dek: 'Unemployment is rising and many people are worried about their jobs.',
    firms: [
      ['Halyard Yachts', 'Builds luxury sailing yachts.', 'down', 'Luxuries are the first things people cut back on when incomes fall.'],
      ['Fix & Mend', 'Repairs phones, shoes and laptops.', 'up', 'People repair what they have instead of buying new, so it gets more work.'],
      ['Wellspring Water', 'Supplies tap water to homes in its area.', 'none', 'Everyone still needs water, whatever the economy is doing.'],
      ['Ever After Weddings', 'Plans big, expensive weddings.', 'down', 'Couples put off or shrink their weddings when money is tight.'],
      ['Penny Pinch', 'A chain of discount shops.', 'up', 'Worried shoppers trade down to cheaper shops.']
    ],
    lesson: 'In a recession, spending on luxuries and big events falls, essentials hold steady, and budget and repair firms can gain.'
  },
  {
    lvl: 3, topic: 'New laws',
    h: 'New law bans plastic takeaway packaging from next year',
    dek: 'Takeaway boxes, cutlery and snack trays must be made from other materials.',
    firms: [
      ['Leafware', 'Makes compostable food boxes from sugarcane.', 'up', 'Every takeaway now needs a non-plastic box, so demand for its boxes jumps.'],
      ['Polytray', 'A factory that makes plastic food trays.', 'down', 'Its main product is being banned. It must change what it makes, or shrink.'],
      ['Crunch Corner', 'A snack maker that packs its crisps in plastic trays.', 'down', 'It must switch packaging, which costs money to set up and may cost more per pack.'],
      ['Bloom Room', 'A florist that already wraps flowers in paper.', 'none', 'It uses no plastic food packaging, so the law changes little for it.'],
      ['Refill Revolution', 'A shop where shoppers bring their own containers.', 'up', 'Shoppers trying to cut plastic may switch to it, and its rivals now face costs it doesn’t.']
    ],
    lesson: 'A new law adds costs for some firms and creates chances for others. Firms that adapt early can win customers.'
  },
  {
    lvl: 4, topic: 'Wages',
    h: 'National Minimum Wage to rise by 10% in April',
    dek: 'About two million of the lowest-paid workers will get a pay rise.',
    firms: [
      ['Silver Birch Care', 'A care home. Most staff earn the minimum wage.', 'down', 'Wages are most of its costs, so a 10% rise hits its profit hard unless it raises fees.'],
      ['Sparkle Auto Wash', 'A fully automatic car wash with one member of staff.', 'none', 'Machines do the work, so its wage bill hardly changes.'],
      ['Checkpoint Systems', 'Sells self-checkout tills to shops.', 'up', 'Shops facing bigger wage bills may buy self-checkouts so they need fewer staff.'],
      ['Golden Wok', 'A takeaway with 12 part-time staff on the minimum wage.', 'down', 'Its wage bill rises by about 10%, so it must raise prices or accept less profit.'],
      ['Fernly Fashion', 'Designs clothes in London. Factories abroad sew them.', 'none', 'Its designers already earn well above the minimum wage, and the sewing happens abroad.']
    ],
    lesson: 'A higher minimum wage hits labour-intensive firms with low-paid staff hardest. Firms that rely on machines barely notice, and some gain.'
  },
  {
    lvl: 5, topic: 'Exchange rates',
    h: 'Pound jumps 12% against the dollar',
    dek: 'Each pound now buys more dollars. Plenty of UK firms buy or sell in the US.',
    firms: [
      ['Blackwater Whisky', 'Sells most of its whisky in the US.', 'down', 'Its whisky now costs Americans more dollars, so US sales fall or it earns fewer pounds a bottle.'],
      ['Circuit Street', 'Imports games consoles from the US to sell in the UK.', 'up', 'Each console now costs fewer pounds to buy, so its costs fall.'],
      ['Atlas Drones', 'Buys its parts in dollars and sells its drones in dollars.', 'none', 'Its costs and its sales both move with the dollar, so the changes mostly cancel out.'],
      ['Riverside Rooms', 'A London hotel that relies on American guests.', 'down', 'A London stay now costs Americans more, so fewer of them visit.'],
      ['Tidewater Travel', 'Sells Florida holidays to UK families.', 'up', 'Florida is now cheaper for UK families, so more of them book.']
    ],
    lesson: 'A strong pound hurts exporters and UK tourism and helps importers. A firm that buys and sells in the same currency is protected: a natural hedge.'
  },
  {
    lvl: 4, topic: 'Technology',
    h: 'Supermarkets launch 30-minute grocery delivery',
    dek: 'Shoppers across the UK can now get a full weekly shop in half an hour, for a £2 fee.',
    firms: [
      ['Corner Stop', 'A convenience shop. Its selling point is being close by.', 'down', 'Being quick and nearby was its edge. Now the big supermarkets are quick too.'],
      ['Zoomr', 'An app that supplies delivery riders to shops.', 'up', 'Supermarkets need far more riders to deliver in 30 minutes.'],
      ['Greenleaf Farm', 'Grows lettuce and sells it to supermarkets.', 'none', 'People eat the same amount of salad. Only the way it reaches them changes.'],
      ['Parkwise', 'Runs multi-storey car parks in town centres.', 'down', 'Fewer people drive into town to shop, so fewer park.'],
      ['Boxwell', 'Makes cool bags and delivery boxes.', 'up', 'Every delivery needs bags and boxes, so its orders grow.']
    ],
    lesson: 'A new technology creates winners and losers along the whole chain, from shops to car parks to packaging.'
  }
];
if (typeof module !== 'undefined') module.exports = SHOCK;
