/* Breakpoint: a cost card for a made-up firm and a blank break-even chart. Find the output where it breaks even
   (or hits a profit target, or breaks even after a price change). Costs per unit can come in parts to add up. */
const BRK = [
  { lvl: 1, firm: 'Slice Society', what: 'A pizza van', unit: ['pizza', 'pizzas'], per: 'month',
    price: 11.5, vc: 4.85, fc: 3990, vcNote: 'dough, toppings and the box', fcNote: 'van lease, pitch fee and insurance',
    q: {}, max: 1200, step: 10, sells: 780 },
  { lvl: 2, firm: 'Wickfield Candles', what: 'Hand-poured candles', unit: ['candle', 'candles'], per: 'month',
    price: 14.95, vc: 6.2, fc: 5775, vcNote: 'wax, wick, jar and scent', fcNote: 'workshop rent and wages',
    q: {}, max: 1200, step: 10, sells: 840 },
  { lvl: 3, firm: 'Spoke & Chain', what: 'A bike servicing shop', unit: ['service', 'services'], per: 'month',
    price: 42.5, vc: [['Parts', 11.4], ['Oil', 4.35], ['Rags', 1]], fc: [['Rent', 2350], ['Mechanic', 4820], ['Tools', 2100]],
    q: {}, max: 800, step: 5, sells: 455 },
  { lvl: 3, firm: 'Casebound', what: 'Printed phone cases', unit: ['case', 'cases'], per: 'month',
    price: 19.5, vc: 11.3, fc: 11900, vcNote: 'blank case, printing and postage', fcNote: 'printer lease, wages and the website',
    q: { fcAdd: 1548, ask: 'The printer lease rises by <b>£1,548</b>. How many cases to <b>break even</b> now?' }, max: 3000, step: 20, sells: 2100 },
  { lvl: 4, firm: 'Ironworks Gym', what: 'A gym with monthly memberships', unit: ['member', 'members'], per: 'month',
    price: 32.5, vc: 7.15, fc: [['Rent', 11200], ['Staff', 14390], ['Loans', 3400]], vcNote: 'towels, app and cleaning for each member',
    q: { profit: 6500 }, max: 2400, step: 20 },
  { lvl: 5, firm: 'Pebble & Pine', what: 'Handmade soap, sold online', unit: ['bar', 'bars'], per: 'month',
    price: 7.2, vc: [['Oils', 1.45], ['Wrap', 0.35], ['Postage', 1.7]], fc: [['Rent', 1350], ['Wages', 3120], ['Site', 380]],
    q: { price: 6.8, vcAdd: 0.4, profit: 2400, ask: 'Postage is <b>£0.40</b> dearer, so the price drops to <b>£6.80</b>. How many bars for <b>£2,400 profit</b>?' }, max: 4000, step: 50 },
  { lvl: 4, firm: 'Blend Bar', what: 'A smoothie kiosk', unit: ['smoothie', 'smoothies'], per: 'month',
    price: 4.95, vc: 1.65, fc: 3500, vcNote: 'fruit, cup and straw', fcNote: 'kiosk rent and wages',
    q: { price: 4.4, fcAdd: 625, ask: 'The price drops to <b>£4.40</b> and a part-timer adds <b>£625</b> a month. Where does it break even?' }, max: 3000, step: 20 }
];
if (typeof module !== 'undefined') module.exports = BRK;
