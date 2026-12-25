/* Turnaround: Breakpoint. A cost card and a blank break-even chart: slide the marker to the answer.
   Three tries; each miss says how far off you were and draws in another line of the chart. */
const BreakGame = (() => {
const { esc, ic } = U;
const G = {
  id: 'brk', name: 'Breakpoint', go: 'See the cost card',
  intro: '',
  rules: [
    ['cross', 'Slide the marker to the break-even output.'],
    ['target', '<b>Three tries.</b> Each miss says too high or too low.'],
    ['calc', 'Use the <b>calculator</b> tab on the right.']
  ]
};
let app = null, DAY = 0, P = BRK[0], ro = null;
const nth = Store.deck('brk', BRK.length), pz = i => BRK[nth(i)];
const total = v => (Array.isArray(v) ? Math.round(v.reduce((a, x) => a + x[1], 0) * 100) / 100 : v);
/* what the question asks about: the card's figures with any change it names (a new price, dearer parts, higher rent) */
const r2 = v => Math.round(v * 100) / 100;
const VC = p => r2(total(p.vc) + (p.q.vcAdd || 0)), FC = p => r2(total(p.fc) + (p.q.fcAdd || 0));
const priceOf = p => (p.q.price != null ? p.q.price : p.price);
const contrib = p => Math.round((priceOf(p) - VC(p)) * 100) / 100;
const answer = p => Math.round((FC(p) + (p.q.profit || 0)) / contrib(p));
const kindOf = p => (p.q.profit ? 'Profit target' : p.q.price != null ? 'Price change' : (p.q.fcAdd || p.q.vcAdd) ? 'Cost change' : 'Break-even');
const TRIES = 3;
const rec = () => Store.peek(DAY, 'brk') || { g: [], st: 'play', v: 0 };
const money = XG.money, num = XG.num;
const u = n => (n === 1 ? P.unit[0] : P.unit[1]);
/* how far off a guess is: 'win', 'close' (within 10%), 'off' (within 25%) or 'far' */
function band(g, p = P) { const a = answer(p), d = Math.abs(g - a) / a; return g === a ? 'win' : d <= 0.1 ? 'close' : d <= 0.25 ? 'off' : 'far'; }
const sq = (g, p) => ({ win: 'y', close: 'o' }[band(g, p)] || 'w');
function question() {
  if (P.q.ask) return P.q.ask;
  if (P.q.profit) return `How many ${P.unit[1]} a ${P.per} for <b>${money(P.q.profit)} profit</b>?`;
  return `How many ${P.unit[1]} a ${P.per} to <b>break even</b>?`;
}
function costCard() {
  const parts = (v, label, note) => (Array.isArray(v)
    ? `<li class="bk-sum"><span>${label}</span><b>add them up</b></li><li class="bk-parts">${v.map(([n, x]) => `<span>${esc(n)} <b>${money(x)}</b></span>`).join('')}</li>`
    : `<li><span>${label}${note ? `<small>${esc(note)}</small>` : ''}</span><b>${money(v)}</b></li>`);
  const priceRow = P.q.price != null
    /* two rows, or one on a small phone, where the chart needs the room */
    ? `<li class="bk-was"><span>Price now</span><b>${money(P.price)}</b></li><li class="bk-new"><span>Planned price<i> (now ${money(P.price)})</i></span><b>${money(P.q.price)}</b></li>`
    : `<li><span>Price per ${P.unit[0]}</span><b>${money(P.price)}</b></li>`;
  return `<section class="bk-card" aria-label="Cost card">
    <div class="bk-top"><div><h1 tabindex="-1">${esc(P.firm)}</h1><p>${esc(P.what)}</p></div><span class="xlvl" role="img" aria-label="Level ${P.lvl} of 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= P.lvl ? 'f' : ''}"></i>`).join('')}</span></div>
    <ul class="bk-rows">${priceRow}${parts(P.vc, `Variable cost per ${P.unit[0]}`, P.vcNote)}${parts(P.fc, `Fixed costs per ${P.per}`, P.fcNote)}</ul>
  </section>`;
}
/* the cost card and the question for any puzzle in the list (Rematch asks about old ones) */
const withP = (p, f) => { const keep = P; P = p; try { return f(); } finally { P = keep; } };
/* ---------- the chart ---------- */
const M = { l: 54, r: 42, t: 16, b: 30 };
/* a tick step of 1, 2, 2.5 or 5 times a power of ten, so the four gridlines read well */
const niceStep = v => { const p = 10 ** Math.floor(Math.log10(v)), f = v / p; return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10].find(x => x >= f - 1e-9) * p; };
/* the £ scale: thousands as £7.5k once the chart is that tall, plain pounds for a small firm */
const axis = (v, top) => (v && top >= 4000 ? `£${num(v / 1000)}k` : money(v));
/* the lines' names go by their right-hand ends, above or below (fixed costs can also start from the left). Takes the set
   that covers the fewest other names, lines and marks. lines: [name, colour, y at x, [places]]; a place is [side, dy]. */
const NAME_W = { Revenue: 56, 'Total costs': 73, 'Fixed costs': 76 };
function nameLines(lines, marks, x0, x1, floor) {
  let best = null;
  const boxOf = ([name, , y], [side, dy]) => { const w = NAME_W[name], x = side === 'r' ? x1 - 2 - w : x0 + 8, base = y(side === 'r' ? x1 : x0) + dy; return { x, w, base, t: base - 11, b: base + 3 }; };
  const hit = (p, q, gap = 1) => p.x < q.x + q.w + gap && q.x < p.x + p.w + gap && p.t < q.b + gap && q.t < p.b + gap;
  const cost = set => set.reduce((sum, bx, i) => {
    sum += (bx.b > floor ? 60 : 0) + (bx.t < -4 ? 40 : 0);
    set.slice(0, i).forEach(o => { if (hit(bx, o)) sum += 100; });
    marks.forEach(m => { if (hit(bx, m)) sum += 30; });
    lines.forEach(([, , y]) => { for (let k = 0; k <= 6; k++) { const v = y(bx.x + bx.w * k / 6); if (v > bx.t - 1 && v < bx.b + 1) sum += 4; } });
    return sum;
  }, 0);
  const walk = (i, set, extra) => {
    if (i === lines.length) { const c = cost(set) + extra; if (!best || c < best.c) best = { c, set }; return; }
    lines[i][3].forEach((pl, k) => walk(i + 1, [...set, boxOf(lines[i], pl)], extra + k));
  };
  walk(0, [], 0);
  return best.set.map((bx, i) => `<text x="${Math.round(bx.x * 10) / 10}" y="${Math.round(bx.base * 10) / 10}" class="bk-lb" fill="${lines[i][1]}">${lines[i][0]}</text>`).join('');
}
function chart(svg) {
  const W = svg.clientWidth, H = svg.clientHeight;
  if (!W || !H) return;
  const r = rec(), done = r.st !== 'play', misses = r.g.filter(g => g !== answer(P)).length;
  const pr = priceOf(P), vc = VC(P), fc = FC(P), mx = P.max, a = answer(P);
  const yMax = 4 * niceStep(Math.max(pr * mx, fc + vc * mx) * 1.02 / 4);
  const X = q => M.l + q / mx * (W - M.l - M.r), Y = v => H - M.b - v / yMax * (H - M.t - M.b), q1 = n => Math.round(n * 10) / 10;
  const showTR = done || misses >= 1, showTC = done || misses >= 2;
  let o = '';
  /* a short chart on a small phone names every other line of the scale, or just the ends */
  const gap = (H - M.t - M.b) / 4, every = gap >= 13 ? 1 : gap >= 6.5 ? 2 : 4;
  for (let k = 0; k <= 4; k++) {
    const v = yMax * k / 4, y = q1(Y(v));
    o += `<line x1="${M.l}" x2="${W - M.r}" y1="${y}" y2="${y}" stroke="${k ? 'var(--rule)' : 'var(--ink)'}" stroke-width="${k ? 1 : 2}"/>`;
    if (k % every === 0) o += `<text x="${M.l - 8}" y="${y + 4.5}" text-anchor="end" class="bk-ax">${axis(v, yMax)}</text>`;
  }
  for (let k = 0; k <= 4; k++) { const q = mx * k / 4, x = q1(X(q)); o += `<line x1="${x}" x2="${x}" y1="${H - M.b}" y2="${H - M.b + 5}" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${H - 9}" text-anchor="middle" class="bk-ax">${num(q)}</text>`; }
  o += `<line x1="${M.l}" x2="${M.l}" y1="${M.t - 4}" y2="${H - M.b}" stroke="var(--ink)" stroke-width="2"/>`;
  if (done) {
    /* profit and loss areas between the lines */
    const pts = (f, q0, q1_) => `${q1(X(q0))},${q1(Y(f(q0)))} ${q1(X(q1_))},${q1(Y(f(q1_)))}`;
    const TR = q => pr * q, TC = q => fc + vc * q, be = fc / (pr - vc);
    o += `<polygon points="${pts(TC, 0, be)} ${q1(X(be))},${q1(Y(TR(be)))} ${q1(X(0))},${q1(Y(0))}" fill="var(--red)" opacity=".14"/>`;
    o += `<polygon points="${q1(X(be))},${q1(Y(TR(be)))} ${q1(X(mx))},${q1(Y(TR(mx)))} ${q1(X(mx))},${q1(Y(TC(mx)))}" fill="var(--y)" opacity=".7"/>`;
  }
  /* the lines, with their names left till last so nothing is drawn over them */
  const named = [], marks = [], at = f => x => Y(f((x - X(0)) / (X(mx) - X(0)) * mx));
  const line = (y0, y1, look) => `<line x1="${q1(X(0))}" x2="${q1(X(mx))}" y1="${q1(y0)}" y2="${q1(y1)}" ${look}/>`;
  if (showTC) o += line(Y(fc), Y(fc), 'stroke="var(--mute)" stroke-width="2.5" stroke-dasharray="6 5"') + line(Y(fc), Y(fc + vc * mx), 'stroke="var(--red)" stroke-width="3.5"');
  if (showTR) { o += line(Y(0), Y(pr * mx), 'stroke="var(--blue)" stroke-width="3.5"'); named.push(['Revenue', 'var(--blue)', at(q => pr * q), [['r', -8], ['r', 18]]]); }
  if (showTC) named.push(['Total costs', 'var(--red)', at(q => fc + vc * q), [['r', 18], ['r', -8]]], ['Fixed costs', 'var(--mute)', at(() => fc), [['r', -7], ['r', 16], ['l', 16], ['l', -7]]]);
  /* earlier wrong tries */
  r.g.forEach(g => { if (g === a && done) return; const x = q1(X(g)); marks.push({ x: x - 6, w: 12, t: M.t - 9, b: M.t + 4 }); o += `<g class="bk-miss"><line x1="${x}" x2="${x}" y1="${M.t}" y2="${H - M.b}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 4"/><text x="${x}" y="${M.t + 2}" text-anchor="middle" class="bk-x">✕</text></g>`; });
  if (done) {
    const x = q1(X(a)), be = fc / (pr - vc), yb = q1(Y(pr * be));
    if (P.q.profit) {
      const yr = q1(Y(pr * a)), yc = q1(Y(fc + vc * a));
      o += `<line x1="${x}" x2="${x}" y1="${yr}" y2="${yc}" stroke="#111" stroke-width="3"/><circle cx="${q1(X(be))}" cy="${yb}" r="6" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/>`;
    }
    marks.push({ x: X(be) - 9, w: 18, t: yb - 9, b: yb + 9 });
    o += `<line x1="${x}" x2="${x}" y1="${M.t}" y2="${H - M.b}" stroke="var(--ink)" stroke-width="2.5"/>`;
    if (!P.q.profit) o += `<circle cx="${x}" cy="${yb}" r="8" fill="var(--y)" stroke="#111" stroke-width="3"/>`;
  } else {
    const v = r.v || 0, x = q1(X(v));
    o += `<line x1="${x}" x2="${x}" y1="${M.t}" y2="${H - M.b}" stroke="var(--blue)" stroke-width="3" stroke-dasharray="7 5"/>`;
  }
  svg.innerHTML = o + (named.length ? nameLines(named, marks, X(0), X(mx), H - M.b) : '');
}
function readout(v) {
  return `<b>${num(v)}</b> <span>${u(v)} a ${P.per}</span>`;
}
function hint(r) {
  const n = r.g.length, last = r.g[n - 1], a = answer(P), b = band(last), dir = last > a ? 'high' : 'low';
  const how = { close: `Close, but a little too ${dir}.`, off: `Too ${dir}.`, far: `Way too ${dir}.` }[b];
  return `<b>${how}</b>`;
}
function workings() {
  const pr = priceOf(P), vc = VC(P), fc = FC(P), c = contrib(P), a = answer(P), q = P.q, up = v => Math.ceil(v - 1e-9);
  const lines = [];
  /* a cost's parts, then any change to it, like £31.65 − £4.25 */
  const sum = (v, extra) => (Array.isArray(v) ? v.map(x => money(x[1])) : [money(v)]).join(' + ') + (extra ? ` ${extra < 0 ? U.MINUS : '+'} ${money(Math.abs(extra))}` : '');
  if (Array.isArray(P.vc) || q.vcAdd) lines.push(`Variable cost: ${sum(P.vc, q.vcAdd)} = <b>${money(vc)}</b> a ${P.unit[0]}`);
  if (Array.isArray(P.fc) || q.fcAdd) lines.push(`Fixed costs: ${sum(P.fc, q.fcAdd)} = <b>${money(fc)}</b> a ${P.per}`);
  lines.push(`Contribution: ${money(pr)} − ${money(vc)} = <b>${money(c)}</b> a ${P.unit[0]}`);
  if (q.profit) lines.push(`Output for the target: (${money(fc)} + ${money(q.profit)}) ÷ ${money(c)} = <b>${num(a)} ${P.unit[1]}</b>`);
  else lines.push(`Break-even: ${money(fc)} ÷ ${money(c)} = <b>${num(a)} ${P.unit[1]}</b>`);
  /* the same question on the old figures. Half a sale doesn't count, so it rounds up. */
  if (q.price != null || q.fcAdd || q.vcAdd) {
    const was = up((total(P.fc) + (q.profit || 0)) / r2(P.price - total(P.vc))), d = a - was;
    lines.push(`Before the change ${q.profit ? 'the same profit took' : 'it broke even at'} ${num(was)} ${u(was)}, so now it ${d > 0 ? `has to sell ${num(d)} more` : `needs ${num(-d)} fewer`}.`);
  }
  if (q.profit) { const be = up(fc / c); lines.push(`It breaks even at ${num(be)} ${u(be)}, and each ${P.unit[0]} after that adds ${money(c)} of profit.`); }
  if (P.sells && !q.profit) lines.push(`It sells about ${num(P.sells)} a ${P.per}, so its margin of safety is ${num(P.sells - a)} ${P.unit[1]}: how far sales could fall before it makes a loss.`);
  return `<ol class="bk-work">${lines.map(l => `<li>${l}</li>`).join('')}</ol><p class="bk-tip">${esc(P.lesson)}</p>`;
}
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st !== 'play', a = answer(P), left = TRIES - r.g.length, v = done ? a : (r.v || 0);
  const ms = r.g.map(g => sq(g, P));
  const bar = done
    ? XG.result(G, DAY, { stamp: r.st === 'won' ? (r.g.length === 1 ? 'First try!' : `Got it in ${r.g.length}`) : 'Not this time', bad: r.st !== 'won', fresh: o.fresh, marks: ms, marksLabel: `${r.st === 'won' ? 'Solved' : 'Not solved'} in ${r.g.length} ${r.g.length === 1 ? 'try' : 'tries'}` })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML([...ms, ...Array(left).fill('e')])}<small>${left} ${left === 1 ? 'try' : 'tries'} left</small></span><button type="button" class="btn" data-act="bkcheck" id="bkcheck"${v ? '' : ' disabled'}>Check ${ic('check', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-brk${done ? ' done' : ''}">
    ${costCard()}
    <p class="bk-q${P.q.ask ? ' long' : ''}">${question()}</p>
    <div class="bk-fig"><svg class="bk-svg" aria-hidden="true"></svg></div>
    ${done ? '' : `<input type="range" class="bk-range" id="bkrange" min="0" max="${P.max}" step="${P.step}" value="${v}" aria-label="Your answer, in ${P.unit[1]} a ${P.per}" aria-valuetext="${num(v)} ${u(v)}" style="--p:${v / P.max * 100}%">`}
    ${done ? `<p class="bk-ans"><span><b>${num(a)} ${P.unit[1]}</b> a ${P.per}.</span> ${r.st === 'won' ? 'Spot on.' : ''} <button type="button" class="linkish" data-act="bkwork" aria-haspopup="dialog">See the working</button></p>`
    : `<div class="bk-read"><button type="button" class="sq" data-act="bkstep" data-d="-1" aria-label="${P.step} fewer">${ic('minus', 20)}</button><div class="bk-num" id="bkread" aria-hidden="true">${readout(v)}</div><button type="button" class="sq" data-act="bkstep" data-d="1" aria-label="${P.step} more">${ic('plus', 20)}</button></div>`}
    ${!done && r.g.length ? `<p class="bk-fb" id="bkfb">${hint(r)}</p>` : ''}
    ${done && Store.set.review ? XG.reviewWrap('The working', workings()) : ''}
    <div class="xg-bar">${bar}</div>
  </div>`;
  /* the chart takes whatever height is left, so the game fits one screen; the detailed review scrolls */
  document.body.classList.toggle('fit', !(done && Store.set.review));
  const svg = app.querySelector('.bk-svg');
  chart(svg);
  if (ro) ro.disconnect();
  ro = new ResizeObserver(() => chart(svg)); ro.observe(svg);
}
function setV(v, quiet) {
  const r = rec();
  if (r.st !== 'play') return;
  r.v = Math.max(0, Math.min(P.max, Math.round(v / P.step) * P.step));
  Store.put(DAY, 'brk', Object.assign(r, { a: r.a ?? !Shell.live(DAY) }));
  const i = document.getElementById('bkrange');
  if (i) { if (+i.value !== r.v) i.value = r.v; i.style.setProperty('--p', r.v / P.max * 100 + '%'); i.setAttribute('aria-valuetext', `${num(r.v)} ${u(r.v)}`); }
  document.getElementById('bkread').innerHTML = readout(r.v);
  document.getElementById('bkcheck').disabled = !r.v;
  chart(app.querySelector('.bk-svg'));
  if (!quiet) Shell.say(`${num(r.v)} ${u(r.v)}`);
}
function check() {
  const r = rec();
  if (r.st !== 'play' || !r.v) return;
  if (r.g.includes(r.v)) { Shell.toast(`You’ve already tried ${num(r.v)}. Move the marker first.`); U.shake(document.getElementById('bkread')); return; }
  r.g = [...r.g, r.v];
  const b = band(r.v);
  if (b === 'win') r.st = 'won'; else if (r.g.length >= TRIES) r.st = 'lost';
  XG.save('brk', DAY, r);
  render({ fresh: r.st !== 'play' });
  if (r.st === 'won') Shell.say(`Right: ${num(answer(P))} ${P.unit[1]}.`);
  else if (r.st === 'lost') { Shell.toast(`Not this time. The answer was <b>${num(answer(P))} ${P.unit[1]}</b>.`); }
  else { const fb = document.getElementById('bkfb'); if (fb) Shell.say(fb.textContent); U.shake(document.getElementById('bkread')); }
  const nb = app.querySelector(r.st === 'play' ? '#bkrange' : '[data-act=next]'); if (nb) nb.focus({ preventScroll: true });
}
const shareLines = r => [`${XG.sqText(r.g.map(g => sq(g, P)))} ${r.st === 'won' ? r.g.length : 'X'}/${TRIES}`, kindOf(P)];
function act(a, t) {
  if (a === 'bkstep') setV((rec().v || 0) + (+t.dataset.d) * P.step);
  else if (a === 'bkcheck') check();
  else if (a === 'bkwork') Shell.sheet(`<div class="xg-sheet"><h2 id="sheet-t">The working</h2>${workings()}<button class="btn" type="button" data-act="close" data-first>Got it</button></div>`, { from: t, name: 'bkwork' });
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Breakpoint result');
  else if (a === 'xhelp') XG.help(G, t);
}
function key(e) {
  if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'bkrange') { e.preventDefault(); check(); }
}
const onInput = e => { if (e.target.id === 'bkrange') setV(+e.target.value, true); };
function mount(el, i) {
  app = el; DAY = i; P = pz(i);
  XG.head(G, i);
  render();
  app.addEventListener('input', onInput);
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  CALC.mount(52);
  if (!Store.seen('brk')) XG.help(G, null, true);
}
function unmount() { CALC.unmount(); if (ro) ro.disconnect(); ro = null; if (app) app.removeEventListener('input', onInput); document.body.classList.remove('fit'); app = null; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'brk'), p = pz(i);
  if (r && r.st !== 'play') {
    const won = r.st === 'won';
    return { state: 'done', done: true, good: won, line: won ? `Solved in ${r.g.length}` : 'Not this time', say: won ? `solved in ${r.g.length}` : 'not solved', share: `Breakpoint ${XG.sqText(r.g.map(g => sq(g, p)))} ${won ? r.g.length : 'X'}/${TRIES}${r.a ? ' (practice)' : ''}` };
  }
  if (r && r.g && r.g.length) { const left = TRIES - r.g.length; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'try' : 'tries'} left`, say: `${left} tries left` }; }
  const what = kindOf(p);
  return { state: 'new', done: false, line: what, say: `${what.toLowerCase()}, not played` };
}
return { id: 'brk', name: 'Breakpoint', icon: U.ic('cross', 22), mount, unmount, act, key, onSetting, status, _data: BRK, _puzzle: pz, _answer: answer, _card: p => withP(p, costCard), _ask: p => withP(p, question) };
})();
