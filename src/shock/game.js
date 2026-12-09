/* Turnaround: Shockwave. A made-up headline and five made-up firms: mark each helped, hurt or barely touched.
   One go, then every answer is explained. */
const ShockGame = (() => {
const { esc, ic } = U;
const G = {
  id: 'shock', name: 'Shockwave', go: 'Read the headline',
  intro: 'News changes business. Read today’s made-up headline, then decide how it lands on five made-up firms.',
  rules: [
    ['bolt', 'Mark each firm <b>helped</b>, <b>hurt</b> or <b>no real effect</b>.'],
    ['check', 'When all five are marked, check them. You get <b>one go</b>.'],
    ['help', 'Every answer comes with the reason, so you learn the pattern.'],
    ['flame', 'A new headline every day: gentle on Monday, hardest on Saturday.']
  ]
};
const OPTS = [['up', 'Helped', 'up'], ['down', 'Hurt', 'down'], ['none', 'No real effect', 'dash']];
const NAME = { up: 'helped', down: 'hurt', none: 'no real effect' };
let app = null, DAY = 0, P = SHOCK[0];
const pz = i => SHOCK[((i % SHOCK.length) + SHOCK.length) % SHOCK.length];
const rec = () => Store.peek(DAY, 'shock') || { m: [null, null, null, null, null], st: 'play' };
const score = r => r.m.filter((v, k) => v === P.firms[k][2]).length;
const marks = r => r.m.map((v, k) => (v === P.firms[k][2] ? 'y' : 'w'));
const lvl = n => `<span class="xlvl" role="img" aria-label="Level ${n} of 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= n ? 'f' : ''}"></i>`).join('')}</span>`;

function stampOf(n) { return n === 5 ? 'All five!' : `${n} of 5`; }
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st === 'done', n = done ? score(r) : 0, set = r.m.filter(Boolean).length;
  const rows = P.firms.map(([name, prof, ans, why], k) => {
    const mine = r.m[k], ok = done && mine === ans;
    const seg = OPTS.map(([v, label, icon]) => {
      const on = mine === v, right = done && v === ans;
      return `<button type="button" class="sw-o${on ? ' on' : ''}${right ? ' right' : ''}" data-act="swmark" data-f="${k}" data-v="${v}" aria-pressed="${on}" aria-label="${label}"${done ? ' disabled' : ''}>${ic(icon, 20)}</button>`;
    }).join('');
    const txt = `<b>${esc(name)}</b><span>${esc(prof)}</span>`;
    return `<li class="sw-f${done ? (ok ? ' ok' : ' bad') : ''}${mine ? ' set' : ''}">
      ${done ? `<button type="button" class="sw-t" data-act="swwhy" data-f="${k}" aria-label="${esc(name)}: you said ${NAME[mine] || 'nothing'}, the answer is ${NAME[ans]}. Show why.">${txt}</button>` : `<div class="sw-t">${txt}</div>`}
      <div class="sw-seg" role="group" aria-label="${esc(name)}">${seg}</div>
      ${done && Store.set.review ? `<p class="sw-why">${ok ? '' : `<b>${NAME[ans][0].toUpperCase() + NAME[ans].slice(1)}.</b> `}${esc(why)}</p>` : ''}
    </li>`;
  }).join('');
  const bar = done
    ? XG.result(G, DAY, { stamp: stampOf(n), bad: n <= 2, fresh: o.fresh, marks: marks(r), marksLabel: `${n} of 5 right`, reviewDesc: 'Every firm’s reason, plus the lesson behind today’s headline.' })
    : `<div class="xg-play"><span class="xg-count" id="swcount">${set} of 5 marked</span><button type="button" class="btn" data-act="swcheck" id="swcheck"${set < 5 ? ' disabled' : ''}>Check ${ic('check', 20)}</button></div>`;
  app.innerHTML = `<div class="xg xg-shock${done ? ' done' : ''}">
    <article class="sw-news">
      <p class="sw-k"><span class="sw-flag">${XG.practice('shock', DAY) ? 'Practice' : 'Breaking'}</span><span>${esc(P.topic)}</span>${lvl(P.lvl)}</p>
      <h1 class="sw-h" tabindex="-1">${esc(P.h)}</h1>
      <p class="sw-dek">${esc(P.dek)}</p>
    </article>
    ${done ? '<p class="sw-tap">Tap a firm to see why.</p>' : `<div class="sw-legend" aria-hidden="true"><span>${ic('up', 16)}Helped</span><span>${ic('down', 16)}Hurt</span><span>${ic('dash', 16)}No real effect</span></div>`}
    <ul class="sw-list" aria-label="Five firms">${rows}</ul>
    ${done && Store.set.review ? XG.reviewWrap('The lesson', `<p>${esc(P.lesson)}</p>`) : ''}
    <div class="xg-bar">${bar}</div>
  </div>`;
}
function mark(k, v) {
  const r = rec();
  if (r.st === 'done') return;
  r.m = r.m.slice(); r.m[k] = r.m[k] === v ? null : v;
  XG.save('shock', DAY, r);
  /* light touch: update the row and the bar without redrawing the page */
  const li = app.querySelectorAll('.sw-f')[k];
  li.classList.toggle('set', !!r.m[k]);
  li.querySelectorAll('.sw-o').forEach(b => { const on = b.dataset.v === r.m[k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const set = r.m.filter(Boolean).length;
  document.getElementById('swcount').textContent = `${set} of 5 marked`;
  document.getElementById('swcheck').disabled = set < 5;
  if (set === 5 && r.m[k]) Shell.say('All five marked. Check when you’re ready.');
}
function check() {
  const r = rec();
  if (r.st === 'done' || r.m.some(v => !v)) return;
  r.st = 'done';
  XG.save('shock', DAY, r);
  render({ fresh: true });
  const n = score(r);
  Shell.say(`${n} of 5 right. ${P.firms.map(([name, , ans], k) => `${name}: ${r.m[k] === ans ? 'right' : 'it was ' + NAME[ans]}`).join('. ')}.`);
  const b = app.querySelector('[data-act=next]'); if (b) b.focus({ preventScroll: true });
}
function why(k, from) {
  const r = rec(), [name, prof, ans, w] = P.firms[k], mine = r.m[k], ok = mine === ans;
  Shell.sheet(`<div class="xg-sheet"><h2 id="sheet-t">${esc(name)}</h2>
  <p class="small" style="margin-top:-6px">${esc(prof)}</p>
  <p class="sw-ans ${ok ? 'ok' : 'bad'}">${ok ? `${ic('check', 18)}You said ${NAME[mine]}. Right.` : `${ic('x', 18)}You said ${NAME[mine]}. It’s <b>${NAME[ans]}</b>.`}</p>
  <p>${esc(w)}</p>
  <button class="btn" type="button" data-act="close" data-first>Got it</button></div>`, { from, name: 'swwhy' });
}
const shareLines = r => [`${XG.sqText(marks(r))} ${score(r)}/5`, P.topic];
function act(a, t) {
  if (a === 'swmark') mark(+t.dataset.f, t.dataset.v);
  else if (a === 'swcheck') check();
  else if (a === 'swwhy') why(+t.dataset.f, t);
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Shockwave result');
  else if (a === 'xhelp') XG.help(G, t);
}
function mount(el, i) {
  app = el; DAY = i; P = pz(i);
  XG.head(G, i);
  render();
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (!Store.seen('shock')) XG.help(G, null, true);
}
function unmount() { app = null; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'shock'), p = pz(i);
  if (r && r.st === 'done') {
    const keep = P; P = p; const n = score(r), m = marks(r); P = keep;
    return { state: 'done', done: true, good: n >= 3, line: `${n} of 5 right`, say: `${n} of 5 right`, share: `Shockwave ${XG.sqText(m)} ${n}/5${r.a ? ' (practice)' : ''}` };
  }
  const set = r ? r.m.filter(Boolean).length : 0;
  if (set) return { state: 'play', done: false, line: `${set} of 5 marked`, say: `${set} of 5 marked` };
  return { state: 'new', done: false, line: p.topic, say: `today’s headline is about ${p.topic.toLowerCase()}, not played` };
}
return { id: 'shock', name: 'Shockwave', icon: U.ic('bolt', 22), mount, unmount, act, onSetting, status, _data: SHOCK };
})();
