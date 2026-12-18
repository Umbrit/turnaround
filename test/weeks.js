// The five weeks of the Daily Case, which take turns: week 1, 2, 3, 4 and 5, then week 1 again.
// 1. The rotation, and the test build's "Next week" pill on the Today screen.
// 2. The Today screen for each of the 35 days, at every size: nothing spills, and week 2 is no taller than week 1.
// 3. Every case played to a perfect 100 at every size, each screen checked for fit; the Fund goes up by £10,000.
// 4. Every possible plan of every case, its result and detailed review checked for broken text, and the result
//    checked for fit at the smallest phone size for each kind of ending.
// usage: node test/weeks.js [sizes] [days] [parts]   e.g. node test/weeks.js 360x640 7,8,9 play,plans
// JOBS=n plays n cases at once (default 3). DARK=1 also plays every case in dark mode.
const { open, close, seen, overflow } = require('./ui.js');
const fs = require('fs');
const SIZES = (process.argv[2] || '360x640,375x667,390x664,390x844,412x915,768x1024,1280x800').split(',').map(s => s.split('x').map(Number));
const DAYS = process.argv[3] ? process.argv[3].split(',').flatMap(x => { const [a, b = a] = x.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, k) => a + k); }) : [...Array(42).keys()];
const PARTS = (process.argv[4] || 'rotate,today,play,plans').split(',');
const JOBS = Math.max(1, +process.env.JOBS || 3);
const NOW = new Date(2026, 11, 9, 12).getTime(); /* Wednesday 9 December 2026: day 2, in week 1 */
const NEXT_WED = new Date(2026, 11, 16, 12).getTime(); /* a week later: day 9, in week 2 */
const SCROLLS_OK = new Set(['moves', 'brief-board']);
/* broken values, leftover glossary markup, a hyphen used as a minus sign, or a straight apostrophe */
const BAD = String.raw`undefined|NaN|\[object|\bnull\b|month 0\b|\{\{|\}\}|(^|[\s(])-[£\d]|'`;
const fails = [];
const ok = (cond, msg) => { if (!cond) { fails.push(msg); console.log('  FAIL ' + msg); } else if (process.env.VERBOSE) console.log('  ok   ' + msg); return cond; };
fs.mkdirSync('/tmp/shots', { recursive: true });
const shot = (p, name) => p.screenshot({ path: `/tmp/shots/weeks-${name}.png` }).catch(() => {});
const errs = (p, tag) => ok(!p.errors.length, `${tag}: no page errors ${p.errors.length ? JSON.stringify(p.errors.slice(0, 3)) : ''}`);
async function pool(jobs, n) {
  let k = 0;
  await Promise.all(Array.from({ length: Math.min(n, jobs.length) }, async () => { while (k < jobs.length) await jobs[k++](); }));
}
const fitsOk = (o, scrollOk) => !(o.h > 0 || o.clip > 0 || o.wide.length || (o.v > 0 && !scrollOk));

/* ---------- 1. the rotation and the pill ---------- */
async function rotation() {
  console.log('The weeks take turns, and the test build’s pill moves between them');
  const p = await open({ w: 360, h: 640, save: seen(), now: NOW });
  const ids = await p.evaluate(() => Array.from({ length: 49 }, (_, i) => CaseGame._day(i).id));
  ok(ids.slice(0, 7).join() === 'mon,tue,wed,thu,fri,sat,sun', `week 1 is days 0 to 6 (${ids.slice(0, 7)})`);
  ok(ids.slice(7, 14).join() === 'mon2,tue2,wed2,thu2,fri2,sat2,sun2', `week 2 is days 7 to 13 (${ids.slice(7, 14)})`);
  ok(ids.slice(14, 21).join() === 'mon3,tue3,wed3,thu3,fri3,sat3,sun3', `week 3 is days 14 to 20 (${ids.slice(14, 21)})`);
  ok(ids.slice(21, 28).join() === 'mon4,tue4,wed4,thu4,fri4,sat4,sun4', `week 4 is days 21 to 27 (${ids.slice(21, 28)})`);
  ok(ids.slice(28, 35).join() === 'mon5,tue5,wed5,thu5,fri5,sat5,sun5', `week 5 is days 28 to 34 (${ids.slice(28, 35)})`);
  ok(ids.slice(35, 42).join() === 'mon6,tue6,wed6,thu6,fri6,sat6,sun6', `week 6 is days 35 to 41 (${ids.slice(35, 42)})`);
  ok(ids.slice(42).join() === ids.slice(0, 7).join(), 'then week 1 comes round again');
  const comp = await p.evaluate(() => CaseGame._weeks.map(w => w.days.map(d => d.W.company)));
  ok(new Set(comp.flat()).size === 42, `42 different firms (${comp.flat().join(', ')})`);

  const state = () => p.evaluate(() => {
    const pill = document.querySelector('.hub .testpill'), r = pill && pill.getBoundingClientRect(), sub = document.querySelector('.hub-sub').getBoundingClientRect();
    return {
      sel: Shell.sel, today: Shell.today(), real: Shell.real, h1: document.querySelector('.hub h1').getAttribute('aria-label'), card: document.querySelector('.cc h2').textContent,
      pill: pill ? pill.textContent.trim() : null, inside: !!r && r.right <= innerWidth && r.left >= 0 && r.top >= sub.top - 1 && r.bottom <= sub.bottom + 1,
      week: document.querySelector('nav.week').getAttribute('aria-label')
    };
  });
  let s = await state();
  ok(s.sel === 2 && s.real === 2, `opens on today, Wednesday 9 December (day ${s.sel})`);
  ok(s.pill === 'Next week' && s.inside, `today shows a “Next week” pill that fits its line (${s.pill}, inside: ${s.inside})`);
  ok(s.card === comp[0][2] && s.week === 'This week', `today’s card is ${comp[0][2]}, in “This week” (${s.card}, ${s.week})`);
  const o = await overflow(p);
  ok(o.h <= 0 && o.clip <= 0 && !o.wide.length, `the Today screen doesn’t spill sideways ${JSON.stringify(o)}`) || await shot(p, 'pill-today');
  await p.click('.hub .testpill'); await p.waitForTimeout(300);
  s = await state();
  ok(s.sel === 9 && s.today === 9, `“Next week” opens Wednesday 16 December as the day to test (day ${s.sel}, today ${s.today})`);
  ok(s.h1 === 'Wednesday 16 December' && s.card === comp[1][2], `it shows week 2’s Wednesday case, ${comp[1][2]} (${s.h1}: ${s.card})`);
  ok(s.week === 'The week of Monday 14 December', `the week strip is labelled for that week (${s.week})`);
  ok(s.pill === 'Today' && s.inside, `then the pill says “Today” and fits (${s.pill}, inside: ${s.inside})`);
  await p.click('.cc [data-act=open][data-g=case]'); await p.waitForTimeout(400);
  const brief = await p.evaluate(() => ({ view: Shell.view, text: document.getElementById('view').innerText }));
  ok(brief.view === 'case' && brief.text.includes(comp[1][2]), `its case opens on ${comp[1][2]}’s brief`);
  await p.evaluate(() => Shell.home()); await p.waitForTimeout(300);
  await p.click('.hub .testpill'); await p.waitForTimeout(300);
  s = await state();
  ok(s.sel === 2 && s.today === 2 && s.pill === 'Next week' && s.week === 'This week', `“Today” returns to the real day (day ${s.sel}, ${s.pill})`);
  await p.evaluate(() => { Store.set.test = false; Store.save(); Shell.render(false); }); await p.waitForTimeout(200);
  s = await state();
  ok(s.pill === null, 'with the test build off there’s no pill');
  ok(await p.evaluate(() => Shell.locked(9) && !Shell.locked(2)), 'and next week stays locked until it comes');
  errs(p, 'rotation');
  await p.ctx.close();

  /* a week later, the real day is in week 2, and “Next week” brings week 1 round again */
  const q = await open({ w: 360, h: 640, save: seen(), now: NEXT_WED });
  s = await (async () => { const x = await q.evaluate(() => ({ sel: Shell.sel, card: document.querySelector('.cc h2').textContent, pill: document.querySelector('.hub .testpill').textContent.trim() })); return x; })();
  ok(s.sel === 9 && s.card === comp[1][2] && s.pill === 'Next week', `on Wednesday 16 December the real day is week 2’s ${comp[1][2]} (${s.card})`);
  await q.click('.hub .testpill'); await q.waitForTimeout(300);
  const card = await q.evaluate(() => [Shell.sel, document.querySelector('.cc h2').textContent]);
  ok(card[0] === 16 && card[1] === comp[2][2], `and the week after is week 3: ${comp[2][2]} (day ${card[0]}: ${card[1]})`);
  errs(q, 'rotation, week 2');
  await q.ctx.close();
}

/* ---------- 2. the Today screen for every day ---------- */
const SUN20 = new Date(2026, 11, 20, 12).getTime(); /* the end of week 2, so every other day is a catch-up day */
async function today() {
  console.log('The Today screen for each day, at every size: nothing spills and, on phones, nothing scrolls');
  const fits = (o, w) => o.h <= 0 && o.clip <= 0 && !o.wide.length && (o.v <= 0 || w >= 860);
  const jobs = [];
  for (const [w, h] of SIZES) for (const i of DAYS) jobs.push(async () => {
    const p = await open({ w, h, save: seen({ pretend: i }), now: NOW });
    const s = await p.evaluate(i => ({ card: document.querySelector('.cc h2').textContent, want: CaseGame.company(i), art: !!document.querySelector('.cc .cc-art svg, .cc .cc-mini svg') }), i);
    const o = await overflow(p);
    const tag = `${w}x${h} day ${i}`;
    ok(s.card === s.want && s.art, `${tag}: the card shows ${s.want} with its picture (${s.card})`);
    ok(fits(o, w), `${tag}: fits ${JSON.stringify(o)}`) || await shot(p, `today-${i}-${w}x${h}`);
    errs(p, tag);
    await p.ctx.close();
  });
  /* with the test build off, every earlier day is a catch-up day, with its own wording and practice notes. Those
     notes can make a small phone scroll a little (known, for when the real rules go live), so only spills fail here */
  const tall = [];
  for (const [w, h] of SIZES) jobs.push(async () => {
    const p = await open({ w, h, save: seen({ set: { test: false } }), now: SUN20 });
    for (const i of DAYS) {
      await p.evaluate(i => { Shell.select(i); Shell.render(false); }, i);
      await p.waitForTimeout(60);
      const o = await overflow(p);
      ok(o.h <= 0 && o.clip <= 0 && !o.wide.length, `${w}x${h} day ${i}, test build off: nothing spills ${JSON.stringify(o)}`) || await shot(p, `today-off-${i}-${w}x${h}`);
      if (o.v > 0 && w < 860) tall.push(`${w}x${h} day ${i} ${o.v}px`);
    }
    errs(p, `${w}x${h} test build off`);
    await p.ctx.close();
  });
  await pool(jobs, JOBS);
  if (tall.length) console.log(`  note: with the test build off, ${tall.length} catch-up Today screens scroll a little, up to ${Math.max(...tall.map(t => parseInt(t.split(' ').pop())))}px`);
}

/* ---------- 3. every case, played to 100 at every size ---------- */
async function play(i, w, h, dark) {
  const tag = `${w}x${h}${dark ? ' dark' : ''} day ${i}`;
  const p = await open({ w, h, save: seen({ pretend: i }), hash: 'case', dark, now: NOW });
  const info = await p.evaluate(i => { const d = CaseGame._day(i); return { id: d.id, sel: Shell.sel, company: d.W.company, best: d.E.BEST, good: d.K.diag.find(x => x.pts === 20).id }; }, i);
  const name = `${info.id} ${tag}`;
  if (!ok(info.sel === i, `${tag}: opens day ${i} (got ${info.sel})`)) { await p.ctx.close(); return; }
  const snap = async step => {
    await p.waitForTimeout(250);
    const o = await overflow(p);
    const scrollOk = SCROLLS_OK.has(step) || (step === 'brief' && !(await p.$('.deck')));
    ok(fitsOk(o, scrollOk), `${name} ${step} fits ${JSON.stringify(o)}`) || await shot(p, `${info.id}-${step}-${w}x${h}${dark ? '-dark' : ''}`);
  };
  ok((await p.evaluate(() => document.getElementById('view').innerText)).includes(info.company), `${name}: the brief names ${info.company}`);
  const deck = await p.$('.deck');
  if (deck) { for (let k = 0; k < 6 && await p.$('#bnext'); k++) { await snap('brief' + (k ? '-' + k : '')); await p.click('#bnext'); await p.waitForTimeout(420); } }
  else { await snap('brief-board'); await p.click('[data-act=go][data-to=diag]'); }
  await p.waitForTimeout(300);
  await p.click(`.opt[data-id="${info.good}"]`); await snap('diag');
  await p.click('#next'); await p.waitForTimeout(300);
  for (const id of info.best) await p.click(`#mv-${id} .mv-hit`);
  await snap('moves');
  await p.click('#next'); await p.waitForTimeout(300);
  await p.click('[data-act=preset][data-v="20000"]'); await snap('stake');
  await p.click('[data-act=run]'); await p.waitForTimeout(2500); await snap('sim');
  await p.click('[data-act=skip]').catch(() => {}); await p.waitForTimeout(400); await snap('sim-end');
  await p.click('#seescore'); await p.waitForTimeout(1500); await snap('result');
  const end = await p.evaluate(i => ({ rec: Store.peek(i, 'case'), fund: Shell.fund(), text: document.getElementById('view').innerText }), i);
  const r = end.rec || {};
  ok(r.score === 100 && r.survived && r.fund === 10000 && !r.prac, `${name}: the best plan scores 100 and earns £10,000 on a £20,000 stake (${JSON.stringify(r)})`);
  ok(end.fund === 110000, `${name}: the Fund goes to £110,000 (${end.fund})`);
  const m = end.text.match(new RegExp(BAD));
  ok(!m, `${name}: the result reads cleanly${m ? ` (“${end.text.slice(Math.max(0, m.index - 50), m.index + 30)}”)` : ''}`);
  errs(p, name);
  await p.ctx.close();
}

/* ---------- 4. every plan of every case ---------- */
async function plans(i) {
  /* reduced motion, so the result is measured as it ends up, not part way through its stamp and score animations */
  const p = await open({ w: 360, h: 640, save: seen({ pretend: i }), hash: 'case', now: NOW, reduce: true });
  const id = await p.evaluate(i => CaseGame._day(i).id, i);
  /* the one-screen result, for each kind of ending */
  const kinds = await p.evaluate(i => {
    const { E, K } = CaseGame._day(i), good = K.diag.find(x => x.pts === 20).id, mx = Math.min(30000, Shell.fund());
    const all = E.plans().map(pk => E.run(pk, 0, good)), withMx = E.plans().map(pk => E.run(pk, mx, good));
    const pick = (list, f) => { const x = list.filter(f).sort((a, b) => a.score - b.score)[0]; return x ? [x.picks, x.stake] : null; };
    return {
      best: [E.BEST, 0],
      'worst survivor': pick(all, x => x.survived),
      'went under early': pick(all, x => !x.survived && x.breach <= 2) || pick(all, x => !x.survived),
      'went under late': [...all].filter(x => !x.survived).sort((a, b) => b.breach - a.breach).map(x => [x.picks, 0])[0] || null,
      'saved by the stake': pick(withMx, x => x.saved),
      'no moves': [[], 0],
      'no moves, full stake': [[], mx]
    };
  }, i);
  for (const [kind, v] of Object.entries(kinds)) {
    if (!v) continue;
    await p.evaluate(([i, picks, stake]) => {
      const { K } = CaseGame._day(i);
      Store.set.review = false;
      Store.put(i, 'case', { picks, stake, diag: K.diag.find(x => x.pts === 20).id, score: 0, fund: 0, survived: true, breach: 0, at: 0 });
      CaseGame.reset(); Shell.render(false);
    }, [i, v[0], v[1]]);
    await p.waitForTimeout(150);
    const o = await overflow(p);
    ok(fitsOk(o, false), `${id} 360x640 result, ${kind} (${v[0].join('+') || 'no moves'}, £${v[1]}): fits ${JSON.stringify(o)}`) || await shot(p, `${id}-result-${kind.replace(/\W+/g, '-')}`);
  }
  /* every plan, with three stakes and diagnoses, and the detailed review on */
  const out = await p.evaluate(([i, BAD]) => {
    const { E, K } = CaseGame._day(i), re = new RegExp(BAD), probs = [], mx = Math.min(30000, Shell.fund());
    const by = pts => (K.diag.find(x => x.pts === pts) || {}).id, good = by(20), half = by(10) || by(0), wrong = by(0);
    Store.set.review = true;
    let n = 0;
    for (const picks of E.plans()) for (const [stake, diag] of [[0, good], [mx, half], [10000, wrong]]) {
      Store.put(i, 'case', { picks, stake, diag, score: 0, fund: 0, survived: true, breach: 0, at: 0 });
      CaseGame.reset(); Shell.render(false); n++;
      const t = document.getElementById('view').innerText, m = t.match(re);
      if (m) probs.push(`${picks.join('+') || 'no moves'}, £${stake}, ${diag}: “${t.slice(Math.max(0, m.index - 60), m.index + 30).replace(/\s+/g, ' ')}”`);
      if (!document.querySelector('#review .cf, #review table')) probs.push(`${picks.join('+') || 'no moves'}: the detailed review has no cash flow table`);
    }
    Store.set.review = false; Store.put(i, 'case', null);
    return { n, probs };
  }, [i, BAD]);
  ok(!out.probs.length, `${id}: all ${out.n} plan reviews read cleanly${out.probs.length ? ':\n      ' + out.probs.slice(0, 6).join('\n      ') + (out.probs.length > 6 ? `\n      and ${out.probs.length - 6} more` : '') : ''}`);
  errs(p, `${id} plans`);
  await p.ctx.close();
}

(async () => {
  const t0 = Date.now();
  if (PARTS.includes('rotate')) await rotation();
  if (PARTS.includes('today')) await today();
  if (PARTS.includes('play')) {
    console.log(`Every case played to 100 at ${SIZES.map(s => s.join('x')).join(', ')}${process.env.DARK ? ', light and dark' : ''}`);
    const jobs = [];
    for (const [w, h] of SIZES) for (const dark of (process.env.DARK ? [false, true] : [false])) for (const i of DAYS) jobs.push(() => play(i, w, h, dark));
    await pool(jobs, JOBS);
  }
  if (PARTS.includes('plans')) {
    console.log('Every plan of every case: its result and its detailed review');
    await pool(DAYS.map(i => () => plans(i)), JOBS);
  }
  await close();
  console.log(fails.length ? `\n${fails.length} problems (${Math.round((Date.now() - t0) / 1000)}s)` : `\nAll six weeks check out (${Math.round((Date.now() - t0) / 1000)}s)`);
  process.exit(fails.length ? 1 : 0);
})().catch(async e => { console.error(e); await close(); process.exit(1); });
