// The tutorial: a new player is offered it once, it plays start to finish at every size, the guide answers every choice,
// every way out leads back to Today, and nothing in it is saved. usage: node test/tutorial.js [WxH,...]
const { open, close, seen, overflow } = require('./ui.js');
const { SAY } = require('../src/tutorial/case.js');
const sizes = (process.argv[2] || '360x640,375x667,390x664,390x844,412x915,768x1024,1280x800').split(',');
const NOW = Date.UTC(2026, 11, 25, 12), TODAY = 18; /* a Friday, so Monday's gentler case is four days back */
const fails = [];
/* parts run side by side to save time, each with its own ok(), so what it prints stays together */
const part = async (name, f) => {
  const out = [];
  await f((c, m, x) => { if (!c) fails.push(`${name}: ${m}`); out.push((c ? '  ok  ' : '  FAIL ') + m + (c || x === undefined ? '' : ' ' + JSON.stringify(x))); });
  console.log(`\n${name}\n${out.join('\n')}`);
};
const norm = t => t.replace(/\u2060/g, '').replace(/\u00a0/g, ' ').trim(); /* the game's own joiners and fixed spaces */
const said = async p => norm(await p.$eval('#coach p', e => e.innerText));
const mood = p => p.$eval('#coach', e => (e.classList.contains('yes') ? 'yes' : e.classList.contains('no') ? 'no' : ''));
const view = p => p.evaluate(() => Shell.view);
const sheet = p => p.evaluate(() => (Shell.sheetOpen ? document.getElementById('sheet').innerText : ''));
const saves = p => p.evaluate(() => JSON.stringify([Store.D.days, Store.D.badges || {}, Shell.fund(), Shell.streak()]));
const EMPTY = JSON.stringify([{}, {}, 100000, 0]);
const play = p => p.click('#sheet [data-act=tut]').then(() => p.waitForTimeout(120));

async function toMoves(p) {
  for (let k = 0; k < 4; k++) { await p.click('#bnext'); await p.waitForTimeout(60); }
  await p.click('.opt[data-id=timing]'); await p.click('#next'); await p.waitForTimeout(60);
}
async function finish(p, move, stake) {
  await p.click(`#mv-${move} .mv-hit`); await p.click('#next'); await p.waitForTimeout(60);
  await p.click(`[data-act=preset][data-v="${stake}"]`); await p.click('[data-act=run]');
  await p.click('#seescore'); await p.waitForTimeout(120);
  return p.evaluate(() => ({ score: +/(\d+) out of/.exec(document.querySelector('h1').textContent)[1], btns: [...document.querySelectorAll('.tut-end .btn')].map(b => b.innerText.trim()), fund: document.querySelector('.r-fund .big').innerText }));
}

/* every screen, start to finish: the guide in view, the way on in view, nothing cut off */
async function whole(ok, size, dark) {
  const [w, h] = size.split('x').map(Number), bad = [];
  const p = await open({ w, h, save: null, now: NOW, dark, reduce: true });
  const look = async (name, next) => {
    await p.waitForTimeout(80);
    const o = await overflow(p);
    const c = await p.evaluate(next => {
      const inView = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top >= -1 && r.left >= -1 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1; };
      const g = document.querySelector('#coach'), t = g && g.querySelector('p'), n = document.querySelector(next);
      const cut = [...document.querySelectorAll('.tut-end .btn, #sheet .btn, .actions .btn, .mv b, .opt b')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.innerText);
      return { guide: !g || (inView(g) && t.scrollWidth <= t.clientWidth + 1), next: !!n && inView(n), cut };
    }, next);
    if (o.v > 0 || o.h > 0 || o.clip > 0 || o.wide.length || !c.guide || !c.next || c.cut.length) { bad.push([name, o, c]); await p.screenshot({ path: `/tmp/shots/tutorial-${name}-${size}${dark ? '-dark' : ''}.png` }); }
  };
  await look('welcome', '#sheet [data-act=tut]');
  await play(p);
  for (let k = 0; k < 4; k++) {
    await look('brief-' + (k + 1), '#bnext');
    if (await said(p) !== norm(SAY.brief[k])) bad.push(['brief ' + (k + 1), await said(p)]);
    if (w >= 860 && await p.$$eval('.lit', e => e.length) !== 1) bad.push(['brief ' + (k + 1), 'one card is ringed']);
    await p.click('#bnext');
  }
  for (const d of ['costs', 'demand', 'timing']) { await p.click(`.opt[data-id=${d}]`); await look('diagnose-' + d, '#next'); }
  await p.click('#next'); await look('moves', '#next');
  for (const m of ['loan', 'later', 'cancel', 'deposit']) { await p.click(`#mv-${m} .mv-hit`); await look('move-' + m, '#next'); }
  await p.click('#next'); await look('stake', '[data-act=run]');
  await p.click('[data-act=run]'); await look('six-months', '#seescore');
  await p.click('#seescore'); await p.waitForTimeout(150); await look('result', '[data-act=tutplay]');
  ok(!bad.length && !p.errors.length, 'every screen fits, with the guide and the next button in view', [bad, p.errors]);
  ok(await saves(p) === EMPTY, 'nothing was saved');
  await p.ctx.close();
}

/* what the guide says to each choice, and each ending */
async function guide(ok) {
  const p = await open({ save: null, now: NOW, reduce: true });
  await play(p);
  for (let k = 0; k < 4; k++) { await p.click('#bnext'); await p.waitForTimeout(60); }
  const off = () => p.$eval('#next', e => e.disabled);
  ok(await said(p) === norm(SAY.diag.ask) && await off(), 'the guide asks for the real problem, and waits for an answer');
  ok(await p.$('.seg') === null, 'Pitch stays out of the tutorial');
  for (const d of ['costs', 'demand']) { await p.click(`.opt[data-id=${d}]`); ok(await said(p) === norm(SAY.diag[d]) && await mood(p) === 'no' && await off(), `${d}: the guide says why not, and Next stays off`); }
  await p.click('.opt[data-id=timing]');
  ok(await said(p) === norm(SAY.diag.timing) && await mood(p) === 'yes' && !(await off()), 'timing: the guide says yes, and Next comes on');
  await p.click('#next'); await p.waitForTimeout(60);
  ok(await said(p) === norm(SAY.moves.tap) && await off(), 'then it asks for a move');
  await p.click('#mv-loan .mv-i'); await p.waitForTimeout(60);
  ok(/£40,000 over three years/.test(await sheet(p)), 'the question mark opens a move’s words');
  await p.click('#sheet .x');
  for (const m of ['loan', 'later', 'cancel', 'deposit']) {
    await p.click(`#mv-${m} .mv-hit`);
    ok(await said(p) === norm(SAY.moves[m]) && await mood(p) === (m === 'deposit' ? 'yes' : 'no') && await p.$$eval('.move.on', e => e.length) === 1 && await p.$('.move.off') === null, `${m}: the guide answers, it takes the place of the last pick, and the rest can still be picked`);
  }
  await p.click('#mv-deposit .mv-hit');
  const ENDS = [['loan', 10000, 5, 'bad'], ['later', 10000, 5, 'bad'], ['later', 30000, 50, 'saved'], ['cancel', 10000, 62, 'cancel'], ['deposit', 20000, 100, 'best']];
  for (const [m, stake, score, line] of ENDS) {
    const r = await finish(p, m, stake);
    ok(r.score === score && await said(p) === norm(SAY.end[line]) && await mood(p) === (line === 'best' ? 'yes' : 'no'), `${m} with a £${stake / 1000}k stake: ${score} out of 100, and the guide says why`, [r, await said(p)]);
    if (m === 'deposit') { ok(r.btns.join('|') === 'Start with Monday’s|Play today’s case' && r.fund === '£110,000', 'a perfect score: on to a real case, or back to Monday’s gentler one', r); break; }
    ok(r.btns.join('|') === 'Play today’s case|Try another move', `${m}: another go is offered`, r.btns);
    await p.click('[data-act=redo]'); await p.waitForTimeout(80);
    ok(await p.$('.move.on') === null && await said(p) === norm(SAY.moves.tap), 'Try another move goes back to the moves, with none picked');
  }
  ok(await saves(p) === EMPTY, 'five endings later, still nothing is saved');
  /* and on to the real thing */
  await p.click('[data-act=tutmon]'); await p.waitForTimeout(150);
  ok(await view(p) === 'case' && await p.evaluate(() => Shell.sel) === TODAY - 4 && !(await sheet(p)) && await p.$('#coach') === null, 'Monday’s case opens, without the guide or the rules it has just taught');
  ok((await p.textContent('#view')).includes(await p.evaluate(i => CaseGame.company(i), TODAY - 4)) && await p.$$eval('.bdot', e => e.length) === 5, 'it is the real case, with all five of its cards');
  await p.click('#bnext'); await p.waitForTimeout(400);
  ok(await p.evaluate(i => !!Store.peek(i, 'cdraft'), TODAY - 4), 'and it saves as you play');
  ok(!p.errors.length, 'no errors', p.errors);
  await p.ctx.close();
}

/* with animations on: the six months play out, the curveball stops them, and the guide waits for the end */
async function moving(ok) {
  const p = await open({ save: null, now: NOW });
  await play(p);
  for (let k = 0; k < 4; k++) { await p.click('#bnext'); await p.waitForTimeout(420); }
  await p.click('.opt[data-id=timing]'); await p.click('#next'); await p.waitForTimeout(80);
  await p.click('#mv-deposit .mv-hit'); await p.click('#next'); await p.waitForTimeout(80); await p.click('[data-act=run]');
  ok(await said(p) === norm(SAY.sim.go), 'the guide sets the six months going');
  await p.waitForSelector('[data-act=cb]', { timeout: 9000 });
  ok(/printer has broken down, just as Kofi feared/.test(await p.innerText('.cb')) && await said(p) === norm(SAY.sim.go), 'the printer breaks in month 2, as the note warned');
  await p.click('[data-act=cb]'); await p.waitForTimeout(300); await p.click('[data-act=skip]'); await p.waitForTimeout(200);
  ok(await said(p) === norm(SAY.sim.ok) && /^Survived/.test(await p.$eval('#live', e => e.textContent)), 'at the end the guide points to the score, and a screen reader hears the result');
  await p.click('#seescore'); await p.waitForTimeout(1300);
  ok(await p.$eval('#score', e => e.textContent) === '100', 'the score counts up to 100');
  await p.click('[data-act=tutplay]'); await p.waitForTimeout(400);
  ok(await view(p) === 'case' && await p.evaluate(() => Shell.sel) === TODAY && !(await sheet(p)), 'Play today’s case opens today’s');
  await p.goBack(); await p.waitForTimeout(500);
  ok(await view(p) === 'today', 'and Back goes to Today, not to the tutorial');
  ok(!p.errors.length, 'no errors', p.errors);
  await p.ctx.close();
}

/* a new player: each way of saying no, or of leaving part way, goes to Today and is not asked again */
async function leaving(ok) {
  const half = async p => { await play(p); await p.click('#bnext'); await p.waitForTimeout(80); };
  const WAYS = {
    'Skip the tutorial': p => p.click('#sheet .btn.alt'),
    'the X': p => p.click('#sheet .x'),
    'the Escape key': p => p.keyboard.press('Escape'),
    'a tap outside the welcome': p => p.mouse.click(190, 60),
    'Skip, part way': async p => { await half(p); await p.click('.skip'); },
    'the back arrow, part way': async p => { await half(p); await p.click('.backbtn'); },
    'the browser’s Back, part way': async p => { await half(p); await p.goBack(); },
    'Back on the first card': async p => { await play(p); await p.click('[data-act=bback]'); }
  };
  for (const [name, f] of Object.entries(WAYS)) {
    const p = await open({ save: null, now: NOW, reduce: true });
    const asked = /Welcome to Turnaround/.test(await sheet(p));
    await f(p); await p.waitForTimeout(450);
    const after = [await view(p), await sheet(p), await saves(p)];
    await p.reload(); await p.waitForTimeout(300);
    ok(asked && after.join('|') === ['today', '', EMPTY].join('|') && await view(p) === 'today' && !(await sheet(p)) && !p.errors.length, `new player, ${name}: back on Today, and not asked again`, [after, p.errors]);
    await p.ctx.close();
  }
  /* closing the app part way is not a no */
  const p = await open({ save: null, now: NOW, reduce: true });
  await half(p);
  const kept = await p.evaluate(() => localStorage.getItem('turnaround.app.v1'));
  await p.ctx.close();
  const q = await open({ save: JSON.parse(kept), now: NOW, reduce: true });
  ok(/Welcome to Turnaround/.test(await sheet(q)), 'new player, closing the app part way: asked again next time');
  await q.ctx.close();
}

/* people who already play are never asked, and find it in Settings and in a case's help */
async function players(ok) {
  const days = { [TODAY - 1]: { case: { picks: ['raise'], stake: 10000, diag: 'x', score: 80, fund: 3000, survived: true, breach: 0, at: 1 } } };
  const old = seen({ days }); old.seen = {};
  let p = await open({ save: old, now: NOW, reduce: true });
  ok(!(await sheet(p)) && await view(p) === 'today', 'someone with games saved is not asked, even if they never saw the welcome');
  await p.ctx.close();
  const mine = seen({ days }); mine.set.test = false;
  p = await open({ save: mine, now: NOW, reduce: true });
  const before = await saves(p);
  await p.click('[data-act=settings]'); ok(/Play the tutorial/.test(await sheet(p)), 'Settings offers the tutorial');
  await p.click('#sheet [data-act=tut]'); await p.waitForTimeout(100);
  ok(await view(p) === 'tut' && !(await sheet(p)) && await p.evaluate(() => location.hash) === '#tutorial', 'and opens it');
  await toMoves(p); await finish(p, 'loan', 30000);
  ok(await saves(p) === before, 'losing in it leaves saved games, the Fund and the streak alone');
  await p.click('.backbtn'); await p.waitForTimeout(450);
  /* half way through a real case */
  await p.click('[data-act=open][data-g=case]'); await p.waitForTimeout(100);
  for (let k = 0; k < 5; k++) { await p.click('#bnext'); await p.waitForTimeout(60); }
  await p.click('.opt'); await p.click('#next'); await p.waitForTimeout(80); await p.click('.move .mv-hit'); await p.waitForTimeout(60);
  const draft = await p.evaluate(i => JSON.stringify(Store.peek(i, 'cdraft')), TODAY);
  await p.click('[data-act=casehelp]'); await p.click('#sheet [data-act=tut]'); await p.waitForTimeout(100);
  ok(await view(p) === 'tut' && await said(p) === norm(SAY.brief[0]), 'a case’s help opens the tutorial too');
  await toMoves(p); const r = await finish(p, 'deposit', 0);
  ok(r.btns[1] === 'Back to your case' && await p.evaluate(i => JSON.stringify(Store.peek(i, 'cdraft')), TODAY) === draft, 'the case half played is kept', r.btns);
  await p.click('[data-act=tutplay]'); await p.waitForTimeout(120);
  ok(await view(p) === 'case' && await p.$$eval('.move.on', e => e.length) === 1 && !p.errors.length, 'and picks up where it was', p.errors);
  await p.goBack(); await p.waitForTimeout(500);
  ok(await view(p) === 'today', 'Back from there goes to Today');
  await p.ctx.close();
  /* today's case already played, and a Monday */
  for (const [day, played, want] of [[TODAY, true, 'Back to Today'], [TODAY + 3, false, 'Play today’s case']]) {
    const d = played ? { [day]: days[TODAY - 1] } : days;
    p = await open({ save: seen({ days: d, set: { test: false } }), now: NOW + (day - TODAY) * 864e5, hash: 'tutorial', reduce: true });
    await toMoves(p); const e = await finish(p, 'deposit', 10000);
    ok(e.btns.join('|') === want, `${played ? 'today’s case is done' : 'on a Monday'}: the one way on is “${want}”`, e.btns);
    await p.click('.tut-end .btn'); await p.waitForTimeout(400);
    ok(await view(p) === (played ? 'today' : 'case') && !p.errors.length, 'and it works', p.errors);
    await p.ctx.close();
  }
}

/* a friend's link is how most new players arrive: the friend first, then the welcome */
async function links(ok) {
  const mk = await open({ save: seen(), now: NOW });
  const code = await mk.evaluate(d => Friends.encode({ name: 'Dev', day: d, streak: 4, best: 6, fund: 120000, n: 5, avg: 66 }), TODAY);
  await mk.ctx.close();
  let p = await open({ save: null, now: NOW, hash: 'f=' + code, reduce: true });
  ok(/Add Dev\?/.test(await sheet(p)), 'a new player on a friend’s link is asked about the friend first');
  await p.click('[data-act=faccept]'); await p.waitForTimeout(80);
  ok(/Added Dev/.test(await sheet(p)), 'yes adds them');
  await p.click('#sheet .x'); await p.waitForTimeout(80);
  ok(/Welcome to Turnaround/.test(await sheet(p)), 'then comes the welcome');
  await play(p); ok(await view(p) === 'tut', 'and the tutorial');
  await p.click('.skip'); await p.waitForTimeout(450);
  ok(await view(p) === 'today' && await p.evaluate(() => Friends.list().length) === 1 && !p.errors.length, 'and the friend is still there after it', p.errors);
  await p.ctx.close();
  p = await open({ save: null, now: NOW, hash: 'f=' + code, reduce: true });
  await p.click('#sheet .linkbtn'); await p.waitForTimeout(80);
  ok(/Welcome to Turnaround/.test(await sheet(p)) && await p.evaluate(() => Friends.list().length) === 0, 'Not now leads to the welcome too');
  await p.ctx.close();
  p = await open({ save: seen(), now: NOW, hash: 'f=' + code, reduce: true });
  await p.click('#sheet .linkbtn'); await p.waitForTimeout(80);
  ok(!(await sheet(p)), 'someone who already plays gets no welcome after a friend’s link');
  await p.ctx.close();
  p = await open({ save: null, now: NOW, hash: 'tutorial', reduce: true });
  ok(await view(p) === 'tut' && !(await sheet(p)) && await said(p) === norm(SAY.brief[0]), 'a link to #tutorial opens it straight away');
  await p.click('#bnext'); await p.reload(); await p.waitForTimeout(300);
  ok(await view(p) === 'tut' && await said(p) === norm(SAY.brief[0]) && !p.errors.length, 'a reload part way starts it again', p.errors);
  await p.click('.skip'); await p.waitForTimeout(450);
  ok(await view(p) === 'today' && !(await sheet(p)) && await p.evaluate(() => !location.hash), 'Skip goes to Today');
  await p.ctx.close();
}

/* on a wide screen the arrow keys walk the board, and the ring follows */
async function keys(ok) {
  const p = await open({ w: 1280, h: 800, save: null, now: NOW, hash: 'tutorial', reduce: true });
  const lit = () => p.$eval('.lit', e => e.className.split(' ').find(c => c.startsWith('b-')));
  const walk = [await lit()];
  for (let k = 0; k < 3; k++) { await p.keyboard.press('ArrowRight'); walk.push(await lit()); }
  await p.keyboard.press('ArrowLeft'); walk.push(await lit());
  ok(walk.join() === 'b-head,b-chart,b-order,b-note,b-order' && await said(p) === norm(SAY.brief[2]), 'the arrow keys walk round the board, and the ring and the guide follow', walk);
  await p.setViewportSize({ width: 700, height: 900 }); await p.waitForTimeout(200);
  ok(await p.$$eval('.bdot[aria-selected=true]', e => e.map(x => x.getAttribute('aria-label')).join()) === 'Card 3 of 4: The big order' && await said(p) === norm(SAY.brief[2]) && !p.errors.length, 'a narrower window keeps your place', p.errors);
  await p.ctx.close();
}

(async () => {
  await open({ wait: 0 }).then(p => p.ctx.close());
  const parts = sizes.map((s, k) => [s + (k % 2 ? ', dark' : ''), ok => whole(ok, s, k % 2 === 1)]);
  parts.push(['the guide', guide], ['animations on', moving], ['leaving', leaving], ['people who already play', players], ['links', links], ['keys', keys]);
  for (let i = 0; i < parts.length; i += 4) await Promise.all(parts.slice(i, i + 4).map(x => part(...x)));
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED:\n  ${fails.join('\n  ')}` : '\nthe tutorial works');
  process.exit(fails.length ? 1 : 0);
})();
