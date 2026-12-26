/* Turnaround: Shortcut. A project as a network of tasks: tap the critical path, the longest
   chain from start to finish. Three tries; the critical tasks you picked lock in. At the end every task shows its
   spare time (float) and the shortest finish time. */
const PathGame = (() => {
const { esc, ic } = U;
const TRIES = 3;
const G = {
  id: 'path', name: 'Shortcut', go: 'See the project', noun: 'project',
  intro: '',
  rules: [
    ['path', 'Tap the <b>critical path</b>: the longest chain of tasks.'],
    ['check', '<b>Three tries.</b> Right tasks lock in.']
  ],
  out: r => (r.st === 'play' ? null : { win: r.st === 'won', b: r.st === 'won' ? r.t.length - 1 : TRIES }),
  bars: [['1'], ['2'], ['3'], ['✕', 'Not solved']],
  barsTitle: 'Tries to solve',
  streakRule: 'Your streak counts days in a row solved.'
};
let app = null, DAY = 0, P = PATH[0], ro = null, C = null;
const nth = Store.deck('path', PATH.length, i => EXCL.turn('path', i, PATH.length)), pz = i => PATH[nth(i)];
const rec = () => Store.peek(DAY, 'path') || { sel: [], t: [], lock: [], st: 'play' };
/* the critical path method: earliest and latest starts, float, and every start-to-finish chain with how long it takes
   (days, in the project's own unit) */
function cpm(p) {
  const T = {}, order = p.tasks.map(t => t[0]);
  p.tasks.forEach(([id, name, d, after, col, row]) => { T[id] = { id, name, d, after, col, row }; });
  for (const id of order) { const t = T[id]; t.es = Math.max(0, ...t.after.map(a => T[a].es + T[a].d)); t.ef = t.es + t.d; }
  const end = Math.max(...order.map(id => T[id].ef));
  for (const id of [...order].reverse()) { const t = T[id], nx = order.filter(x => T[x].after.includes(id)); t.lf = nx.length ? Math.min(...nx.map(x => T[x].lf - T[x].d)) : end; t.fl = t.lf - t.d - t.es; t.next = nx; }
  const paths = [];
  const walk = (id, acc) => (T[id].next.length ? T[id].next.forEach(n => walk(n, [...acc, id])) : paths.push([...acc, id]));
  order.filter(id => !T[id].after.length).forEach(s => walk(s, []));
  return { T, order, end, crit: order.filter(id => T[id].fl === 0), paths: paths.map(ids => ({ ids, days: ids.reduce((a, id) => a + T[id].d, 0) })) };
}
/* is a set of tasks one complete chain from a first task to a last one? */
function chain(ids) {
  if (!ids.length) return false;
  const s = [...ids].sort((a, b) => C.T[a].es - C.T[b].es || C.order.indexOf(a) - C.order.indexOf(b));
  if (C.T[s[0]].after.length || C.T[s[s.length - 1]].next.length) return false;
  for (let k = 1; k < s.length; k++) if (!C.T[s[k]].after.includes(s[k - 1])) return false;
  return true;
}
const sorted = ids => [...ids].sort((a, b) => C.T[a].es - C.T[b].es || C.order.indexOf(a) - C.order.indexOf(b));
const length = ids => ids.reduce((a, id) => a + C.T[id].d, 0);
const isRight = ids => ids.length === C.crit.length && C.crit.every(id => ids.includes(id));
/* a project's times are in days unless its data gives another unit */
const unit = (n, p = P) => `${p.unit || 'day'}${n === 1 ? '' : 's'}`;
const time = (n, p = P) => `${n}\u00a0${unit(n, p)}`;
/* the foot of a task's box: how long it takes, or at the end its spare time. Boxes are narrow, so there "minutes" is "min" */
function foot(t, done, p = P) {
  const min = p.unit === 'minute';
  if (!done) return min ? `${t.d}\u00a0min` : time(t.d, p);
  return t.fl === 0 ? 'Critical' : `${t.fl} <span class="ph-dl">${min ? 'min' : unit(t.fl, p)} </span>spare`;
}

function boxes(r, done) {
  return P.tasks.map(([id, name, d, , col, row]) => {
    const t = C.T[id], on = !done && r.sel.includes(id), lk = !done && r.lock.includes(id), crit = t.fl === 0;
    const cls = ['ph-t', on ? 'on' : '', lk ? 'lk' : '', done ? (crit ? 'crit' : 'free') : ''].filter(Boolean).join(' ');
    const say = `${id}: ${name}, ${time(d)}${t.after.length ? `, after ${t.after.join(' and ')}` : ', a first task'}.${done ? (crit ? ' On the critical path.' : ` ${time(t.fl)} of float.`) : on ? ' In your path.' : ''}${lk ? ' Locked in.' : ''}`;
    return `<button type="button" class="${cls}" data-act="phtap" data-id="${id}" style="--c:${col};--r:${row}" aria-pressed="${on}" aria-label="${esc(say)}"${done || lk ? ' disabled' : ''}><span class="ph-id" aria-hidden="true">${id}</span><b>${esc(name)}</b><small>${foot(t, done)}</small></button>`;
  }).join('');
}
const grid = () => `--cols:${Math.max(...P.tasks.map(t => t[4])) + 1};--rows:${Math.max(...P.tasks.map(t => t[5])) + 1}`;
/* arrows between the boxes, drawn at the real size of the diagram. A box's offsetLeft/offsetTop is its centre
   (CSS centres it on that point). Where a task has several arrows in or out, their ends spread down its side;
   an arrow that skips a column runs straight along its own row first, so it never cuts through a box.
   Rematch draws old projects with it too, so the diagram, its network (N) and whether it's finished can be given. */
function arrows(fig = app && app.querySelector('.ph-fig'), N = C, done = rec().st !== 'play') {
  const svg = fig && fig.querySelector('.ph-svg');
  if (!svg) return;
  const W = fig.clientWidth, H = fig.clientHeight, B = {}, outs = {}, ins = {};
  fig.querySelectorAll('.ph-t').forEach(b => { B[b.dataset.id] = { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight }; });
  for (const id of N.order) for (const a of N.T[id].after) { (outs[a] = outs[a] || []).push(id); (ins[id] = ins[id] || []).push(a); }
  const spread = (list, other, h) => {
    if (list.length < 2) return 0;
    const s = [...list].sort((p, q) => N.T[p].row - N.T[q].row || N.T[p].col - N.T[q].col), k = s.length;
    return (s.indexOf(other) - (k - 1) / 2) * Math.min(11, (h * 0.52) / (k - 1));
  };
  const tight = (a, b) => N.T[a].fl === 0 && N.T[b].fl === 0 && N.T[b].es === N.T[a].es + N.T[a].d;
  const head = (n, s) => `<marker id="${n}" viewBox="0 0 10 10" refX="8.6" refY="5" markerUnits="userSpaceOnUse" markerWidth="${s}" markerHeight="${s}" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>`;
  let o = `<defs>${head('ph-ah', 8)}${head('ph-ahc', 11)}${head('ph-ahm', 7)}</defs>`;
  const f = v => v.toFixed(1);
  for (const id of N.order) for (const a of N.T[id].after) {
    const s = B[a], t = B[id];
    if (!s || !t) continue;
    const x1 = s.x + s.w / 2, y1 = s.y + spread(outs[a], id, s.h), x2 = t.x - t.w / 2 - 2, y2 = t.y + spread(ins[id], a, t.h);
    const span = N.T[id].col - N.T[a].col;
    let d;
    if (span > 1.01) {
      const xa = s.x + ((t.x - s.x) * (span - 1)) / span + s.w * 0.2, mx = (xa + x2) / 2;
      d = `M${f(x1)} ${f(y1)}L${f(xa)} ${f(y1)}C${f(mx)} ${f(y1)} ${f(mx)} ${f(y2)} ${f(x2)} ${f(y2)}`;
    } else {
      const mx = (x1 + x2) / 2;
      d = `M${f(x1)} ${f(y1)}C${f(mx)} ${f(y1)} ${f(mx)} ${f(y2)} ${f(x2)} ${f(y2)}`;
    }
    const c = done && tight(a, id), m = done && !c;
    o += `<path class="ph-e${c ? ' c' : m ? ' m' : ''}" d="${d}" marker-end="url(#${c ? 'ph-ahc' : m ? 'ph-ahm' : 'ph-ah'})"/>`;
  }
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = o;
}
function totalLine(r) {
  if (!r.sel.length) return 'Tap the first task to start your path.';
  const s = sorted(r.sel), ok = chain(r.sel);
  return `<b>${s.join(' → ')}</b> = ${time(length(r.sel))}${ok ? '' : '<span class="ph-gap"> · not a full chain yet</span>'}`;
}
function render(o = {}) {
  if (!app) return;
  const r = rec(), done = r.st !== 'play', left = TRIES - r.t.length;
  const last = r.t[r.t.length - 1];
  const bar = done
    ? XG.result(G, DAY, { stamp: r.st === 'won' ? (r.t.length === 1 ? 'First try!' : `Got it in ${r.t.length}`) : 'Not this time', bad: r.st !== 'won', fresh: o.fresh, marks: r.t.map(t => (isRight(t) ? 'y' : 'w')), marksLabel: r.st === 'won' ? `Found in ${r.t.length}` : 'Not found', line: `Critical path <b>${C.crit.join(' → ')}</b>: the shortest finish is <b>${time(C.end)}</b>.` })
    : `<div class="xg-play"><span class="xg-count">${XG.sqHTML([...r.t.map(() => 'w'), ...Array(left).fill('e')])}<small>${left} ${left === 1 ? 'try' : 'tries'} left</small></span><button type="button" class="btn" data-act="phcheck" id="phcheck"${chain(r.sel) ? '' : ' disabled'}>Check ${ic('check', 20)}</button></div>`;
  const fb = !done && last ? `<p class="ph-fb">That path took ${time(length(last))}, but there’s a longer chain.${r.lock.length ? ` The ${r.lock.length === 1 ? 'task' : 'tasks'} in yellow ${r.lock.length === 1 ? 'is' : 'are'} on it.` : ' None of those tasks is on it.'}</p>` : '';
  app.innerHTML = `<div class="xg xg-path${done ? ' done' : ''}">
    <section class="ph-top" aria-label="The project">
      <div><p class="ph-k">${XG.practice('path', DAY) ? '<span class="xg-pr">Practice</span>' : ''}Project</p><h1 tabindex="-1">${esc(P.name)}</h1><p class="ph-what">${esc(P.what)}</p></div>
      ${XG.lvl(P.lvl)}
    </section>
    <p class="ph-q">${done ? 'The critical path is in yellow. The other tasks show their spare time.' : 'Tap the tasks on the <b>critical path</b>: the longest chain from start to finish.'}</p>
    <div class="ph-fig" style="${grid()}"><svg class="ph-svg" aria-hidden="true"></svg>${boxes(r, done)}</div>
    ${done ? '' : `<p class="ph-tot" id="phtot" aria-live="polite">${totalLine(r)}</p>${fb}`}
    ${done && Store.set.review ? XG.reviewWrap('Every path', `<ul class="ph-paths">${C.paths.sort((a, b) => b.days - a.days).map(pp => `<li class="${pp.days === C.end ? 'crit' : ''}"><b>${pp.ids.join(' → ')}</b>: ${time(pp.days)}${pp.days === C.end ? ' (critical)' : ''}</li>`).join('')}</ul><p>${esc(P.lesson)}</p>`) : ''}
    <div class="xg-bar">${bar}</div>
  </div>`;
  document.body.classList.toggle('fit', !(done && Store.set.review));
  arrows();
  if (ro) ro.disconnect();
  ro = new ResizeObserver(() => arrows()); ro.observe(app.querySelector('.ph-fig'));
}
function tap(id) {
  const r = rec();
  if (r.st !== 'play' || r.lock.includes(id)) return;
  r.sel = r.sel.includes(id) ? r.sel.filter(x => x !== id) : [...r.sel, id];
  XG.save('path', DAY, r);
  const b = app.querySelector(`.ph-t[data-id="${id}"]`), on = r.sel.includes(id);
  b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
  b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/ In your path\.$/, '') + (on ? ' In your path.' : ''));
  document.getElementById('phtot').innerHTML = totalLine(r);
  document.getElementById('phcheck').disabled = !chain(r.sel);
}
function check() {
  const r = rec();
  if (r.st !== 'play' || !chain(r.sel)) return;
  if (r.t.some(t => t.length === r.sel.length && t.every(id => r.sel.includes(id)))) { Shell.toast('You’ve tried that path already.'); return; }
  r.t = [...r.t, sorted(r.sel)];
  if (isRight(r.sel)) r.st = 'won';
  else {
    r.lock = [...new Set([...r.lock, ...r.sel.filter(id => C.crit.includes(id))])];
    r.sel = r.lock.slice();
    if (r.t.length >= TRIES) r.st = 'lost';
  }
  XG.save('path', DAY, r);
  render({ fresh: r.st !== 'play' });
  Shell.say(r.st === 'won' ? `Right: ${C.crit.join(', ')}. ${time(C.end)}.` : r.st === 'lost' ? `Not this time. The critical path is ${C.crit.join(', ')}, ${time(C.end)}.` : `That path takes ${time(length(r.t[r.t.length - 1]))}. There’s a longer one.`);
  const nb = app.querySelector(r.st === 'play' ? '.ph-t:not(:disabled)' : '[data-act=next]'); if (nb) nb.focus({ preventScroll: true });
}
/* share: a row per try, a square per task in the path (yellow if it's critical), then the score and the project */
const rowMarks = t => sorted(t).map(id => (C.crit.includes(id) ? 'y' : 'w'));
const shareLines = r => [...r.t.map(t => XG.sqText(rowMarks(t))), `${r.st === 'won' ? r.t.length : 'X'}/${TRIES} · ${P.name}, level ${P.lvl}, ${C.end} ${unit(C.end)}`];
function act(a, t) {
  if (a === 'phtap') tap(t.dataset.id);
  else if (a === 'phcheck') check();
  else if (a === 'xcopy') Shell.copyText(XG.shareText(G, DAY, shareLines(rec())), t, 'Your Shortcut result');
  else if (a === 'xhelp') XG.help(G, t);
  else if (a === 'xstats') XG.statsSheet(G, t);
}
function key(e) {
  if (e.ctrlKey || e.metaKey || e.altKey || rec().st !== 'play') return;
  const id = e.key.toUpperCase();
  if (/^[A-H]$/.test(id) && C.T[id]) { e.preventDefault(); tap(id); }
  else if (e.key === 'Enter' && !(document.activeElement && document.activeElement.closest('button'))) { e.preventDefault(); check(); }
}
function mount(el, i) {
  app = el; DAY = i; P = pz(i); C = cpm(P);
  XG.head(G, i);
  render();
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  if (!Store.seen('path')) XG.help(G, null, true);
}
function unmount() { if (ro) ro.disconnect(); ro = null; document.body.classList.remove('fit'); app = null; }
function onSetting(k) { if ((k === 'review' || k === 'test') && app) { XG.head(G, DAY); render(); if (k === 'review' && Store.set.review) XG.toReview(); } }
function status(i) {
  const r = Store.peek(i, 'path');
  if (r && r.st !== 'play') {
    const c = cpm(pz(i)), sq = r.t.map(t => (t.length === c.crit.length && c.crit.every(id => t.includes(id)) ? 'y' : 'w'));
    return { state: 'done', done: true, good: r.st === 'won', line: r.st === 'won' ? `Solved in ${r.t.length}` : 'Not this time', say: r.st === 'won' ? `solved in ${r.t.length}` : 'not solved', share: `Shortcut ${XG.sqText(sq)} ${r.st === 'won' ? r.t.length : 'X'}/${TRIES}${r.a ? ' (practice)' : ''}` };
  }
  if (r && r.t && r.t.length) { const left = TRIES - r.t.length; return { state: 'play', done: false, line: `${left} ${left === 1 ? 'try' : 'tries'} left`, say: `${left} tries left` }; }
  return { state: 'new', done: false, line: 'Critical path', say: 'critical path, not played' };
}
return { id: 'path', name: 'Shortcut', icon: U.ic('path', 22), blurb: 'Find the critical path through a project’s tasks.', mount, unmount, act, key, onSetting, status, _data: PATH, _puzzle: pz, _cpm: cpm, _arrows: arrows, _time: time, _foot: foot };
})();
