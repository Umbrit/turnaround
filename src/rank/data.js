/* Pecking Order: five made-up firms and a few lines of their accounts. Put them in order by the day's measure,
   highest first. Firms are listed in the order they start in; the right order comes from the numbers.
   The measure is column num ÷ column den, times 100 when pct is set. Starting version: four measures. */
const RANK = [
  { lvl: 1, tag: 'Gross margin', measure: 'Gross profit margin', formula: 'gross profit ÷ revenue × 100', num: 1, den: 0, pct: true, cols: ['Revenue', 'Gross profit'],
    firms: [['Tidy Tiles', 'A tile shop', 1000000, 250000], ['Petal Post', 'Flower delivery', 200000, 120000], ['Crumb & Co', 'A bakery', 500000, 200000], ['Brightbox', 'Phone repairs', 80000, 56000], ['Gearhead Bikes', 'A bike shop', 300000, 135000]],
    lesson: 'The biggest firm isn’t the most profitable on each sale. Tidy Tiles takes £1m but keeps only 25p of every £1 after paying for its stock. Brightbox is tiny, but keeps 70p, because a repair costs little in parts.' },
  { lvl: 2, tag: 'Net margin', measure: 'Net profit margin', formula: 'net profit ÷ revenue × 100', num: 1, den: 0, pct: true, cols: ['Revenue', 'Net profit'],
    firms: [['Lumen Lamps', 'Designer lamps', 250000, 20000], ['Saltmarsh Sailing', 'Sailing lessons', 150000, 27000], ['Copperpot Kitchens', 'Fits kitchens', 900000, 45000], ['Fable Books', 'A bookshop', 120000, -6000], ['Northgate Gym', 'A gym', 400000, 48000]],
    lesson: 'Net profit is what’s left after every cost, not just the stock. A loss gives a negative margin, so Fable Books comes last. Copperpot sells the most but keeps only 5p in every £1: its costs eat almost everything.' },
  { lvl: 3, tag: 'Current ratio', measure: 'Current ratio', formula: 'current assets ÷ current liabilities', num: 0, den: 1, pct: false, cols: ['Current assets', 'Current liabilities'],
    firms: [['Ridgeway Coaches', 'Coach trips', 120000, 100000], ['Hopscotch Toys', 'A toy shop', 80000, 40000], ['Pixel Pantry', 'A gaming café', 18000, 24000], ['Meadowbank Dairy', 'Milk and cheese', 45000, 30000], ['Quill & Ink', 'Stationery wholesale', 60000, 20000]],
    lesson: 'The current ratio shows if a firm can pay its bills due within a year. Below 1, like Pixel Pantry, it can’t cover them from what it has. Very high isn’t always good either: it can mean idle cash or too much stock.' },
  { lvl: 4, tag: 'ROCE', measure: 'Return on capital employed', formula: 'operating profit ÷ capital employed × 100', num: 0, den: 1, pct: true, cols: ['Operating profit', 'Capital employed'],
    firms: [['Orchard Lane Hotels', 'Two small hotels', 30000, 150000], ['Bluewater Marinas', 'Boat moorings', 50000, 500000], ['Kiln & Co', 'A pottery studio', 12000, 40000], ['Granite Works', 'A stone quarry', 90000, 600000], ['Swiftlane Couriers', 'Parcel delivery', 24000, 96000]],
    lesson: 'ROCE shows how well a firm turns the money invested in it into profit. Granite Works makes the most profit, but needs £600k of capital to do it. Kiln & Co earns 30p a year for every £1 invested: the best return here.' }
];
if (typeof module !== 'undefined') module.exports = RANK;
