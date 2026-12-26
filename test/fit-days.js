// Every day of the newer games (The Mix, Pecking Order, Staffroom, Shortcut), played through at a few sizes: each
// day's own words and numbers must fit every screen with no scrolling, nothing may spill sideways, and nothing may
// go wrong in the console. fit.js checks every game at seven sizes on one day; this checks all 56 days.
// Passes: each size as today's game, then the smallest size as practice (an earlier day, with its Practice tag), and
// The Mix once more as a loss (its tallest finished screen). Days run four at a time.
// usage: node test/fit-days.js [sizes] [games] [days]   e.g. node test/fit-days.js 360x640 the-mix,staffroom 0-6
const { open, close, seen, overflow } = require('./ui.js');
const sizes = (process.argv[2] || '360x640,390x844').split(',').map(s => s.split('x').map(Number));
const games = (process.argv[3] || 'the-mix,pecking-order,staffroom,shortcut').split(',');
const span = (process.argv[4] || '0-55').split('-').map(Number);
const days = Array.from({ length: (span[1] ?? span[0]) - span[0] + 1 }, (_, k) => span[0] + k);
const PLAY = Object.fromEntries(games.map(g => [g, require('./play/' + g + '.js')]));
const PAR = +(process.env.PAR || 4);
let probs = 0, snaps = 0;

const EXCL = require('../src/excl.js');
const GID = { 'the-mix': 'mix', 'pecking-order': 'rank', staffroom: 'staff', shortcut: 'path' };
/* the monthly games open only in their own month: the first day that shows puzzle d of the list */
const inMonth = (g, d) => {
  const id = GID[g];
  if (!id) return d;
  const len = require(`../src/${id}/data.js`).length;
  let x = d % 7;
  while (EXCL.period(x).id !== id || EXCL.turn(id, x, len) !== d) x += 7;
  return x;
};
async function one(g, d, [w, h], o) {
  const p = await open({ w, h, save: seen({ pretend: inMonth(g, d) }), hash: g, dark: o.dark });
  /* practice: the game thinks this day isn't today, as when someone plays an earlier day */
  if (o.practice) await p.evaluate(() => { Shell.live = () => false; Shell.render(); });
  const tag = `${w}x${h}${o.dark ? ' dark' : ''}${o.practice ? ' practice' : ''}${o.lose ? ' loss' : ''} ${g} day ${d + 1}`;
  const snap = async name => {
    await p.waitForTimeout(250);
    const v = await overflow(p);
    snaps++;
    if (v.h > 0 || v.clip > 0 || v.wide.length || v.v > 0) {
      probs++;
      console.log(`OVER ${tag} ${name} ${JSON.stringify(v)}`);
      await p.screenshot({ path: `/tmp/shots/days-${g}-d${d + 1}-${w}x${h}${o.practice ? '-practice' : ''}${o.lose ? '-loss' : ''}-${name}.png` }).catch(() => {});
    }
  };
  await snap(g + '-start');
  await PLAY[g](p, snap);
  if (p.errors.length) { probs++; console.log(`ERRORS ${tag}`, p.errors); }
  await p.ctx.close();
}
async function pass(label, list, o = {}) {
  const q = list.slice();
  const before = probs;
  await Promise.all(Array.from({ length: PAR }, async () => { while (q.length) { const [g, d, s] = q.shift(); await one(g, d, s, o); } }));
  console.log(`${probs === before ? 'ok  ' : 'FAIL'} ${label}`);
}
(async () => {
  require('fs').mkdirSync('/tmp/shots', { recursive: true });
  for (const s of sizes) await pass(`${s.join('x')}: ${games.join(', ')}, ${days.length} days`, games.flatMap(g => days.map(d => [g, d, s])));
  const small = sizes[0];
  await pass(`${small.join('x')} practice: ${games.join(', ')}`, games.flatMap(g => days.map(d => [g, d, small])), { practice: true });
  if (games.includes('the-mix')) {
    process.env.PLAY_LOSE = '1';
    await pass(`${small.join('x')} The Mix lost`, days.map(d => ['the-mix', d, small]), { lose: true });
    delete process.env.PLAY_LOSE;
  }
  await close();
  console.log(probs ? `${probs} problems in ${snaps} screens` : `all ${snaps} screens fit`);
  process.exit(probs ? 1 : 0);
})();
