/* Pecking Order: five made-up firms and two or three lines of their figures. Put them in order by the day's
   measure, highest first. Firms are listed in the order they start in; the right order comes from the numbers.
   fx says how the measure is worked out from the columns (see RANK.fx below); unit says how the answer is shown.
   A column is [label, format]: g money, n a count, p a percentage change. 28 days, levels by weekday.
   Every firm here is made up. */
const RANK = [
  /* ---------- week 1 ---------- */
  { lvl: 1, tag: 'Gross margin', measure: 'Gross profit margin', formula: 'gross profit ÷ revenue × 100', fx: 'pct', num: 1, den: 0, unit: '%', cols: [['Revenue', 'g'], ['Gross profit', 'g']],
    firms: [['Tidy Tiles', 'A tile shop', 1000000, 250000], ['Petal Post', 'Flower delivery', 200000, 120000], ['Crumb & Co', 'A bakery', 500000, 200000], ['Handset Hospital', 'Phone repairs', 80000, 56000], ['Gearhead Bikes', 'A bike shop', 300000, 135000]],
    lesson: 'The biggest firm isn’t the most profitable on each sale. Tidy Tiles takes £1m but keeps only 25p of every £1 after paying for its stock. Handset Hospital is tiny, but keeps 70p, because a repair costs little in parts.' },
  { lvl: 2, tag: 'Net margin', measure: 'Net profit margin', formula: 'net profit ÷ revenue × 100', fx: 'pct', num: 1, den: 0, unit: '%', cols: [['Revenue', 'g'], ['Net profit', 'g']],
    firms: [['Lumen Lamps', 'Designer lamps', 250000, 20000], ['Saltmarsh Sailing', 'Sailing lessons', 150000, 27000], ['Copperpot Kitchens', 'Fits kitchens', 900000, 45000], ['Fable Books', 'A bookshop', 120000, -6000], ['Northgate Gym', 'A gym', 400000, 48000]],
    lesson: 'Net profit is what’s left after every cost, not just the stock. A loss gives a negative margin, so Fable Books comes last. Copperpot sells the most but keeps only 5p in every £1: its costs eat almost everything.' },
  { lvl: 3, tag: 'Current ratio', measure: 'Current ratio', formula: 'current assets ÷ current liabilities', fx: 'div', num: 0, den: 1, unit: 'ratio', cols: [['Current assets', 'g'], ['Current liabilities', 'g']],
    firms: [['Ridgeway Coaches', 'Coach trips', 120000, 100000], ['Hopscotch Toys', 'A toy shop', 80000, 40000], ['Pixel Pantry', 'A gaming café', 18000, 24000], ['Meadowbank Dairy', 'Milk and cheese', 45000, 30000], ['Quill & Ink', 'Stationery wholesale', 60000, 20000]],
    lesson: 'The current ratio shows if a firm can pay its bills due within a year. Below 1, like Pixel Pantry, it can’t cover them from what it has. Very high isn’t always good either: it can mean idle cash or too much stock.' },
  { lvl: 3, tag: 'Chairs per worker', measure: 'Labour productivity', formula: 'chairs made ÷ number of workers', fx: 'div', num: 0, den: 1, unit: 'n', cols: [['Chairs a month', 'n'], ['Workers', 'n']],
    firms: [['Cane & Carve', 'Woven cane chairs', 240, 8], ['Snapfit Seating', 'Flat-pack chairs', 3600, 12], ['Oakhaven Chairs', 'Handmade oak chairs', 120, 6], ['Perch Stools', 'Bar stools', 900, 10], ['Swivel & Co', 'Office chairs', 1800, 15]],
    lesson: 'Snapfit’s robots let each worker turn out 300 chairs a month. Oakhaven’s makers manage 20, but every chair is carved by hand and sells for far more. Output per worker is fairest between firms making the same thing.' },
  { lvl: 4, tag: 'ROCE', measure: 'Return on capital employed', formula: 'operating profit ÷ capital employed × 100', fx: 'pct', num: 0, den: 1, unit: '%', cols: [['Operating profit', 'g'], ['Capital employed', 'g']],
    firms: [['Orchard Lane Hotels', 'Two small hotels', 30000, 150000], ['Bluewater Marinas', 'Boat moorings', 50000, 500000], ['Kiln & Co', 'A pottery studio', 12000, 40000], ['Granite Works', 'A stone quarry', 90000, 600000], ['Swiftlane Couriers', 'Parcel delivery', 24000, 96000]],
    lesson: 'ROCE shows how well a firm turns the money invested in it into profit. Granite Works makes the most profit, but needs £600k of capital to do it. Kiln & Co earns 30p a year for every £1 invested: the best return here.' },
  { lvl: 5, tag: 'Acid test', measure: 'Acid test ratio', formula: '(current assets − inventory) ÷ current liabilities', fx: 'acid', unit: 'ratio', cols: [['Current assets', 'g'], ['Inventory', 'g'], ['Current liabilities', 'g']],
    firms: [['Thimble & Thread', 'A fabric shop', 50000, 30000, 25000], ['Marble Run Toys', 'A toy shop', 90000, 72000, 30000], ['Ferryman Taxis', 'A taxi firm', 28000, 2000, 26000], ['Tinkerbyte Software', 'Apps for schools', 60000, 0, 40000], ['Furrow Farm Shop', 'A farm shop', 36000, 12000, 20000]],
    lesson: 'Marble Run Toys has three times as much in current assets as it owes, but most of it is toys on the shelves. Take the stock out and it has 60p for every £1 it owes soon. Tinkerbyte holds no stock, so all of it counts.' },
  { lvl: 4, tag: 'Inventory turnover', measure: 'Inventory turnover', formula: 'cost of sales ÷ average inventory', fx: 'div', num: 0, den: 1, unit: 'times', cols: [['Cost of sales', 'g'], ['Average inventory', 'g']],
    firms: [['Hemline Boutique', 'Women’s clothes', 96000, 12000], ['Early Riser Bakery', 'Fresh bread', 104000, 2000], ['Tick Tock Clocks', 'Antique clocks', 60000, 30000], ['Ripe & Ready', 'A greengrocer', 240000, 10000], ['Petrolhead Parts', 'Car parts', 180000, 30000]],
    lesson: 'Inventory turnover counts how many times a year a firm sells through its stock. Fresh bread goes in a week, so the bakery turns over 52 times. Antique clocks can sit for months, tying up cash that could be used elsewhere.' },

  /* ---------- week 2 ---------- */
  { lvl: 1, tag: 'Profit', measure: 'Profit', formula: 'revenue − total costs', fx: 'sub', unit: 'g', cols: [['Revenue', 'g'], ['Total costs', 'g']],
    firms: [['Lollipop Lane Sweets', 'A sweet shop', 60000, 45000], ['Gizmo Depot', 'Gadgets online', 500000, 520000], ['Muddy Paws Grooming', 'Dog grooming', 40000, 32000], ['Larchwood Campsite', 'Tents and cabins', 200000, 150000], ['Saffron Lane Kitchen', 'An Indian restaurant', 150000, 120000]],
    lesson: 'Profit is what’s left of the revenue once every cost is paid. Gizmo Depot takes the most money of all five, but spends even more, so it makes a loss. A small dog groomer beats it easily.' },
  { lvl: 2, tag: 'Capacity used', measure: 'Capacity utilisation', formula: 'amount used ÷ maximum capacity × 100', fx: 'pct', num: 0, den: 1, unit: '%', cols: [['Used', 'n'], ['Capacity', 'n']],
    firms: [['Gaslight Cinema', 'Seats on a weeknight', 120, 400], ['Duckling Nursery', 'Childcare places', 38, 40], ['Cobblestone Parking', 'Car park spaces', 130, 200], ['Seaview B&B', 'Rooms in March', 6, 8], ['Velvet Rope Theatre', 'Seats on a Saturday', 450, 500]],
    lesson: 'A full nursery or theatre spreads its fixed costs over more customers, so each one costs less to serve. But at 95% there’s no room for one more child. The cinema has 280 empty seats a night: a price offer might fill them.' },
  { lvl: 3, tag: 'Labour turnover', measure: 'Labour turnover', formula: 'staff who left ÷ average staff × 100', fx: 'pct', num: 0, den: 1, unit: '%', cols: [['Staff who left', 'n'], ['Average staff', 'n']],
    firms: [['Cedar Grove Care', 'A care home', 18, 60], ['Lockstep Accountants', 'An accountancy firm', 2, 25], ['Flipside Burgers', 'Fast food', 60, 80], ['Greenhouse Gardens', 'A garden centre', 6, 40], ['Rapid Parcel Depot', 'A parcel hub', 45, 100]],
    lesson: 'Labour turnover shows how many staff leave in a year. High turnover costs money: every leaver must be replaced and trained. Fast food is often high, with young staff passing through. Lockstep’s careers keep people.' },
  { lvl: 3, tag: 'Mark-up', measure: 'Mark-up', formula: '(price − cost) ÷ cost × 100', fx: 'growth', unit: '%', cols: [['Cost', 'g'], ['Price', 'g']],
    firms: [['Dialtone Phones', 'A mobile phone', 300, 360], ['Cornerstone Supplies', 'A bag of cement', 4, 5], ['Stem & Bloom', 'A bouquet', 10, 25], ['Cuppa Corner', 'A cup of coffee', 0.5, 2.5], ['Chunky Knits', 'A hand-knitted jumper', 20, 60]],
    lesson: 'Mark-up compares the profit on an item with its cost, not its price. A coffee costs 50p to make and sells for £2.50: a 400% mark-up. A phone sells for £360 but only £60 above its cost, so phone shops push cases too.' },
  { lvl: 4, tag: 'Gearing', measure: 'Gearing', formula: 'long-term loans ÷ capital employed × 100', fx: 'pct', num: 0, den: 1, unit: '%', cols: [['Long-term loans', 'g'], ['Capital employed', 'g']],
    firms: [['Sunflower Nurseries', 'Plants and seeds', 20000, 200000], ['Highpoint Hotels', 'City hotels', 1500000, 2000000], ['Coder Collective', 'Web design', 0, 80000], ['Tumbleweed Bounce', 'A trampoline park', 180000, 400000], ['Ironbridge Haulage', 'Lorries for hire', 300000, 500000]],
    lesson: 'Gearing shows how much of a firm is funded by long-term loans. Above 50% counts as high: Highpoint has big interest bills and more to fear if rates rise. Coder Collective owes nothing, but grows only as fast as its own profits.' },
  { lvl: 5, tag: 'Receivables days', measure: 'Receivables days', formula: 'receivables ÷ revenue × 365', fx: 'days', num: 1, den: 0, unit: 'days', cols: [['Revenue', 'g'], ['Receivables', 'g']],
    firms: [['Drawing Board Design', 'Logos for firms', 365000, 45000], ['Larder Wholesale', 'Food for shops', 1460000, 120000], ['Spark & Socket', 'Electricians', 292000, 72000], ['Sunnyside Café', 'Breakfasts and lunches', 219000, 0], ['Steelframe Builders', 'Builds offices', 730000, 120000]],
    lesson: 'Receivables days is how long customers take to pay. Builders and electricians often wait two or three months, which squeezes their cash even when profit looks fine. The café is paid at the till, so it waits for nothing.' },
  { lvl: 4, tag: 'Break-even', measure: 'Break-even output', formula: 'fixed costs ÷ (price − variable cost)', fx: 'be', unit: 'n', cols: [['Fixed costs', 'g'], ['Price', 'g'], ['Variable cost', 'g']],
    firms: [['Gondola Pizza', 'Pizzas', 9000, 12, 4.5], ['Saddle Up Riding', 'Riding lessons', 8000, 30, 14], ['Crisp Linen Laundry', 'Washes for hotels', 5000, 10, 2], ['Bluebell Bakes', 'Cupcakes', 6000, 3, 1], ['Turbo Car Wash', 'Car washes', 12000, 8, 2]],
    lesson: 'Break-even depends on fixed costs and on what each sale adds. Turbo has the biggest fixed costs, but Bluebell must sell the most: each cupcake adds just £2 towards its £6,000 of costs, so it needs 3,000 sales.' },

  /* ---------- week 3 ---------- */
  { lvl: 1, tag: 'Market share', measure: 'Market share', formula: 'its sales ÷ sales of the whole market × 100', fx: 'pct', num: 0, den: 1, unit: '%', cols: [['Its sales', 'g'], ['Market sales', 'g']],
    firms: [['Hilltop Taxis', 'Taxis in a market town', 80000, 200000], ['Urban Slice Pizza', 'Pizza in a big city', 300000, 6000000], ['Lantern Inn', 'A village pub', 200000, 250000], ['Seedling Plants', 'A garden centre', 150000, 600000], ['Puffin Isle Ferries', 'Ferries to an island', 900000, 1200000]],
    lesson: 'Urban Slice has the most sales but the smallest share: its city market is huge. The Lantern Inn is small, but it’s the only pub in its village, so it takes 80% of the market and has more say over its prices.' },
  { lvl: 2, tag: 'Sales growth', measure: 'Sales growth', formula: '(this year − last year) ÷ last year × 100', fx: 'growth', unit: '%', cols: [['Last year', 'g'], ['This year', 'g']],
    firms: [['Teeny Threads', 'Children’s clothes', 400000, 420000], ['Solar Sprout', 'Solar panels', 60000, 150000], ['Reel Deal DVDs', 'DVDs and Blu-rays', 150000, 90000], ['Rocket Scooters', 'Electric scooters', 200000, 300000], ['Pawprint Pet Hotel', 'Kennels and cattery', 80000, 100000]],
    lesson: 'Growth is measured against last year, so a small firm can grow fastest. Solar Sprout’s sales went up two and a half times. Reel Deal is in the decline stage of the product life cycle: fewer people buy DVDs each year.' },
  { lvl: 3, tag: 'Payback', measure: 'Payback period', formula: 'cost ÷ cash it brings in each year', fx: 'div', num: 0, den: 1, unit: 'years', cols: [['Cost', 'g'], ['Cash in a year', 'g']],
    firms: [['Batter Up Chippy', 'A new fryer', 12000, 6000], ['Squeaky Clean Vans', 'A new van', 20000, 8000], ['Byte Bunker', 'New gaming PCs', 30000, 20000], ['Hayloft Farm', 'A wind turbine', 400000, 50000], ['Riverbend Water Park', 'A new water slide', 300000, 60000]],
    lesson: 'Payback is how long an investment takes to earn back what it cost. Quicker is less risky: the gaming PCs pay for themselves in 18 months. The wind turbine takes eight years, but it could keep earning for twenty more.' },
  { lvl: 3, tag: 'Cost per T-shirt', measure: 'Average unit cost', formula: 'total costs ÷ number made', fx: 'div', num: 0, den: 1, unit: 'g', cols: [['Total costs', 'g'], ['T-shirts made', 'n']],
    firms: [['Inkspot Tees', 'Printed T-shirts', 45000, 15000], ['Big Print Co', 'Printed T-shirts', 200000, 100000], ['Studio Stitch', 'Embroidered by hand', 30000, 2000], ['Tee Time', 'Printed T-shirts', 12000, 1500], ['Thread Mill', 'Printed T-shirts', 100000, 40000]],
    lesson: 'Economies of scale: the bigger the printer, the less each T-shirt costs. Big Print spreads its machines and rent over 100,000 shirts and buys ink in bulk. Studio Stitch’s hand embroidery costs £15 a shirt.' },
  { lvl: 4, tag: 'ARR', measure: 'Average rate of return', formula: 'average yearly profit ÷ cost × 100', fx: 'pct', num: 0, den: 1, unit: '%', cols: [['Yearly profit', 'g'], ['Cost', 'g']],
    firms: [['Larkspur Florist', 'A delivery van', 3000, 25000], ['Snug Rug Carpets', 'A new website', 4000, 10000], ['Penguin Pools', 'A digger', 6000, 40000], ['Thrillhill Park', 'A rollercoaster', 200000, 800000], ['Nippy Parcels', 'Electric vans', 16000, 80000]],
    lesson: 'ARR compares the yearly profit from an investment with what it costs. The rollercoaster earns far more in pounds, but the cheap website earns 40% of its cost every year, the best return of the five.' },
  { lvl: 5, tag: 'Elasticity', measure: 'Price elasticity of demand', formula: '% change in sales ÷ % change in price (ignore the minus)', fx: 'ped', unit: 'ratio', cols: [['Price change', 'p'], ['Sales change', 'p']],
    firms: [['Night Owl Taxis', 'The only late taxi', 25, -10], ['Truffle & Co', 'Luxury chocolates', 10, -5], ['Forecourt Fuel', 'A petrol station', 10, -2], ['Crinkle Cut Crisps', 'Own-brand crisps', 5, -15], ['Seagull Ices', 'A beach ice cream van', 20, -30]],
    lesson: 'Above 1 is elastic: sales fall faster than the price rises, so revenue drops. Crinkle Cut’s crisps have lots of rivals. Fuel and a late taxi are hard to do without, so their customers keep paying.' },
  { lvl: 4, tag: 'Payables days', measure: 'Payables days', formula: 'payables ÷ cost of sales × 365', fx: 'days', num: 1, den: 0, unit: 'days', cols: [['Cost of sales', 'g'], ['Payables', 'g']],
    firms: [['Harvest Table', 'A restaurant', 146000, 12000], ['Quarry Rock Climbing', 'A climbing wall', 73000, 2000], ['Trolley Town', 'A superstore', 3650000, 600000], ['Kettle Corner Café', 'A small café', 36500, 700], ['Tinker Toolhire', 'Tools to rent', 219000, 27000]],
    lesson: 'Payables days is how long a firm takes to pay its suppliers. Trolley Town uses its size to wait 60 days, which helps its own cash flow but can squeeze the small firms that supply it.' },

  /* ---------- week 4 ---------- */
  { lvl: 1, tag: 'Revenue', measure: 'Revenue', formula: 'price × number sold', fx: 'mul', unit: 'g', cols: [['Price', 'g'], ['Number sold', 'n']],
    firms: [['Bookworm Exchange', 'Second-hand books', 2, 4000], ['Gnome Sweet Gnome', 'Garden ornaments', 40, 100], ['Sweet Tooth Fudge', 'Bags of fudge', 5, 2000], ['Glow Candle Co', 'Scented candles', 12, 1000], ['Paddle Pals', 'Paddleboard hire', 20, 300]],
    lesson: 'Revenue is price × quantity, so a cheap product can bring in more than a dear one if it sells enough: £2 books beat £40 gnomes. Revenue isn’t profit, though. The costs still have to come out of it.' },
  { lvl: 2, tag: 'Contribution', measure: 'Contribution per unit', formula: 'price − variable cost per unit', fx: 'sub', unit: 'g', cols: [['Price', 'g'], ['Variable cost', 'g']],
    firms: [['Mighty Mugs', 'A printed mug', 8, 3], ['Pedal Power Bikes', 'A city bike', 400, 340], ['Tote-ally Bags', 'A canvas bag', 15, 5], ['Soleful Shoes', 'Leather shoes', 90, 45], ['Bake My Day', 'A birthday cake', 18, 6]],
    lesson: 'Contribution is what each sale adds towards the fixed costs, then profit. The bike shop keeps the most per sale, £60, but that’s only 15% of the price. The cake maker keeps £12 of every £18.' },
  { lvl: 3, tag: 'Sales per m²', measure: 'Sales per square metre', formula: 'sales ÷ floor space', fx: 'div', num: 0, den: 1, unit: 'g', cols: [['Sales', 'g'], ['Floor space, m²', 'n']],
    firms: [['Page Turner Books', 'A bookshop', 300000, 100], ['Sofa Kingdom', 'A furniture warehouse', 2000000, 2000], ['Bargain Barn', 'A discount store', 1200000, 600], ['Gilded Jewellers', 'A jeweller', 900000, 60], ['Pocket Pantry', 'A corner shop', 600000, 100]],
    lesson: 'Shops pay rent on every square metre, so sales per m² shows how hard the space works. Rings are small and valuable: the jeweller makes £15,000 from each one. Sofas need room, so the warehouse makes £1,000.' },
  { lvl: 3, tag: 'Absence rate', measure: 'Absence rate', formula: 'days off sick ÷ days that should be worked × 100', fx: 'pct', num: 0, den: 1, unit: '%', cols: [['Days absent', 'n'], ['Days to work', 'n']],
    firms: [['Chatterbox Calls', 'A call centre', 600, 10000], ['Steady Hands Care', 'Home care visits', 900, 9000], ['Gavel Law', 'Solicitors', 75, 5000], ['Brightside Meals', 'School dinners', 160, 2000], ['Rooftop Solar', 'Fits solar panels', 80, 2000]],
    lesson: 'High absence often points to stress, low morale or tough working conditions, and it costs money: cover staff, lost output, missed visits. Carers work hard, long shifts, and Steady Hands loses one day in ten.' },
  { lvl: 4, tag: 'Operating margin', measure: 'Operating profit margin', formula: '(gross profit − overheads) ÷ revenue × 100', fx: 'opm', unit: '%', cols: [['Revenue', 'g'], ['Gross profit', 'g'], ['Overheads', 'g']],
    firms: [['Cobalt Car Hire', 'Cars to rent', 500000, 300000, 250000], ['Muscle Mill Gym', 'A big gym', 400000, 360000, 340000], ['Twisted Pretzels', 'A pretzel kiosk', 100000, 70000, 45000], ['Foldaway Stationery', 'Notebooks and pens', 200000, 80000, 50000], ['Bramley Cider', 'A cider maker', 250000, 150000, 100000]],
    lesson: 'Muscle Mill keeps 90p of every £1 after its direct costs, but rent, staff and machines eat almost all of it: a 5% operating margin. A big gross margin means little if the overheads are huge.' },
  { lvl: 5, tag: 'ROCE', measure: 'Return on capital employed', formula: 'operating profit ÷ (equity + long-term loans) × 100', fx: 'roce', unit: '%', cols: [['Operating profit', 'g'], ['Equity', 'g'], ['Long-term loans', 'g']],
    firms: [['Aurora Cinemas', 'Two cinemas', 90000, 400000, 200000], ['Teacup & Saucer', 'Tea rooms', 45000, 150000, 30000], ['Millpond Flats', 'Flats to rent', 80000, 1000000, 600000], ['Towerline Scaffolds', 'Scaffolding hire', 60000, 100000, 200000], ['Sapphire Spa', 'A day spa', 36000, 300000, 0]],
    lesson: 'Capital employed counts long-term loans as well as the owners’ money. On equity alone, Towerline looks best: £60k on £100k. But £200k of loans funds it too, so its return on the whole £300k is 20%.' },
  { lvl: 4, tag: 'Margin of safety', measure: 'Margin of safety', formula: '(sales − break-even sales) ÷ sales × 100', fx: 'mos', unit: '%', cols: [['Sales', 'n'], ['Break-even', 'n']],
    firms: [['Moonbeam Lanterns', 'Paper lanterns', 1200, 900], ['Hidden Gem Escapes', 'Escape room games', 800, 760], ['Fellside Water', 'Bottled water', 10000, 6000], ['Brushstroke Classes', 'Art classes', 400, 360], ['Crispy Duck Takeaway', 'Chinese takeaway', 5000, 2000]],
    lesson: 'The margin of safety shows how far sales could fall before a firm makes a loss. Hidden Gem is just 40 bookings above break-even, so one quiet month means a loss. Crispy Duck could lose 60% of its sales and still break even.' }
];
/* how each measure is worked out from a firm's figures (v: the columns, in order) */
RANK.fx = {
  pct: (p, v) => (v[p.num] / v[p.den]) * 100,
  div: (p, v) => v[p.num] / v[p.den],
  days: (p, v) => (v[p.num] / v[p.den]) * 365,
  growth: (p, v) => ((v[1] - v[0]) / v[0]) * 100,
  sub: (p, v) => v[0] - v[1],
  mul: (p, v) => v[0] * v[1],
  acid: (p, v) => (v[0] - v[1]) / v[2],
  be: (p, v) => v[0] / (v[1] - v[2]),
  opm: (p, v) => ((v[1] - v[2]) / v[0]) * 100,
  roce: (p, v) => (v[0] / (v[1] + v[2])) * 100,
  mos: (p, v) => ((v[0] - v[1]) / v[0]) * 100,
  ped: (p, v) => Math.abs(v[1] / v[0])
};
RANK.value = (p, f) => RANK.fx[p.fx](p, f.slice(2));
/* the right order: firm indexes, highest first */
RANK.right = p => p.firms.map((f, k) => k).sort((a, b) => RANK.value(p, p.firms[b]) - RANK.value(p, p.firms[a]));
if (typeof module !== 'undefined') module.exports = RANK;
