// Cash Gap: works out again, from each forecast's own table, everything its note, line and lesson claim.
// Used by extras-validate.js. A new forecast needs an entry here: how each figure in its words that isn't in the table
// comes about (nums), and whether what the words say is true (ok).
const sum = v => v.reduce((a, b) => a + b, 0);
/* the closing balances if this much more cash came in (+) or went out (-) each month */
const closes = (t, more) => { let extra = 0; return t.close.map((v, m) => v + (extra += more[m] || 0)); };
const above = (t, more) => closes(t, more).every(v => v >= 0);
const near = (a, b, by) => Math.abs(a - b) <= by;

module.exports = {
  'Sudsy Paws': t => ({ ok: [
    ['only runs short because of the new kit', above(t, [0, 0, 0, t.out2[3]])]] }),
  'Riptide Kayaks': t => ({ nums: [4000], ok: [
    ['short in March and April only', t.close.map(v => v < 0).join() === 'true,true,false,false'],
    ['an overdraft of about £4,000 covers it', above(t, [4000])]] }),
  'Hollow Oak': t => ({ ok: [
    ['June is the slowest month', t.tin[1] === Math.min(...t.tin)],
    ['paying for June’s timber a month later closes the gap', above(t, [0, t.out0[1], -t.out0[1]])],
    ['bigger deposits close it: half as much again', above(t, t.in1.map(v => v / 2))]] }),
  'Starling Studio': t => ({ nums: [2400], ok: [
    ['April’s ads and kit include a £2,400 camera', t.out2[2] > 2400],
    ['buying the camera in May keeps it above zero', above(t, [0, 0, 2400, -2400])]] }),
  'Juniper Juice': t => ({ nums: [11340 - 640], ok: [
    ['short in June and July only', t.close.map(v => v < 0).join() === 'true,true,false,false'],
    ['repayments are £640 a month', t.out2.slice(1).every(v => v === 640)],
    ['paying for the kiosk in two parts closes it', above(t, [5350, 0, -5350])]] }),
  'Moss & Mortar': t => ({ ok: [
    ['every winter month loses cash without the savings', t.net.every((v, m) => v - t.in1[m] < 0)],
    ['the hole gets deeper every month', t.close.every((v, m) => !m || v < t.close[m - 1])]] }),
  'Rookery Records': t => ({ ok: [
    ['August is the only month that makes cash', t.net.map(v => v > 0).join() === 'false,true,false,false']] }),

  'Mirror & Signal': t => ({ nums: [350], ok: [
    ['short in November because of the insurance', above(t, [0, t.out2[1]])],
    ['£350 a month is about a tenth dearer over the year', near(350 * 12 / t.out2[1], 1.1, 0.03)],
    ['at £350 a month it never runs short', above(t, [0, t.out2[1] - 350, -350, -350])]] }),
  'Moonlit Mops': t => ({ nums: [1100], ok: [
    ['the new work earns about £1,100 a month', near(t.in1[2] - (t.out0[2] - t.out0[0]) - (t.out1[2] - t.out1[0]), 1100, 20)],
    ['paid every two weeks, it stays above zero', above(t, [0, t.in1[2] / 2])]] }),
  'High Branch': t => ({ ok: [
    ['nothing is due in June', t.tin[3] === 0],
    ['the second and last thirds of the first treehouse match', t.in1[0] === t.in1[1]],
    ['the treehouse booked in March starts in May', t.in0[0] === t.in1[2]],
    ['half of its last third in June keeps it above zero', above(t, [0, 0, 0, t.in1[2] / 2])]] }),
  'Stingy Jack’s': t => ({ nums: [t.in0[3] / 4], ok: [
    ['pumpkins only sell in October', t.in0.slice(0, 3).every(v => v === 0)],
    ['a quarter of the pumpkins sold in September fills the gap', above(t, [0, 0, t.in0[3] / 4, -t.in0[3] / 4])]] }),
  'Neon Narwhal': t => ({ ok: [
    ['the gap is the late payment', above(t, [0, t.in1[3], 0, -t.in1[3]])],
    ['half up front keeps it above zero', above(t, [t.in1[3] / 2, 0, 0, -t.in1[3] / 2])]] }),
  'Selkie Knitwear': t => ({ nums: [sum(t.in1)], ok: [
    ['the shops in Japan pay two months later', t.in1[0] === 0 && t.in1[1] === 0],
    ['half on shipping keeps it above zero', above(t, [t.in1[2] / 2, t.in1[3] / 2, -t.in1[2] / 2, -t.in1[3] / 2])]] }),
  'Extra Hands': t => ({ ok: [
    ['sales nearly double', near(t.in0[3] / t.in0[0], 1.9, 0.05)],
    ['cash falls every month', t.net.every(v => v < 0)],
    ['the work pays: a month’s temps cost less than the hotels then pay for them', [0, 1, 2].every(m => t.out0[m] < t.in0[m + 1])],
    ['80% of each bill straight away, for a 3% fee, closes the gap', (() => {
      const bill = [...t.in0.slice(1), t.out0[3]]; /* August’s own bill isn’t in the table: it’s at least what the temps cost */
      return t.close.every((v, m) => v + 0.8 * bill[m] - 0.03 * sum(bill.slice(0, m + 1)) >= 0); })()]] }),

  'Bang On': t => ({ ok: [
    ['no fireworks sold in September', t.in0[0] === 0],
    ['paying September’s bill in November keeps it above zero', above(t, [t.out0[0], 0, -t.out0[0]])]] }),
  'Tap & Twirl': t => ({ nums: [1900], ok: [
    ['fees only arrive in September', t.in0.slice(0, 3).every(v => v === 0)],
    ['April’s fees run out in July', t.close[0] >= 0 && t.close[1] < 0],
    ['£1,900 more covers the gap', above(t, [1900])],
    ['what’s left in September lasts to January, only just', near(t.close[3] / (t.tout[3] - t.in1[3]), 3.2, 0.3)]] }),
  'Second Coat': t => ({ nums: [5720], ok: [
    ['last year’s tax plus half as much again', 5720 * 1.5 === t.out2[2]],
    ['the bill is right for a profit of £34,570: 20% tax and 6% National Insurance over £12,570', Math.round((34570 - 12570) * 0.26) === 5720],
    ['a quarter of that profit covers it', 34570 / 4 >= t.out2[2]]] }),
  'Seesaw Playbus': t => ({ nums: [t.in0[3] / 3], ok: [
    ['cash runs out in May', t.close[0] >= 0 && t.close[1] < 0],
    ['paid monthly, it never runs short', above(t, [...Array(3).fill(t.in0[3] / 3), -t.in0[3]])]] }),
  'Bobalong': t => ({ ok: [
    ['30% with the order, 70% before shipping', t.out0[0] / 3 === t.out0[1] / 7],
    ['most boards sell in May', t.in0[3] > sum(t.in0.slice(0, 3))]] }),
  'Porch & Partners': t => ({ ok: [
    ['May has the fewest completions', t.in0[2] === Math.min(...t.in0)]] }),
  'Kettlefold': t => ({ nums: [3, 640 * 3], ok: [
    ['£3 more for each of 640 kettles covers the gap', above(t, [640 * 3])]] }),

  'Meeple & Mug': t => ({ nums: [t.out2[0] / 3], ok: [
    ['short twice, in the rent months', t.close.map(v => v < 0).join() === 'true,false,false,true'],
    ['it only just breaks even', (() => { const y = sum(t.net) + sum(t.out2) - 4 * t.out2[0] / 3; return y > 0 && y < 0.05 * sum(t.tin); })()],
    ['paying monthly keeps it above zero', above(t, t.out2.map(v => v - t.out2[0] / 3))]] }),
  'Slurp Street': t => ({ nums: [4170, 150], ok: [
    ['April’s food and kit include the cooker', near(t.out0[1] - 4170, t.out0[0], 100)],
    ['the VAT is about right: a sixth of three months’ sales, less what it can claim back', near(t.out2[2] / (3 * t.tin[0] / 6), 0.79, 0.05)],
    ['leasing leaves enough for the VAT', above(t, [0, 4170 - 150, -150, -150])]] }),
  'Monogram Mouse': t => ({ ok: [
    ['December’s sales are the highest: its own website’s, and the marketplace’s paid in January', t.in0[2] === Math.max(...t.in0) && t.in1[3] === Math.max(...t.in1)],
    ['gifts, post and wages peak in December', t.out0[2] === Math.max(...t.out0) && t.out1[2] === Math.max(...t.out1)],
    ['most of December’s sales are paid in January', t.in1[3] > t.in0[2]]] }),
  'Flamingo Fairways': t => ({ nums: [6400], ok: [
    ['nothing comes in before October', t.tin[0] === 0 && t.tin[1] === 0],
    ['a month of rent, loan and wages is about £6,400', near(t.out1[1] + t.out2[1], 6400, 50)],
    ['a spare month covers it', above(t, [6400])]] }),
  'Dozy Owl': t => ({ nums: [6500, 5000], ok: [
    ['it loses about £6,500 a month', [0, 1, 2].every(m => near(-t.net[m], 6500, 100))],
    ['just over two months of cash', near(t.open[0] / 6500, 2.2, 0.1)],
    ['£5,000 in March covers the gap', above(t, [0, 0, 5000, -5000])]] }),
  'Smudge & Easel': t => ({ nums: [5240, 6480], ok: [
    ['November pays for October and for itself', 5240 + 6480 === t.out0[2]],
    ['sales peak in December', t.in0[3] === Math.max(...t.in0)],
    ['paying October’s bill in December keeps it above zero', above(t, [0, 0, 5240, -5240])]] }),
  'Lace & Buckle': t => ({ nums: [3000], ok: [
    ['it loses cash with two shops and makes it with one', t.net[0] < 0 && t.net[2] > 0 && t.net[3] > 0],
    ['a £3,000 overdraft covers it', above(t, [3000])],
    ['at May’s pace it’s clear by the end of July', t.close[3] + 2 * t.net[3] >= 0]] })
};
