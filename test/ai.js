// The plain-text files for AI assistants: built, same for everyone, and true to the game's data.
// usage: node test/ai.js (run `npm run build` first)
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '..', 'site');
let bad = 0; const ok = (c, m) => { console.log(`${c ? '  ok  ' : '  FAIL'} ${m}`); if (!c) bad++; };
const { facts } = require('../scripts/build-ai.js');
const F = facts();
const full = fs.readFileSync(path.join(SITE, 'llms-full.txt'), 'utf8'), short = fs.readFileSync(path.join(SITE, 'llms.txt'), 'utf8');
const get = fs.readFileSync(path.join(SITE, 'get/index.html'), 'utf8');
ok(short.startsWith('# Turnaround') && short.includes('llms-full.txt'), 'llms.txt has its title and links the full file');
for (const w of F.weeks) for (const d of w) ok(full.includes(d.company), `full text names ${d.company}`);
for (const k of ['shock', 'brk', 'gap', 'mix', 'rank', 'staff', 'path']) ok(F[k].length > 0, `${k} data present`);
ok(full.includes(`${F.jargon.terms} terms`), 'Jargon term count is current');
ok(full.includes(`${F.shock.length} headlines`) && F.shock.every(x => full.includes(x.topic)), 'Shockwave headline count and topics are current');
ok(full.includes(`${F.mix.length} launches`) && full.includes(`${F.path.length} projects`) && full.includes(`Each has ${F.mix.length} daily puzzles`), 'monthly game counts are current');
ok(full.includes(`There are ${F.jargon.days} scheduled daily puzzles`), 'Jargon puzzle count is current');
ok(/stake × \(score − 50\)/.test(full) && full.includes(`£${F.FUND.stakeMax.toLocaleString('en-GB')}`), 'scoring and stake limits stated');
ok(!/\{\{|<[a-z]/.test(full), 'no markup left in the text');
ok(get.includes('application/ld+json') && get.includes('"VideoGame"') && get.includes('llms-full.txt'), 'download page has JSON-LD and the alternate link');
JSON.parse(/<script type="application\/ld\+json">([^<]*)<\/script>/.exec(get)[1]);
ok(!/llms/.test(get.replace(/<link[^>]*>/g, '')), 'the files are not linked in the visible page');
const robots = fs.readFileSync(path.join(SITE, 'robots.txt'), 'utf8');
ok(/GPTBot/.test(robots) === !!require('../package.json').turnaround.searchEngines, 'robots.txt matches the searchEngines setting');
process.exit(bad ? 1 : 0);
