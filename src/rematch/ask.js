/* Turnaround: Rematch, part 1. Reads the mistakes in each game's saved results and turns any one of them into a quick
   question: a card, one tap, and the reason.
   A question has a key, game:place:part. The place is its puzzle's place in that game's list (see Store.deck) and the part
   is the firm, blank, P or question inside it, so a key means the same question however long the lists grow.
     marks(r, p)       a finished game r on puzzle p: [part, weight, was] for each part. Weight 0 is right, 1 to 3 say how
                       wrong it went (1: right on the next try, 3: never right), and was is the wrong answer given.
     ask(p, part, o)   the question: { cls, card, ask, sub, kind, opts, right, why, calc, title, line, answer, brief, more, last }.
                       o.was is the wrong answer from last time and o.seed keeps the order of the options steady. */
const REASK = (() => {
const { esc, ic, plain, WJ } = U;
const M = '−', C = GAPCALC, J = JGMOD.ENGINE;
const { num, money } = XG;
/* "A pizza van" inside a sentence, leaving "T-shirts" and "UK" alone */
const lc = s => (/^[A-Z]([A-Z]|-)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
/* the cases' words: glossary links become plain words, and a minus stays with its number */
const bare = t => plain(String(t).replace(/\{\{[a-z0-9]+\|([^}]*)\}\}/g, '$1'));
const txt = t => esc(bare(t)).replace(/−(?=[£$\d])/g, '−' + WJ);
const r2 = v => Math.round(v * 100) / 100;
const shuffle = (list, seed) => ORDER(list.length, seed).map(k => list[k]);
/* Four numbers to choose from, smallest first: the answer and three wrong ones. slips are where mistakes lead, likeliest
   first, as [number, what went wrong]. One too close to a number that's already in is left out, so nothing is a trick.
   The seed says how many go below the answer, so its place gives nothing away. What they said last time (was) always
   gets one of the places. */
function numbers(a, slips, apart, was, seed) {
  const out = [[a, '']], low = ORDER(4, seed)[0], count = f => out.filter(f).length;
  const add = s => { if (out.length < 4 && Number.isFinite(s[0]) && !out.some(x => Math.abs(x[0] - s[0]) < apart)) out.push(s); };
  if (was != null) add(slips.find(s => s[0] === was) || [was, '']);
  for (const s of slips) if (s[0] < a ? count(x => x[0] < a) < low : count(x => x[0] > a) < 3 - low) add(s);
  slips.forEach(add); /* one side ran short: the other makes up for it */
  return out.sort((x, y) => x[0] - y[0]);
}

/* ---------- Shockwave: one firm and the headline ---------- */
const EFFECT = [['up', 'Helped', 'up'], ['down', 'Hurt', 'down'], ['none', 'No real effect', 'dash']];
const shock = {
  list: SHOCK,
  marks: (r, p) => (r.st !== 'done' ? [] : p.firms.map((f, k) => [k, r.m[k] === f[2] ? 0 : 3, r.m[k]])),
  ask(p, k) {
    const [name, prof, right, why] = p.firms[k], word = v => EFFECT.find(e => e[0] === v)[1];
    return {
      cls: 'xg-shock', kind: 'row', lvl: p.lvl,
      card: `<article class="sw-news"><p class="sw-k"><span class="sw-flag">Breaking</span><span>${esc(p.topic)}</span></p><h1 class="sw-h" tabindex="-1">${esc(p.h)}</h1><p class="sw-dek">${esc(p.dek)}</p></article>`,
      ask: `What does this do to <b>${esc(name)}</b>?`, sub: esc(prof),
      opts: EFFECT.map(([v, label, icon]) => ({ v, html: `${ic(icon, 22)}<b>${label}</b>`, text: label })),
      right, why: () => esc(why),
      title: name, answer: word(right), brief: `${p.h}. ${name}: ${prof}`, more: p.lesson, last: v => word(v)
    };
  }
};

/* ---------- Staffroom: one person, one of their two questions ---------- */
const staffQ = (p, s) => { const r = p.rounds[s >> 1]; return s % 2 ? r.q2 : r.q1; };
const staff = {
  list: STAFF,
  marks: (r, p) => (r.st !== 'done' ? [] : r.ans.map((x, s) => [s, x === staffQ(p, s).a ? 0 : 3, x])),
  ask(p, s, o) {
    const rd = p.rounds[s >> 1], q = staffQ(p, s), idea = rd.q1.opts[rd.q1.a][0];
    const all = q.opts.map((x, j) => j);
    return {
      cls: 'xg-staff', kind: q.opts[0][1] ? 'grid' : 'list', lvl: p.lvl,
      card: `<h1 class="sr" tabindex="-1">${esc(rd.who)}</h1><section class="st-card">${StaffGame._person(p, s >> 1)}<blockquote class="st-say">${esc(rd.say)}</blockquote></section>`,
      ask: esc(q.ask), sub: s % 2 ? `The idea behind it: <b>${esc(idea)}</b>` : '',
      opts: (s % 2 ? shuffle(all, o.seed) : all).map(j => ({ v: j, html: `<b>${esc(q.opts[j][0])}</b>${q.opts[j][1] && p.lvl <= 2 ? `<small>${esc(q.opts[j][1])}</small>` : ''}`, text: q.opts[j][0] })),
      right: q.a, why: () => esc(q.why),
      title: rd.who, answer: q.opts[q.a][0], brief: `${rd.who} (${rd.role}): “${rd.say}” ${q.ask}`, last: v => q.opts[v] && q.opts[v][0]
    };
  }
};

/* ---------- The Mix: one of the four Ps ---------- */
const P_ASK = { product: 'Which <b>product</b> suits them best?', price: 'Which <b>price</b> suits them best?', place: 'Which <b>place</b> is best to sell it?', promotion: 'Which <b>promotion</b> suits them best?' };
const mix = {
  list: MIX,
  /* the last try says which Ps were never found; the first try, which ones took a second thought */
  marks: (r, p) => (r.st === 'play' || !r.t.length ? [] : p.ps.map(([, opts], j) => {
    const end = r.t[r.t.length - 1][j], first = r.t[0][j], is = k => (opts[k] ? opts[k][1] : 'miss');
    return is(end) !== 'fit' ? [j, 3, end] : is(first) === 'fit' ? [j, 0, null] : [j, is(first) === 'miss' ? 2 : 1, first];
  })),
  ask(p, j, o) {
    const [pn, opts] = p.ps[j], right = opts.findIndex(x => x[1] === 'fit');
    return {
      cls: 'xg-mix', kind: 'list', lvl: p.lvl,
      card: `<section class="mx-brief"><div class="mx-top"><div><h1 tabindex="-1">${esc(p.name)}</h1><p class="mx-what">${esc(p.what)}</p></div></div><p class="mx-tg"><b>Target customer:</b> ${esc(p.target)}</p></section>`,
      ask: P_ASK[pn], sub: '',
      opts: shuffle(opts.map((x, k) => k), o.seed).map(k => ({ v: k, html: `<b>${esc(opts[k][0])}</b>`, text: opts[k][0] })),
      right, why: v => esc(opts[right][2]) + (v === right ? '' : `</p><p><b>${esc(opts[v][0])}:</b> ${esc(opts[v][2])}`),
      title: `${p.name}, ${pn}`, verb: 'picked', answer: opts[right][0], brief: `${p.name}: ${lc(p.what)}. Target customer: ${lc(p.target)}`, more: p.lesson, last: v => opts[v] && opts[v][0]
    };
  }
};

/* ---------- Jargon: the clue and four terms ---------- */
const jargon = {
  list: JGMOD.DAILY,
  marks(r, p) {
    if (r.st === 'play') return [];
    const id = J.lookup(p.t).id, n = r.g.filter(x => x !== id).length, tried = r.g.filter(x => x !== id && x !== '-');
    return [[0, r.st === 'lost' ? 3 : n > 2 ? 2 : n ? 1 : 0, tried[tried.length - 1] || null]];
  },
  ask(p, part, o) {
    const e = J.lookup(p.t), near = shuffle(p.near.map(n => J.lookup(n[0]).id), o.seed);
    /* the term they mixed it up with, then terms that are close but not it */
    const wrong = [...new Set([o.was, ...near])].filter(x => x !== e.id && J.BY.get(x)).slice(0, 3);
    const name = id => (J.BY.get(id) || {}).term;
    return {
      cls: 'xg-jargon', kind: 'grid', lvl: p.lvl,
      card: `<h1 class="sr" tabindex="-1">Name the term</h1><section class="re-note"><p>${esc(p.clue)}</p></section>`,
      ask: 'Which business term is this?', sub: '',
      opts: shuffle([e.id, ...wrong], o.seed + 'x').map(id => ({ v: id, html: `<b>${esc(name(id))}</b>`, text: name(id) })),
      right: e.id,
      why: v => `${esc(p.tip)}${v === e.id ? '' : `</p><p><b>${esc(name(v))}:</b> ${esc(J.BY.get(v).def)}`}`,
      title: e.term, line: p.clue, answer: e.term, brief: p.clue, more: p.ex.replace('___', JargonGame._inSentence(e.term)), last: name
    };
  }
};

/* ---------- Breakpoint: the cost card and four outputs ---------- */
const total = v => (Array.isArray(v) ? r2(v.reduce((a, x) => a + x[1], 0)) : v);
const plus = xs => xs.map((v, k) => (k ? (v < 0 ? ` ${M} ` : ' + ') : v < 0 ? M : '') + money(Math.abs(v))).join('');
const parts = v => (Array.isArray(v) ? v.map(x => x[1]) : [v]);
const brk = {
  list: BRK, heavy: true,
  marks(r, p) {
    if (r.st === 'play') return [];
    const a = BreakGame._answer(p), wrong = r.g.filter(g => g !== a);
    return [[0, r.st === 'won' ? Math.min(2, wrong.length) : 3, wrong.length ? wrong[wrong.length - 1] : null]];
  },
  ask(p, part, o) {
    const q = p.q, [one, many] = p.unit, pr = q.price != null ? q.price : p.price, vcAdd = q.vcAdd || 0, fcAdd = q.fcAdd || 0;
    const vc = r2(total(p.vc) + vcAdd), fc = r2(total(p.fc) + fcAdd), c = r2(pr - vc), need = fc + (q.profit || 0), a = Math.round(need / c);
    const inRange = v => v >= a * 0.25 && v <= a * 4, twice = x => `counts the ${lc(x[0])} twice.`;
    const slips = [
      q.profit ? [fc / c, `only breaks even. It leaves out the ${money(q.profit)} target.`] : null,
      q.price != null ? [need / (p.price - vc), `uses the old price, ${money(p.price)}.`] : null,
      fcAdd ? [(need - fcAdd) / c, 'leaves out the change in fixed costs.'] : null,
      vcAdd ? [need / (pr - vc + vcAdd), 'leaves out the change in variable cost.'] : null,
      [need / pr, 'divides by the price alone. Take the variable cost off first.'],
      Array.isArray(p.fc) ? [(need - total(p.fc) + p.fc[0][1]) / c, 'counts only the first fixed cost. Add them all up.'] : null,
      Array.isArray(p.vc) ? [need / (pr - p.vc[0][1] - vcAdd), 'counts only the first variable cost. Add them all up.'] : null,
      [need / (pr + vc), 'adds the variable cost to the price. Take it off instead.'],
      [need / vc, `divides by the variable cost. Divide by what each ${one} adds.`],
      p.sells > a && !q.profit ? [p.sells, 'is about what it sells. It stops making a loss before that.'] : null,
      Array.isArray(p.fc) ? [(need + p.fc[0][1]) / c, twice(p.fc[0])] : null,
      Array.isArray(p.vc) ? [need / (c - p.vc[0][1]), twice(p.vc[0])] : null,
      ...[1.3, 0.7, 1.6, 0.5, 2].map(k => [a * k, ''])
    ].filter(x => x && inRange(x[0])).map(([v, why]) => [Math.max(p.step, Math.round(v / p.step) * p.step), why]);
    /* an old guess that was nearly there would only be a trick now */
    const was = o.was && inRange(o.was) && Math.abs(o.was / a - 1) >= 0.08 ? o.was : null;
    const ns = numbers(a, slips, Math.max(p.step, a * 0.05), was, o.seed), per = `a ${p.per}`;
    const work = [
      Array.isArray(p.vc) || vcAdd ? `Variable cost: ${plus([...parts(p.vc), ...(vcAdd ? [vcAdd] : [])])} = <b>${money(vc)}</b>` : '',
      Array.isArray(p.fc) || fcAdd ? `Fixed costs: ${plus([...parts(p.fc), ...(fcAdd ? [fcAdd] : [])])} = <b>${money(fc)}</b>` : '',
      `Contribution: ${money(pr)} ${M} ${money(vc)} = <b>${money(c)}</b>`,
      `${q.profit ? `Target: (${money(fc)} + ${money(q.profit)})` : `Break-even: ${money(fc)}`} ÷ ${money(c)} = <b>${num(a)} ${many}</b>`
    ].filter(Boolean).map(l => `<span class="re-ln">${l}</span>`).join('');
    return {
      cls: 'xg-brk', kind: 'nums', lvl: p.lvl, calc: true,
      card: BreakGame._card(p), ask: BreakGame._ask(p), sub: '',
      opts: ns.map(([v]) => ({ v, html: `<b>${num(v)}</b><small>${esc(many)} ${per}</small>`, text: `${num(v)} ${many}` })),
      right: a, why: v => { const s = ns.find(x => x[0] === v); return work + (v !== a && s && s[1] ? `</p><p>${num(v)} ${s[1]}` : ''); },
      title: p.firm, answer: `${num(a)} ${many}`, brief: `${p.firm}, ${lc(p.what)}. ${bare(BreakGame._ask(p).replace(/<[^>]*>/g, ''))}`, more: p.lesson, last: v => num(v)
    };
  }
};

/* ---------- Cash Gap: the forecast with one blank and four figures ---------- */
const n0 = v => Math.abs(v).toLocaleString('en-GB');
const inTable = v => (v < 0 ? `(${n0(v)})` : n0(v));
const said = v => (v < 0 ? 'minus ' : '') + n0(v);
const gapTable = (p, t, [row, m], shown) => `<table class="gp-t"><thead><tr><th scope="col" class="gp-cur"><span class="sr">Figures in </span>£</th>${p.months.map(x => `<th scope="col" aria-label="${C.MONTHS[x] || x}">${x}</th>`).join('')}</tr></thead><tbody>${C.rows(p).map(x => `<tr class="${x.kind}${x.r === row ? ' hb' : ''}"><th scope="row">${esc(x.label)}</th>${p.months.map((_, j) => {
  const v = t[x.r][j];
  if (x.r === row && j === m) return `<td class="bk">${shown ? `<span class="gp-b re-b${GapGame._size(inTable(v))}">${inTable(v)}</span>` : '<span class="gp-b re-b" role="img" aria-label="blank">?</span>'}</td>`;
  return `<td class="${v < 0 ? 'neg' : ''}${!v && x.kind === 'item' ? ' z' : ''}">${inTable(v)}</td>`;
}).join('')}</tr>`).join('')}</tbody></table>`;
const gap = {
  list: GAP, heavy: true,
  marks: (r, p) => (r.st === 'play' ? [] : p.blanks.map((b, k) => { const w = Number(r.last[k]); return [k, r.ok[k] ? Math.min(2, r.miss[k]) : 3, r.last[k] && Number.isFinite(w) ? w : null]; })),
  ask(p, k, o) {
    const t = C.table(p), [row, m] = p.blanks[k], a = t[row][m], rt = C.route(p, k, p.blanks.map(() => 1)), name = C.cellName(p, p.blanks[k]);
    const bal = ['net', 'open', 'close'].includes(row), month = j => C.MONTHS[p.months[j]] || p.months[j];
    const slips = [];
    if (bal && a) slips.push([-a, a < 0 ? 'Right number, wrong sign: it’s below zero, so it goes in brackets.' : 'Right number, wrong sign: it’s above zero, so it has no brackets.']);
    if (rt.rel.kind === 'carry') {
      if (row === 'open') slips.push([t.open[m - 1], 'That’s last month’s opening balance. Carry the closing balance forward.'], [t.net[m - 1], 'That’s last month’s net cash flow. Carry the closing balance forward.'], [t.close[m], 'That’s this month’s closing balance.']);
      else slips.push([t.net[m], 'That’s the net cash flow. The closing balance adds the opening balance too.'], [t.open[m], 'That’s this month’s opening balance.']);
    }
    const terms = rt.terms.map(([[r, mm], s]) => ({ s, v: s * t[r][mm], lab: lc(C.labelOf(p, r)) }));
    if (terms.length > 1) {
      for (const x of terms) if (x.v < 0) slips.push([a - 2 * x.v, x.s < 0 ? `That adds the ${x.lab}. Subtract instead.` : `The ${x.lab} is below zero, so it brings the figure down.`]);
      for (const x of [...terms].reverse()) if (x.v) slips.push([a - x.v, `That leaves out the ${x.lab}.`]);
      if (!bal && terms.every(x => x.s > 0)) for (const x of terms) if (x.v) slips.push([a + x.v, `That counts the ${x.lab} twice.`]);
    }
    for (const j of [m - 1, m + 1]) if (j >= 0 && j < p.months.length) slips.push([t[row][j], `That’s the figure for ${month(j)}.`]);
    for (const v of [1000, 500, 1500]) for (const s of [v, -v]) slips.push([a + s, `Check the adding up: it’s ${money(v)} out.`]);
    /* money in and money out are never below zero, and a figure miles away would give the game away */
    const big = Math.max(Math.abs(a), 1000), sane = v => (bal || v > 0) && Math.abs(v) <= big * 6;
    const ns = numbers(a, slips.filter(x => sane(x[0])), Math.max(20, Math.abs(a) * 0.02), o.was != null && sane(o.was) ? o.was : null, o.seed);
    const slip = v => (ns.find(x => x[0] === v) || [])[1];
    return {
      cls: 'xg-gap', kind: 'nums', lvl: p.lvl, calc: true,
      card: on => `<section class="gp-card"><div class="gp-top"><div><h1 tabindex="-1">${esc(p.firm)}</h1><p class="gp-note"><b>${esc(p.what)}.</b> ${esc(p.note)}</p></div></div>${gapTable(p, t, p.blanks[k], on)}</section>`,
      ask: `Fill in the <b>${esc(name)}</b>.`, sub: '',
      opts: ns.map(([v]) => ({ v, html: `<b${v < 0 ? ' class="neg"' : ''}>${inTable(v)}</b>`, text: inTable(v), say: said(v) })),
      right: a,
      why: v => `<span class="re-ln">${esc(C.words(p, k, rt))}</span><span class="re-ln">= ${terms.length > 1 ? `${C.sums(p, k, rt)} = ` : ''}<b>${a < 0 ? M : ''}${n0(a)}</b>${a < 0 ? `, written <b>${inTable(a)}</b>` : ''}</span>${v !== a && slip(v) ? `</p><p>${slip(v)}` : ''}`,
      title: p.firm, line: `${name}: ${inTable(a)}`, answer: inTable(a), brief: `${p.firm}, ${lc(p.what)}. The ${name}.`, more: p.lesson, last: v => inTable(v)
    };
  }
};

/* ---------- Pecking Order: three of the firms, one measure ---------- */
const rank = {
  list: RANK, heavy: true, keep: true, /* the order they put the firms in picks the three, so a second go keeps it */
  marks(r, p) {
    if (r.st === 'play' || !r.t.length) return [];
    const ok = RANK.right(p).join(''), wrong = r.t.map(t => t.join('')).filter(t => t !== ok);
    return [[0, r.st === 'won' ? Math.min(2, wrong.length) : 3, wrong[wrong.length - 1] || null]];
  },
  ask(p, part, o) {
    const right = RANK.right(p), pos = k => right.indexOf(k), n = right.length;
    let mine = String(o.was || '').split('').map(Number);
    if (mine.length !== n || new Set(mine).size !== n || mine.some(k => pos(k) < 0)) mine = [...right].reverse();
    /* two firms they had the wrong way round, as far apart as possible: lo sat above hi */
    let hi = right[0], lo = right[1], far = 0;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const d = pos(mine[a]) - pos(mine[b]); if (d > far) { far = d; lo = mine[a]; hi = mine[b]; } }
    /* a third firm that leaves hi the highest, or else lo the lowest; one they also misplaced if there is one */
    const under = right.slice(pos(hi) + 1).filter(k => k !== lo), over = right.slice(0, pos(lo)).filter(k => k !== hi).reverse(), top = under.length > 0;
    const best = top ? under.find(k => mine.indexOf(k) < mine.indexOf(hi)) : over.find(k => mine.indexOf(k) > mine.indexOf(lo));
    const third = best != null ? best : (top ? under : over)[0], ans = top ? hi : lo;
    const row = (k, on) => { const f = p.firms[k]; return `<span class="pk-f"><b>${esc(f[0])}</b><small>${esc(f[1])}</small></span>${on ? `<span class="pk-v">${RankGame._shown(RANK.value(p, f), p)}</span>` : p.cols.map(([, fmt], c) => `<span class="pk-n">${RankGame._cell(f[2 + c], fmt)}</span>`).join('')}`; };
    const say = k => { const f = p.firms[k]; return `${f[0]}, ${f[1]}. ${p.cols.map(([lab, fmt], c) => `${lab} ${plain(RankGame._cell(f[2 + c], fmt))}`).join(', ')}`; };
    return {
      cls: `xg-rank${p.cols.length === 3 ? ' c3' : ''}`, kind: 'firms', lvl: p.lvl,
      card: `<section class="pk-m"><h1 tabindex="-1">${esc(p.measure)}</h1><p class="pk-fx">= ${esc(p.formula)}</p></section>`,
      ask: `Which firm comes out <b>${top ? 'highest' : 'lowest'}</b>?`, sub: '',
      top: on => `<div class="pk-h" aria-hidden="true"><span>Firm</span>${on ? `<span>${esc(p.tag)}</span>` : p.cols.map(([lab]) => `<span>${esc(lab)}</span>`).join('')}</div>`,
      opts: shuffle([hi, lo, third], o.seed).map(k => ({ v: k, html: row(k, false), done: row(k, true), text: p.firms[k][0], say: say(k) })),
      right: ans,
      why: () => [hi, lo, third].sort((a, b) => pos(a) - pos(b)).map(k => `<span class="re-ln"><b>${esc(p.firms[k][0])}:</b> ${RankGame._work(p, p.firms[k])}</span>`).join(''),
      title: p.measure, answer: p.firms[ans][0], brief: `${p.measure} = ${p.formula}. Which of ${[hi, lo, third].sort((a, b) => a - b).map(k => p.firms[k][0]).join(', ').replace(/, ([^,]*)$/, ' and $1')} comes out ${top ? 'highest' : 'lowest'}?`, more: p.lesson,
      last: () => null, lastLine: `Last time you put ${esc(p.firms[lo][0])} above ${esc(p.firms[hi][0])}.`
    };
  }
};

/* ---------- Shortcut: the project and three of its chains ---------- */
const arrow = v => v.split('>').join(' → ');
const days = n => `${n} ${n === 1 ? 'day' : 'days'}`;
const path = {
  list: PATH, heavy: true,
  marks(r, p) {
    if (r.st === 'play' || !r.t.length) return [];
    const crit = PathGame._cpm(p).crit, wrong = r.t.filter(t => t.length !== crit.length || !crit.every(id => t.includes(id)));
    return [[0, r.st === 'won' ? Math.min(2, wrong.length) : 3, wrong.length ? wrong[wrong.length - 1].join('>') : null]];
  },
  ask(p, part, o) {
    const N = PathGame._cpm(p), all = N.paths.map(x => ({ v: x.ids.join('>'), d: x.days, sum: x.ids.map(id => N.T[id].d).join(' + ') })).sort((a, b) => b.d - a.d);
    const right = all[0], rest = all.slice(1), mine = rest.find(x => x.v === o.was), wrong = [...(mine ? [mine] : []), ...rest.filter(x => x !== mine)].slice(0, 2), of = v => all.find(x => x.v === v);
    const boxes = on => p.tasks.map(([id, name, d, , col, row]) => {
      const t = N.T[id], crit = t.fl === 0;
      const sub = on ? (crit ? 'Critical' : `${t.fl} <span class="ph-dl">${t.fl === 1 ? 'day' : 'days'} </span>spare`) : days(d).replace(' ', '\u00a0');
      return `<div class="ph-t${on ? (crit ? ' crit' : ' free') : ''}" data-id="${id}" style="--c:${col};--r:${row}"><span class="ph-id">${id}</span><b>${esc(name)}</b><small>${sub}</small></div>`;
    }).join('');
    const said1 = p.tasks.map(([id, name, d, after]) => `${id}: ${name}, ${days(d)}${after.length ? `, after ${after.join(' and ')}` : ', a first task'}.`).join(' ');
    return {
      cls: 'xg-path', kind: 'list', lvl: p.lvl,
      card: on => `<section class="ph-top"><div><h1 tabindex="-1">${esc(p.name)}</h1><p class="ph-what">${esc(p.what)}</p></div></section><p class="sr">${esc(said1)}</p><div class="ph-fig" aria-hidden="true" style="--cols:${Math.max(...p.tasks.map(t => t[4])) + 1};--rows:${Math.max(...p.tasks.map(t => t[5])) + 1}"><svg class="ph-svg"></svg>${boxes(on)}</div>`,
      draw: (el, on) => { const fig = el.querySelector('.ph-fig'); if (fig) PathGame._arrows(fig, N, on); },
      ask: 'Which is the <b>critical path</b>?', sub: '',
      opts: shuffle([right, ...wrong], o.seed).map(x => ({ v: x.v, html: `<b>${arrow(x.v)}</b>`, text: arrow(x.v) })),
      right: right.v,
      why: v => `<span class="re-ln">${arrow(right.v)}: ${right.sum} = <b>${days(right.d)}</b></span>${v === right.v ? '' : `<span class="re-ln">${arrow(v)}: ${of(v).sum} = <b>${days(of(v).d)}</b></span>`}<span class="re-ln">The longest chain sets the finish.</span>`,
      title: p.name, answer: arrow(right.v), brief: `${p.name}: ${lc(p.what)}. Which chain of tasks is the critical path?`, more: p.lesson, last: v => arrow(String(v))
    };
  }
};

/* ---------- The Daily Case: what was wrong, or the plan that sank ---------- */
const CASE = CaseGame._weeks.flatMap(w => w.days);
const FUND = CASEMOD.ENGINE.FUND;
const goodOf = d => d.K.diag.find(x => x.pts === 20).id;
const planName = (d, v) => (v ? v.split('+').map(id => d.W.moves[id].short).join(' + ') : 'No moves at all');
const daily = {
  list: CASE, heavy: true,
  marks(r, d) {
    const x = d.K.diag.find(y => y.id === r.diag), known = (r.picks || []).every(id => d.E.byId[id]), plan = known ? d.E.order(r.picks).join('+') : null, out = [];
    if (x) out.push(['diag', x.pts === 20 ? 0 : x.pts ? 2 : 3, x.id]);
    /* a plan that sank, or one that only the player's stake kept afloat */
    if (known && x) out.push(['plan', !r.survived ? 3 : r.score <= FUND.rescueCap && d.E.run(r.picks, r.stake, r.diag).saved ? 2 : 0, plan]);
    return out;
  },
  ask(d, part, o) {
    const W = d.W, good = goodOf(d), facts = `<dl class="re-facts">${W.glance.map(([k, v]) => `<div><dt>${txt(k)}</dt><dd>${txt(v)}</dd></div>`).join('')}</dl>`;
    const base = {
      cls: 'xg-case', kind: 'list', lvl: W.pips, facts,
      card: `<section class="re-case"><div class="re-co"><span class="re-pic" aria-hidden="true">${CASEMOD.ART[W.art](false)}</span><div><h1 tabindex="-1">${esc(W.company)}</h1><p class="re-hook">${txt(W.hook)}</p></div></div>${facts}<button type="button" class="linkish re-fb" data-act="refacts" aria-haspopup="dialog">Key facts</button></section>`
    };
    if (part === 'diag') {
      const D = W.diag;
      return { ...base,
        ask: 'What’s <b>really</b> wrong?', sub: '',
        opts: shuffle(d.K.diag.map(x => x.id), o.seed).map(id => ({ v: id, html: `<b>${txt(D[id][0])}</b>`, text: bare(D[id][0]) })),
        right: good, why: v => (v === good ? '' : `${txt(D[v][4])}</p><p>`) + `${v === good ? '' : `<b>${esc(D[good][1])}.</b> `}${txt(D[good][4])}`,
        title: `${W.company}, diagnosis`, answer: D[good][1], brief: `${W.company.replace(/\.$/, '')}. ${bare(W.hook)}`, more: bare(W.lesson[1][0]), last: v => (D[v] ? bare(D[v][0]) : null)
      };
    }
    /* the plan: the best line against the one that sank and another that sinks too */
    const E = d.E, best = E.BEST.join('+'), run = v => E.run(v ? v.split('+') : [], 0, good), sinks = v => !run(v).survived;
    const has = (v, ids) => v.split('+').some(id => ids.includes(id)), long = v => planName(d, v).length;
    const odd = v => (has(v, E.BEST) ? 4 : 0) + (v.split('+').length === E.BEST.length ? 0 : 2) + (long(v) < long(best) ? 1 : 0);
    const all = shuffle(E.plans().filter(x => x.length).map(x => x.join('+')).filter(v => v !== best && sinks(v)), o.seed);
    const wrong = o.was != null && o.was !== best && o.was.split('+').every(id => !id || E.byId[id]) && sinks(o.was) ? [o.was] : [];
    /* the others look like the best plan, with as many moves and as many words, and share no move with it or each other */
    while (wrong.length < 2 && all.length > wrong.length) {
      const cost = v => odd(v) + (wrong.some(x => has(v, x.split('+'))) ? 4 : 0), left = all.filter(v => !wrong.includes(v));
      if (!left.length) break;
      wrong.push(left.reduce((x, v) => (cost(v) < cost(x) ? v : x)));
    }
    const ideal = E.run(E.BEST, 0, good);
    return { ...base,
      ask: 'Which plan gets it through six months?', sub: `What’s wrong: <b>${esc(W.diag[good][1])}</b>`,
      opts: shuffle([best, ...wrong], o.seed + 'x').map(v => ({ v, html: `<b>${esc(planName(d, v))}</b>`, text: planName(d, v) })),
      right: best, why: v => (v === best ? '' : `<b>${esc(planName(d, v))}:</b> it goes under in month ${run(v).breach}.</p><p>`) + txt(W.best(ideal)),
      title: `${W.company}, plan`, verb: 'picked', answer: planName(d, best), brief: `${W.company.replace(/\.$/, '')}. ${bare(W.hook)}`, more: '', last: v => (v.split('+').every(id => !id || E.byId[id]) ? planName(d, v) : null)
    };
  }
};

const GAMES = { case: daily, jargon, shock, brk, gap, mix, rank, staff, path };
/* a finished game's marks, as [key, weight, was] */
function marks(id, r) {
  const g = GAMES[id], p = g.list[r.p];
  if (!p) return [];
  try { return g.marks(r, p).map(([part, w, was]) => [`${id}:${r.p}:${part}`, w, was]); } catch (e) { return []; } /* a save from another version: leave it out */
}
const parse = key => { const [id, at, part] = key.split(':'); return { id, at: +at, part: /^\d+$/.test(part) ? +part : part }; };
/* the question for a key, or null if it can't be asked any more */
function ask(key, was, seed) {
  const { id, at, part } = parse(key), g = GAMES[id], p = g && g.list[at];
  if (!p) return null;
  try { const q = g.ask(p, part, { was, seed: `${key}|${seed}` }); q.id = id; q.key = key; return q.opts.some(x => x.v === q.right) ? q : null; } catch (e) { return null; }
}
return { GAMES, marks, ask, parse };
})();
