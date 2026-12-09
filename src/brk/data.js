/* Breakpoint: a cost card for a made-up firm and a blank break-even chart. Find the output where it breaks even
   (or hits a profit target, or breaks even after a price change). Costs per unit can come in parts to add up. */
const BRK = [
  { lvl: 1, firm: 'Slice Society', what: 'A pizza van', unit: ['pizza', 'pizzas'], per: 'month',
    price: 10, vc: 4, fc: 3000, vcNote: 'dough, toppings and the box', fcNote: 'van lease, pitch fee and insurance',
    q: { type: 'be' }, max: 1000, step: 10, sells: 650 },
  { lvl: 2, firm: 'Wickfield Candles', what: 'Hand-poured candles', unit: ['candle', 'candles'], per: 'month',
    price: 12, vc: 5, fc: 4200, vcNote: 'wax, wick, jar and scent', fcNote: 'workshop rent and wages',
    q: { type: 'be' }, max: 1200, step: 10, sells: 720 },
  { lvl: 3, firm: 'Spoke & Chain', what: 'A bike servicing shop', unit: ['service', 'services'], per: 'month',
    price: 35, vc: 15, fc: 6000, vcNote: 'parts and oil for each service', fcNote: 'rent, a mechanic’s wage and tools',
    q: { type: 'be' }, max: 600, step: 5, sells: 340 },
  { lvl: 3, firm: 'Casebound', what: 'Printed phone cases', unit: ['case', 'cases'], per: 'month',
    price: 18, vc: 10.5, fc: 9000, vcNote: 'blank case, printing and postage', fcNote: 'printer lease, wages and the website',
    q: { type: 'be' }, max: 2400, step: 20, sells: 1500 },
  { lvl: 4, firm: 'Ironworks Gym', what: 'A gym with monthly memberships', unit: ['member', 'members'], per: 'month',
    price: 30, vc: 6, fc: 21600, vcNote: 'towels, app and cleaning for each member', fcNote: 'rent, staff and equipment loans',
    q: { type: 'target', profit: 4800 }, max: 2000, step: 20 },
  { lvl: 5, firm: 'Pebble & Pine', what: 'Handmade soap, sold online', unit: ['bar', 'bars'], per: 'month',
    price: 6, vc: [['Oils and scent', 1.2], ['Wrapping', 0.3], ['Postage', 1.5]], fc: [['Workshop rent', 1200], ['Wages', 3000], ['Website', 300]],
    q: { type: 'target', profit: 1500 }, max: 3000, step: 50 },
  { lvl: 4, firm: 'Blend Bar', what: 'A smoothie kiosk', unit: ['smoothie', 'smoothies'], per: 'month',
    price: 4.5, vc: 1.5, fc: 3600, vcNote: 'fruit, cup and straw', fcNote: 'kiosk rent and wages',
    q: { type: 'price', price: 4 }, max: 2400, step: 20 }
];
if (typeof module !== 'undefined') module.exports = BRK;
