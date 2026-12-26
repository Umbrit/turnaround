// Rematch, the weekly round of questions the player got wrong. usage: node test/rematch.js [parts] [sizes]
//   content  every question that any mistake in any game can turn into: one right answer, true sums, clean text
//   fit      all of them on real screens, before and after each answer: nothing scrolls, spills or gets cut off
//   pick     which mistakes come back, how a round is filled and ordered, and what putting one right does
//   flow     a round played from the Today screen, over a reload, into the next week; and what it must not touch
const { open, close, seen, overflow } = require('./ui.js');
const parts = (process.argv[2] || 'content,fit,pick,flow').split(',');
const sizes = (process.argv[3] || '360x640,375x667,390x664,390x844,1280x800').split(',').map(s => s.split('x').map(Number));
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ok  ' : '  FAIL ') + m); };
const list = (bad, m) => { ok(!bad.length, m); bad.slice(0, 12).forEach(b => console.log('        ' + b)); };

/* runs in the page: every question there can be, with the wrong answers a player could have given last time */
const lib = () => {
  const G = REASK.GAMES;
  const PARTS = {
    shock: p => p.firms.map((_, k) => k), staff: () => [0, 1, 2, 3, 4, 5], mix: p => p.ps.map((_, k) => k), gap: p => p.blanks.map((_, k) => k),
    jargon: () => [0], brk: () => [0], rank: () => [0], path: () => [0], case: () => ['diag', 'plan']
  };
  const orders = xs => (xs.length < 2 ? [xs] : xs.flatMap((x, k) => orders([...xs.slice(0, k), ...xs.slice(k + 1)]).map(o => [x, ...o])));
  const WAS = {
    shock: (p, k) => ['up', 'down', 'none'].filter(v => v !== p.firms[k][2]),
    staff: (p, s) => { const q = s % 2 ? p.rounds[s >> 1].q2 : p.rounds[s >> 1].q1; return q.opts.map((_, j) => j).filter(j => j !== q.a); },
    mix: (p, j) => [null, ...p.ps[j][1].map((_, k) => k).filter(k => p.ps[j][1][k][1] !== 'fit')],
    gap: (p, k) => { const a = GapGame._answers(p)[k]; return [null, -a, a + 500, a * 2 + 10, 0, 7]; },
    jargon: p => [null, ...p.near.map(n => JGMOD.ENGINE.lookup(n[0]).id)],
    brk: p => { const a = BreakGame._answer(p); return [null, p.step, a + p.step, Math.round(a / 2 / p.step) * p.step, a * 3]; },
    rank: p => orders(RANK.right(p)).map(o => o.join('')).filter((o, n) => n && n % 7 === 1),
    path: p => PathGame._cpm(p).paths.map(x => x.ids.join('>')).filter(v => v !== PathGame._cpm(p).crit.join('>')),
    case: (d, part) => (part === 'diag' ? d.K.diag.filter(x => x.pts !== 20).map(x => x.id) : d.E.plans().filter(x => !d.E.run(x, 0, null).survived).map(x => x.join('+')).filter((x, n) => n % 6 === 0))
  };
  window.EVERY = f => { for (const [id, g] of Object.entries(G)) g.list.forEach((p, at) => PARTS[id](p).forEach(part => f({ id, g, p, at, part, key: `${id}:${at}:${part}`, was: WAS[id](p, part) }))); };
  /* finished games with mistakes: m says which parts went wrong */
  const other = (n, a) => (a + 1) % n;
  window.PLAYED = {
    shock: (at, m) => ({ m: SHOCK[at].firms.map((f, k) => (m.includes(k) ? (f[2] === 'up' ? 'down' : 'up') : f[2])), st: 'done', p: at }),
    staff: (at, m) => ({ ans: [0, 1, 2, 3, 4, 5].map(s => { const r = STAFF[at].rounds[s >> 1], q = s % 2 ? r.q2 : r.q1; return m.includes(s) ? other(q.opts.length, q.a) : q.a; }), at: 5, st: 'done', p: at }),
    mix: (at, m) => { const fit = MIX[at].ps.map(([, o]) => o.findIndex(x => x[1] === 'fit')), t = fit.map((v, k) => (m.includes(k) ? other(3, v) : v)); return { t: [t, t, t, t], cur: t, st: m.length ? 'lost' : 'won', p: at }; },
    gap: (at, m) => { const a = GapGame._answers(GAP[at]); return { v: a.map(String), ok: a.map((_, k) => (m.includes(k) ? 0 : 1)), miss: a.map((_, k) => (m.includes(k) ? 3 : 0)), last: a.map((x, k) => (m.includes(k) ? String(x + 500) : '')), n: 3, st: m.length ? 'lost' : 'won', p: at }; },
    jargon: (at, m) => { const p = JGMOD.DAILY[at], id = JGMOD.ENGINE.lookup(p.t).id, near = p.near.map(n => JGMOD.ENGINE.lookup(n[0]).id); return m.length ? { g: Array(6).fill(near[0]), st: 'lost', p: at } : { g: [id], st: 'won', p: at }; },
    brk: (at, m) => { const p = BRK[at], a = BreakGame._answer(p); return m.length ? { g: [1, 2, 3, 4, 5].map(n => a + n * p.step), st: 'lost', v: a, p: at } : { g: [a], st: 'won', v: a, p: at }; },
    rank: (at, m) => { const r = RANK.right(RANK[at]); return m.length ? { o: r, t: Array(3).fill([...r].reverse()), lock: r.map(() => true), st: 'lost', p: at } : { o: r, t: [r], lock: r.map(() => true), st: 'won', p: at }; },
    path: (at, m) => { const N = PathGame._cpm(PATH[at]), o = N.paths.map(x => x.ids).find(x => x.join() !== N.crit.join()); return m.length ? { sel: o, t: [o, o, o], lock: [], st: 'lost', p: at } : { sel: N.crit, t: [N.crit], lock: [], st: 'won', p: at }; },
    case: (at, m) => {
      const d = G.case.list[at], good = d.K.diag.find(x => x.pts === 20).id, diag = m.includes('diag') ? d.K.diag.find(x => !x.pts).id : good;
      const picks = m.includes('plan') ? d.E.plans().find(x => x.length && !d.E.run(x, 0, diag).survived) : d.E.BEST, R = d.E.run(picks, 10000, diag);
      return { picks, stake: 10000, diag, score: R.score, fund: R.survived ? 4000 : -10000, survived: R.survived, breach: R.breach, p: at };
    }
  };
  window.WRONG = q => q.opts.find(o => o.v !== q.right).v;
  window.DAYS = (from, to, f) => { for (let i = from; i <= to; i++) Store.D.days[i] = f(i); };
};
const page = async (o = {}) => { const p = await open({ reduce: true, ...o, save: seen({ pretend: 18, ...(o.save || {}), seen: { rematch: true, ...((o.save || {}).seen || {}) } }) }); await p.evaluate(lib); return p; };

async function content() {
  const p = await page();
  const r = await p.evaluate(() => {
    const bad = [], count = {}, add = (k, m) => { if (bad.length < 60) bad.push(`${k} ${m}`); };
    const strip = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<\/?(b|i|small)\b[^>]*>/g, '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    const num = s => Number(String(s).replace(/,/g, ''));
    EVERY(({ id, g, p, at, part, key, was }) => {
      for (const w of was) {
        let q;
        try { q = g.ask(p, part, { was: w, seed: `${key}|5` }); } catch (e) { add(key, `was ${w}: ${e.message}`); continue; }
        count[id] = (count[id] || 0) + 1;
        const right = q.opts.filter(o => o.v === q.right), t = q.opts.map(o => o.text), tag = `${key} was ${w}`;
        if (right.length !== 1) add(tag, `${right.length} right answers`);
        if (new Set(t).size !== t.length) add(tag, `the same option twice: ${t.join(' | ')}`);
        if (q.opts.length < 3 || q.opts.length > 4) add(tag, `${q.opts.length} options`);
        if (w != null && w !== '' && ['shock', 'staff', 'mix', 'jargon', 'path', 'case'].includes(id) && !q.opts.some(o => o.v === w)) add(tag, 'last time’s wrong answer isn’t among the options');
        const card = f => (typeof q.card === 'function' ? q.card(f) : q.card);
        const text = [strip(card(false)), strip(card(true)), strip(q.ask), strip(q.sub || ''), q.title, q.line || '', q.answer, q.brief, q.more || '', String(w == null ? '' : q.last(w) || ''), q.lastLine || '', ...q.opts.flatMap(o => [strip(o.html), strip(o.done || ''), o.text, o.say || '', strip(q.why(o.v))])];
        for (const s of text) {
          const m = /undefined|NaN|\[object|\bnull\b|\{\{|["'–—]|\.\.|[^ ] ,|<|>/.exec(s);
          if (m) add(tag, `“${s.slice(Math.max(0, m.index - 30), m.index + 30).trim()}”`);
        }
        if (!strip(q.why(q.right)).trim() || !q.answer || !q.brief || !q.title) add(tag, 'something is empty');
        /* the sums, worked out again */
        if (id === 'brk' && (q.right !== BreakGame._answer(p) || !strip(q.why(q.right)).includes(`${XG.num(q.right)} ${p.unit[1]}`))) add(tag, `answer ${q.right}`);
        if (id === 'gap' && q.right !== GapGame._answers(p)[part]) add(tag, `answer ${q.right}`);
        if (id === 'brk' || id === 'gap') for (const o of q.opts) for (const o2 of q.opts) if (o !== o2 && Math.abs(o.v - o2.v) < Math.min(20, p.step || 20)) add(tag, `too close: ${o.text} and ${o2.text}`);
        if (id === 'rank') {
          const v = o => RANK.value(p, p.firms[o.v]), all = q.opts.map(v), top = /highest/.test(q.ask);
          if (v(right[0]) !== (top ? Math.max(...all) : Math.min(...all))) add(tag, 'the answer isn’t the one it asks for');
          if (new Set(q.opts.map(o => RankGame._shown(v(o), p))).size !== q.opts.length) add(tag, 'two firms show the same figure');
        }
        if (id === 'path') {
          const all = PathGame._cpm(p).paths, d = x => all.find(y => y.ids.join('>') === x).days, most = Math.max(...all.map(x => x.days));
          if (d(q.right) !== most || all.filter(x => x.days === most).length !== 1) add(tag, 'not the one longest path');
        }
        if (id === 'case') {
          const good = p.K.diag.find(x => x.pts === 20).id;
          if (part === 'diag') { if (q.right !== good) add(tag, 'wrong diagnosis'); }
          else for (const o of q.opts) if (p.E.run(o.v ? o.v.split('+') : [], 0, good).survived !== (o.v === q.right)) add(tag, `${o.text} ${o.v === q.right ? 'goes under' : 'survives'}`);
        }
        if (id === 'jargon' && q.opts.length < 4) add(tag, 'fewer than four terms');
      }
    });
    /* a finished game's marks lead back to these same questions, and to nothing else */
    for (const [id, g] of Object.entries(REASK.GAMES)) g.list.forEach((p, at) => {
      const all = { shock: [0, 1, 2, 3, 4], staff: [0, 1, 2, 3, 4, 5], mix: [0, 1, 2, 3], gap: p.blanks && p.blanks.map((_, k) => k), case: ['diag', 'plan'] }[id] || [0];
      const right = REASK.marks(id, PLAYED[id](at, [])), wrong = REASK.marks(id, PLAYED[id](at, all));
      if (right.length !== all.length || right.some(x => x[1])) add(`${id}:${at}`, `a perfect game leaves something to put right: ${JSON.stringify(right)}`);
      if (wrong.length !== all.length || wrong.some(x => !x[1])) add(`${id}:${at}`, `a mistake is missed: ${JSON.stringify(wrong)}`);
      for (const [key, , was] of wrong) if (!REASK.ask(key, was, 1)) add(key, 'can’t be asked');
    });
    /* over many weeks the answer turns up about as often in every place, so its place never gives it away. (Shockwave's three
       choices and Staffroom's ideas keep their own order, as in the games.) */
    const place = {};
    EVERY(({ id, part, key }) => {
      if (id === 'shock' || (id === 'staff' && !(part % 2))) return;
      const kind = id === 'case' ? `case ${part}` : id, c = place[kind] = place[kind] || { n: 0, at: [] };
      for (let w = 1; w <= 20; w++) { const q = REASK.ask(key, null, w), k = q.opts.findIndex(o => o.v === q.right); c.n++; c.at[k] = (c.at[k] || 0) + 1; }
    });
    const even = Object.entries(place).map(([k, c]) => [k, c.at.length, Math.max(...c.at.map(v => v || 0)) / c.n, c.at.filter(Boolean).length]);
    return { bad, count, even };
  });
  list(r.bad, `every question is sound: ${Object.values(r.count).reduce((a, b) => a + b)} checked (${Object.entries(r.count).map(([k, n]) => `${k} ${n}`).join(', ')})`);
  list(r.even.filter(([, n, most, used]) => used < n || most > 1.45 / n).map(([k, n, most]) => `${k}: one of ${n} places holds the answer ${Math.round(most * 100)}% of the time`), 'the answer’s place gives nothing away');
  ok(!p.errors.length, 'no errors ' + p.errors.join(' | '));
  await p.ctx.close();
}

async function fit() {
  require('fs').mkdirSync('/tmp/shots', { recursive: true });
  for (const [w, h] of sizes) {
    const p = await page({ w, h, hash: 'rematch' });
    const r = await p.evaluate(() => {
      const bad = [], tall = [], steps = [0, 0, 0, 0, 0];
      const look = (key, was, v) => {
        const m = document.getElementById('remain'), box = document.querySelector('.xg-re'), out = [];
        steps[[...box.classList].filter(c => /^f\d$/.test(c)).length]++;
        if (!document.body.classList.contains('fit') || m.scrollHeight > m.clientHeight + 1) out.push('scrolls');
        if (document.documentElement.scrollWidth > innerWidth) out.push('wider than the screen');
        for (const e of m.querySelectorAll('.st-o b,.st-o small,.pk-f b,.pk-n,.pk-v,.re-ask,.re-sub,h1,.re-facts dt,.re-facts dd,.gp-t td,.gp-t th,.bk-rows *,.mx-tg,.ph-t b,.re-ln')) if (!e.closest('.sr') && e.clientWidth && getComputedStyle(e).display !== 'inline' && e.scrollWidth > e.clientWidth + 2) out.push(`cut off: ${e.textContent.slice(0, 40)}`);
        /* a number that spills out of the left of its cell doesn't count as scrolling, so measure the words themselves */
        for (const e of m.querySelectorAll('.gp-t tbody th,.gp-t tbody td,.gp-b')) {
          const R = document.createRange(), c = e.getBoundingClientRect(), edge = parseFloat(getComputedStyle(e).borderLeftWidth); R.selectNodeContents(e);
          const t = R.getBoundingClientRect(); if (t.left < c.left + edge - 0.5 || t.right > c.right - edge + 0.5) out.push(`${e.textContent} spills out of its cell`);
        }
        const b = document.getElementById('renext').getBoundingClientRect(); if (b.bottom > innerHeight || b.height < 44) out.push('the button is off the screen');
        for (const o of m.querySelectorAll('.re-os button')) { const c = o.getBoundingClientRect(); if (c.height < 38 || c.width < 60) out.push(`small option ${Math.round(c.width)}x${Math.round(c.height)}`); }
        /* the calculator's tab keeps clear of the numbers */
        const tab = document.querySelector('.cl-tab');
        if (tab) {
          const t = tab.getBoundingClientRect(), R = document.createRange();
          if (t.top < 60 || t.bottom > innerHeight) out.push('the calculator’s tab is off the screen');
          for (const e of m.querySelectorAll('.re-os b,.re-os small,.gp-t td,.bk-rows b,.re-ask')) { R.selectNodeContents(e); for (const c of R.getClientRects()) if (c.right > t.left && c.bottom > t.top + 3 && c.top < t.bottom - 3) { out.push(`the calculator’s tab covers ${e.textContent.slice(0, 30)}`); break; } }
        }
        if (out.length) bad.push(`${key} ${v == null ? 'asked' : 'answered ' + v}: ${[...new Set(out)].slice(0, 3).join('; ')}`);
      };
      EVERY(({ key, was }) => {
        /* the first wrong answer and, where there are plenty, a last one: the longest and shortest lines beneath the reason */
        for (const w of [...new Set([was[0], was[was.length - 1]])]) {
          const q = Rematch._show(key, w); look(key, w, null);
          for (const o of q.opts) {
            Rematch._show(key, w); [...document.querySelectorAll('[data-act=reans]')].find(b => q.opts[+b.dataset.n].v === o.v).click(); look(key, w, o.text);
            if (w !== was[0]) continue;
            /* the reason again, from its row in the results */
            document.getElementById('renext').click(); document.querySelector('.re-row').click();
            const s = document.querySelector('#sheet .in');
            if (s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth) tall.push(`${key} answered ${o.text}: ${s.scrollHeight - s.clientHeight} too tall`);
            Shell.closeSheet();
          }
        }
      });
      return { bad, tall, steps };
    });
    list(r.bad, `${w}x${h}: every question fits, before and after each answer (${r.steps.join(', ')} at each size of text)`);
    list(r.tall, `${w}x${h}: so does every reason opened from the results`);
    ok(!p.errors.length, `${w}x${h}: no errors ${p.errors.slice(0, 3).join(' | ')}`);
    await p.ctx.close();
  }
}

async function pick() {
  const p = await page();
  const r = await p.evaluate(() => {
    const out = {}, D = Store.D, reset = () => { D.days = {}; D.rematch = {}; }, keys = w => Rematch._choose(w).map(x => x[0]);
    const all = { shock: [0, 1, 2, 3, 4], brk: [0], gap: [0, 1, 2], jargon: [0], staff: [0, 1, 2, 3, 4, 5], mix: [0, 1, 2, 3], rank: [0], path: [0], case: ['diag', 'plan'] };
    const ids = Object.keys(all), n = id => REASK.GAMES[id].list.length;
    /* everything wrong, every day, for two weeks */
    reset(); DAYS(0, 13, i => Object.fromEntries(ids.map(id => [id, PLAYED[id](i % n(id), all[id])])));
    const a = Rematch._choose(2), games = a.map(x => x[0].split(':')[0]);
    out.eight = a.length === 8 && new Set(a.map(x => x[0])).size === 8;
    out.same = JSON.stringify(a) === JSON.stringify(Rematch._choose(2));
    out.mixed = new Set(games).size >= 6 && Math.max(...ids.map(id => games.filter(g => g === id).length)) <= 2;
    out.recent = a.every(x => x[2] >= 7);
    out.apart = games.every((g, k) => !k || g !== games[k - 1]);
    out.next = JSON.stringify(a.map(x => x[0])) !== JSON.stringify(keys(3));
    /* this week's own days wait for next Monday */
    reset(); D.days[14] = { shock: PLAYED.shock(0, [1]) };
    out.wait = keys(2).length === 0 && keys(3).join() === 'shock:0:1';
    /* the latest go counts: put right in the game itself, or got wrong again */
    reset(); D.days[2] = { jargon: PLAYED.jargon(3, [0]) }; D.days[9] = { jargon: PLAYED.jargon(3, []) };
    out.fixed = keys(2).length === 0;
    D.days[9] = { jargon: PLAYED.jargon(3, []) }; D.days[2] = { jargon: PLAYED.jargon(3, []) }; D.days[10] = { jargon: PLAYED.jargon(3, [0]) };
    out.again = keys(2).join() === 'jargon:3:0';
    /* put right in a Rematch: off the list. Missed there: back the week after, ahead of new mistakes, asking about the new wrong answer */
    reset(); D.days[8] = { shock: PLAYED.shock(1, [0, 2]) };
    const two = Rematch._choose(2), q = two.map(([key, was]) => REASK.ask(key, was, 2));
    D.rematch[2] = { q: two, a: [[q[0].right, 1, 15], [WRONG(q[1]), 0, 15]] };
    D.days[16] = { shock: PLAYED.shock(2, [0, 1, 2, 3, 4]), gap: PLAYED.gap(2, [0, 1, 2]), jargon: PLAYED.jargon(5, [0]), brk: PLAYED.brk(4, [0]), mix: PLAYED.mix(1, [0, 1, 2, 3]) };
    const nx = Rematch._choose(3), back = nx.find(x => x[0] === two[1][0]);
    out.right = !nx.some(x => x[0] === two[0][0]);
    out.missed = !!back && back[1] === WRONG(q[1]) && back[2] === 8;
    out.notYet = Rematch._owed(2).length === 2;
    /* an order in Pecking Order stays the one that was got wrong, so the question stays the same */
    reset(); D.days[1] = { rank: PLAYED.rank(5, [0]) };
    const k1 = Rematch._choose(1), kq = REASK.ask(k1[0][0], k1[0][1], 1); D.rematch[1] = { q: k1, a: [[WRONG(kq), 0, 7]] };
    out.keep = JSON.stringify(Rematch._choose(2)) === JSON.stringify(k1);
    /* a round that was left half done: only the answered ones are settled */
    reset(); D.days[3] = { staff: PLAYED.staff(2, [0, 1, 2, 3]) };
    const h = Rematch._choose(1); D.rematch[1] = { q: h, a: [[REASK.ask(h[0][0], h[0][1], 1).right, 1, 9]] };
    out.half = h.length === 4 && Rematch._choose(2).length === 3 && !keys(2).includes(h[0][0]);
    /* the parts of one puzzle come in the order the game asks them */
    out.order = h.every((x, k) => !k || +x[0].split(':')[2] > +h[k - 1][0].split(':')[2]);
    reset(); DAYS(0, 6, i => ({ case: PLAYED.case(i, ['diag', 'plan']) }));
    const cs = keys(1); out.cases = cs.length === 8 && cs.every(k => !k.endsWith(':plan') || !cs.includes(k.replace('plan', 'diag')) || cs.indexOf(k.replace('plan', 'diag')) < cs.indexOf(k));
    /* right on a second try only tops up a short round */
    reset(); const m = MIX[0].ps.map(([, o]) => o.findIndex(x => x[1] === 'fit')), t = m.map((v, k) => (k === 2 ? (v + 1) % 3 : v));
    D.days[0] = { mix: { t: [t, m], cur: m, st: 'won', p: 0 } }; out.light = keys(1).join() === 'mix:0:2';
    DAYS(1, 6, i => ({ shock: PLAYED.shock(i, [0, 1, 2, 3, 4]), gap: PLAYED.gap(i, [0, 1, 2]), jargon: PLAYED.jargon(i, [0]) })); out.heavy = !keys(1).some(k => k.startsWith('mix'));
    /* saves this version can't read are left out, without an error */
    reset(); D.days[0] = { shock: { m: ['up'], st: 'done', p: 9999 }, brk: { g: [], st: 'lost', v: 1 }, case: { score: 80, fund: 3000 }, jargon: { g: ['zzz'], st: 'lost', p: 1 }, mix: { t: [], st: 'lost', p: 1 }, path: { t: [['A', 'Z']], sel: [], st: 'lost', p: 2 }, rank: { t: [[9, 9]], st: 'lost', p: 1 }, staff: { ans: [99], st: 'done', p: 1 }, gap: { st: 'lost', p: 0 } };
    let fine = true; try { const c = Rematch._choose(1); c.forEach(([key, was]) => { if (!REASK.ask(key, was, 1)) fine = false; }); } catch (e) { fine = e.message; }
    out.odd = fine;
    /* a year of play, everything wrong: picking stays quick */
    reset(); DAYS(0, 364, i => Object.fromEntries(ids.map(id => [id, PLAYED[id](i % n(id), all[id])])));
    const t0 = performance.now(); Rematch._choose(52); out.ms = Math.round(performance.now() - t0);
    return out;
  });
  ok(r.eight, 'two bad weeks give a round of eight different questions');
  ok(r.same, 'the same saves always give the same round');
  ok(r.mixed, 'they come from at least six games, two at most from each');
  ok(r.recent, 'last week’s mistakes come before older ones');
  ok(r.apart, 'no game comes twice in a row');
  ok(r.next, 'another week gives another round');
  ok(r.wait, 'this week’s mistakes wait until Monday');
  ok(r.fixed && r.again, 'the latest go at a question is the one that counts');
  ok(r.right, 'a question put right doesn’t come back');
  ok(r.missed && r.notYet, 'a question missed again comes back the week after, with the new wrong answer');
  ok(r.keep, 'a Pecking Order question comes back as the same question');
  ok(r.half, 'a round left half done settles only the questions answered');
  ok(r.order && r.cases, 'two parts of one puzzle come in the order the game asks them');
  ok(r.light && r.heavy, 'right on the second try only tops up a short round');
  ok(r.odd === true, `odd saves cause no trouble (${r.odd})`);
  ok(r.ms < 400, `a year of saves is quick to pick from (${r.ms} ms)`);
  ok(!p.errors.length, 'no errors ' + p.errors.join(' | '));
  await p.ctx.close();
}

async function flow() {
  /* a save with mistakes in it, made by the games' own data */
  const g = await page();
  const days = await g.evaluate(() => { DAYS(7, 17, i => ({ case: PLAYED.case(i, i % 3 ? [] : ['diag']), jargon: PLAYED.jargon(i, i % 2 ? [0] : []), shock: PLAYED.shock(i % SHOCK.length, [i % 5]), brk: PLAYED.brk(i % BRK.length, i % 3 ? [] : [0]), gap: PLAYED.gap(i % GAP.length, [i % 3]) })); return Store.D.days; });
  await g.ctx.close();
  const now = i => Date.UTC(2026, 11, 7 + i, 12), real = { set: { test: false }, pretend: null };
  for (const [w, h, dark] of [[360, 640, false], [390, 844, true]]) {
    const tag = `${w}x${h}${dark ? ' dark' : ''}`;
    let p = await page({ w, h, dark, now: now(18), save: { days, ...real, seen: { rematch: false } } });
    const before = await p.evaluate(() => JSON.stringify([Shell.fund(), Shell.streak(), Store.D.badges, Store.D.days]));
    const toast = await p.evaluate(() => document.getElementById('toast').textContent);
    ok(/8 questions you got wrong are back for a Rematch/.test(toast), `${tag}: the first visit of the week says a round is ready (${toast})`);
    const tile = () => p.evaluate(() => { const t = document.querySelector('.wk .xt'); return t && t.textContent.trim(); });
    ok(/Rematch.*8 to put right/.test(await tile()), `${tag}: Today has it beside the exclusive (${await tile()})`);
    let o = await overflow(p); ok(o.v <= 0 && o.h <= 0 && !o.wide.length, `${tag}: Today fits ${JSON.stringify(o)}`);
    await p.click('#toast [data-act=open]'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => Shell.view === 'rematch' && /How to play Rematch/.test(document.getElementById('sheet').textContent)), `${tag}: the message opens it, with how to play the first time`);
    await p.click('#sheet .btn[data-act=close]'); await p.waitForTimeout(350);
    let ans = [];
    const answer = async good => {
      const n = await p.evaluate(good => { const [key, was] = Rematch._choose(2)[Store.D.rematch[2] ? Store.D.rematch[2].a.length : 0], q = REASK.ask(key, was, 2); return q.opts.findIndex(x => (x.v === q.right) === good); }, good);
      await p.click(`[data-act=reans][data-n="${n}"]`); await p.waitForTimeout(120); ans.push(good);
    };
    ok(await p.evaluate(() => document.getElementById('renext').disabled && !Store.D.rematch[2]), `${tag}: nothing is saved until the first answer`);
    await answer(true);
    ok(/^Right\./.test(await p.textContent('#rewhy')) && (await p.$$('.re-os .right')).length === 1, `${tag}: a right answer says so and why`);
    await p.click('#renext'); await p.waitForTimeout(150); await answer(false);
    ok(/^Not quite\./.test(await p.textContent('#rewhy')) && (await p.$$('.re-os .right')).length === 1 && (await p.$$('.re-os .wrong')).length === 1, `${tag}: a wrong one shows both answers and why`);
    ok(await p.evaluate(() => { document.querySelectorAll('[data-act=reans]').forEach(b => b.click()); return Store.D.rematch[2].a.length; }) === 2, `${tag}: one go each`);
    await p.click('#renext'); await p.waitForTimeout(150);
    /* part way: Today says so, and a reload carries on from the same question */
    await p.evaluate(() => Shell.home()); await p.waitForTimeout(400);
    ok(/2 of 8 done/.test(await tile()), `${tag}: Today says how far it got (${await tile()})`);
    await p.click('.wk .xt'); await p.waitForTimeout(300);
    const q3 = await p.textContent('.re-ask');
    await p.reload(); await p.evaluate(lib); await p.waitForTimeout(400);
    ok(await p.evaluate(() => Shell.view) === 'rematch' && await p.textContent('.re-ask') === q3 && /Question 3 of 8/.test(await p.textContent('.xg-count')), `${tag}: a reload carries on from question 3`);
    for (let k = 2; k < 8; k++) { await answer(k !== 5); await p.click('#renext'); await p.waitForTimeout(150); }
    await p.waitForTimeout(500);
    ok(/6 of 8/.test(await p.textContent('.stamp')) && /The 2 you missed come back from Monday 28 December/.test(await p.textContent('.xg-line')), `${tag}: the result says when the missed ones come back`);
    ok((await p.$$('.re-row')).length === 8 && (await p.$$('.re-row.bad')).length === 2, `${tag}: and lists all eight`);
    o = await overflow(p); ok(o.v <= 0 && o.h <= 0 && o.clip <= 0 && !o.wide.length, `${tag}: the result fits ${JSON.stringify(o)}`);
    await p.click('.re-row.bad'); await p.waitForTimeout(400);
    ok(/You (said|picked) .+It’s/.test(await p.textContent('#sheet')), `${tag}: a row opens the reason again`);
    await p.click('#sheet .btn[data-act=close]'); await p.waitForTimeout(300);
    const shared = await p.evaluate(() => { let t = ''; Shell.copyText = x => { t = x; }; document.querySelector('[data-act=xcopy]').click(); return t; });
    ok(/^Turnaround: Rematch · Fri 25 Dec\n(🟨|⬜|⬛|🟧){8} 6\/8\n6 mistakes put right$/u.test(shared), `${tag}: the share text (${JSON.stringify(shared)})`);
    ok(await p.evaluate(async t => (await Shell.cardBlob(t)).blob.size > 5000, shared), `${tag}: and its picture`);
    ok(await p.evaluate(() => JSON.stringify([Shell.fund(), Shell.streak(), Store.D.badges, Store.D.days])) === before, `${tag}: the Fund, streak, badges and saved days are untouched`);
    await p.click('[data-act=next]'); await p.waitForTimeout(500);
    ok(await p.evaluate(() => Shell.view) === 'case', `${tag}: Next goes on to today’s case`);
    await p.evaluate(() => Shell.home()); await p.waitForTimeout(400);
    ok(/6 of 8 right/.test(await tile()), `${tag}: Today shows the result (${await tile()})`);
    o = await overflow(p); ok(o.v <= 0 && o.h <= 0 && !o.wide.length, `${tag}: Today fits with it ${JSON.stringify(o)}`);
    ok(await p.evaluate(() => { Shell.select(16); Shell.render(); const none = !document.querySelector('.wk') && !!document.querySelector('.excl'); Shell.select(18); Shell.render(); return none; }), `${tag}: an earlier day doesn’t show it`);
    const save = JSON.parse(await p.evaluate(() => localStorage.getItem('turnaround.app.v1')));
    const missed = save.rematch[2].q.filter((x, k) => !save.rematch[2].a[k][1]).map(x => x[0]);
    ok(!p.errors.length, `${tag}: no errors ${p.errors.join(' | ')}`);
    await p.ctx.close();
    /* a second visit the same week keeps quiet; next Monday the two missed ones lead the new round */
    p = await open({ w, h, dark, now: now(19), save, reduce: true });
    ok(!/Rematch/.test(await p.evaluate(() => document.getElementById('toast').textContent)), `${tag}: no second message that week`);
    await p.ctx.close();
    p = await open({ w, h, dark, now: now(21), save, reduce: true });
    const nx = await p.evaluate(() => ({ q: Rematch._choose(3).map(x => x[0]), toast: document.getElementById('toast').textContent, tile: ((document.querySelector('.wk .xt') || {}).textContent || '').trim() }));
    ok(missed.length === 2 && missed.every(k => nx.q.includes(k)) && /Rematch/.test(nx.toast) && /to put right/.test(nx.tile), `${tag}: next Monday there’s a new round, and the two missed ones are in it (${nx.tile})`);
    await p.ctx.close();
  }

  /* the keyboard alone: 1 to 4 answer, Enter moves on, and a held Enter can't answer the next one */
  let p = await page({ w: 1280, h: 800, now: now(18), hash: 'rematch', save: { days, ...real } });
  for (let k = 0; k < 8; k++) {
    await p.keyboard.press('1'); await p.waitForTimeout(60);
    if (await p.evaluate(() => Store.D.rematch[2].a.length) !== k + 1) break;
    await p.keyboard.press('Enter'); if (k < 7) await p.keyboard.press('Enter'); await p.waitForTimeout(60);
  }
  ok(await p.evaluate(() => Store.D.rematch[2].a.length === 8 && !!document.querySelector('.re-list')), 'keys: a whole round with 1 and Enter, one answer each');
  await p.ctx.close();

  /* sums get the calculator, only while they're being asked */
  p = await page({ w: 390, h: 844, now: now(18), hash: 'rematch', save: { days, ...real } });
  const calc = await p.evaluate(() => {
    const has = () => !!document.querySelector('.cl-tab'), out = [];
    for (const key of ['shock:0:0', 'brk:0:0', 'gap:0:0', 'jargon:0:0']) { Rematch._show(key); out.push(has()); }
    Rematch._show('brk:1:0'); document.querySelector('.cl-tab').click();
    const pad = document.querySelector('.cl-pad').getBoundingClientRect(), nums = [...document.querySelectorAll('.bk-rows b')].map(e => e.getBoundingClientRect());
    out.push(pad.bottom <= innerHeight && nums.every(r => r.bottom <= pad.top || r.left >= pad.right));
    document.querySelector('[data-act=reans]').click(); out.push(has());
    return out;
  });
  ok(JSON.stringify(calc) === '[false,true,true,false,true,false]', `the calculator comes with the sums, opens clear of the figures, and goes once they’re answered (${calc})`);
  await p.ctx.close();

  /* one mistake, then none */
  const one = { 9: { shock: { m: ['up', 'up', 'up', 'up', 'up'], st: 'done', p: 0 } } };
  p = await page({ now: now(18), save: { days: one, ...real } });
  const few = await p.evaluate(() => Rematch._choose(2).length);
  ok(few === 3 && /3 questions you got wrong/.test(await p.evaluate(() => document.getElementById('toast').textContent)), `a good week gives a short round (${few})`);
  await p.ctx.close();
  p = await page({ now: now(18), save: { days: {}, ...real } });
  ok(!(await p.$('.wk')) && !/Rematch/.test(await p.evaluate(() => document.getElementById('toast').textContent)) && await p.$('.xx-next') !== null, 'nothing to put right: no tile, no message, and the exclusive has its row to itself');
  await p.evaluate(() => { location.hash = 'rematch'; }); await p.waitForTimeout(400);
  ok(/Nothing to put right/.test(await p.textContent('#view')), 'and its page says so');
  await p.click('.re-none .btn'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => Shell.view) === 'today', 'with a way back');
  ok(!p.errors.length, 'no errors ' + p.errors.join(' | '));
  await p.ctx.close();
  /* a save from before Rematch has no list of rounds */
  p = await open({ now: now(18), save: { v: 1, set: {}, seen: { welcome: true }, pretend: null, days } });
  ok(await p.evaluate(() => !!Store.D.rematch && !!document.querySelector('.wk')) && !p.errors.length, 'a save from an older version gets its round too');
  await p.ctx.close();
}

(async () => {
  const run = { content, fit, pick, flow };
  for (const k of parts) { console.log(`\n${k}`); await run[k](); }
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED\n${fails.join('\n')}` : '\nall Rematch checks passed');
  process.exit(fails.length ? 1 : 0);
})();
