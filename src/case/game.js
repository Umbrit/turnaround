/* Turnaround: The Daily Case inside the app. Weeks of seven cases (Monday to Sunday) take turns: week 1, 2 to 6, then week 1 again, and so on.
   Day 0 is Monday 7 December 2026.
   Steps: brief (swipeable cards on phones), diagnose, moves, stake, six months, result. Results and half-made plans are saved by day. */
const CaseGame = (() => {
const { ENGINE, CASES, CASES2, CASES3, CASES4, CASES5, CASES6, WORDS, WORDS2, WORDS3, WORDS4, WORDS5, WORDS6, ART } = CASEMOD;
const FUND = ENGINE.FUND;
let app = null;
const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
const WIDE = window.matchMedia('(min-width: 860px)');
const { WJ, MINUS, esc, fmt, gbp, sgn, kgbp, plain } = U;
const pct = n => (n < 0 ? MINUS : '') + Math.abs(n) + '%';
const cap = t => t[0].toUpperCase() + t.slice(1);
const NUM = U.NUM;
const andList = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const LET = 'ABCDEFGHIJKL';

/* ---------- the weeks ---------- */
const WEEKS = [[CASES, WORDS], [CASES2, WORDS2], [CASES3, WORDS3], [CASES4, WORDS4], [CASES5, WORDS5], [CASES6, WORDS6]].map(([cases, words], w) => {
  const wd = words({ gbp }, cases);
  return { w, terms: wd.terms, days: cases.map((K, d) => ({ w, d, id: K.id, K, E: ENGINE.make(K), W: wd.days[K.id] })) };
});
const SHARED = Object.assign({}, ...WEEKS.map(x => x.terms));   /* glossary words any day can use */
const nth = Store.deck('case', WEEKS.length * 7);               /* the place of day i's case in the list: week × 7 + day */
const caseAt = n => WEEKS[Math.floor(n / 7)].days[n % 7];
const dayOf = i => caseAt(nth(i));
let CUR = -1;          /* the day index being played */
let AT = 0;            /* the place of its case in the list, kept with its result and half-made plan */
/* The tutorial (src/tutorial/game.js) plays one extra case on these same screens. While it does, GUIDE is its script and
   CUR is -1, which is no day at all: nothing gets saved, and the Fund is a pretend £100,000. */
let GUIDE = null;
let DY = caseAt(AT);
let FC = DY.E.forecast();
const goodDiag = () => DY.K.diag.find(d => d.pts === 20).id;
const TERMS = () => Object.assign({}, SHARED, DY.W.terms || {});
const letter = id => LET[DY.E.MOVES.findIndex(m => m.id === id)];
const hasR = r => id => !!r && r.picks.includes(id);
const lastM = r => r.breach || 6;
const seenBy = m => DY.K.cb.filter(c => c.month <= m).length;

/* ---------- words ---------- */
const term = (id, html) => `<button type="button" class="term" data-term="${id}">${html}</button>`;
/* escape, then keep hyphenated words and minus amounts on one line */
const txt = t => esc(t).replace(/([A-Za-z0-9])-(?=[A-Za-z0-9])/g, '$1-' + WJ).replace(/−(?=[£$\d])/g, '−' + WJ);
/* {{id|label}} becomes a button that opens the word's definition */
const rich = t => txt(t).replace(/\{\{([a-z0-9]+)\|([^}]*)\}\}/g, (_, id, label) => term(id, label));
const bare = t => plain(String(t).replace(/\{\{[a-z0-9]+\|([^}]*)\}\}/g, '$1'));
const HOW = d => [
  ['brief', 'Read', 'The brief has clues.'],
  ['diag', 'Diagnose', 'What’s really wrong? 20 points.'],
  ['cards', 'Pick', `Up to ${NUM[d.E.maxPicks]} of ${NUM[d.E.MOVES.length]} moves.`],
  ['coins', 'Stake', `Up to ${gbp(FUND.stakeMax)} of your Fund.`],
  ['chart', 'Watch', 'Six months, then your score.']
];
const STEPS = [['brief', 'Brief'], ['diag', 'Diagnose'], ['moves', 'Moves'], ['stake', 'Stake'], ['sim', 'Six months'], ['result', 'Result']];

/* ---------- icons ---------- */
const P = {
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.9.7c0 1.8-2.5 2.1-2.5 3.7"/><path d="M12 17.3h.01" stroke-width="3"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  skip: '<path d="M5 6l7 6-7 6zM13 6l7 6-7 6z" fill="currentColor"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4.5V9h4.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  brief: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
  diag: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  cards: '<rect x="3.5" y="7" width="11" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4"/>',
  coins: '<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5V12c0 1.7 3.1 3 7 3s7-1.3 7-3V6.5M5 12v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V12"/>',
  chart: '<path d="M3.5 20.5h17M5 16l4.5-5.5 4 3L20 6"/>',
  x: '<path d="M6.5 6.5l11 11m0-11-11 11"/>',
  share: '<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/>'
};
const ic = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/* ---------- state ---------- */
const blankPitch = () => ({ mode: 'pick', text: '', summary: '', tip: '', tries: 0, locked: false, busy: false, msg: '' });
const S = { pitch: blankPitch(), step: 'brief', slide: 0, diag: null, picks: [], stake: 10000, r: null, simT: 0, month: 0, simDone: false, cbSeen: 0, titleWas: null };
const fundFor = () => (GUIDE ? FUND.start : Shell.fund(CUR));   /* the Fund before this day's own result */
const stakeMax = () => Math.max(0, Math.min(FUND.stakeMax, Math.floor(fundFor() / FUND.stakeStep) * FUND.stakeStep));
/* the guide's bubble; tell() fills it in, and again whenever something the guide would remark on changes */
const coach = () => (GUIDE ? `<div class="coach" id="coach"><span class="coach-i" aria-hidden="true">${GUIDE.face}</span><p></p></div>` : '');
function tell(quiet) {
  const c = GUIDE && document.getElementById('coach');
  if (!c) return;
  const [t, mood] = GUIDE.line(S);
  if (c.dataset.t === t) return;
  c.dataset.t = t;
  c.lastElementChild.innerHTML = txt(t);
  c.className = 'coach ' + (mood || '');
  void c.offsetWidth;
  c.classList.add('pop');
  if (!quiet) Shell.say(t);
}
const head = (t, s) => `<div class="vhead"><h1 tabindex="-1">${t}</h1>${coach() || (s ? `<p class="sub">${s}</p>` : '')}</div>`;
const backBtn = to => `<button type="button" class="btn alt back" data-act="go" data-to="${to}">${ic('left')}<span class="bt">Back</span></button>`;
function doneState() { const last = lastM(S.r); Object.assign(S, { simDone: true, month: last, simT: last, cbSeen: seenBy(last) }); }
function freshState() { Object.assign(S, { pitch: blankPitch(), step: 'brief', slide: 0, diag: null, picks: [], stake: Math.min(10000, stakeMax()), r: null, simT: 0, month: 0, simDone: false, cbSeen: 0 }); }
const result = () => Store.peek(CUR, 'case');
const saveDraft = () => { if (CUR < 0 || result()) return; if (S.step === 'brief' && !S.diag && !S.picks.length && !S.slide) { Store.put(CUR, 'cdraft', null); return; } const P = S.pitch; Store.put(CUR, 'cdraft', { p: AT, step: S.step === 'sim' || S.step === 'result' ? 'stake' : S.step, slide: S.slide, diag: S.diag, picks: S.picks.slice(), stake: S.stake, pitch: P.mode === 'pitch' || P.text ? { mode: P.mode, text: P.text, summary: P.summary, tip: P.tip, tries: P.tries, locked: P.locked } : null }); };
function record() {
  if (GUIDE) return;
  const r = S.r, rec = { p: AT, picks: r.picks.slice(), stake: r.stake, diag: r.diag, score: r.score, fund: r.fund, survived: r.survived, breach: r.breach, at: Date.now() };
  if (S.pitch.locked) rec.pitch = { text: S.pitch.text, summary: S.pitch.summary, tip: S.pitch.tip };
  if (!Shell.live(CUR)) rec.prac = true;
  Store.put(CUR, 'case', rec);
  Store.put(CUR, 'cdraft', null);
}
function load(i) {
  stopSim();
  CUR = i; AT = nth(i); DY = GUIDE ? GUIDE.day : caseAt(AT); FC = DY.E.forecast(); bestCache = null;
  freshState();
  const R = result(), dr = Store.peek(i, 'cdraft');
  const ok = v => Array.isArray(v.picks) && v.picks.every(id => DY.E.byId[id]);
  if (R && ok(R) && DY.K.diag.some(x => x.id === R.diag)) {
    Object.assign(S, { diag: R.diag, picks: DY.E.order(R.picks), stake: R.stake });
    if (R.pitch && typeof R.pitch.text === 'string') S.pitch = Object.assign(blankPitch(), { mode: 'pitch', locked: true }, { text: String(R.pitch.text).slice(0, 500), summary: String(R.pitch.summary || '').slice(0, 200), tip: String(R.pitch.tip || '').slice(0, 200) });
    S.r = DY.E.run(S.picks, S.stake, S.diag); doneState(); S.step = 'result';
  } else if (dr && ok(dr)) {
    Object.assign(S, { diag: DY.K.diag.some(x => x.id === dr.diag) ? dr.diag : null, picks: DY.E.order(dr.picks).slice(0, DY.E.maxPicks), stake: Math.max(0, Math.min(stakeMax(), +dr.stake || 0)), slide: Math.max(0, Math.min(4, dr.slide | 0)) });
    S.step = ['brief', 'diag', 'moves', 'stake'].includes(dr.step) ? dr.step : 'brief';
    const dp = dr.pitch;
    if (dp && typeof dp.text === 'string' && PITCH_URL) {
      S.pitch = Object.assign(blankPitch(), { mode: dp.mode === 'pitch' ? 'pitch' : 'pick', text: dp.text.slice(0, 500), summary: String(dp.summary || '').slice(0, 200), tip: String(dp.tip || '').slice(0, 200), tries: Math.min(2, dp.tries | 0), locked: !!dp.locked && !!S.diag });
    }
    if (!S.diag && S.step !== 'brief') S.step = 'diag';
  }
}
/* ---------- charts ---------- */
const shownBal = r => (r.survived ? r.bal : r.bal.slice(0, r.breach + 1));
const range = (arr, lim) => {
  const c = DY.W.chart, mn = Math.min(...arr, ...lim.slice(1)), mx = Math.max(...arr);
  return { lo: Math.min(c.lo, Math.floor((mn - 10000) / 10000) * 10000), hi: Math.max(c.hi, Math.ceil((mx + 10000) / 10000) * 10000) };
};
const niceStep = (span, max) => { for (const s of [5000, 10000, 20000, 25000, 40000, 50000, 100000]) if (span / s <= max) return s; return 200000; };
const marksFor = (ph, seen, r, done) => DY.W.marks({ ph, seen, has: hasR(r), r, done });
function fcLabels() {
  const b = FC.bal;
  let lo = 1;
  for (let i = 2; i <= 6; i++) if (b[i] < b[lo]) lo = i;
  return lo === 6 ? [{ i: 6, pos: 'below' }] : [{ i: lo, pos: 'below' }, { i: 6, pos: 'above' }];
}
function endLabels(r) {
  if (!r.survived) return [{ i: r.breach, pos: 'below' }];
  const out = [{ i: 6, pos: 'above' }];
  if (r.lowM !== 6) out.push({ i: r.lowM, pos: 'below' });
  return out;
}
const CHART = {
  forecast: () => ({ series: FC.bal, fit: FC.bal, lim: FC.lim, ...range(FC.bal, FC.lim), marks: marksFor('fc', 0, null, false), labels: fcLabels() }),
  mini: () => ({ mini: true, series: FC.bal, lim: FC.lim, ...range(FC.bal, FC.lim) }),
  sim: () => {
    const r = S.r, lim = S.simDone ? r.lim : DY.E.limits(r.picks, S.cbSeen);
    return { series: r.bal, fit: shownBal(r), stop: lastM(r), upto: S.simT, lim, ...range(shownBal(r), lim), marks: marksFor('sim', S.cbSeen, r, S.simDone), labels: S.simDone ? endLabels(r) : [{ head: true }], headDot: !S.simDone, cross: S.simDone || S.simT >= r.breach };
  },
  result: () => {
    const r = S.r, best = bestRun(), ghost = best.picks.join() !== r.picks.join() ? best.bal : null;
    const fit = [...shownBal(r), ...(ghost || [])];
    return { series: r.bal, fit, stop: lastM(r), lim: r.lim, ...range(fit, r.lim), ghost, marks: marksFor('result', seenBy(lastM(r)), r, true), labels: endLabels(r), cross: true };
  }
};
/* Text width in px, measured with the real font once it has loaded. */
const MC = document.createElement('canvas').getContext('2d');
const textW = (t, size, weight) => { MC.font = `${weight} ${size}px Rubik, system-ui, sans-serif`; return MC.measureText(plain(t)).width; };
/* A tiny label placer: each label tries a few spots and takes the first that hits nothing. */
function placer(W, bottom) {
  const boxes = [], segs = [], PAD = 3;
  const over = (a, b) => a[0] < b[2] + PAD && a[2] > b[0] - PAD && a[1] < b[3] + PAD && a[3] > b[1] - PAD;
  const segHit = (b, s) => {
    const n = Math.max(2, Math.ceil(Math.hypot(s[2] - s[0], s[3] - s[1]) / 2));
    for (let i = 0; i <= n; i++) {
      const x = s[0] + (s[2] - s[0]) * i / n, y = s[1] + (s[3] - s[1]) * i / n;
      if (x > b[0] - PAD && x < b[2] + PAD && y > b[1] - PAD && y < b[3] + PAD) return true;
    }
    return false;
  };
  /* mul raises the cost of covering the plan's own line, for opaque labels such as the limit pills */
  const cost = (b, mul = 1) => {
    if (b[0] < 1 || b[2] > W - 1 || b[1] < 1 || b[3] > bottom) return 99;
    let c = 0;
    for (const o of boxes) if (over(b, o)) c += 5;
    for (const s of segs) if (segHit(b, s)) c += s[4] * (s[4] >= 4 ? mul : 1);
    return c;
  };
  const best = (cands, mul) => {
    let bb = null, bc = Infinity;
    for (const b of cands) { const c = cost(b, mul); if (c < bc) { bc = c; bb = b; if (!c) break; } }
    return [bb, bc];
  };
  return {
    box: b => { boxes.push(b); },
    all: () => boxes.slice(),
    seg: (x1, y1, x2, y2, w) => { segs.push([x1, y1, x2, y2, w]); },
    best,
    pick(cands, strict, mul) {
      const [bb, bc] = best(cands, mul);
      if (strict && bc > 0) return null;
      boxes.push(bb);
      return bb;
    }
  };
}
const AROUND = { above: ['a', 'al', 'ar', 'r', 'l', 'b', 'bl', 'br'], below: ['b', 'bl', 'br', 'r', 'l', 'a', 'al', 'ar'], head: ['r', 'ar', 'br', 'a', 'b', 'l'] };
function around(px, py, w, h, order, g) {
  const C = {
    a: [px - w / 2, py - g - h, px + w / 2, py - g], b: [px - w / 2, py + g, px + w / 2, py + g + h],
    r: [px + g, py - h / 2, px + g + w, py + h / 2], l: [px - g - w, py - h / 2, px - g, py + h / 2],
    ar: [px + 4, py - g - h, px + 4 + w, py - g], al: [px - 4 - w, py - g - h, px - 4, py - g],
    br: [px + 4, py + g, px + 4 + w, py + g + h], bl: [px - 4 - w, py + g, px - 4, py + g + h]
  };
  return order.map(k => C[k]);
}
function chartSVG(W, H, c, uid) {
  if (!W || !H) return '';
  const mini = !!c.mini, small = W < 520, FS = 13, L = c.lim;
  const levels = [...new Set(L.slice(1))], limLo = Math.min(...levels);
  /* leave room for a label under the lowest point and above the highest */
  const mt0 = mini ? 8 : 30, mb = mini ? 22 : 30, ph0 = H - mt0 - mb, fit = c.fit || c.series;
  const mn = Math.min(...fit), mx = Math.max(...fit);
  let lo = c.lo, hi = c.hi;
  for (let k = 0; k < 12 && (mn - lo) / (hi - lo) * ph0 < (mini ? 6 : 26); k++) lo -= 10000;
  for (let k = 0; k < 12 && !mini && (limLo - lo) / (hi - lo) * ph0 < 36; k++) lo -= 10000;
  for (let k = 0; k < 12 && (hi - mx) / (hi - lo) * ph0 < (mini ? 6 : 14); k++) hi += 10000;
  const step = niceStep(hi - lo, mini ? 3 : small ? 5 : 7), ticks = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) if (!levels.includes(v)) ticks.push(v);
  const axisW = Math.max(...(mini ? [0, L[1]] : ticks).map(v => textW(kgbp(v), FS, mini && v === L[1] ? 700 : 400)));
  const m = { l: Math.ceil(axisW) + 14, r: mini ? 8 : small ? 14 : 18, t: mt0, b: mb };
  const pw = W - m.l - m.r, X = i => m.l + i * pw / 6, q = v => Math.round(v * 10) / 10;
  /* event marks: labels sit on one row, or two when they would collide; faded labels give way first */
  const marks = (c.marks || []).map(mk => ({ x: X(mk.at), dim: mk.dim, label: mini ? null : mk.label }));
  const rows = [[], []];
  for (const mk of marks.filter(x => x.label).sort((a, b) => (a.dim ? 1 : 0) - (b.dim ? 1 : 0))) {
    const w = textW(mk.label, FS, 700), x1 = Math.max(2, Math.min(mk.x - w / 2, W - 2 - w)), sp = [x1, x1 + w];
    const free = k => rows[k].every(o => sp[1] + 10 < o[0] || sp[0] - 10 > o[1]);
    const row = free(0) ? 0 : !mk.dim && free(1) ? 1 : -1;
    if (row < 0) { mk.label = null; continue; }
    rows[row].push(sp); mk.row = row; mk.sp = sp;
  }
  if (rows[1].length) m.t += 18;
  const ph = H - m.t - m.b, base = H - m.b;
  const Y = v => m.t + (hi - v) / (hi - lo) * ph, y0 = Y(0), tw = mini ? 5 : 7;
  for (const mk of marks) if (mk.label) { const yb = m.t - 12 - mk.row * 18; mk.lb = [mk.sp[0], yb - FS * .74, mk.sp[1], yb]; }
  /* the overdraft limit, as steps when it changes from one month to the next */
  const segs = [];
  for (let i = 1; i <= 6; i++) { const s0 = segs[segs.length - 1]; if (s0 && s0.v === L[i]) s0.x2 = X(i); else segs.push({ x1: X(i - 1), x2: X(i), v: L[i], from: i }); }
  const tape = segs.flatMap(s => [[s.x1, Y(s.v)], [s.x2, Y(s.v)]]);
  const tapeLow = (xa, xb) => Math.max(...segs.filter(s => s.x2 > xa && s.x1 < xb).map(s => Y(s.v)));
  /* the series: whole months drawn so far, plus a partial step while animating */
  const s = c.series, stop = c.stop || 6, end = Math.min(c.upto ?? 6, stop), whole = Math.floor(end + 1e-6), pts = [];
  for (let i = 0; i <= whole; i++) pts.push([X(i), Y(s[i]), s[i], i]);
  const f = end - whole;
  if (f > .002 && whole < stop) { const v = s[whole] + (s[whole + 1] - s[whole]) * f; pts.push([X(whole + f), Y(v), v, whole + f]); }
  const hd = pts[pts.length - 1];
  const full = Array.from({ length: stop + 1 }, (_, i) => [X(i), Y(s[i]), s[i], i]);
  const fixed = P => {
    for (const sg of segs) P.box([sg.x1, Y(sg.v) - tw / 2 - 1, sg.x2, Y(sg.v) + tw / 2 + 1]);
    for (let k = 1; k < segs.length; k++) { const x = segs[k].x1, a = Y(segs[k - 1].v), b = Y(segs[k].v); P.box([x - tw / 2 - 1, Math.min(a, b), x + tw / 2 + 1, Math.max(a, b)]); }
    P.seg(m.l, y0, W - m.r, y0, 1);
    for (const mk of marks) { P.seg(mk.x, m.t - 4, mk.x, base, 1); if (mk.lb) P.box(mk.lb); }
    if (c.ghost) for (let i = 1; i <= 6; i++) P.seg(X(i - 1), Y(c.ghost[i - 1]), X(i), Y(c.ghost[i]), 2);
  };
  const path = (P, pp) => {
    for (let i = 1; i < pp.length; i++) P.seg(pp[i - 1][0], pp[i - 1][1], pp[i][0], pp[i][1], 4);
    for (const p of pp) if (!(p[3] % 1)) P.box([p[0] - 7, p[1] - 7, p[0] + 7, p[1] + 7]);
  };
  /* fixed labels are placed against the whole series, so they don't hop about while the line draws */
  const pills = [], vals = [], LB = [];
  let admin = null;
  const valueLabel = (Pl, l) => {
    const p = l.head ? hd : pts.find(x => x[3] === l.i);
    if (!p) return;
    const t = kgbp(p[2]), size = l.head ? 15 : 14, w = textW(t, size, 800), h = size * .74;
    const b = Pl.pick(around(p[0], p[1], w, h, AROUND[l.head ? 'head' : l.pos || 'above'], l.head ? 15 : 13));
    LB.push(b);
    vals.push(`<text x="${q(b[0])}" y="${q(b[3])}" font-size="${size}" font-weight="800" fill="var(--ink)">${t}</text>`);
  };
  const F = placer(W, base - 2); fixed(F); path(F, full);
  for (const l of c.labels || []) if (!l.head) valueLabel(F, l);
  if (!mini) {
    /* one pill per stretch of limit, shortest stretch first; a later stretch drops to the bare amount when its words won't fit */
    const low = ph < 100, h = low ? 18 : 22, g = tw / 2 + (low ? 3 : 5);   /* slimmer on short charts, so it still fits under the limit instead of on the line */
    segs.map((sg, k) => [sg, k]).sort((a, b) => (a[0].x2 - a[0].x1) - (b[0].x2 - b[0].x1)).forEach(([sg, k]) => {
      const ly = Y(sg.v), words = (k ? (small ? 'Now ' : 'Limit now ') : small ? 'Limit ' : 'Overdraft limit ') + kgbp(sg.v);
      const opts = (k ? [words, kgbp(sg.v)] : [words]).map(t => {
        const w = textW(t, FS, 700) + 16, cands = [];
        for (const x of [sg.x2 - 4 - w, sg.x1 + (k ? tw / 2 + 5 : 6), (sg.x1 + sg.x2 - w) / 2]) cands.push([x, ly + g, x + w, ly + g + h], [x, ly - g - h, x + w, ly - g]);
        const [b, c] = F.best(cands, 3);
        return { b, c, t, w, h };
      });
      const pl = opts.reduce((a, o) => (o.c < a.c ? o : a));
      F.box(pl.b); pills.push(pl); LB.push(pl.b);
    });
    const at = small ? 'Administration' : 'Below the limit: administration', aw = textW(at, FS, 500), ah = FS * .74, yb = Y(lo) - 8;
    const cands = [[W - m.r - 6 - aw, yb - ah, W - m.r - 6, yb], [m.l + 8, yb - ah, m.l + 8 + aw, yb]].filter(b => yb - ah - tapeLow(b[0], b[2]) > 22);
    const b = cands.length ? F.pick(cands, true) : null;
    if (b) { admin = { b, t: at }; LB.push(b); }
  }
  const headL = (c.labels || []).find(l => l.head);
  if (headL) { const Lh = placer(W, base - 2); fixed(Lh); path(Lh, pts); F.all().forEach(b => Lh.box(b)); valueLabel(Lh, headL); }
  const tp = tape.map(p => q(p[0]) + ',' + q(p[1])).join(' ');
  let o = `<defs><pattern id="h${uid}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--red-pale)"/><rect width="2.2" height="7" fill="var(--red)" opacity=".3"/></pattern><clipPath id="u${uid}"><rect x="0" y="-60" width="${W}" height="${q(y0 + 60)}"/></clipPath><clipPath id="d${uid}"><rect x="0" y="${q(y0)}" width="${W}" height="${H + 60}"/></clipPath></defs>`;
  o += `<polygon points="${tp} ${q(X(6))},${q(Y(lo))} ${q(X(0))},${q(Y(lo))}" fill="url(#h${uid})"/>`;
  for (const v of ticks) {
    const y = q(Y(v));
    o += `<line x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}" stroke="${v === 0 ? 'var(--ink)' : 'var(--rule)'}" stroke-width="${v === 0 ? 1.6 : 1}"/>`;
    if (!mini || v === 0) o += `<text x="${m.l - 8}" y="${y + 4.5}" text-anchor="end" font-size="${FS}" fill="var(--mute)">${kgbp(v)}</text>`;
  }
  if (mini) o += `<text x="${m.l - 8}" y="${q(Y(L[1])) + 4.5}" text-anchor="end" font-size="${FS}" font-weight="700" fill="var(--red)">${kgbp(L[1])}</text>`;
  for (let i = 0; i <= 6; i++) o += `<text x="${q(X(i))}" y="${H - (mini ? 4 : 8)}" text-anchor="middle" font-size="${FS}" fill="var(--mute)">${i ? (small || mini ? 'M' + i : 'Month ' + i) : 'Now'}</text>`;
  for (const mk of marks) {
    const gaps = LB.filter(b => b[0] - 3 < mk.x && b[2] + 3 > mk.x && b[3] > m.t).map(b => [b[1] - 4, b[3] + 4]).sort((a, b) => a[0] - b[0]);
    let y = m.t - 4;
    for (const [g1, g2] of [...gaps, [base, base]]) {
      if (g1 > y + 2) o += `<line x1="${q(mk.x)}" x2="${q(mk.x)}" y1="${q(y)}" y2="${q(Math.min(g1, base))}" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 5" opacity="${mk.dim ? .4 : 1}"/>`;
      y = Math.max(y, g2);
    }
  }
  const line = pts.map(p => q(p[0]) + ',' + q(p[1])).join(' ');
  if (pts.length > 1) {
    const poly = `${line} ${q(hd[0])},${q(y0)} ${q(pts[0][0])},${q(y0)}`;
    o += `<polygon points="${poly}" fill="var(--y)" clip-path="url(#u${uid})"/><polygon points="${poly}" fill="var(--red)" opacity=".16" clip-path="url(#d${uid})"/>`;
  }
  o += `<polyline points="${tp}" fill="none" stroke="#ffd84d" stroke-width="${tw}" stroke-linejoin="round"/><polyline points="${tp}" fill="none" stroke="#111" stroke-width="${tw}" stroke-dasharray="${mini ? '7 7' : '9 9'}" stroke-linejoin="round"/>`;
  if (c.ghost) o += `<polyline points="${c.ghost.map((v, i) => q(X(i)) + ',' + q(Y(v))).join(' ')}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-dasharray="7 6" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (pts.length > 1) o += `<polyline points="${line}" fill="none" stroke="var(--ink)" stroke-width="${mini ? 3 : 4.5}" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const p of pts) {
    if (p[3] % 1) continue;
    const bad = p[3] > 0 && p[2] < L[p[3]];
    if (bad && c.cross && p[3] === stop) {
      const x = q(p[0]), y = q(p[1]);
      o += `<circle cx="${x}" cy="${y}" r="11" fill="var(--red)" stroke="var(--ink)" stroke-width="3"/><path d="M${x - 4.5} ${y - 4.5}l9 9m0-9-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    } else o += `<circle cx="${q(p[0])}" cy="${q(p[1])}" r="${mini ? 3.5 : 5.5}" fill="${bad ? 'var(--red)' : 'var(--card)'}" stroke="var(--ink)" stroke-width="${mini ? 2 : 3}"/>`;
  }
  if (c.headDot && pts.length && (hd[3] % 1 || hd[3] < stop || !c.cross)) o += `<circle cx="${q(hd[0])}" cy="${q(hd[1])}" r="8" fill="var(--y)" stroke="var(--ink)" stroke-width="3"/>`;
  for (const pl of pills) o += `<rect x="${q(pl.b[0])}" y="${q(pl.b[1])}" width="${q(pl.w)}" height="${pl.h}" rx="7" fill="var(--card)" stroke="var(--red)" stroke-width="1.8"/><text x="${q(pl.b[0] + pl.w / 2)}" y="${q(pl.b[1] + pl.h / 2 + 4.5)}" text-anchor="middle" font-size="${FS}" font-weight="700" fill="var(--red)">${pl.t}</text>`;
  if (admin) o += `<text x="${q(admin.b[0])}" y="${q(admin.b[3])}" font-size="${FS}" font-weight="500" fill="var(--red)">${admin.t}</text>`;
  for (const mk of marks) if (mk.lb) o += `<text x="${q(mk.lb[0])}" y="${q(mk.lb[3])}" font-size="${FS}" font-weight="700" fill="var(--blue)" opacity="${mk.dim ? .6 : 1}">${esc(mk.label)}</text>`;
  return o + vals.join('');
}
function drawSvg(svg) {
  const n = svg.dataset.chart, cfg = CHART[n];
  if (cfg && (n === 'forecast' || n === 'mini' || S.r)) svg.innerHTML = chartSVG(svg.clientWidth, svg.clientHeight, cfg(), n);
}
const drawNamed = n => { if (!app) return; const s = app.querySelector(`svg[data-chart="${n}"]`); if (s) drawSvg(s); };
const chartRO = new ResizeObserver(es => es.forEach(e => drawSvg(e.target)));
/* root: the view, or a sheet that holds a chart; keep = add to the charts already watched */
function mountCharts(root, keep) { if (!keep) chartRO.disconnect(); (root || app).querySelectorAll('svg[data-chart]').forEach(s => { drawSvg(s); chartRO.observe(s); }); }
function fcAria() {
  const b = FC.bal, { K } = DY;
  const path = `${gbp(b[0])} now, then ${b.slice(1).map(gbp).join(', ')} in months 1 to 6`;
  return `Forecast of month-end bank balance: ${path}. ${FC.survived ? `It stays inside the ${gbp(K.limit)} overdraft limit.` : `It first goes past the ${gbp(K.limit)} overdraft limit in month ${FC.breach}.`}`;
}
const miniAria = () => `Forecast if nothing changes: ${FC.survived ? `the balance stays inside the ${gbp(DY.K.limit)} limit` : `the balance goes past the ${gbp(DY.K.limit)} limit in month ${FC.breach}`}.`;

/* ---------- shared pieces ---------- */
let bestCache = null;
function bestList() {
  const key = DY.id + '|' + S.stake + '|' + S.diag;
  if (!bestCache || bestCache.key !== key) bestCache = { key, list: DY.E.ranked(S.stake, S.diag) };
  return bestCache.list;
}
const bestRun = () => bestList()[0];
const factsHTML = () => `<ul class="facts">${DY.W.glance.map(g => `<li><span>${txt(g[0])}</span><b>${txt(g[1])}</b></li>`).join('')}</ul>`;
function glance() {
  return `<section class="card glance"><h2>The brief at a glance</h2>
  <div class="fig" style="--h:150px"><svg data-chart="mini" role="img" aria-label="${esc(plain(miniAria()))}"></svg></div>
  <details ${innerHeight >= 900 ? 'open' : ''}><summary>Key numbers</summary>${factsHTML()}</details></section>`;
}
const notesHTML = () => DY.W.notes.map(n => `<aside class="note" aria-label="Note: ${esc(n[1])}"><p>${rich(n[0])}</p><p class="sig">${esc(n[1])}</p></aside>`).join('');
function glanceSheet(from) {
  Shell.sheet(`<div class="sh-case"><h2 id="sheet-t">The brief at a glance</h2>
  <div class="fig" style="--h:140px"><svg data-chart="mini" role="img" aria-label="${esc(plain(miniAria()))}"></svg></div>
  ${factsHTML()}<div class="gl-notes">${notesHTML()}</div>
  <button class="btn alt" type="button" data-act="fullbrief">Read the whole brief</button></div>`, { from, name: 'glance' });
  mountCharts(document.getElementById('sheet-in'), true);
}
function helpSheet(from, first) {
  Shell.sheet(`<div class="sh-case"><h2 id="sheet-t">How a case works</h2>
  <ol class="rules">${HOW(DY).map(h => `<li><span class="ico">${ic(h[0], 20)}</span><span><b>${h[1]}.</b> ${h[2]}</span></li>`).join('')}</ol>
  <p class="small">Score out of 100: cash 30, profit 30, people 20, judgement 20.</p>
  <button class="btn" type="button" data-act="close" data-first>${first ? 'Read the brief' : 'Got it'}</button>
  <button class="btn alt" type="button" data-act="tut">Play the tutorial <span class="tut-t">2 min</span></button></div>`, { from, name: 'casehelp', onClose: () => Store.see('case') });
}

/* ---------- the brief: a board of cards on wide screens, swipeable cards on phones ---------- */
/* the tutorial's brief is four cards, and on wide screens its guide walks round the board one card at a time */
const slideNames = () => ['The company', 'The forecast', DY.W.feature.h, ...(GUIDE ? ['The note'] : ['The numbers', 'The rule'])];
const lastSlide = () => slideNames().length - 1;
const LIT = ['.b-head', '.b-chart', '.b-order', '.b-note'];
function briefParts() {
  const W = DY.W;
  return {
    co: `<header class="b-head"><div class="co-hero" aria-hidden="true">${ART[W.art](true)}</div><div class="co"><div class="co-art">${ART[W.art](false)}</div><h1 tabindex="-1">${esc(W.company)}</h1><div class="pills">${W.pills.map(p => `<span class="pill">${esc(p)}</span>`).join('')}</div></div><p class="lede">${rich(W.lede)}</p></header>`,
    fc: `<section class="card b-chart chartcard"><h2>Cash forecast if nothing changes</h2><div class="fig fcfig"><svg data-chart="forecast" role="img" aria-label="${esc(plain(fcAria()))}"></svg></div><p class="small fcnote">${rich(W.fcNote)}</p></section>`,
    ft: `<section class="card y b-order"><h2>${esc(W.feature.h)}</h2><p>${rich(W.feature.p)}</p><ol class="timeline">${W.feature.rows.map(x => `<li class="${x[3] === 'in' ? 'in' : ''}"><span class="m">${txt(x[0])}</span><span class="d">${rich(x[1])}</span><b>${txt(x[2])}</b></li>`).join('')}</ol></section>`,
    nm: `<section class="card b-nums"><h2>The numbers</h2><dl class="rows">${W.numbers.map(x => `<div><dt>${rich(x[0])}</dt><dd>${rich(x[1])}${x[2] ? `<small>${rich(x[2])}</small>` : ''}</dd></div>`).join('')}</dl></section>`,
    nt: `<div class="b-note">${notesHTML()}</div>`,
    rl: `<section class="card b-rule"><div class="tape" aria-hidden="true"></div><h2>The rule</h2><p>${rich(W.rule)}</p><h2>Your job</h2><p>${rich(W.job)}</p></section>`
  };
}
function vBrief() {
  const B = briefParts();
  const walk = `<div class="actions"><button type="button" class="btn alt back" data-act="bback">${ic('left')}<span class="bt">Back</span></button><button type="button" class="btn" data-act="bnext" id="bnext">${bnextLabel()} ${ic('right')}</button></div>`;
  if (WIDE.matches) {
    if (GUIDE) return `<div class="walk">${coach()}${walk}</div><div class="brief board"><div class="colA">${B.co}${B.ft}</div><div class="colB">${B.fc}${B.nt}</div></div>`;
    return `<div class="brief board"><div class="colA">${B.co}${B.ft}${B.nm}</div><div class="colB">${B.fc}${B.nt}${B.rl}</div></div>
    <div class="actions">${backBtn('home')}<button type="button" class="btn" data-act="go" data-to="diag">Next: diagnose ${ic('right')}</button></div>`;
  }
  const names = slideNames(), parts = [B.co, B.fc, B.ft, ...(GUIDE ? [B.nt] : [B.nm, B.nt + B.rl])];
  return `<div class="brief deck">
  <div class="bnav"><div class="bdots" role="tablist" aria-label="The brief, card by card">${names.map((n, k) => `<button type="button" role="tab" class="bdot" data-act="slide" data-n="${k}" aria-selected="${k === S.slide}" aria-controls="sl${k}" aria-label="Card ${k + 1} of ${names.length}: ${esc(n)}"><i></i></button>`).join('')}</div><span class="bnow" id="bnow" aria-hidden="true">${k1(S.slide)}</span></div>
  ${coach()}
  <div class="slides" id="slides">${parts.map((p, k) => `<section class="slide s${k}" id="sl${k}" role="tabpanel" aria-label="${esc(names[k])}"><div class="slide-in">${p}</div></section>`).join('')}</div>
  </div>
  ${walk}`;
}
const k1 = n => `${n + 1} of ${slideNames().length}`;
const bnextLabel = () => (S.slide < lastSlide() ? `Next: ${slideNames()[S.slide + 1].replace(/^The /, 'the ')}` : 'Next: diagnose');
function syncSlides() {
  if (!app) return;
  app.querySelectorAll('.bdot').forEach((b, k) => b.setAttribute('aria-selected', k === S.slide));
  const n = document.getElementById('bnow'); if (n) n.textContent = k1(S.slide);
  const b = document.getElementById('bnext'); if (b) b.innerHTML = `${bnextLabel()} ${ic('right')}`;
  if (GUIDE) LIT.forEach((c, k) => {
    const el = app.querySelector('.board ' + c), on = k === S.slide;
    if (el && el.classList.contains('lit') !== on) { el.classList.toggle('lit', on); if (on) el.scrollIntoView({ block: 'nearest', behavior: RM.matches ? 'auto' : 'smooth' }); }
  });
  tell();
}
function goSlide(n, instant) {
  const el = document.getElementById('slides');
  S.slide = Math.max(0, Math.min(lastSlide(), n));
  if (el) el.scrollTo({ left: S.slide * el.clientWidth, behavior: instant || RM.matches ? 'auto' : 'smooth' });
  syncSlides(); saveDraft();
  const sl = document.getElementById('sl' + S.slide); if (sl) sl.scrollTop = 0;
}
let slideQ = 0;
function onSlidesScroll(e) {
  if (e.target.id !== 'slides') return;
  cancelAnimationFrame(slideQ);
  slideQ = requestAnimationFrame(() => {
    const el = e.target, n = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    if (n !== S.slide && n >= 0 && n <= lastSlide()) { S.slide = n; syncSlides(); saveDraft(); }
  });
}

/* ---------- Pitch: type the diagnosis, a free AI model says which one it matches ---------- */
const PITCH_MAX = 500, PITCH_TRIES = 2;
const pitchOn = () => !!PITCH_URL && !GUIDE;
async function askPitchOnce(body, ms) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
  try {
    const res = await fetch(PITCH_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, signal: ctl.signal, body });
    const j = await res.json().catch(() => null);
    if (res.ok && j && j.ok) return j;
    return { ok: false, error: j && j.error === 'busy' ? 'busy' : 'unavailable' };
  } catch (e) { return { ok: false, error: 'unavailable' }; } finally { clearTimeout(t); }
}
/* Free models can take 15 seconds, and now and then one answers with nothing useful: ask once more before giving up */
async function askPitch(text) {
  const { K, W } = DY, end = Date.now() + 45000;
  const body = JSON.stringify({ text, company: W.name, situation: W.glance.map(g => plain(g[0]) + ': ' + plain(g[1])).join('. '), options: K.diag.map(d => ({ id: d.id, label: plain(W.diag[d.id][0]) })) });
  const first = await askPitchOnce(body, 30000);
  if (first.ok || first.error === 'busy' || navigator.onLine === false) return first;
  return askPitchOnce(body, Math.max(10000, end - Date.now()));
}
function pitchPanel() {
  const P = S.pitch, W = DY.W;
  if (P.locked) {
    const d = W.diag[S.diag];
    return `<div class="pitch-done"><p class="pitch-q">“${esc(P.text)}”</p>
      <p><b>Counted as:</b> ${txt(d[0])}</p><p>${esc(P.summary)}</p>${P.tip ? `<p class="pitch-tip"><b>Tip:</b> ${esc(P.tip)}</p>` : ''}</div>`;
  }
  const left = PITCH_TRIES - P.tries;
  return `<label class="pitch-l" for="pitch-t">In your own words: what’s really wrong?</label>
    <textarea id="pitch-t" class="pitch-t" rows="4" maxlength="${PITCH_MAX}" placeholder="One or two sentences. Use the numbers if you can." ${P.busy ? 'disabled' : ''}>${esc(P.text)}</textarea>
    <p class="pitch-m" id="pitch-m" role="status">${P.busy ? 'The free AI can take up to 30 seconds.' : P.msg ? esc(P.msg) : `A free AI reads it and picks the closest diagnosis. You get ${left} ${left === 1 ? 'try' : 'tries'}, and it won’t say if you’re right.`}</p>
    <button type="button" class="btn" data-act="pitchgo" id="pitch-go" ${P.busy || P.text.trim().length < 8 ? 'disabled' : ''}>${P.busy ? 'Reading your pitch…' : 'Lock in my pitch'}</button>`;
}
function pitchSwitch() {
  const P = S.pitch, lock = P.locked || P.busy;
  return `<div class="seg" role="group" aria-label="How to answer">${[['pick', 'Pick'], ['pitch', 'Pitch']].map(([m, t]) => `<button type="button" data-act="pmode" data-m="${m}" aria-pressed="${P.mode === m}" ${lock && P.mode !== m ? 'disabled' : ''}>${t}</button>`).join('')}</div>`;
}
/* the tutorial waits for the right diagnosis; a real case takes any, and tells you at the end */
const diagOK = () => !!S.diag && (!GUIDE || S.diag === goodDiag());
function vDiag() {
  const { K, W } = DY, P = S.pitch, pitch = pitchOn() && P.mode === 'pitch';
  const sub = pitch ? 'Say it in your own words. It’s worth 20 points, and you’ll find out at the end.' : 'Diagnose before you treat. It’s worth 20 points, and you’ll find out at the end.';
  return `${head('What’s the real problem?', sub)}
  ${pitchOn() ? pitchSwitch() : ''}
  <div class="diaggrid">
    ${pitch ? `<div class="pitchbox">${pitchPanel()}</div>` : `<div class="opts" role="group" aria-label="Pick one diagnosis">${K.diag.map(d => { const x = W.diag[d.id]; return `<button type="button" class="opt" data-act="diag" data-id="${d.id}" aria-pressed="${S.diag === d.id}"><span class="opt-top"><b>${txt(x[0])}</b><span class="radio" aria-hidden="true"></span></span></button>`; }).join('')}</div>`}
    ${WIDE.matches ? `<aside>${glance()}</aside>` : ''}
  </div>
  <div class="actions">${backBtn('brief')}<button type="button" class="btn" data-act="go" data-to="moves" id="next" ${diagOK() ? '' : 'disabled'}>Next: pick moves ${ic('right')}</button></div>`;
}
async function doPitch() {
  const P = S.pitch, text = P.text.trim();
  if (P.busy || P.locked || text.length < 8 || P.tries >= PITCH_TRIES) return;
  P.busy = true; P.msg = ''; render(false);
  const tok = CUR, out = await askPitch(text);
  if (tok !== CUR || S.pitch !== P) return;
  P.busy = false;
  if (!out.ok) {
    P.mode = 'pick'; P.msg = '';
    render(false);
    Shell.toast(out.error === 'busy' ? 'The free AI is busy right now, so pick your answer instead. Your words are saved if you want to try Pitch again.' : 'The free AI didn’t answer, so pick your answer instead. Your words are saved if you want to try Pitch again.');
    saveDraft(); return;
  }
  P.tries++;
  const d = DY.K.diag.find(x => x.id === out.match);
  if (d) { P.locked = true; P.summary = String(out.summary || '').slice(0, 200); P.tip = String(out.tip || '').slice(0, 200); S.diag = d.id; }
  else if (P.tries >= PITCH_TRIES) { P.mode = 'pick'; P.msg = ''; render(false); Shell.toast('That didn’t name one clear problem, so pick your answer instead.'); saveDraft(); return; }
  else P.msg = 'I couldn’t tell which problem that points to. Say what is going wrong, and why.';
  saveDraft(); render(false);
  const f = app.querySelector(d ? '#next' : '#pitch-t'); if (f) f.focus({ preventScroll: true });
}

function vMoves() {
  const { E, W } = DY;
  return `${head(E.maxPicks === 1 ? 'Pick one move' : `Pick up to ${NUM[E.maxPicks]} moves`, 'Some fix the problem, some just move it, and some make it worse.')}
  <div class="movegrid">${WIDE.matches ? `<aside>${glance()}</aside>` : ''}<div class="moves">${E.MOVES.map((mv, i) => {
    const t = W.moves[mv.id];
    return `<div class="move" id="mv-${mv.id}">
    <button type="button" class="mv-hit" data-act="pick" data-id="${mv.id}" aria-pressed="false" aria-describedby="mvd-${mv.id}"><span class="mv-l">${LET[i]}</span><span class="mv-t">${txt(t.t)}</span></button>
    <span class="tick" aria-hidden="true">${ic('check', 16)}</span>
    <button type="button" class="mv-i" data-act="mvi" data-id="${mv.id}" aria-haspopup="dialog" aria-label="Details of ${esc(U.plain(t.t))}">${ic('help', 20)}</button>
    <p class="mv-d" id="mvd-${mv.id}">${txt(t.d)}</p>
    <div class="mv-foot"><span class="when">${ic('clock', 16)}${txt(t.w)}</span><span class="blocked" hidden></span>${t.term ? `<button type="button" class="termlink" data-term="${t.term[0]}">${esc(t.term[1])}</button>` : ''}</div>
    </div>`;
  }).join('')}</div></div>
  <div class="actions"><span class="count" id="count"></span>${backBtn('diag')}<button type="button" class="btn" data-act="go" data-to="stake" id="next">Next: stake ${ic('right')}</button></div>`;
}
const clashWhy = (a, b) => DY.W.clash[a + '|' + b] || DY.W.clash[b + '|' + a] || 'they clash';
function syncMoves() {
  const E = DY.E, full = E.maxPicks > 1 && S.picks.length >= E.maxPicks;   /* with one pick, tapping another move swaps it */
  for (const mv of E.MOVES) {
    const card = document.getElementById('mv-' + mv.id);
    if (!card) continue;
    const on = S.picks.includes(mv.id), clash = on ? null : S.picks.find(p => E.conflict(p, mv.id));
    card.classList.toggle('on', on);
    card.classList.toggle('off', !on && (full || !!clash));
    card.querySelector('.mv-hit').setAttribute('aria-pressed', on);
    const bl = card.querySelector('.blocked');
    bl.hidden = !clash;
    bl.innerHTML = clash ? `${ic('lock', 15)}Not with ${letter(clash)}` : '';
  }
  const c = document.getElementById('count');
  if (c) c.innerHTML = `${S.picks.length} of ${E.maxPicks} picked<small>${S.picks.length ? andList(S.picks.map(letter)) : 'Or none at all'}</small>`;
  const n = document.getElementById('next');
  if (n) { n.innerHTML = (S.picks.length || GUIDE ? 'Next: stake ' : 'No moves: next ') + ic('right'); n.disabled = !!GUIDE && !S.picks.length; }
  tell();
}

/* ---------- stake ---------- */
function tiles() {
  return [[100, 'Scores 100'], [70, 'Scores 70'], [null, 'Goes under']].map(([sc, l]) => {
    const v = sc === null ? -S.stake : Math.round(S.stake * (sc - 50) / 100);
    return `<div class="tile ${v < 0 ? 'down' : 'up'}"><span>${l}</span><b>${v ? sgn(v) : '£0'}</b></div>`;
  }).join('');
}
const fundKey = () => `<span>In ${esc(DY.W.name)}’s bank <b>${gbp(S.stake)}</b></span><span>Safe in your Fund <b>${gbp(fundFor() - S.stake)}</b></span>`;
function planList() {
  const W = DY.W, x = W.diag[S.diag];
  return `<ul class="planlist"><li><span class="mini-l q">?</span><div><span class="k">Diagnosis</span>${x ? txt(x[0]) : 'None yet'}</div></li>${S.picks.length ? S.picks.map(id => `<li><span class="mini-l">${letter(id)}</span><div><span class="k">Move</span>${txt(W.moves[id].t)}</div></li>`).join('') : `<li><span class="mini-l">${MINUS}</span><div><span class="k">Moves</span>None: you’re trusting the forecast</div></li>`}</ul>`;
}
const presets = mx => (mx >= 30000 ? [0, 10000, 20000, 30000] : [...new Set([0, Math.round(mx / 3000) * 1000, Math.round(mx / 1500) * 1000, mx])]);
function vStake() {
  const W = DY.W, mx = stakeMax(), fund = fundFor(), prac = !Shell.live(CUR);
  return `${head('How much will you stake?', prac ? 'This is a catch-up case, so it’s practice: your real Fund won’t change.' : `Your stake goes into ${esc(W.name)}’s bank in month 1, so it can also keep a shaky plan alive.`)}
  <div class="stakegrid">
    <p class="planline"><span class="pl-k">Your plan</span><span class="mini-l q" aria-hidden="true">?</span><span class="pl-d"><span class="sr">Diagnosis: </span>${S.diag ? esc(W.diag[S.diag][1]) : 'None yet'}</span>${S.picks.length ? `<span class="sr">Moves: </span>${S.picks.map(id => `<span class="mini-l">${letter(id)}</span>`).join('')}` : '<span>No moves</span>'}<span class="pl-lock" title="Locked in once the six months start">${ic('lock', 16)}</span></p>
    <section class="card stakecard">
      <div class="stakehead"><label for="stake">Your stake</label><span class="small">Your Fund: ${gbp(fund)}</span></div>
      <output id="stakeout" class="stakebig" for="stake">${gbp(S.stake)}</output>
      <div class="slider"><button type="button" class="sq" data-act="less" aria-label="Stake £1,000 less">${MINUS}</button><input id="stake" class="range" type="range" min="0" max="${mx}" step="${FUND.stakeStep}" value="${S.stake}" style="--p:${mx ? S.stake / mx * 100 : 0}%" aria-valuetext="${gbp(S.stake)}" ${mx ? '' : 'disabled'}><button type="button" class="sq" data-act="more" aria-label="Stake £1,000 more">+</button></div>
      <div class="presets" style="--n:${presets(mx).length}">${presets(mx).map(v => `<button type="button" class="chip" data-act="preset" data-v="${v}" aria-pressed="${S.stake === v}" aria-label="Stake ${gbp(v)}">${kgbp(v)}</button>`).join('')}</div>
      <div class="fundbar" aria-hidden="true"><i id="fundfill" class="${S.stake ? '' : 'zero'}" style="width:${fund > 0 ? S.stake / fund * 100 : 0}%"></i></div>
      <div class="fundkey" id="fundkey">${fundKey()}</div>
      <div class="tiles" id="tiles">${tiles()}</div>
      <p class="stakerule">Survive and the stake comes back with <span class="nw">(score ${MINUS} 50)%</span> on top. Go under and it’s gone. If only your stake keeps the company alive, the score stops at ${FUND.rescueCap}.</p>
      ${mx ? '' : '<p class="small" style="margin-top:12px">Your Fund is empty, so there’s nothing to stake on this case.</p>'}
    </section>
    <section class="card plancard"><h2>Your plan</h2>${planList()}<p class="lockline">${ic('lock', 16)}Once the six months start, your plan is locked in.</p></section>
  </div>
  <div class="actions">${backBtn('moves')}<button type="button" class="btn" data-act="run">Run six months ${ic('right')}</button></div>`;
}
function setStake(v) {
  const mx = stakeMax(), fund = fundFor();
  S.stake = Math.max(0, Math.min(mx, Math.round(v / FUND.stakeStep) * FUND.stakeStep));
  const i = document.getElementById('stake');
  if (i) { if (+i.value !== S.stake) i.value = S.stake; i.style.setProperty('--p', (mx ? S.stake / mx * 100 : 0) + '%'); i.setAttribute('aria-valuetext', gbp(S.stake)); }
  const o = document.getElementById('stakeout'); if (o) o.textContent = gbp(S.stake);
  app.querySelectorAll('[data-act=preset]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.stake));
  const fb = document.getElementById('fundfill'); if (fb) { fb.style.width = (fund > 0 ? S.stake / fund * 100 : 0) + '%'; fb.classList.toggle('zero', !S.stake); }
  const fk = document.getElementById('fundkey'); if (fk) fk.innerHTML = fundKey();
  const tl = document.getElementById('tiles'); if (tl) tl.innerHTML = tiles();
}

/* ---------- the six months ---------- */
function monthCard(m) {
  const r = S.r, { K, W } = DY;
  if (!m) return `<div class="mh"><h2>Before month 1</h2><b>${gbp(K.start)}</b></div><p class="small">${K.start < 0 ? `${esc(W.name)} starts ${gbp(-K.start)} into its overdraft.` : `${esc(W.name)} starts with ${gbp(K.start)} in the bank.`}${S.stake ? ` Your ${gbp(S.stake)} stake goes in during month 1.` : ''} Each month shows the money in, the money out and the closing balance.</p>`;
  const L = r.lines.filter(l => l.m === m).sort((a, b) => b.amt - a.amt), bad = r.bal[m] < r.lim[m];
  return `<div class="mh"><h2>Month ${m}</h2><b class="${bad ? 'bad' : ''}">${gbp(r.bal[m])}</b></div>
  <ul class="ledger"><li><span>Opening balance</span><b>${gbp(r.bal[m - 1])}</b></li>${L.map(l => `<li><span>${txt(l.label)}</span><b class="${l.amt < 0 ? 'neg' : ''}">${sgn(l.amt)}</b></li>`).join('')}<li class="tot"><span>Closing balance</span><b>${gbp(r.bal[m])}</b></li></ul>
  ${bad ? `<p class="small" style="margin-top:8px;color:var(--red);font-weight:600">Past the ${gbp(r.lim[m])} limit.</p>` : ''}`;
}
function vSim() {
  return `${head(`Six months at ${esc(DY.W.name)}`, 'Your plan is locked in. Watch the bank balance, month by month.')}
  <div class="simgrid">
    <section class="card chartcard" id="simcard">
      <div class="fig simfig"><svg data-chart="sim" role="img" aria-label="${esc(DY.W.name)}’s month-end bank balance under your plan, drawn month by month"></svg></div>
      <div class="ledgerow" id="lrow">${[1, 2, 3, 4, 5, 6].map(m => `<div data-m="${m}"><span>M${m}</span><b>&nbsp;</b></div>`).join('')}</div>
      <div id="cbwrap"></div>
      <div class="simctl" id="simctl"><span class="status" id="status">Opening the books</span></div>
    </section>
    <section class="card mcard" id="mcard">${monthCard(0)}</section>
  </div>
  <div class="actions" id="simacts"><button type="button" class="btn alt grow" data-act="skip">${ic('skip', 16)}Skip to the end</button></div>`;
}
function paintRow() {
  const r = S.r, last = lastM(r);
  if (!app) return;
  app.querySelectorAll('#lrow [data-m]').forEach(d => {
    const m = +d.dataset.m, done = m <= S.month;
    d.className = done ? (r.breach === m ? 'dead' : m === S.month && !S.simDone ? 'cur' : 'done') : (S.simDone && m > last ? 'na' : '');
    d.querySelector('b').textContent = done ? kgbp(r.bal[m]) : S.simDone && m > last ? '–' : ' ';
  });
}
function setMonth(m) {
  S.month = m;
  paintRow();
  const mc = document.getElementById('mcard'); if (mc) mc.innerHTML = monthCard(m);
  if (m) say(`Month ${m}: closing balance ${plain(gbp(S.r.bal[m]))}.`);
}
const say = t => Shell.say(t);
const setStatus = t => { const s = document.getElementById('status'); if (s) s.textContent = t; };
let simTok = 0, raf = 0, cbResolve = null;
function stopSim() { simTok++; cancelAnimationFrame(raf); if (cbResolve) { const f = cbResolve; cbResolve = null; f(false); } }
const sleep = ms => new Promise(res => setTimeout(res, ms));
function tween(a, b, ms, tok) {
  return new Promise(res => {
    const t0 = performance.now();
    const f = now => {
      if (tok !== simTok) return res(false);
      const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2;
      S.simT = a + (b - a) * e;
      drawNamed('sim');
      if (k < 1) raf = requestAnimationFrame(f); else res(true);
    };
    raf = requestAnimationFrame(f);
  });
}
const cbTitle = k => (DY.W.cb.length > 1 ? `Curveball ${k + 1} of ${DY.W.cb.length}` : 'Curveball');
function curveball(tok, k) {
  return new Promise(res => {
    if (tok !== simTok) return res(false);
    const w = document.getElementById('cbwrap'), cb = DY.W.cb[k], line = cb.line(hasR(S.r), false, S.r);
    w.innerHTML = `<div class="cb"><div class="note" role="alertdialog" aria-labelledby="cbt" aria-describedby="cbd"><h3 id="cbt">${cbTitle(k)}</h3><p id="cbd">${rich(cb.text)}</p>${line ? `<p>${rich(line)}</p>` : ''}<button type="button" class="btn" data-act="cb">Carry on ${ic('right')}</button></div></div>`;
    setStatus(cb.status);
    say(`${cbTitle(k)}. ${bare(cb.text)} ${bare(line)}`);
    w.querySelector('.btn').focus({ preventScroll: true });
    cbResolve = ok => { w.innerHTML = ''; res(ok); };
  });
}
async function playSim() {
  const tok = ++simTok, r = S.r, last = lastM(r), cbs = DY.K.cb;
  if (RM.matches || !Store.set.anim) return finishSim();
  S.simT = S.month; drawNamed('sim'); paintRow();
  await sleep(S.month ? 200 : 750);
  for (let m = S.month + 1; m <= last; m++) {
    if (tok !== simTok) return;
    while (S.cbSeen < cbs.length && cbs[S.cbSeen].month <= m) {
      if (!(await curveball(tok, S.cbSeen))) return;
      S.cbSeen++; drawNamed('sim');
      await sleep(250);
    }
    setStatus(`Month ${m} of 6`);
    if (!(await tween(m - 1, m, 950, tok))) return;
    setMonth(m);
    await sleep(m === last ? 350 : 700);
  }
  if (tok === simTok) finishSim();
}
function finishSim(quiet) {
  stopSim();
  const r = S.r, W = DY.W;
  doneState();
  if (!app || S.step !== 'sim') return;
  const w = document.getElementById('cbwrap');
  if (w) {
    const seen = W.cb.slice(0, S.cbSeen);
    w.innerHTML = seen.length && (RM.matches || !Store.set.anim) && !quiet ? `<div class="saved cbsum">${seen.map((cb, k) => `<p><b>${seen.length > 1 ? `Curveball ${k + 1}` : 'Curveball'}:</b> ${rich(cb.past)} ${rich(cb.line(hasR(r), true, r))}</p>`).join('')}</div>` : '';
  }
  drawNamed('sim'); paintRow();
  const mc = document.getElementById('mcard'); if (mc) mc.innerHTML = monthCard(S.month);
  const ctl = document.getElementById('simctl');
  if (ctl) {
    const t = r.survived ? `${esc(W.name)} made it through all six months.` : `In month ${r.breach} the balance hit ${gbp(r.bal[r.breach])}, past the ${gbp(r.lim[r.breach])} limit. The bank pulled the overdraft.`;
    ctl.outerHTML = `<div class="endrow" id="simctl"><span class="stamp ${quiet ? '' : 'in'} ${r.survived ? '' : 'bad'}">${r.survived ? ic('check', 20) + 'Survived' : 'Administration'}</span><p>${t}</p></div>${r.saved ? `<p class="saved">Your stake kept it alive. Without it, the balance would have hit ${gbp(r.own[r.ownBreach])} in month ${r.ownBreach}.${r.capped ? ` A rescue scores ${FUND.rescueCap} at most.` : ''}</p>` : ''}`;
    const acts = document.getElementById('simacts');
    if (acts) acts.innerHTML = `<button type="button" class="btn" data-act="go" data-to="result" id="seescore">See your score ${ic('right')}</button>`;
    if (!quiet) { say((r.survived ? 'Survived. ' : 'Administration. ') + t); const b = document.getElementById('seescore'); if (b) b.focus({ preventScroll: true }); }
  }
  tell(!quiet);   /* the result has just been spoken, so the guide only shows its line */
}

/* ---------- result ---------- */
const people = id => { const v = DY.E.byId[id].people; return typeof v === 'number' ? v : 0; };
function notes(r) {
  const { K, E, W } = DY, has = hasR(r);
  const cash = r.ownBreach ? `Your moves alone would have taken the balance to ${gbp(r.own[r.ownBreach])} in month ${r.ownBreach}, past the ${gbp(r.lim[r.ownBreach])} limit. Your stake kept ${esc(W.name)} alive, but stakes don’t count here${r.capped ? `, and a plan that needs rescuing scores ${FUND.rescueCap} at most` : ''}.`
    : r.parts.cash === 30 ? `Your moves kept the balance at least ${gbp(r.lowRoom)} above the limit.`
      : `At its closest, in month ${r.roomM}, your balance was ${gbp(r.own[r.roomM])}${r.stake ? ' before your stake' : ''}, only ${gbp(r.lowRoom)} above the ${gbp(r.lim[r.roomM])} limit. Full marks need ${gbp(K.headroom)} of headroom.`;
  let profit;
  if (K.pool != null) {
    const lost = r.lost, PAR = E.PAR;
    profit = lost >= K.pool ? txt(W.poolAll || `Your moves gave up all of ${W.pool}.`)
      : lost > PAR ? `Your moves cost ${gbp(lost)} of ${txt(W.pool)}: ${gbp(lost - PAR)} more than the best plan.`
        : lost === PAR ? `Your moves cost ${gbp(lost)} of ${txt(W.poolShort)}, the same as the best plan. Full marks.`
          : lost > 0 ? `Your moves cost only ${gbp(lost)} of ${txt(W.poolShort)}, less than the best plan’s ${gbp(PAR)}. Full marks.`
            : lost < 0 ? `Your moves added ${gbp(-lost)} to ${txt(W.poolShort)} inside the six months. Full marks.`
              : r.picks.length ? `Your moves didn’t cost any of ${txt(W.poolShort)} inside the six months. Full marks.` : 'No moves, so nothing spent.';
    if (W.extraNote) profit += txt(W.extraNote(r, has));
  } else {
    const p = r.profit, B = E.BEST_PROFIT, made = p >= 0 ? `Your plan made ${gbp(p)}` : `Your plan lost ${gbp(-p)}`;
    profit = p >= B ? `${made} over the six months, ${p > B ? 'more than' : 'the same as'} the best plan’s ${gbp(B)}. Full marks.` : `${made} over the six months, against ${gbp(B)} for the best plan.`;
    if (W.profitTail) profit += txt(W.profitTail(r, E));
  }
  const hits = r.picks.filter(people).map(id => `${txt(W.moves[id].who || 'some stakeholders')} (${MINUS}${people(id)})`);
  /* goodwill a case takes away for what the plan leaves undone, like a dangerous product left in people's homes */
  const extra = r.hits - r.picks.reduce((a, id) => a + people(id), 0);
  if (extra > 0) hits.push(`${txt(W.peopleWho || 'some stakeholders')} (${MINUS}${extra})`);
  const ppl = hits.length ? `You lost goodwill with ${andList(hits)}.` : `You kept every ${term('stakeholders', 'stakeholder')} on side: ${txt(W.everyone)}.`;
  return { cash, profit, people: ppl, judge: txt(W.judge[r.diag] || '') };
}
const monthsSq = x => (x.survived ? '🟨'.repeat(6) : '🟨'.repeat(x.breach - 1) + '🟥' + '⬜'.repeat(6 - x.breach));
function shareText() {
  const r = S.r, sq = (v, max) => { const n = Math.round(v / max * 5); return '🟨'.repeat(n) + '⬜'.repeat(5 - n); };
  const prac = !!(result() && result().prac);
  const out = [`Turnaround: The Daily Case No. ${CUR + 1}${prac ? ' (practice)' : ''}`, `${DY.W.company} ${r.survived ? (r.saved ? 'survived, thanks to the stake' : 'survived') : 'went under in month ' + r.breach}`, monthsSq(r), `Score ${r.score}/100`];
  if (r.survived) out.push(`${sq(r.parts.cash, 30)} Cash`, `${sq(r.parts.profit, 30)} Profit`, `${sq(r.parts.people, 20)} People`, `${sq(r.parts.judge, 20)} Judgement`);
  if (!prac) out.push(r.fund ? `Fund ${sgn(r.fund)}` : 'Fund unchanged');
  return plain(out.join('\n'));
}
function cfTable(r) {
  const last = lastM(r), ms = Array.from({ length: last }, (_, i) => i + 1), LABEL = DY.E.LABEL;
  const keys = [...new Set(r.lines.map(l => l.key))];
  const val = (k, m) => r.lines.filter(l => l.key === k && l.m === m).reduce((a, l) => a + l.amt, 0);
  const ins = keys.filter(k => r.lines.some(l => l.key === k && l.amt > 0)), outs = keys.filter(k => r.lines.some(l => l.key === k && l.amt < 0));
  const cell = v => (v ? `<td class="n ${v < 0 ? 'neg' : ''}">${(v < 0 ? MINUS : '') + fmt(v)}</td>` : '<td class="n nil" aria-label="nothing">–</td>');
  const row = (label, f, cls = '') => `<tr class="${cls}"><td>${label}</td>${ms.map(m => cell(f(m))).join('')}</tr>`;
  const sumIn = m => ins.reduce((a, k) => a + Math.max(0, val(k, m)), 0), sumOut = m => outs.reduce((a, k) => a + Math.min(0, val(k, m)), 0);
  return `<table class="cf"><thead><tr><th>£</th>${ms.map(m => `<th class="n">Month ${m}</th>`).join('')}</tr></thead><tbody>
  ${row('Opening balance', m => r.bal[m - 1])}
  <tr class="grp"><td colspan="${last + 1}">Cash in</td></tr>${ins.map(k => row(txt(LABEL[k] || k), m => Math.max(0, val(k, m)))).join('')}${row('Total cash in', sumIn, 'sum')}
  <tr class="grp"><td colspan="${last + 1}">Cash out</td></tr>${outs.map(k => row(txt(LABEL[k] || k), m => Math.min(0, val(k, m)))).join('')}${row('Total cash out', sumOut, 'sum')}
  ${row('Net cash flow', m => r.bal[m] - r.bal[m - 1], 'sum')}${row('Closing balance', m => r.bal[m], 'sum')}
  ${r.lim.slice(1).some(v => v !== DY.K.limit) ? row('Overdraft limit', m => r.lim[m]) : ''}
  </tbody></table>`;
}
const planStatus = x => (x.survived ? 'survived' : 'under in month ' + x.breach);
function vResult() {
  const r = S.r, W = DY.W, ok = r.survived, best = bestRun(), R = result(), prac = !!(R && R.prac);
  const top = DY.E.ranked(r.stake, goodDiag())[0], bestPicks = r.picks.join() === best.picks.join();
  const line = GUIDE ? '' : !ok ? `5 points for each month ${esc(W.name)} lasted. Best possible today: ${top.score}.`
    : r.capped ? `Only your stake kept it alive, so the score stops at ${FUND.rescueCap}.`
    : r.score >= top.score ? 'That’s the best possible score today.'
      : bestPicks && r.parts.judge < 20 ? `You picked the best plan, but the diagnosis cost you ${20 - r.parts.judge} points.`
        : `Best possible today: ${top.score}.`;
  const parts = [['Cash', 'cash', 30], ['Profit', 'profit', 30], ['People', 'people', 20], ['Judgement', 'judge', 20]];
  const fundShort = GUIDE ? 'Only practice: your real Fund hasn’t changed.' : prac ? `Practice, so your Fund didn’t change. On the day this would have been ${r.fund ? sgn(r.fund) : 'no change'}.` : !r.stake ? 'You didn’t stake anything this time.' : !ok ? `Your ${gbp(r.stake)} stake is gone.`
    : r.score > 50 ? `Your ${gbp(r.stake)} stake earned ${r.score - 50}%.` : r.score < 50 ? `Your ${gbp(r.stake)} stake lost ${50 - r.score}%.` : `Your ${gbp(r.stake)} stake broke even.`;
  const mstate = m => (ok || m < r.breach ? 'ok' : m === r.breach ? 'bad' : 'na');
  const mAria = ok ? `${W.name} survived all six months` : `${W.name} survived ${r.breach - 1} ${r.breach - 1 === 1 ? 'month' : 'months'} and went under in month ${r.breach}`;
  const nx = Shell.next('case');
  return `<h1 class="sr" tabindex="-1">Your result: ${r.score} out of 100</h1>${coach()}
  <section class="card r-main" aria-label="Your result">
    <div class="r-left">
      <span class="stamp in ${ok ? '' : 'bad'}">${ok ? ic('check', 20) + 'Survived' : 'Administration, month ' + r.breach}</span>
      <div class="scoreline"><div class="score" id="score" aria-hidden="true">${RM.matches ? r.score : 0}</div><div class="outof">out of 100</div></div>
      ${line ? `<p class="r-line">${line}</p>` : ''}
      <ol class="mtiles" aria-label="${esc(mAria)}">${[1, 2, 3, 4, 5, 6].map(m => `<li class="${mstate(m)}">${mstate(m) === 'ok' ? ic('check', 14) : mstate(m) === 'bad' ? ic('x', 14) : ''}M${m}</li>`).join('')}</ol>
    </div>
    <div class="r-right">
      ${ok ? `<ul class="pgrid">${parts.map(([l, k, max]) => `<li><div class="ph"><b>${l}</b><span>${r.parts[k]}<small> / ${max}</small></span></div><div class="track" aria-hidden="true"><i data-w="${r.parts[k] / max * 100}" class="${r.parts[k] === max ? 'full' : r.parts[k] ? '' : 'none'}"></i></div></li>`).join('')}</ul>`
    : '<p class="failnote">Cash, profit, people and judgement only count if the company survives.</p>'}
      <div class="r-fund"><span class="k">${GUIDE ? 'Practice Fund' : prac ? 'Practice' : 'Your Fund'}</span><div class="fl"><span class="big">${gbp(GUIDE ? FUND.start + r.fund : Shell.fund())}</span>${r.fund && !prac ? `<span class="delta ${r.fund > 0 ? 'up' : 'down'}">${sgn(r.fund)}</span>` : ''}</div><p>${fundShort}</p></div>
    </div>
  </section>
  ${GUIDE ? GUIDE.end(r) : `<div class="r-bar">
    <div class="r-acts"><button type="button" class="btn alt" data-act="copy" id="copybtn">${ic('share')}Share result</button><button type="button" class="btn" data-act="next" data-from="case">${Shell.nextLabel(nx)} ${ic('right')}</button></div>
    ${Shell.switchRow('review')}
  </div>
  ${canReplay() ? `<p class="small r-test"><button type="button" class="linkbtn" data-act="askreplay" aria-haspopup="dialog">${ic('replay', 16)}Replay this case</button><span>${prac ? 'Practice games can be replayed.' : 'A replay replaces this result.'}</span></p>` : ''}
  <div id="review">${Store.set.review ? reviewHTML() : ''}</div>`}`;
}
function histHTML(list, r, best) {
  const bins = Array.from({ length: 10 }, () => []), me = x => x.picks.join() === r.picks.join();
  list.forEach(x => bins[Math.min(9, Math.floor(x.score / 10))].push(x));
  const max = Math.max(...bins.map(b => b.length)), aria = `Scores of all ${list.length} plans in bands of 10. Your plan scored ${r.score}.`;
  if (max <= 14) {
    return `<div class="hist" role="img" aria-label="${aria}">${bins.map(b => `<div class="col">${b.map(x => `<i class="u ${me(x) ? 'me' : x === best ? 'best' : x.survived ? '' : 'dead'}"></i>`).join('')}</div>`).join('')}</div>
    <div class="haxis" aria-hidden="true">${bins.map((_, i) => `<span>${i * 10}</span>`).join('')}</div>
    <div class="hkey"><span><i class="me"></i>Your plan</span><span><i class="best"></i>Best plan</span><span><i></i>Survived</span><span><i class="dead"></i>Went under</span></div>`;
  }
  const unit = 118 / max;
  return `<div class="hist bars" role="img" aria-label="${aria}">${bins.map(b => {
    const live = b.filter(x => x.survived).length, dead = b.length - live, mine = b.some(me), top = b.includes(best);
    return `<div class="col">${b.length ? `<div class="hbar ${mine ? 'me' : top ? 'best' : live ? '' : 'dead'}">${dead ? `<i class="dead" style="height:${Math.max(6, dead * unit).toFixed(1)}px"></i>` : ''}${live ? `<i style="height:${Math.max(6, live * unit).toFixed(1)}px"></i>` : ''}</div>` : ''}<span class="hc">${b.length || ''}</span></div>`;
  }).join('')}</div>
    <div class="haxis" aria-hidden="true">${bins.map((_, i) => `<span>${i * 10}</span>`).join('')}</div>
    <div class="hkey"><span><i class="me"></i>Your plan’s band</span><span><i class="best"></i>Best plan’s band</span><span><i></i>Survived</span><span><i class="dead"></i>Went under</span></div>`;
}
function reviewHTML() {
  const r = S.r, { K, E, W } = DY, list = bestList(), best = list[0], ok = r.survived, n = notes(r), has = hasR(r);
  const isBest = r.score >= best.score, bestPicks = r.picks.join() === best.picks.join();
  const beat = list.filter(x => x.score < r.score).length, tied = list.filter(x => x.score === r.score).length - 1;
  const planName = p => (p.length ? p.map(id => `${letter(id)} ${W.moves[id].short}`).join(' + ') : 'No moves');
  const dv = W.diag[r.diag] || ['No diagnosis', '', 'meh', '', ''];
  const mx = stakeMax(), alt = !r.stake && mx ? E.run(r.picks, mx, r.diag) : null;
  const fundTxt = !r.stake ? `You didn’t stake anything, so your Fund stays the same.${alt ? ` The full ${gbp(mx)} on this plan would have ${alt.fund > 0 ? 'earned ' + gbp(alt.fund) : alt.fund < 0 ? 'lost ' + gbp(-alt.fund) : 'come back with nothing on top'}${alt.survived && !ok ? `, because the stake would have kept ${esc(W.name)} alive${alt.capped ? `, but a rescue scores ${FUND.rescueCap} at most` : ''}` : ''}.` : ''}`
    : !ok ? `You staked ${gbp(r.stake)} and ${esc(W.name)} went under, so the stake is gone.`
      : `You staked ${gbp(r.stake)}. A score of ${r.score} returns ${pct(r.score - 50)}, so ${gbp(r.stake + r.fund)} came back.`;
  const parts = [['Cash', 'cash', 30], ['Profit', 'profit', 30], ['People', 'people', 20], ['Judgement', 'judge', 20]];
  const ideal = E.run(E.BEST, 0, goodDiag()), idealAll = E.run(E.BEST, FUND.stakeMax, goodDiag());
  const T = TERMS();
  return `<section class="review" aria-labelledby="rv-h">
  <h2 class="rv-h" id="rv-h" tabindex="-1">Detailed review</h2>
  <div class="result">
  <div class="colA">
    <section class="card r-why"><h2>How the score adds up</h2>
      ${ok ? `<dl class="whys">${parts.map(([l, k, max]) => `<div><dt>${l}<b>${r.parts[k]} / ${max}</b></dt><dd>${n[k]}</dd></div>`).join('')}<div><dt>Your Fund<b>${r.fund ? sgn(r.fund) : '£0'}</b></dt><dd>${fundTxt}</dd></div></dl>`
    : `<p class="failnote">${esc(W.name)} went under in month ${r.breach}, so it scores 5 for each month it lasted: ${r.breach - 1} ${r.breach - 1 === 1 ? 'month' : 'months'} × 5 = ${r.score}. Cash, profit, people and judgement only count if the company survives.</p><p style="margin-top:12px">${fundTxt}</p>`}
    </section>
    <section class="card r-moves"><h2>What you did</h2><ul class="verdicts">
      <li><span class="mini-l q">?</span><div><h3>${txt(dv[0])} <span class="tag ${dv[2]}">${esc(dv[3])}</span></h3><p>${rich(dv[4])}</p>${S.pitch.locked ? `<p class="pitch-q">Your pitch: “${esc(S.pitch.text)}”</p>` : ''}</div></li>
      ${r.picks.length ? r.picks.map(id => { const v = W.verdict(id, r, has); return `<li><span class="mini-l">${letter(id)}</span><div><h3>${txt(W.moves[id].t)} <span class="tag ${v[0]}">${esc(v[1])}</span></h3><p>${rich(v[2])}</p></div></li>`; }).join('')
    : `<li><span class="mini-l">${MINUS}</span><div><h3>No moves <span class="tag bad">Did nothing</span></h3><p>${rich(r.survived ? `With no moves, ${W.name} only survived because of your stake: on its own, the balance would have gone past the limit in month ${r.ownBreach}.` : W.noMoves(r))}</p></div></li>`}
    </ul></section>
    <section class="card r-clue"><h2>${W.notes.length > 1 ? 'The clues in the brief' : 'The clue in the brief'}</h2><div class="clue-notes">${notesHTML()}</div><p>${rich(W.clue)}</p></section>
    <section class="card r-lesson"><h2>${esc(W.lesson[0])}</h2>${W.lesson[1].map(p => `<p>${rich(p)}</p>`).join('')}</section>
  </div>
  <div class="colB">
    <section class="card r-chart chartcard"><h2>Your six months</h2><div class="fig" style="--h:clamp(240px,40vw,330px)"><svg data-chart="result" role="img" aria-label="${esc(plain(`Your plan’s month-end balance: ${ok ? `lowest ${gbp(r.low)} in month ${r.lowM}, ending at ${gbp(r.bal[6])}` : `past the ${gbp(r.lim[r.breach])} limit in month ${r.breach}`}.`))}"></svg></div>
      <div class="legend"><span><i></i>Your plan</span>${bestPicks ? '' : `<span><i class="best"></i>Best plan: ${esc(W.bestName)}</span>`}<span><i class="zone"></i>Administration zone</span></div></section>
    <section class="card y r-best"><h2>${bestPicks ? 'You picked the best line' : 'The best line'}</h2><p>${rich(W.best(ideal))}</p><p>With the right diagnosis it scores ${ideal.score}, and the full ${gbp(FUND.stakeMax)} stake on it earns ${gbp(idealAll.fund)}.</p></section>
    <section class="card r-rank"><h2>Your plan against every other</h2><p>All ${list.length} possible plans, played with your diagnosis and your ${gbp(r.stake)} stake.</p>
      ${histHTML(list, r, best)}
      <p style="margin-top:12px">${isBest ? 'Nothing beats it.' : `Your plan beat ${beat} of the other ${list.length - 1}${tied > 0 ? `, and tied with ${tied}` : ''}.`}</p>
      <details class="more"><summary>See all ${list.length} plans</summary><div class="scroll"><table class="plans"><thead><tr><th>Plan</th><th class="n">Score<small>Fund</small></th></tr></thead><tbody>${list.map(x => { const me = x.picks.join() === r.picks.join(); return `<tr class="${me ? 'me' : ''} ${x.survived ? '' : 'dead'}"><td><span class="pn">${txt(planName(x.picks))}</span><small>${me ? 'Your plan, ' + planStatus(x) : cap(planStatus(x))}</small></td><td class="n"><b>${x.score}</b><small>${x.fund ? sgn(x.fund) : '£0'}</small></td></tr>`; }).join('')}</tbody></table></div></details>
    </section>
    <section class="card r-cf"><h2>Your cash flow forecast</h2><p class="small">Every number behind your chart, month by month, in pounds.</p><details class="more"><summary>Show the table</summary><p class="small swipe">Swipe the table sideways to see every month.</p><div class="scroll">${cfTable(r)}</div></details></section>
    <section class="card r-words"><h2>Words from today’s case</h2><details class="more"><summary>Show ${W.words.length} definitions</summary><dl class="words">${W.words.filter(k => T[k]).map(k => `<div><dt>${esc(T[k][0])}</dt><dd>${txt(T[k][1])}</dd></div>`).join('')}</dl></details></section>
  </div>
  </div>
  </section>`;
}
function animateResult() {
  const el = document.getElementById('score'), to = S.r.score;
  const bars = app.querySelectorAll('.r-main .track i');
  if (RM.matches) { if (el) el.textContent = to; bars.forEach(b => { b.style.width = b.dataset.w + '%'; }); return; }
  requestAnimationFrame(() => bars.forEach(b => { b.style.width = b.dataset.w + '%'; }));
  const t0 = performance.now();
  const f = now => { const k = Math.min(1, (now - t0) / 1000); if (el) el.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

/* ---------- render + navigation ---------- */
const VIEW = { brief: vBrief, diag: vDiag, moves: vMoves, stake: vStake, sim: vSim, result: vResult };
function headCfg() {
  const idx = STEPS.findIndex(s => s[0] === S.step), locked = !!S.r && (S.step === 'sim' || S.step === 'result');
  const tools = [];
  if (['diag', 'moves', 'stake'].includes(S.step)) tools.push(['casebrief', 'brief', 'The brief at a glance', 'aria-haspopup="dialog"']);
  if (GUIDE) { /* the guide does the explaining */ }
  else if (S.step !== 'result') tools.push(['casehelp', 'help', 'How a case works', 'aria-haspopup="dialog"']);
  else if (canReplay()) tools.push(['askreplay', 'replay', 'Replay this case', 'aria-haspopup="dialog"']);
  return {
    title: GUIDE ? 'Tutorial' : 'The Daily Case', tools, skip: GUIDE && S.step !== 'result' ? 'Skip the tutorial' : '',
    steps: STEPS.map(([id, label], i) => [id, label, i < idx ? 'done' : i === idx ? 'now' : '', i < idx && !locked && i < 4]),
    prog: (idx + 1) / STEPS.length
  };
}
/* the screens that must fit one phone screen get a fixed-height layout */
const FIT = { brief: true, sim: true };
function render(focus = true) {
  if (!app) return;
  stopSim();
  if (S.step === 'result' && !(S.r && S.simDone)) S.step = S.r ? 'result' : 'brief';
  if (S.step === 'sim' && !S.r) S.step = 'stake';
  if ((S.step === 'moves' || S.step === 'stake') && !S.diag) S.step = 'diag';
  document.body.classList.toggle('rv', S.step === 'result' && !!Store.set.review && !GUIDE);
  document.body.dataset.step = S.step;
  document.body.classList.toggle('fit', !!FIT[S.step] && !(S.step === 'brief' && WIDE.matches));
  app.innerHTML = `<div class="cs cs-${S.step}">${VIEW[S.step]()}</div>`;
  Shell.head(headCfg());
  mountCharts();
  if (S.step === 'brief' && !WIDE.matches && S.slide) goSlide(S.slide, true);
  else if (GUIDE && S.step === 'brief') syncSlides();
  else tell();
  if (S.step === 'moves') syncMoves();
  if (S.step === 'sim') { if (S.simDone) finishSim(true); else playSim(); }
  if (S.step === 'result') animateResult();
  if (focus) { window.scrollTo(0, 0); const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true }); }
}
function go(to) {
  if (to === 'home') { Shell.home(); return; }
  if (S.step === 'sim' && !S.simDone && to !== 'sim') finishSim(true);
  if (to === 'brief' && S.step !== 'brief') S.slide = lastSlide();
  S.step = to;
  saveDraft();
  render();
  if (to === 'result' && S.titleWas) {
    const now = Shell.titleOf(Shell.fund()), t = now[1];
    if (now[0] !== S.titleWas[0]) { const up = now[0] > S.titleWas[0]; Shell.toast(`<b>${up ? 'Promoted' : 'Demoted'}:</b> you’re now ${/^[AEIOU]/.test(t) ? 'an' : 'a'} ${esc(t)}.`); }
    S.titleWas = null;
    Shell.popFund();
  }
}
function openTerm(id, btn) { const t = TERMS()[id]; if (t) Shell.sheet(`<h2 id="sheet-t">${esc(t[0])}</h2><p>${txt(t[1])}</p><button class="btn" type="button" data-act="close" data-first>Got it</button>`, { from: btn, name: 'term' }); }
function setReview(scroll) {
  document.body.classList.toggle('rv', !!Store.set.review);
  const box = document.getElementById('review');
  if (!box) return;
  box.innerHTML = Store.set.review ? reviewHTML() : '';
  if (Store.set.review) { mountCharts(); if (scroll) { const h = document.getElementById('rv-h'); h.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' }); h.focus({ preventScroll: true }); } }
}
function pick(id, card) {
  const E = DY.E, i = S.picks.indexOf(id);
  if (i >= 0) S.picks.splice(i, 1);
  else {
    if (E.maxPicks === 1) S.picks = [];
    const clash = S.picks.find(p => E.conflict(p, id));
    if (clash) { Shell.toast(`<b>${letter(id)} can’t go with ${letter(clash)}:</b> ${esc(clashWhy(id, clash))}.`); U.shake(card); return; }
    if (S.picks.length >= E.maxPicks) { Shell.toast(`${cap(NUM[E.maxPicks])} moves at most. Tap a picked move to drop it.`); U.shake(card); return; }
    S.picks.push(id);
  }
  S.picks = E.order(S.picks);
  syncMoves();
  saveDraft();
}
const canReplay = () => { const R = result(); return !!R && (Shell.test() || !!R.prac || !Shell.live(CUR)); };
function askReplay(from) {
  const R = result();
  if (!R) return;
  Shell.sheet(`<h2 id="sheet-t">Replay ${esc(DY.W.company)}?</h2>
  <p>${R.prac ? 'This was practice, so nothing else changes.' : `Your score of ${R.score} and its ${R.fund ? sgn(R.fund) : '£0'} for your Fund will be replaced by the new game.`}</p>
  <div class="btnrow"><button class="btn" type="button" data-act="replay" data-first>${ic('replay', 18)}Replay the case</button><button class="btn alt" type="button" data-act="close">Keep my result</button></div>`, { from, name: 'replay' });
}
function replay(i) {
  if (i !== CUR) load(i);
  stopSim();
  Store.put(CUR, 'case', null);
  freshState(); bestCache = null;
  Store.put(CUR, 'cdraft', null);
}
function act(a, t, e) {
  if (t.dataset.term) { e.preventDefault(); openTerm(t.dataset.term, t); return; }
  if (a === 'go') {
    const to = t.dataset.to;
    if (to === 'moves' && !S.diag) return;
    go(to);
  } else if (a === 'pmode') {
    if (S.pitch.busy || S.pitch.locked) return;
    S.pitch.mode = t.dataset.m === 'pitch' && pitchOn() ? 'pitch' : 'pick'; S.pitch.msg = '';
    if (S.pitch.mode === 'pitch') S.diag = null;
    saveDraft(); render(false);
  } else if (a === 'pitchgo') doPitch();
  else if (a === 'diag') {
    S.diag = t.dataset.id;
    app.querySelectorAll('.opt').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === S.diag));
    const n = document.getElementById('next'); if (n) n.disabled = !diagOK();
    saveDraft(); tell();
  } else if (a === 'mvi') {
    /* on small screens a move shows only its title; its words open in a sheet */
    const id = t.dataset.id, w = DY.W.moves[id], i = DY.E.MOVES.findIndex(m => m.id === id);
    Shell.sheet(`<div class="sh-case"><h2 id="sheet-t">${LET[i]}: ${txt(w.t)}</h2><p>${txt(w.d)}</p><p class="mv-when">${ic('clock', 16)}${txt(w.w)}</p>${w.term ? `<p><button type="button" class="termlink" data-term="${w.term[0]}">${esc(w.term[1])}</button></p>` : ''}<button class="btn" type="button" data-act="close" data-first>Back to the moves</button></div>`, { from: t, name: 'mvinfo' });
  } else if (a === 'pick') pick(t.dataset.id, t.closest('.move'));
  else if (a === 'less') { setStake(S.stake - FUND.stakeStep); saveDraft(); }
  else if (a === 'more') { setStake(S.stake + FUND.stakeStep); saveDraft(); }
  else if (a === 'preset') { setStake(+t.dataset.v); saveDraft(); }
  else if (a === 'run') {
    if (!S.diag) { go('diag'); return; }
    S.titleWas = Shell.titleOf(Shell.fund());
    S.r = DY.E.run(S.picks, S.stake, S.diag);
    Object.assign(S, { simT: 0, month: 0, simDone: false, cbSeen: 0 });
    bestCache = null;
    record();
    go('sim');
  } else if (a === 'cb') { if (cbResolve) { const f = cbResolve; cbResolve = null; f(true); } }
  else if (a === 'skip') finishSim();
  else if (a === 'copy') Shell.copyText(shareText(), t, 'Your case result');
  else if (a === 'askreplay') askReplay(t);
  else if (a === 'replay') { Shell.closeSheet(); replay(CUR); S.slide = 0; go('brief'); Shell.syncFund(); }
  else if (a === 'redo' && GUIDE) { Object.assign(S, { picks: [], r: null, simT: 0, month: 0, simDone: false, cbSeen: 0 }); go('moves'); }
  else if (a === 'slide') goSlide(+t.dataset.n);
  else if (a === 'bnext') { if (S.slide < lastSlide()) goSlide(S.slide + 1); else go('diag'); }
  else if (a === 'bback') { if (S.slide > 0) goSlide(S.slide - 1); else Shell.home(); }
  else if (a === 'casebrief') glanceSheet(t);
  else if (a === 'casehelp') helpSheet(t);
  else if (a === 'fullbrief') { Shell.closeSheet(); go('brief'); }
}
function key(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (S.step === 'brief' && (GUIDE || !WIDE.matches) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const f = document.activeElement;
    if (f && f.matches && f.matches('input,textarea')) return;
    e.preventDefault(); goSlide(S.slide + (e.key === 'ArrowRight' ? 1 : -1));
  }
}
const onInput = e => {
  if (e.target.id === 'stake') setStake(+e.target.value);
  else if (e.target.id === 'pitch-t') {
    S.pitch.text = e.target.value; S.pitch.msg = '';
    const g = document.getElementById('pitch-go'); if (g) g.disabled = S.pitch.text.trim().length < 8;
    saveDraft();
  }
};
const onChange = e => { if (e.target.id === 'stake') saveDraft(); };
const onWide = () => { if (app && ['brief', 'diag', 'moves'].includes(S.step)) render(false); };

/* ---------- for the app ---------- */
function mount(el, i, guide) {
  app = el; GUIDE = guide || null;
  if (GUIDE || i !== CUR) load(i);
  else if (!result() && S.r) { freshState(); load(i); }
  app.addEventListener('input', onInput);
  app.addEventListener('change', onChange);
  app.addEventListener('scroll', onSlidesScroll, true);
  WIDE.addEventListener('change', onWide);
  render(false);
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (!GUIDE && !Store.seen('case') && S.step === 'brief') helpSheet(null, true);
}
function unmount() {
  if (S.step === 'sim' && !S.simDone && S.r) finishSim(true);
  stopSim();
  saveDraft();
  chartRO.disconnect();
  if (app) { app.removeEventListener('input', onInput); app.removeEventListener('change', onChange); app.removeEventListener('scroll', onSlidesScroll, true); }
  WIDE.removeEventListener('change', onWide);
  document.body.classList.remove('fit', 'rv');
  delete document.body.dataset.step;
  app = null; GUIDE = null;
}
function onSetting(k) {
  if (GUIDE) return;
  if (k === 'review' && S.step === 'result') setReview(Shell.sheetOpen ? false : true);
  if (k === 'test' && S.step === 'result') render(false);
}
const stepName = { brief: 'the brief', diag: 'diagnose', moves: 'pick moves', stake: 'stake' };
function status(i) {
  const c = Store.peek(i, 'case'), dr = Store.peek(i, 'cdraft');
  if (c) return { state: 'done', done: true, good: !!c.survived, line: `${c.score} out of 100`, say: `scored ${c.score}${c.prac ? ', practice' : ''}`, share: `Case ${c.score}/100 ${monthsSq(c)}${c.prac ? ' (practice)' : ''}` };
  if (dr) return { state: 'play', done: false, line: 'Carry on', say: 'started' };
  return { state: 'new', done: false, line: 'About 5 min', say: 'not played' };
}
function card(i) {
  const d = dayOf(i), W = d.W, c = Store.peek(i, 'case'), dr = Store.peek(i, 'cdraft'), lock = Shell.locked(i), past = i < Shell.today();
  const k = `${i === Shell.today() ? 'Today' : W.day}’s case`; /* the level is on the line under the date */
  let body;
  if (lock) body = `<p class="cc-note">${ic('lock', 16)} Opens on ${W.day}. Turn on “Open any day” in Settings to play it now.</p>`;
  else if (c) {
    body = `<div class="cc-res"><span class="stamp ${c.survived ? '' : 'bad'}">${c.survived ? ic('check', 16) + 'Survived' : 'Under in month ' + c.breach}</span><span class="sc">${c.score}<small>/100</small></span>${c.prac ? '<span class="fd">Practice</span>' : `<span class="fd ${c.fund < 0 ? 'down' : ''}">${c.fund ? sgn(c.fund) : '£0'}</span>`}</div>
    <div class="cc-btns"><button type="button" class="btn" data-act="open" data-g="case">See result ${ic('right')}</button><button type="button" class="btn alt" data-act="shareday">${ic('share', 18)}Share day</button></div>`;
  } else if (dr) {
    body = `<p class="cc-hook">You’re part way through: next up, ${stepName[dr.step] || 'the brief'}.</p><div class="cc-btns"><button type="button" class="btn" data-act="open" data-g="case">Carry on ${ic('right')}</button></div>`;
  } else {
    body = `<p class="cc-hook">${rich(W.hook)}</p><div class="cc-btns"><button type="button" class="btn" data-act="open" data-g="case">${past && !Shell.test() ? 'Play as practice' : `Play ${W.day}’s case`} ${ic('right')}</button></div>${past && !Shell.test() ? '<p class="cc-note">A catch-up case is practice: it won’t change your Fund or streak.</p>' : ''}`;
  }
  return `<article class="card y cc${c ? ' fin' : ''}" aria-label="The Daily Case: ${esc(W.company)}">
    <div class="cc-art">${ART[W.art](true)}</div>
    <div class="cc-body"><div class="cc-row"><div class="cc-mini">${ART[W.art](false)}</div><div><p class="cc-k">${esc(k)} · ${W.mins} min</p><h2>${esc(W.company)}</h2></div></div>${body}</div>
  </article>`;
}
return {
  id: 'case', name: 'The Daily Case', mount, unmount, act, key, onSetting, status, card, replay,
  level: i => dayOf(i).W.level, company: i => dayOf(i).W.company,
  reset: () => { CUR = -1; },
  /* for tests: the seven days of the week that the day on screen is in, and day i itself */
  get _days() { return WEEKS[Math.floor(nth(Shell.sel) / 7)].days; },
  _day: i => dayOf(i), _weeks: WEEKS
};
})();
