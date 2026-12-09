/* Turnaround: Breakpoint. A cost card and a blank break-even chart: slide the marker to the answer.
   Three tries; each miss says how far off you were and draws in another line of the chart. */
const BreakGame = (() => {
const { esc, ic } = U;
const G = {
  id: 'brk', name: 'Breakpoint', go: 'See the cost card',
  intro: 'Every firm has a break-even point: the output where its revenue just covers its costs. Find it.',
  rules: [
    ['cross', 'Read the cost card, then slide the marker to your answer on the chart.'],
    ['target', 'You get <b>three tries</b>. Each miss says if you were too high or too low, and how close.'],
    ['bars', 'Each miss also draws in another line of the chart: first the revenue, then the total cost.'],
    ['flame', 'Later in the week: profit targets and price changes.']
  ]
};
let app = null, DAY = 0, P = BRK[0], ro = null;
const pz = i => BRK[((i % BRK.length) + BRK.length) % BRK.length];
const total = v => (Array.isArray(v) ? Math.round(v.reduce((a, x) => a + x[1], 0) * 100) / 100 : v);
const VC = p => total(p.vc), FC = p => total(p.fc);
const priceOf = p => (p.q.type === 'price' ? p.q.price : p.price);
const contrib = p => Math.round((priceOf(p) - VC(p)) * 100) / 100;
const answer = p => Math.round((FC(p) + (p.q.type === 'target' ? p.q.profit : 0)) / contrib(p));
const TRIES = 3;
const rec = () => Store.peek(DAY, 'brk') || { g: [], st: 'play', v: 0 };
const money = XG.money, num = XG.num;
const u = n => (n === 1 ? P.unit[0] : P.unit[1]);
/* how far off a guess is: 'win', 'close' (within 10%), 'off' (within 25%) or 'far' */
function band(g, p = P) { const a = answer(p), d = Math.abs(g - a) / a; return g === a ? 'win' : d <= 0.1 ? 'close' : d <= 0.25 ? 'off' : 'far'; }
const sq = (g, p) => ({ win: 'y', close: 'o' }[band(g, p)] || 'w');
function question() {
  if (P.q.type === 'target') return `How many ${P.unit[1]} a ${P.per} for <b>${money(P.q.profit)} profit</b>?`;
  if (P.q.type === 'price') return `If it cuts the price to <b>${money(P.q.price)}</b>, where will it break even?`;
  return `How many ${P.unit[1]} a ${P.per} to <b>break even</b>?`;
}
function costCard() {
  const parts = (v, label, note) => (Array.isArray(v)
    ? `<li class="bk-sum"><span>${label}</span><b>add them up</b></li>${v.map(([n, x]) => `<li class="bk-part"><span>${esc(n)}</span><b>${money(x)}</b></li>`).join('')}`
    : `<li><span>${label}${note ? `<small>${esc(note)}</small>` : ''}</span><b>${money(v)}</b></li>`);
  const priceRow = P.q.type === 'price'
    ? `<li><span>Price now</span><b>${money(P.price)}</b></li><li class="bk-new"><span>Planned price</span><b>${money(P.q.price)}</b></li>`
    : `<li><span>Price per ${P.unit[0]}</span><b>${money(P.price)}</b></li>`;
  return `<section class="bk-card" aria-label="Cost card">
    <div class="bk-top"><div><h1 tabindex="-1">${esc(P.firm)}</h1><p>${esc(P.what)}</p></div><span class="xlvl" role="img" aria-label="Level ${P.lvl} of 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= P.lvl ? 'f' : ''}"></i>`).join('')}</span></div>
    <ul class="bk-rows">${priceRow}${parts(P.vc, `Variable cost per ${P.unit[0]}`, P.vcNote)}${parts(P.fc, `Fixed costs per ${P.per}`, P.fcNote)}</ul>
  </section>`;
}
/* ---------- the chart ---------- */
const M = { l: 54, r: 18, t: 16, b: 30 };
/* a tick step of 1, 2, 2.5 or 5 times a power of ten, so the four gridlines read well */
const niceStep = v => { const p = 10 ** Math.floor(Math.log10(v)), f = v / p; return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10].find(x => x >= f - 1e-9) * p; };
function chart(svg) {
  const W = svg.clientWidth, H = svg.clientHeight;
  if (!W || !H) return;
  const r = rec(), done = r.st !== 'play', misses = r.g.filter(g => g !== answer(P)).length;
  const pr = priceOf(P), vc = VC(P), fc = FC(P), mx = P.max, a = answer(P);
  const yMax = 4 * niceStep(Math.max(pr * mx, fc + vc * mx) * 1.02 / 4);
  const X = q => M.l + q / mx * (W - M.l - M.r), Y = v => H - M.b - v / yMax * (H - M.t - M.b), q1 = n => Math.round(n * 10) / 10;
  const showTR = done || misses >= 1, showTC = done || misses >= 2;
  let o = '';
  for (let k = 0; k <= 4; k++) {
    const v = yMax * k / 4, y = q1(Y(v));
    o += `<line x1="${M.l}" x2="${W - M.r}" y1="${y}" y2="${y}" stroke="${k ? 'var(--rule)' : 'var(--ink)'}" stroke-width="${k ? 1 : 2}"/><text x="${M.l - 8}" y="${y + 4.5}" text-anchor="end" class="bk-ax">${U.kgbp(v)}</text>`;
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
  if (showTC || done) o += `<line x1="${q1(X(0))}" x2="${q1(X(mx))}" y1="${q1(Y(fc))}" y2="${q1(Y(fc))}" stroke="var(--mute)" stroke-width="2.5" stroke-dasharray="6 5"/><text x="${q1(X(mx)) - 2}" y="${q1(Y(fc)) - 7}" text-anchor="end" class="bk-lb" fill="var(--mute)">Fixed costs</text>`;
  if (showTC) o += `<line x1="${q1(X(0))}" x2="${q1(X(mx))}" y1="${q1(Y(fc))}" y2="${q1(Y(fc + vc * mx))}" stroke="var(--red)" stroke-width="3.5"/><text x="${q1(X(mx)) - 2}" y="${q1(Y(fc + vc * mx)) + (pr * mx > fc + vc * mx ? 18 : -8)}" text-anchor="end" class="bk-lb" fill="var(--red)">Total costs</text>`;
  if (showTR) o += `<line x1="${q1(X(0))}" x2="${q1(X(mx))}" y1="${q1(Y(0))}" y2="${q1(Y(pr * mx))}" stroke="var(--blue)" stroke-width="3.5"/><text x="${q1(X(mx)) - 2}" y="${q1(Y(pr * mx)) + (pr * mx > fc + vc * mx ? -8 : 18)}" text-anchor="end" class="bk-lb" fill="var(--blue)">Revenue</text>`;
  /* earlier wrong tries */
  r.g.forEach((g, k) => { if (g === a && done) return; const x = q1(X(g)); o += `<g class="bk-miss"><line x1="${x}" x2="${x}" y1="${M.t}" y2="${H - M.b}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 4"/><text x="${x}" y="${M.t + 2}" text-anchor="middle" class="bk-x">✕</text></g>`; });
  if (done) {
    const x = q1(X(a)), be = fc / (pr - vc), yb = q1(Y(pr * be));
    if (P.q.type === 'target') {
      const yr = q1(Y(pr * a)), yc = q1(Y(fc + vc * a));
      o += `<line x1="${x}" x2="${x}" y1="${yr}" y2="${yc}" stroke="#111" stroke-width="3"/><circle cx="${q1(X(be))}" cy="${yb}" r="6" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/>`;
    }
    o += `<line x1="${x}" x2="${x}" y1="${M.t}" y2="${H - M.b}" stroke="var(--ink)" stroke-width="2.5"/>`;
    if (P.q.type !== 'target') o += `<circle cx="${x}" cy="${yb}" r="8" fill="var(--y)" stroke="#111" stroke-width="3"/>`;
  } else {
    const v = r.v || 0, x = q1(X(v));
    o += `<line x1="${x}" x2="${x}" y1="${M.t}" y2="${H - M.b}" stroke="var(--blue)" stroke-width="3" stroke-dasharray="7 5"/>`;
  }
  svg.innerHTML = o;
}
function readout(v) {
  return `<b>${num(v)}</b> <span>${u(v)} a ${P.per}</span>`;
}
function hint(r) {
  const n = r.g.length, last = r.g[n - 1], a = answer(P), b = band(last), dir = last > a ? 'high' : 'low';
  const how = { close: `Close, but a little too ${dir}.`, off: `Too ${dir}.`, far: `Way too ${dir}.` }[b];
  const parts = Array.isArray(P.vc) || Array.isArray(P.fc);
  const tip = n === 1
    ? (parts ? 'Add up the variable costs and the fixed costs first. Then work out the contribution: price minus variable cost.' : `Start with the contribution: what each ${P.unit[0]} adds after its variable cost.`) + ' The revenue line is now on the chart.'
    : `Each ${P.unit[0]} contributes ${money(contrib(P))}. ${P.q.type === 'target' ? 'Divide fixed costs plus the target profit by it.' : 'Divide the fixed costs by it.'} The total cost line is in too.`;
  return `<b>${how}</b> ${tip}`;
}
function workings() {
  const pr = priceOf(P), vc = VC(P), fc = FC(P), c = contrib(P), a = answer(P);
  const lines = [];
  if (Array.isArray(P.vc)) lines.push(`Variable cost: ${P.vc.map(x => money(x[1])).join(' + ')} = <b>${money(vc)}</b> a ${P.unit[0]}`);
  if (Array.isArray(P.fc)) lines.push(`Fixed costs: ${P.fc.map(x => money(x[1])).join(' + ')} = <b>${money(fc)}</b> a ${P.per}`);
  lines.push(`Contribution: ${money(pr)} − ${money(vc)} = <b>${money(c)}</b> a ${P.unit[0]}`);
  if (P.q.type === 'target') lines.push(`Output for the target: (${money(fc)} + ${money(P.q.profit)}) ÷ ${money(c)} = <b>${num(a)} ${P.unit[1]}</b>`);
  else lines.push(`Break-even: ${money(fc)} ÷ ${money(c)} = <b>${num(a)} ${P.unit[1]}</b>`);
  if (P.q.type === 'price') lines.push(`At the old price it broke even at ${num(Math.round(fc / (P.price - vc)))}. A lower price means a smaller contribution, so it needs to sell more.`);
  if (P.q.type === 'target') lines.push(`It breaks even at ${num(Math.round(fc / c))} ${P.unit[1]}; every ${P.unit[0]} after that adds ${money(c)} of profit.`);
  if (P.sells) lines.push(`It sells about ${num(P.sells)} a ${P.per}, so its margin of safety is ${num(P.sells - a)} ${P.unit[1]}: how far sales could fall before it makes a loss.`);
  return `<ol class="bk-work">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
}
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st !== 'play', a = answer(P), left = TRIES - r.g.length, v = done ? a : (r.v || 0);
  const ms = r.g.map(g => sq(g, P));
  const bar = done
    ? XG.result(G, DAY, { stamp: r.st === 'won' ? (r.g.length === 1 ? 'First try!' : `Got it in ${r.g.length}`) : 'Not this time', bad: r.st !== 'won', fresh: o.fresh, marks: ms, marksLabel: `${r.st === 'won' ? 'Solved' : 'Not solved'} in ${r.g.length} ${r.g.length === 1 ? 'try' : 'tries'}`, reviewDesc: 'The working, step by step, and what the chart shows.' })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML([...ms, ...Array(left).fill('e')])}<small>${left} ${left === 1 ? 'try' : 'tries'} left</small></span><button type="button" class="btn" data-act="bkcheck" id="bkcheck"${v ? '' : ' disabled'}>Check ${ic('check', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-brk${done ? ' done' : ''}">
    ${costCard()}
    <p class="bk-q">${question()}</p>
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
const shareLines = r => [`${XG.sqText(r.g.map(g => sq(g, P)))} ${r.st === 'won' ? r.g.length : 'X'}/${TRIES}`, P.q.type === 'target' ? 'Profit target' : P.q.type === 'price' ? 'Price change' : 'Break-even'];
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
  if (!Store.seen('brk')) XG.help(G, null, true);
}
function unmount() { if (ro) ro.disconnect(); ro = null; if (app) app.removeEventListener('input', onInput); document.body.classList.remove('fit'); app = null; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'brk'), p = pz(i);
  if (r && r.st !== 'play') {
    const won = r.st === 'won';
    return { state: 'done', done: true, good: won, line: won ? `Solved in ${r.g.length}` : 'Not this time', say: won ? `solved in ${r.g.length}` : 'not solved', share: `Breakpoint ${XG.sqText(r.g.map(g => sq(g, p)))} ${won ? r.g.length : 'X'}/${TRIES}${r.a ? ' (practice)' : ''}` };
  }
  if (r && r.g && r.g.length) { const left = TRIES - r.g.length; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'try' : 'tries'} left`, say: `${left} tries left` }; }
  const what = p.q.type === 'target' ? 'Profit target' : p.q.type === 'price' ? 'Price change' : 'Break-even';
  return { state: 'new', done: false, line: what, say: `${what.toLowerCase()}, not played` };
}
return { id: 'brk', name: 'Breakpoint', icon: U.ic('cross', 22), mount, unmount, act, key, onSetting, status, _data: BRK, _answer: answer };
})();
