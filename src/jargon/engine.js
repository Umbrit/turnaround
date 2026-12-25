/* Jargon engine: the glossary index, the daily schedule, guess checking and scoring.
   Pure functions over GLOSSARY and DAILY, so it runs in Node for the content tests too. */
const ENGINE = (() => {
  const TOPIC = { ent: 'Enterprise', mkt: 'Marketing', fin: 'Finance', ops: 'Operations', ppl: 'People', ext: 'External', str: 'Strategy' };
  const LAUNCH = [2026, 11, 7]; /* Monday 7 December 2026 is No. 1, the same day as Daily Case 1 */
  const TRIES = 4, EX_AT = 2, MAX_REVEAL = 3;

  /* text keys: lower case, accents and apostrophes gone, British spellings */
  const fold = s => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/['’‘`]/g, '');
  const brit = s => s.replace(/iz(e|ed|es|ing|ation|ations)\b/g, 'is$1').replace(/\blabor\b/g, 'labour').replace(/\bfavor/g, 'favour').replace(/\bcenter\b/g, 'centre');
  const compact = s => fold(s).replace(/[^a-z0-9]+/g, '');
  const canon = s => brit(fold(s)).replace(/[^a-z0-9]+/g, '');
  const wordsOf = s => fold(s).split(/[^a-z0-9]+/).filter(Boolean);

  /* glossary index */
  const G = GLOSSARY.map(([term, topic, def, alt]) => ({ id: canon(term), term, topic, def, alt: alt ? alt.split('|') : [] }));
  const BY = new Map(G.map(e => [e.id, e]));
  const KEYS = new Map();
  for (const e of G) for (const n of [e.term, ...e.alt]) { const k = canon(n); if (!KEYS.has(k)) KEYS.set(k, e.id); }
  const names = G.map(e => ({ e, list: [e.term, ...e.alt].map((n, i) => ({ n, c: compact(n), w: wordsOf(n), alias: i > 0 })) }));

  /* an exact term or alias, forgiving a missing or extra plural s */
  function lookup(text) {
    const k = canon(text);
    if (!k) return null;
    for (const v of [k, k + 's', k + 'es', k.replace(/s$/, ''), k.replace(/es$/, '')]) if (v && KEYS.has(v)) return BY.get(KEYS.get(v));
    return null;
  }
  /* edit distance with swaps, capped for speed */
  function dist(a, b, cap = 3) {
    if (Math.abs(a.length - b.length) > cap) return cap + 1;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      let lo = Infinity;
      for (let j = 1; j <= b.length; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        lo = Math.min(lo, d[i][j]);
      }
      if (lo > cap) return cap + 1;
    }
    return d[a.length][b.length];
  }
  /* the closest real term to a typo, if one is close enough */
  function fuzzy(text) {
    const q = canon(text);
    if (q.length < 4) return null;
    const cap = q.length >= 9 ? 2 : 1;
    let best = null, bd = cap + 1;
    for (const { e, list } of names) for (const x of list) {
      const dd = dist(q, canon(x.n), cap);
      if (dd < bd || (dd === bd && best && e.term.length < best.term.length)) { bd = dd; best = e; }
    }
    return bd <= cap ? best : null;
  }
  /* autocomplete: whole-term prefix first, then a word inside the term, then near misses.
     Returns { e, via }, where via is the alias that matched, if it wasn't the term itself. */
  function suggest(text, n = 5) {
    const qf = fold(text).trim(), qc = compact(qf);
    if (qc.length < 2) return [];
    const qs = [...new Set([qc, qc.replace(/z/g, 's'), qc.replace(/labor(?!u)/g, 'labour')])];
    const qw = qf.split(/[^a-z0-9]+/).filter(Boolean);
    const out = [], hit = new Set();
    for (const { e, list } of names) {
      let s = 0, via = null;
      for (const x of list) {
        if (x.alias && qc.length < 3 && !qs.includes(x.c)) continue;
        let v = 0;
        if (qs.includes(x.c)) v = 100;
        else if (qs.some(q => x.c.startsWith(q))) v = 80;
        else if (qw.length === 1 && x.w.slice(1).some(w => w.startsWith(qw[0]))) v = 60;
        else if (qw.length > 1 && qw.every((q, i) => x.w.slice(i).some(w => w.startsWith(q)))) v = 55;
        else if (qc.length >= 4 && x.c.includes(qc)) v = 35;
        if (v && x.alias) v -= 4;
        if (v > s) { s = v; via = x.alias ? x.n : null; }
      }
      if (s) { out.push({ s, e, via }); hit.add(e.id); }
    }
    if (out.length < 3 && qc.length >= 4) {
      const cap = qc.length >= 7 ? 2 : 1, L = qc.length;
      for (const { e, list } of names) {
        if (hit.has(e.id)) continue;
        let s = 0, via = null;
        for (const x of list) {
          const d = Math.min(...[L - 1, L, L + 1].map(k => dist(qc, x.c.slice(0, k), cap)));
          if (d <= cap && 20 - d * 5 > s) { s = 20 - d * 5; via = x.alias ? x.n : null; }
        }
        if (s) out.push({ s, e, via });
      }
    }
    out.sort((a, b) => b.s - a.s || a.e.term.length - b.e.term.length || a.e.term.localeCompare(b.e.term));
    return out.slice(0, n).map(({ e, via }) => ({ e, via }));
  }

  /* days: index 0 is launch day, counted in the player's own calendar */
  const dayIndex = (now = new Date()) => Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(...LAUNCH)) / 864e5);
  const dateOf = i => new Date(LAUNCH[0], LAUNCH[1], LAUNCH[2] + i);
  const msToMidnight = (now = new Date()) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now;

  /* tiles: letters to guess, word breaks, and fixed marks such as hyphens */
  function slots(term) {
    const words = [];
    let li = 0;
    for (const w of term.split(' ')) {
      words.push([...w].map(ch => (/[a-z0-9]/i.test(ch) ? { ch: ch.toUpperCase(), i: li++ } : { ch, fix: true })));
    }
    return { words, letters: li };
  }
  /* reveal first letters of each word, then the letter furthest from anything shown */
  function revealOrder(sl) {
    const ws = sl.words.map(w => w.filter(s => !s.fix).map(s => s.i));
    const shown = ws.map(() => []), order = [];
    ws.forEach((w, k) => { order.push(w[0]); shown[k].push(0); });
    while (order.length < sl.letters) {
      let best = null;
      ws.forEach((w, k) => w.forEach((li, p) => {
        if (shown[k].includes(p)) return;
        const gap = Math.min(...shown[k].map(q => Math.abs(p - q)));
        if (!best || gap > best.gap || (gap === best.gap && w.length > best.len)) best = { gap, len: w.length, li, k, p };
      }));
      order.push(best.li); shown[best.k].push(best.p);
    }
    return order;
  }
  const revealCap = n => Math.min(MAX_REVEAL, Math.max(1, Math.floor(n * 0.4)));

  /* day i's puzzle: its number and date come from the day, its term from place k in the list (a saved game keeps its own k) */
  const puzzle = (i, k = i) => {
    const d = DAILY[((k % DAILY.length) + DAILY.length) % DAILY.length];
    const e = lookup(d.t), sl = slots(e.term);
    const near = new Map(d.near.map(([t, note]) => [lookup(t).id, note]));
    return { i, no: i + 1, date: dateOf(i), d, e, id: e.id, sl, order: revealOrder(sl), cap: revealCap(sl.letters), near };
  };

  /* a game record: g lists guesses by id, with '-' for a pass */
  const blank = () => ({ g: [], st: 'play' });
  const misses = (pz, r) => r.g.filter(x => x !== pz.id).length;
  const shownLetters = (pz, r) => new Set(pz.order.slice(0, Math.min(misses(pz, r), pz.cap)));
  const exampleShown = (pz, r) => r.st !== 'play' || misses(pz, r) >= EX_AT;
  function play(pz, r, id) {
    if (r.st !== 'play') return r;
    const g = [...r.g, id];
    const won = id === pz.id, out = { ...r, g };
    if (won) out.st = 'won';
    else if (g.length >= TRIES) out.st = 'lost';
    return out;
  }
  const mark = (pz, x) => (x === pz.id ? 'win' : x === '-' ? 'pass' : pz.near.has(x) ? 'close' : 'miss');

  function share(pz, r, o = {}) {
    const sq = { win: '🟨', close: '🟧', miss: '⬜', pass: '⬛' };
    const n = r.st === 'won' ? r.g.length : 'X';
    const out = [`Turnaround Jargon No. ${pz.no}${o.practice ? ' (practice)' : ''}`, `${r.g.map(x => sq[mark(pz, x)]).join('')} ${n}/${TRIES}${r.h ? ' hard mode' : ''}`, `${TOPIC[pz.e.topic]}, level ${pz.d.lvl}`];
    if (!o.practice && o.streak) out.push(`Streak ${o.streak}`);
    return out.join('\n');
  }

  /* stats count only games played on their own day */
  function stats(days, today) {
    const real = Object.entries(days).map(([k, r]) => [+k, r]).filter(([, r]) => r && !r.a && r.st !== 'play').sort((a, b) => a[0] - b[0]);
    const dist = [0, 0, 0, 0], won = real.filter(([, r]) => r.st === 'won');
    won.forEach(([, r]) => { dist[r.g.length - 1]++; });
    const ok = k => days[k] && !days[k].a && days[k].st === 'won';
    let cur = 0, k = today;
    if (!(days[k] && !days[k].a && days[k].st !== 'play')) k--;
    while (ok(k)) { cur++; k--; }
    let best = 0, run = 0, prev = null;
    for (const [d, r] of real) { run = r.st === 'won' ? (prev === d - 1 ? run + 1 : 1) : 0; if (r.st !== 'won') prev = null; else prev = d; best = Math.max(best, run); }
    return { played: real.length, won: won.length, pct: real.length ? Math.round(won.length / real.length * 100) : 0, cur, best, dist, lost: real.length - won.length };
  }

  return { TOPIC, TRIES, EX_AT, G, BY, canon, compact, lookup, fuzzy, suggest, dist, dayIndex, dateOf, msToMidnight, slots, revealOrder, puzzle, blank, misses, shownLetters, exampleShown, play, mark, share, stats, count: DAILY.length };
})();
if (typeof module !== 'undefined') module.exports = ENGINE;
