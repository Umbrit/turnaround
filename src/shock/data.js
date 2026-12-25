/* Shockwave: one made-up headline a day and five made-up firms. Each firm is helped (up), hurt (down)
   or barely touched (none). Monday is gentle, Saturday is the hardest. Every company here is fictional.
   Six weeks, Monday to Sunday. Saved games point into this list, so new headlines go at the END (a whole week at a time, and
   into SHOCK_ORDER below), and a headline already here keeps its place and the order of its firms. */
const SHOCK = [
  {
    lvl: 1, topic: 'Interest rates',
    h: 'Bank of England raises interest rates to 6%',
    dek: 'That’s up from 4% a year ago. Borrowing costs more now, and saving pays more.',
    firms: [
      ['Pebbledash Homes', 'Builds new houses. Most buyers need a mortgage.', 'down', 'Mortgages cost more each month, so fewer people can afford a new home and demand falls.'],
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
    dek: 'Each pound now buys fewer dollars and euros than it did six months ago.',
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
    h: 'Plastic takeaway boxes banned from next year',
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
      ['Beepway', 'Sells self-checkout tills to shops.', 'up', 'Shops facing bigger wage bills may buy self-checkouts so they need fewer staff.'],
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
      ['Old Heron Whisky', 'Sells most of its whisky in the US.', 'down', 'Its whisky now costs Americans more dollars, so US sales fall or it earns fewer pounds a bottle.'],
      ['Circuit Street', 'Sells games consoles in the UK. It buys them in dollars.', 'up', 'Each console now costs fewer pounds to buy, so its costs fall.'],
      ['Whirligig Drones', 'Buys its parts in dollars and sells its drones in dollars.', 'none', 'Its costs and its sales both move with the dollar, so the changes mostly cancel out.'],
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
      ['Topfloor Parking', 'Runs car parks next to town-centre supermarkets.', 'down', 'More people get their food brought to them, so fewer drive in and park.'],
      ['Boxwell', 'Makes cool bags and delivery boxes.', 'up', 'Every delivery needs bags and boxes, so its orders grow.']
    ],
    lesson: 'A new technology creates winners and losers along the whole chain, from shops to car parks to packaging.'
  },
  {
    lvl: 1, topic: 'School meals',
    h: 'Free hot lunches for every primary school pupil',
    dek: 'From September the government will pay for the meals, whatever a family earns.',
    firms: [
      ['Second Helpings', 'Cooks hot lunches for 200 primary schools.', 'up', 'Many more pupils will have a school lunch, and the government pays for every one.'],
      ['Deskside Deli', 'Delivers sandwiches to office workers.', 'none', 'Its customers are adults at work. What schools serve makes no difference to them.'],
      ['Sandhill Veg', 'Grows carrots and peas for school kitchens.', 'up', 'School kitchens have more meals to cook, so they order more vegetables.'],
      ['Cheddarlings', 'Sells mini cheeses made for packed lunches.', 'down', 'Its cheeses go into packed lunches, and many parents will stop making them.'],
      ['Boxy Bear', 'Makes lunchboxes for young children.', 'down', 'Far fewer children will bring a packed lunch, so fewer families need a lunchbox.']
    ],
    lesson: 'When the government pays for something, the firms that supply it gain, and so do their own suppliers. Firms selling what people bought instead lose out.'
  },
  {
    lvl: 2, topic: 'Local jobs',
    h: 'Steelworks to close, costing one town 2,500 jobs',
    dek: 'It’s the town’s biggest employer. Most of the workers will be gone within a year.',
    firms: [
      ['Mo’s Butties', 'Sells hot rolls and tea outside the steelworks gates.', 'down', 'Its customers are the workers, and most of them are about to go.'],
      ['Harbottle Haulage', 'A lorry firm. Most of its loads are steel from this plant.', 'down', 'It’s about to lose the customer that gives it most of its work.'],
      ['Page Two Training', 'Retrains people for new jobs, such as plumbing.', 'up', 'Thousands of workers will need new skills, so more people sign up for its courses.'],
      ['Snoozing Yeti Games', 'A local phone game maker with players worldwide.', 'none', 'Its office is in the town, but its players are all over the world, so sales don’t change.'],
      ['Sink or Swim Kitchens', 'Fits new kitchens in homes around the town.', 'down', 'Families who have lost a wage put off big buys such as a new kitchen.']
    ],
    lesson: 'A big closure spreads. Suppliers lose orders and local shops lose customers, so one firm’s job losses hurt a whole town. It’s the multiplier effect in reverse.'
  },
  {
    lvl: 3, topic: 'Supply chains',
    h: 'Cost of shipping from Asia triples in two months',
    dek: 'Ships are taking a longer route around Africa, which adds up to two weeks to each trip.',
    firms: [
      ['Acorn to Table', 'Makes tables in Devon from British oak.', 'up', 'Rivals’ imported tables now cost more and arrive late, so its own look better value.'],
      ['Toybox Alley', 'Imports big, cheap plastic toys from China.', 'down', 'Shipping is a large part of the cost of a bulky, cheap toy, so it earns less on each one.'],
      ['Two for Joy', 'Sells gold rings made in India. They travel by plane.', 'none', 'Rings are tiny, worth a lot and already come by air, so the cost of ships hardly matters.'],
      ['Hillfoot Bikes', 'Builds bikes in Leeds with frames shipped from Taiwan.', 'down', 'Its frames cost more and turn up late, so it has fewer finished bikes to sell.'],
      ['Jetlag Cargo', 'Flies goods between Asia and Europe.', 'up', 'Firms that can’t wait two extra weeks pay to send their goods by air instead.']
    ],
    lesson: 'Long supply chains save money until something goes wrong. Firms that buy close to home, or ship small and valuable goods, are less exposed.'
  },
  {
    lvl: 3, topic: 'Changing tastes',
    h: 'One in four young adults now never drinks alcohol',
    dek: 'Ten years ago it was one in seven. More of them want a night out that isn’t at a bar.',
    firms: [
      ['The Quiet Pheasant', 'A country pub where most customers are over 60.', 'none', 'Its customers are older, so a change among young adults passes it by.'],
      ['Faux Fizz', 'Makes alcohol-free sparkling wine.', 'up', 'More people want a drink that feels special without the alcohol.'],
      ['Puttering About', 'Runs indoor crazy golf, open until 11pm.', 'up', 'Friends still want a night out, so more of them choose something to do instead.'],
      ['Clearbrook Glass', 'Makes bottles for beer, juice and alcohol-free wine.', 'none', 'Alcohol-free drinks need bottles too, so what it loses on one it gains on another.'],
      ['Neon Lime', 'A student nightclub. Drinks bring in most of its money.', 'down', 'More of its customers want no alcohol, so its biggest earner sells less.']
    ],
    lesson: 'Customers with something in common, such as their age, are a market segment. A trend can change one segment and leave others alone, so ask who each firm sells to.'
  },
  {
    lvl: 4, topic: 'Unemployment',
    h: 'Unemployment falls to its lowest for 50 years',
    dek: 'Nearly everyone who wants a job has one, and firms have a record 1.3 million jobs to fill.',
    firms: [
      ['Grand Parade Hotels', 'Runs 12 seaside hotels. A quarter of its jobs are empty.', 'down', 'So few people are looking for work that it must pay more, or close some of its rooms.'],
      ['Staff & Nonsense', 'A recruitment agency that finds staff for factories.', 'up', 'Firms can’t find workers on their own, so more of them pay an agency to help.'],
      ['Robotomato', 'Grows tomatoes in a greenhouse run by robots.', 'none', 'It needs very few workers, and people buy tomatoes whether jobs are plentiful or not.'],
      ['Friday Flyaway', 'A website that sells weekend city breaks.', 'up', 'More people have a wage coming in, so more of them can pay for a weekend away.'],
      ['Kingside Pawn', 'A pawnbroker. It lends cash against jewellery.', 'down', 'With more people earning, fewer need to borrow against their valuables.']
    ],
    lesson: 'Low unemployment cuts both ways. More people have money to spend, but workers are harder to find and cost more. Firms that need lots of staff feel it most.'
  },
  {
    lvl: 5, topic: 'Tariffs',
    h: 'US puts a 25% tariff on goods made in the UK',
    dek: 'It’s a tax paid when UK goods enter the US. The UK says it won’t tax US goods in return.',
    firms: [
      ['Jute Moon Games', 'Makes games in Dundee that Americans download.', 'none', 'A download never passes through customs, so there’s no tariff to pay.'],
      ['Liberty Belle Sweets', 'Imports American sweets to sell in UK shops.', 'none', 'The tariff is on goods going into the US. Sweets coming the other way cost the same.'],
      ['Skirl Shortbread', 'Bakes in Scotland. Half its biscuits are sold in the US.', 'down', 'Its biscuits now cost Americans more, or it must cut its price. Either way it earns less.'],
      ['Tartan Tins', 'Makes gift tins for Scottish biscuit bakers.', 'down', 'If Scottish bakers sell fewer biscuits in the US, they need fewer tins.'],
      ['Prairie Crumb', 'Bakes shortbread in Kansas for American shops.', 'up', 'British shortbread now costs Americans more, so some will switch to its version.']
    ],
    lesson: 'A tariff is a tax on imports. It protects firms inside the country and hurts exporters abroad, along with their suppliers. Ask which goods, going which way.'
  },
  {
    lvl: 4, topic: 'Shortages',
    h: 'Car factories stop work as microchips run out',
    dek: 'A new car needs over 1,000 chips. Buyers now face a wait of up to a year.',
    firms: [
      ['Cosy Cab Seats', 'Makes seats for new cars.', 'down', 'A car missing one part can’t be finished, so the factories stop ordering seats as well.'],
      ['Nigel’s Nearly New', 'Sells used cars.', 'up', 'Buyers who can’t wait a year choose a used car instead, so it can charge more.'],
      ['New Plate Loans', 'Lends people the money to buy a new car.', 'down', 'Fewer new cars sold means fewer people who need a loan to buy one.'],
      ['Banger Rescue', 'A garage that repairs older cars.', 'up', 'Drivers keep their old cars for longer, and older cars need more repairs.'],
      ['Doubledeck Carriers', 'Takes new cars from the factories to showrooms.', 'down', 'With no new cars leaving the factories, its lorries have nothing to carry.']
    ],
    lesson: 'When one part runs out, every firm that makes, moves or pays for the finished product suffers. Firms selling a substitute, such as used cars or repairs, gain.'
  },
  {
    lvl: 1, topic: 'Energy bills',
    h: 'Gas and electricity prices jump by half',
    dek: 'A typical home now pays about £70 more a month. Firms pay more for energy too.',
    firms: [
      ['Woolly Loft', 'Fits insulation in the lofts of houses.', 'up', 'Insulation keeps the heat in, so more people pay for it to bring their bills down.'],
      ['Mugshot Pottery', 'Bakes mugs and plates in gas ovens.', 'down', 'Its ovens burn gas all day, so every mug now costs more to make.'],
      ['The Balmy Lido', 'Keeps two outdoor pools at 28 degrees all year.', 'down', 'Heating that much water takes a lot of gas, so the pools cost far more to run.'],
      ['Toe Toasties', 'Makes electric blankets.', 'up', 'A blanket costs pennies to run, so more people warm the bed and not the whole house.'],
      ['Tickover MOTs', 'Gives cars the yearly safety test the law demands.', 'none', 'Cars still need their test, and a test uses very little power.']
    ],
    lesson: 'Energy is a cost for every home and nearly every firm. Firms that use a lot of it are squeezed, and firms that help people use less of it gain.'
  },
  {
    lvl: 2, topic: 'Home working',
    h: 'Office staff now work from home two days a week',
    dek: 'That’s the average. Before 2020, most were at their desks all five days.',
    firms: [
      ['Lunch Rush', 'A sandwich shop in a street of city offices.', 'down', 'Fewer office workers in town means fewer lunches to sell.'],
      ['Crease & Desist', 'Dry-cleans suits and work shirts.', 'down', 'Suits stay in the wardrobe on days at home, so there’s less to clean.'],
      ['Lead the Way', 'Walks dogs while their owners are out at work.', 'down', 'Owners who are at home can walk the dog themselves.'],
      ['Rivet Row', 'A factory that makes parts for lorries.', 'none', 'Its staff have to be at the machines, so nothing changes.'],
      ['The Slow Latte', 'A café in a village full of commuters.', 'up', 'People who used to leave at 7am are now at home, and pop in for a coffee.']
    ],
    lesson: 'Where people spend their day decides where they spend their money. New working habits move sales out of city centres and into towns and villages.'
  },
  {
    lvl: 3, topic: 'Viral trends',
    h: 'Viral pistachio bar flies off the shelves across the UK',
    dek: 'Videos of the chocolate have had 100 million views. Pistachios now cost a third more.',
    firms: [
      ['Cocoa Nook', 'Has made a pistachio chocolate bar for years.', 'up', 'Everyone suddenly wants what it already makes. The extra sales easily cover dearer nuts.'],
      ['Spread the Word', 'Makes peanut butter.', 'none', 'Peanuts aren’t pistachios, and nobody swaps their peanut butter for a chocolate bar.'],
      ['Signor Scoop', 'Pistachio ice cream for hotels, at a fixed price.', 'down', 'Its nuts cost a third more, but it can’t raise its price until the deal ends.'],
      ['Caramel Moon', 'Its caramel bar sits on the same shelf as the viral one.', 'down', 'Shoppers spend their treat money on the viral bar instead.'],
      ['Mancha Groves', 'Grows pistachios in Spain and sells them to UK firms.', 'up', 'It sells the same crop at a much higher price.']
    ],
    lesson: 'A craze lifts sales for some firms and costs for others. A firm with a fixed price can be hurt by a trend it has nothing to do with.'
  },
  {
    lvl: 3, topic: 'Insolvency',
    h: 'Budget airline collapses, stranding 100,000 people',
    dek: 'It owed £300 million. Its planes are grounded and every booking is cancelled.',
    firms: [
      ['Tray Table Meals', 'Cooked its in-flight meals, to be paid 60 days later.', 'down', 'It has lost a big customer, and may never be paid for two months of meals.'],
      ['Nightjar Freight', 'Flies parcels overnight for online shops.', 'none', 'It carries parcels, not passengers, and the airline was never its customer.'],
      ['Flip Flop Parking', 'Long-stay parking beside the airline’s main airport.', 'down', 'Most flights there were this airline’s, so far fewer people will need to park.'],
      ['Hop Skip Air', 'A rival airline that flies the same routes.', 'up', 'Travellers need new flights, and with one rival fewer it can charge more.'],
      ['Wingspan Leasing', 'Rents planes to airlines. Twelve were with this one.', 'down', 'The rent stops, and it has to find someone else for twelve planes.']
    ],
    lesson: 'When a firm goes under, the firms it owes money suffer too. Giving trade credit is a kind of lending, and you may not get it back. Rivals pick up the customers.'
  },
  {
    lvl: 4, topic: 'Public spending',
    h: 'High-speed rail line axed to pay for road repairs',
    dek: 'The £30 billion line to the north won’t be built. The money will mend roads instead.',
    firms: [
      ['Evenroad Surfacing', 'Mends roads for local councils.', 'up', 'Councils have more money for repairs, so there’s more work for it to win.'],
      ['Red Kite Railway', 'Runs steam train rides for tourists in Wales.', 'none', 'Its visitors come for a day out, and its own little line was never part of the plan.'],
      ['Northern Arrow Air', 'Flies from London to the north. Trains are its main rival.', 'up', 'Faster trains would have taken many of its passengers. That won’t happen now.'],
      ['Deepmole Tunnels', 'Had the contract to dig the line’s tunnels.', 'down', 'Its biggest job has gone, along with years of work it was counting on.'],
      ['Next Stop Hotels', 'Has just bought land beside one of the planned stations.', 'down', 'The passengers it planned for won’t come, so the land is worth far less to it.']
    ],
    lesson: 'Money spent on one thing can’t be spent on another. That’s opportunity cost. When a government changes its mind, work moves from one set of firms to another.'
  },
  {
    lvl: 5, topic: 'Late payment',
    h: 'Big firms must pay small suppliers within 60 days',
    dek: 'Many take 90 days or more today. Under the new law, late payers will be fined.',
    firms: [
      ['Hem & Haw Uniforms', 'Sells uniforms to big firms that pay in 90 days.', 'up', 'Its money arrives a month sooner, so it has more cash to pay staff and buy cloth.'],
      ['Waitless Finance', 'Lends small firms money against their unpaid invoices.', 'down', 'If small firms are paid sooner, fewer need to borrow while they wait.'],
      ['Colossal Foods', 'A food giant. It pays its suppliers after 90 days.', 'down', 'It must pay a month earlier. That’s a month of free credit gone, so it needs more cash.'],
      ['Shortback Barbers', 'Cuts hair. Customers pay before they leave.', 'none', 'Nobody owes it money, so a law about late payment changes nothing.'],
      ['Pinta & Daughters', 'Delivers milk to small cafés, which pay it every week.', 'none', 'The law is about what big firms owe. Its customers are small, and already pay quickly.']
    ],
    lesson: 'A firm can make a profit and still run out of cash while it waits to be paid. Trade credit helps the firm that owes the money and hurts the one waiting for it.'
  },
  {
    lvl: 4, topic: 'Tourism',
    h: 'City to charge visitors a £5-a-night tourist tax',
    dek: 'Every overnight visitor pays the same £5, whether their room costs £20 or £450.',
    firms: [
      ['Blazer Days', 'A city shop that sells school uniforms.', 'none', 'Its customers live in the city. They don’t need a hotel, so they never pay the tax.'],
      ['The Chandelier', 'A five-star city hotel. Rooms cost £450 a night.', 'none', '£5 is about 1% of the bill. Guests who pay £450 will hardly notice.'],
      ['Meadow End Camping', 'A campsite just outside the city boundary.', 'up', 'Its guests don’t pay the tax, so it looks cheaper next to a night in the city.'],
      ['Cheap Thrills Trips', 'Sells students two nights in the city for £60.', 'down', 'The tax adds £10 to a £60 trip, and a low price is its main selling point.'],
      ['Bunk & Breakfast', 'A city-centre hostel. Beds cost £20 a night.', 'down', 'The tax makes its beds a quarter dearer, and budget travellers count every pound.']
    ],
    lesson: 'A flat tax hits cheap things hardest, because it’s a bigger slice of a small price. Firms with price-sensitive customers feel it most.'
  },
  {
    lvl: 1, topic: 'Population',
    h: 'Births fall to their lowest for almost 50 years',
    dek: 'At the same time, there are more people aged over 75 than ever before.',
    firms: [
      ['Upsy Stairlifts', 'Fits stairlifts for people who find stairs hard.', 'up', 'There are more older people every year, so more homes need a stairlift.'],
      ['Gangway Cruises', 'Runs cruises for people in their seventies.', 'up', 'There are more people of that age every year, so it has more customers to aim at.'],
      ['Dry Spell Nappies', 'Makes nappies and baby wipes.', 'down', 'Fewer babies means fewer nappies to sell.'],
      ['Swotbox', 'Sells A-level revision guides.', 'none', 'Babies born now won’t sit A-levels for about 18 years, so sales won’t change soon.'],
      ['Skyline Squeegee', 'Cleans the windows of office blocks.', 'none', 'Its customers are offices. Their windows get just as dirty as before.']
    ],
    lesson: 'Population changes slowly, so firms can see it coming. That gives them years to change what they sell and who they sell it to.'
  },
  {
    lvl: 2, topic: 'Travel chaos',
    h: 'Volcano ash grounds every UK flight for a sixth day',
    dek: 'Ash can stop a jet engine, so no planes may fly. Ships and trains run as normal.',
    firms: [
      ['Seahorse Ferries', 'Sails to France, Spain and Ireland.', 'up', 'Thousands of people still need to travel, so its ferries fill up.'],
      ['Kittiwake Air', 'An airline with 40 planes.', 'down', 'It has no flights to sell and refunds to pay, but planes and crew still cost money.'],
      ['Terracotta Row', 'Brings in floor tiles from Spain by ship.', 'none', 'Its tiles come by sea, and the ships are still sailing.'],
      ['Rosalita', 'Flies in fresh roses from Kenya every night.', 'down', 'Roses wilt within days, and there’s no other fast way to bring them in.'],
      ['Nodalong', 'Runs an app for video meetings.', 'up', 'Business people who can’t fly meet on screen instead.']
    ],
    lesson: 'A shock to one kind of transport reaches firms you might not expect. The ones that cope best have a plan B, such as a second route or supplier.'
  },
  {
    lvl: 3, topic: 'Trade deals',
    h: 'UK signs trade deal with Brazil and its neighbours',
    dek: 'Import taxes on food and drink sold between them and the UK will be scrapped.',
    firms: [
      ['Samba Steps', 'Runs Brazilian dance classes in Cardiff.', 'none', 'It sells lessons, not food or drink, so there was never an import tax to scrap.'],
      ['Glen Haddie', 'Makes Scotch whisky and sells some of it in Brazil.', 'up', 'Without the import tax, its whisky will be cheaper in Brazilian shops.'],
      ['Rump & Circumstance', 'A steakhouse chain. Beef is its biggest cost.', 'up', 'No import tax and more sellers to choose from should make its beef cheaper.'],
      ['Sackful Coffee', 'Roasts Brazilian beans, already free of import tax.', 'none', 'There was no tax on its beans to scrap, so they cost the same as before.'],
      ['Curlew Beef', 'Raises beef cattle in Herefordshire.', 'down', 'Beef from Brazil can now come in more cheaply, so it faces tougher competition.']
    ],
    lesson: 'Free trade helps exporters and firms that use imports. It hurts firms at home that now have to compete with those imports.'
  },
  {
    lvl: 3, topic: 'Online safety',
    h: 'Under-16s to be banned from social media',
    dek: 'The big apps must check every user’s age. Messaging apps aren’t part of the ban.',
    firms: [
      ['Payday Penguin', 'Sells payroll software to bosses it finds online.', 'none', 'Its customers are adults who run firms, and they’ll still see its adverts.'],
      ['Pout Loud', 'Sells lip gloss to young teens with short videos.', 'down', 'It loses its main way of reaching the people who buy from it.'],
      ['Candlecount', 'Makes software that checks how old users are.', 'up', 'Every big app will have to check ages, so they need what it sells.'],
      ['Bubblegum Weekly', 'A printed magazine for teenagers, full of adverts.', 'up', 'Brands that can’t reach teenagers on the apps will pay for space in its pages.'],
      ['Chinwag Mobile', 'Sells phone contracts to families.', 'none', 'Teenagers still need a phone for calls, messages and games.']
    ],
    lesson: 'Relying on one way to reach customers is a risk. When the rules change, the money firms spend on adverts doesn’t vanish. It moves somewhere else.'
  },
  {
    lvl: 4, topic: 'Automation',
    h: 'New AI answers phone calls for 10p a time',
    dek: 'It can take orders and book tables. Paying a person to do it costs about £5 a call.',
    firms: [
      ['Earful Headsets', 'Makes headsets for call centre staff.', 'down', 'Fewer people answering calls means fewer headsets.'],
      ['Dial-a-Dumpling', 'A takeaway that misses half its calls on a Friday night.', 'up', 'The AI can take every call at once, so it stops losing orders.'],
      ['Hold the Line', 'A call centre. Other firms pay its 900 staff to take calls.', 'down', 'Its customers can get the same job done for a fraction of the price.'],
      ['Warmrack', 'Rents out powerful computers in a data centre.', 'up', 'AI needs huge computing power, so more firms pay to use its machines.'],
      ['The Natter Line', 'A phone friendship club for older people living alone.', 'none', 'Members ring because they want to talk to a person. AI can’t offer them that.']
    ],
    lesson: 'New technology replaces some work and makes other work cheaper. Ask whether a firm sells the job the machine now does, or pays for it.'
  },
  {
    lvl: 5, topic: 'Inflation',
    h: 'Inflation hits 9%, the highest for 40 years',
    dek: 'Food, fuel and materials all cost far more, and wages aren’t keeping up with prices.',
    firms: [
      ['Shedload Storage', 'Rents out warehouses. Rents rise with inflation.', 'none', 'Its costs go up, but its rents go up just as fast, so its profit keeps pace.'],
      ['Cornice Builders', 'Is building a school for a price agreed two years ago.', 'down', 'Its costs have jumped but its price is fixed, so its profit shrinks or disappears.'],
      ['Gusty Ridge Wind Farm', 'Its price rises with inflation. The cost of its loan is fixed.', 'up', 'Its income goes up with prices, but the wind is free and its loan costs the same.'],
      ['Last Day Larder', 'Sells food close to its best-before date at half price.', 'up', 'With wages falling behind prices, more shoppers go looking for bargains.'],
      ['The Tin Nightingale', 'A chain of mid-price restaurants.', 'down', 'Food and energy cost it more, just as customers cut back on eating out.']
    ],
    lesson: 'Inflation squeezes firms whose prices are fixed while their costs rise. Firms whose prices go up with inflation are protected. The contract decides.'
  },
  {
    lvl: 4, topic: 'Bank loans',
    h: 'Banks cut back on lending to small firms',
    dek: 'New loans are harder to get, and many overdrafts are being made smaller.',
    firms: [
      ['Plumpillow Beds', 'Its overdraft pays its staff until hotels pay for their beds.', 'down', 'With a smaller overdraft it could run out of cash, even though it makes a profit.'],
      ['Foam Alone', 'A café that needs a loan to open a second branch.', 'down', 'Without the loan, its plan to grow has to wait.'],
      ['Pass the Hat', 'A website where the public can invest in small firms.', 'up', 'Firms turned down by their bank look for other ways to raise money.'],
      ['Rainy Day Bakes', 'Owes nothing. It pays for new ovens out of its own profit.', 'none', 'It doesn’t borrow, so what the banks do hardly matters to it.'],
      ['Borrowed Time Tools', 'Rents machines to small firms by the month.', 'up', 'Firms that can’t borrow to buy a machine can rent one instead.']
    ],
    lesson: 'A bank loan is only one source of finance. When loans dry up, firms turn to investors, leasing or their own profit. Firms with no other choice are stuck.'
  },
  {
    lvl: 1, topic: 'Town centres',
    h: 'Council doubles parking charges in the town centre',
    dek: 'Two hours will cost £4, up from £2. Out-of-town shops still offer free parking.',
    firms: [
      ['Midnight Rolls', 'A night bakery that supplies supermarkets.', 'none', 'Its rolls go out by lorry at night, so no customer ever has to park.'],
      ['Park & Glide', 'Runs buses into town from a free car park.', 'up', 'Leaving the car and catching the bus is now the cheaper choice.'],
      ['Bobbin Street', 'Sells wool and fabric on the high street.', 'down', 'Some shoppers who drive in will stop coming, or go where parking is free.'],
      ['Fourways Park', 'An out-of-town shopping park with 900 free spaces.', 'up', 'Its free parking is now an even better reason to shop there.'],
      ['Haddock & Happiness', 'A chip shop on a housing estate. Everyone walks there.', 'none', 'Its customers live round the corner, so town-centre parking doesn’t matter to them.']
    ],
    lesson: 'Location matters, and so does the cost of getting there. When a visit costs more, customers go somewhere easier or cheaper to reach.'
  },
  {
    lvl: 2, topic: 'Green grants',
    h: 'Homeowners offered £2,000 towards solar panels',
    dek: 'The grant is for panels fitted on house roofs. It will run for three years.',
    firms: [
      ['Brightslate Solar', 'Fits solar panels on house roofs.', 'up', 'Panels now cost homeowners £2,000 less, so more of them will buy.'],
      ['Twinkle Path', 'Makes solar lights for gardens.', 'none', 'The grant only covers panels on roofs, so its garden lights cost the same as before.'],
      ['Hearthline Energy', 'Sells electricity to homes.', 'down', 'Homes with panels make some of their own electricity, so they buy less from it.'],
      ['Top Rung Scaffolds', 'Puts up scaffolding for roof jobs.', 'up', 'Most roofs need scaffolding before panels go on, so more panels means more work.'],
      ['Class of Watts', 'Teaches electricians to fit solar panels.', 'up', 'Fitters need more trained staff to keep up, so more people book its courses.']
    ],
    lesson: 'A subsidy makes something cheaper, so demand rises. The gain spreads to the firms that help do the job. Check what it covers: a similar product may get nothing.'
  },
  {
    lvl: 3, topic: 'Food prices',
    h: 'Wheat prices jump 40% after a terrible harvest',
    dek: 'Bad weather has ruined wheat crops across Europe and Canada.',
    firms: [
      ['Goldacre Farm', 'Grows wheat in Norfolk. Its own harvest was normal.', 'up', 'It has as much wheat to sell as usual, and a much higher price for it.'],
      ['Penne Lane', 'Makes dried pasta.', 'down', 'Pasta is made from wheat, so its main ingredient now costs far more.'],
      ['Mash Hit Crisps', 'Makes crisps from British potatoes.', 'none', 'Crisps are made from potatoes, so the price of wheat hardly touches it.'],
      ['Basmati Bros', 'Imports rice for supermarkets.', 'up', 'As pasta and bread get dearer, some shoppers buy more rice instead.'],
      ['Crackling Hill', 'Raises pigs and buys in all their feed.', 'down', 'Pigs eat a lot of wheat. Feed is its biggest cost, and that has jumped too.']
    ],
    lesson: 'A dearer raw material is felt all along the chain, from the field to pasta, pig feed and bacon. Firms selling a substitute can gain.'
  },
  {
    lvl: 3, topic: 'Fashion',
    h: 'Second-hand clothes sales jump by a third in a year',
    dek: 'Selling apps now have millions of UK users, who post clothes to each other every day.',
    firms: [
      ['Hard Hat Hut', 'Sells safety boots and jackets to building firms.', 'none', 'Building sites need safety gear that meets the rules, so they keep buying it new.'],
      ['Hatchway Lockers', 'Runs parcel lockers outside shops.', 'up', 'Everything sold on an app has to be posted, and lockers make that easy.'],
      ['Flash Rack', 'Sells new £6 tops made to last one summer.', 'down', 'For the same money, shoppers can now get a better top second-hand.'],
      ['Loomsbury Cloth', 'Makes cheap fabric for fashion brands.', 'down', 'If brands sell fewer new clothes, they order less fabric.'],
      ['Needles to Say', 'Repairs and alters clothes.', 'up', 'Used clothes often need mending, or making to fit their new owner.']
    ],
    lesson: 'Social trends change what feels normal. Buying second-hand helps firms that move, mend or resell things, and hurts those that rely on selling new.'
  },
  {
    lvl: 4, topic: 'Cheap imports',
    h: 'Cheap parcels from abroad to lose their tax break',
    dek: 'Goods worth under £135 come in free of import tax today. That ends next year.',
    firms: [
      ['Zibzab', 'An app that posts £5 gadgets from China to UK homes.', 'down', 'The tax makes its gadgets dearer, and low prices are the main reason people use it.'],
      ['Caru Spoons', 'Posts Welsh love spoons to buyers in America.', 'none', 'The change is about parcels coming into the UK. Its parcels are going out.'],
      ['Plugs Galore', 'UK shops that import in bulk and pay the tax.', 'up', 'Its overseas rivals lose their price advantage, so more shoppers come back to it.'],
      ['Tarn End Fudge', 'Posts its own fudge to homes around the UK.', 'none', 'Its parcels start and end in the UK, so there’s no import tax to pay.'],
      ['Whimsy Cart', 'A UK website. A factory in China posts out each order.', 'down', 'It looks like a UK shop, but each order comes in from China and will now be taxed.']
    ],
    lesson: 'A tax break for one kind of seller is a handicap for its rivals. To see who pays, ask where the goods come from, not where the website is.'
  },
  {
    lvl: 5, topic: 'Taxes',
    h: 'Tax on company profits to rise from 25% to 28%',
    dek: 'It’s called corporation tax, and companies pay it on the profit they make.',
    firms: [
      ['Tally Ho Tax', 'Accountants who help companies plan their tax.', 'up', 'When tax goes up, more companies pay for advice on how to deal with it.'],
      ['Lockett & Key', 'Makes door locks. It made £4 million profit last year.', 'down', 'It keeps less of its profit, so there’s less to invest or share with its owners.'],
      ['Kiteframe Labs', 'A start-up that won’t make a profit for three years.', 'none', 'The tax is a slice of profit. With no profit yet, it has nothing to pay.'],
      ['Gatepost Estates', 'Rents UK factory space to firms from abroad.', 'down', 'With a higher tax on profits here, some firms will choose another country instead.'],
      ['Hedge Fun', 'A gardener who works as a sole trader.', 'none', 'Sole traders pay income tax instead, so this rise doesn’t touch the business.']
    ],
    lesson: 'Only companies pay corporation tax, and only when they make a profit. A sole trader or a firm making a loss pays none. Check who a tax is really on.'
  },
  {
    lvl: 4, topic: 'Patents',
    h: 'Patent runs out on the UK’s best-selling allergy pill',
    dek: 'Until today, only its inventor could sell it. Now any drug company can make a copy.',
    firms: [
      ['Minty Molar', 'Makes toothpaste. Its own patent lasts until 2040.', 'none', 'Each patent covers one invention. One running out doesn’t affect another.'],
      ['Fennimore Medicines', 'Invented the pill. It brings in 60% of its sales.', 'down', 'Rivals can sell the same medicine for less, so it must cut its price or lose sales.'],
      ['Sniffle Stop', 'Makes a rival allergy spray.', 'down', 'The pill is about to get much cheaper, so some of its customers will switch.'],
      ['Samewell', 'Makes low-cost copies of medicines.', 'up', 'It can now make a popular pill that it was never allowed to copy before.'],
      ['Pestle Chemists', 'A chain of chemists that sells the pill.', 'up', 'Several makers will now compete to supply the pill, so it can buy it for less.']
    ],
    lesson: 'A patent makes an inventor the only seller for up to 20 years, which helps pay for the research. When it ends, rivals arrive and prices fall.'
  },
  {
    lvl: 1, topic: 'Fuel prices',
    h: 'Petrol and diesel prices jump 25% in three months',
    dek: 'Filling a family car now costs about £20 more. Prices are expected to stay high.',
    firms: [
      ['Townline Trams', 'Runs electric trams across a busy city.', 'up', 'Its trams don’t use petrol, and more drivers will leave the car at home to save money.'],
      ['Whirr Bikes', 'Sells electric bikes.', 'up', 'Driving costs more, so more people look for a cheaper way to get to work.'],
      ['Carry the One', 'Teaches maths to pupils over video calls.', 'none', 'Nobody drives to its lessons, and it uses no fuel.'],
      ['Longmile Lorries', 'Moves goods around the UK in 60 diesel lorries.', 'down', 'Fuel is one of its biggest costs, so every trip now costs it more.'],
      ['Far Field Café', 'A café ten miles from town. Everyone comes by car.', 'down', 'The drive now costs more, so fewer people make a special trip for cake.']
    ],
    lesson: 'Fuel is a cost for firms and for their customers. When it jumps, firms that move goods or rely on drivers lose, and cheaper ways to travel gain.'
  },
  {
    lvl: 2, topic: 'Cyber attack',
    h: 'Hackers shut supermarket website for six weeks',
    dek: 'It can’t take online orders. Its shops are open, but some shelves are empty.',
    firms: [
      ['Dunkable', 'Makes fresh dips. This chain buys 70% of them.', 'down', 'Its biggest customer is ordering less, and fresh dips can’t sit in a warehouse.'],
      ['Well Heeled', 'A shoe repair shop. It keeps its bookings in a notebook.', 'none', 'It isn’t online and doesn’t sell to supermarkets, so the attack doesn’t touch it.'],
      ['Fairacre', 'A rival supermarket that also sells online.', 'up', 'Shoppers who can’t get their order go to a rival, and some of them will stay.'],
      ['Knock Knock Couriers', 'Delivers this chain’s online orders in its vans.', 'down', 'With no online orders, its vans have nothing to deliver.'],
      ['Moatkeeper', 'Protects firms’ computers from hackers.', 'up', 'Other firms have seen what can happen, so more of them pay to be protected.']
    ],
    lesson: 'Relying on technology brings risk as well as speed. When one big firm stops, its suppliers stop too. A small firm is safer with more than one large customer.'
  },
  {
    lvl: 3, topic: 'Housing',
    h: 'House sales slump after tax on moving home goes up',
    dek: 'Buyers now pay about £5,000 more in stamp duty, so many families are staying put.',
    firms: [
      ['Key Change', 'An estate agent. It’s paid each time it sells a house.', 'down', 'Fewer sales means fewer fees.'],
      ['Stairwell Shine', 'Cleans the stairs and lifts in council flats.', 'none', 'The council pays it to clean, whether anyone moves or not.'],
      ['Easy Does It Removals', 'Moves families’ furniture to their new homes.', 'down', 'Fewer people are moving, so there are fewer vans to fill.'],
      ['Loftier', 'Turns lofts into extra bedrooms.', 'up', 'Families who don’t want to pay the tax make more room where they are.'],
      ['Barefoot Carpets', 'Sells carpets to people who have just moved in.', 'down', 'Fewer people moving in means fewer floors to carpet.']
    ],
    lesson: 'Some things are bought together. When house sales fall, so does everything that goes with a move, from vans to carpets. These are complementary goods.'
  },
  {
    lvl: 3, topic: 'Ticket touts',
    h: 'Reselling gig tickets for a profit to be made illegal',
    dek: 'Fans can still sell on a ticket they can’t use, but only for the price they paid.',
    firms: [
      ['Encore Rooms', 'A hotel next to a 20,000-seat arena.', 'none', 'The gigs still fill up. The same number of fans need a bed, whoever sold them a ticket.'],
      ['Fansy That', 'An app where fans sell on tickets for what they paid.', 'up', 'This will be the only legal way to resell, and it already works like this.'],
      ['Namecheck', 'Makes phone tickets that carry the buyer’s name.', 'up', 'Venues need a way to check who a ticket belongs to, so more of them buy its system.'],
      ['Front Row Flip', 'A resale site. It takes a cut of whatever price a ticket gets.', 'down', 'Tickets can’t be sold on for big money any more, so its cut shrinks.'],
      ['The Velvet Flea', 'An old cinema. Tickets are £6 and it never sells out.', 'none', 'Nobody pays extra for a seat they can buy at the door, so there are no touts.']
    ],
    lesson: 'Consumer laws protect buyers from unfair deals. They can end one way of making money overnight, and reward firms that were already playing fair.'
  },
  {
    lvl: 4, topic: 'Clean air',
    h: 'City to charge older diesel vans £12 a day',
    dek: 'The charge starts in March. Electric and newer diesel vans can still drive in for free.',
    firms: [
      ['Pipe Down Plumbing', 'Works all over the city, in ten old diesel vans.', 'down', 'Its vans will cost £120 a day more to run, unless it pays to replace them.'],
      ['Wheelie Quick', 'Delivers parcels around the city by cargo bike.', 'up', 'It pays nothing, so it can beat the price of a rival with an old van.'],
      ['White Van Stan', 'Sells older diesel vans to small firms in the city.', 'down', 'Few firms want to buy a van that they’d have to pay to drive.'],
      ['Hush Vans', 'Rents out electric vans by the month.', 'up', 'Firms with old vans need a way to avoid the charge, and renting is a quick one.'],
      ['Crumbledown Bakery', 'Delivers bread to villages in an old diesel van.', 'none', 'Its van is old enough to be charged, but it never drives into the city.']
    ],
    lesson: 'Dirty air costs everyone who breathes it, not just the firm that made it. That’s an external cost. A charge makes the firm pay, so cleaner firms gain an edge.'
  },
  {
    lvl: 5, topic: 'Business rates',
    h: 'Tax on shops cut, but big warehouses must pay more',
    dek: 'The tax is called business rates. Firms pay it on the buildings they use. It changes in April.',
    firms: [
      ['The Marble Run', 'A toy shop on a high street.', 'up', 'Its rates bill falls, so its fixed costs are lower every month.'],
      ['Parcelopolis', 'Sells everything online, from six giant warehouses.', 'down', 'It has no shops to save on, and its warehouses now cost more to run.'],
      ['Sprinkles Ahoy', 'Sells ice cream from three vans by the sea.', 'none', 'Business rates are a tax on buildings, and a van isn’t one.'],
      ['Cobble Yard', 'Owns 40 high-street shops and rents them out.', 'up', 'Shops are cheaper to run, so fewer stand empty and more firms want to rent one.'],
      ['Bigshed Property', 'Builds giant warehouses and rents them out.', 'down', 'Its buildings now cost firms more to use, so fewer firms will want one.']
    ],
    lesson: 'Business rates are a fixed cost: a firm pays them however much it sells. Look at which buildings a firm uses, then think about who rents them out.'
  },
  {
    lvl: 4, topic: 'Mergers',
    h: 'Two giant supermarkets agree to merge',
    dek: 'Together they’ll have 2,000 shops, with one name and one head office.',
    firms: [
      ['Churnwell Dairy', 'A small dairy. It sells yoghurt to both supermarkets.', 'down', 'It now has one big buyer, not two, so that buyer can push for a lower price.'],
      ['Mop & Glory', 'Cleans the head office of one of the supermarkets.', 'down', 'The new firm needs only one head office, so this one may close.'],
      ['A Good Sign', 'Makes shop signs.', 'up', 'About a thousand shops are changing their name, and each one needs new signs.'],
      ['Fine Print Law', 'Lawyers who work on big company deals.', 'up', 'A deal this size takes months of legal work.'],
      ['Extra Time Hot Dogs', 'Sells hot dogs outside football grounds.', 'none', 'It doesn’t sell to supermarkets or compete with them, so little changes.']
    ],
    lesson: 'A merged firm can save money by sharing one head office and buying in bulk. That’s economies of scale. Its suppliers lose power, because they have fewer buyers.'
  }
];

/* What a day with no saved game plays: day 0 the first place here, day 1 the second, and round again after the last.
   The list had only its first seven headlines until 25 December 2026 (day 18). The 35 added then start on that day and all
   come before those seven are seen again. Every headline stays on its own weekday, so Monday is always gentle. */
const SHOCK_ORDER = [
  35, 36, 37, 38, 39, 40, 41,
  7, 8, 9, 10, 4, 5, 6,
  0, 1, 2, 3, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, 32, 33, 34
];
if (typeof module !== 'undefined') { module.exports = SHOCK; SHOCK.ORDER = SHOCK_ORDER; }
