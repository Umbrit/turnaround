/* Friends leaderboard. No server: a share code carries your name and numbers (streak, best streak, Fund, cases, average),
   friends paste it or open it as a link (#f=CODE), and the board is ranked on this device. Codes look like
   TA1-<base64url of a small JSON list>-<2 letter check>. A friend's numbers update when they send a fresh code. */
const Friends = (() => {
  const { esc, ic, gbp } = U;
  const MAX = 30, NAME = 14;
  const b64 = s => { const b = new TextEncoder().encode(s); let t = ''; for (const c of b) t += String.fromCharCode(c); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = s => { const t = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(t, c => c.charCodeAt(0))); };
  const sum = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 676; return String.fromCharCode(97 + Math.floor(h / 26)) + String.fromCharCode(97 + h % 26); };
  const cleanName = n => String(n == null ? '' : n).replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, NAME);
  const int = (v, lo, hi) => (Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : null);

  /* my numbers, from the saved games */
  function mine() {
    let n = 0, s = 0;
    for (const d of Object.values(Store.D.days)) { const c = d.case; if (c && !c.prac && Number.isFinite(c.score)) { n++; s += c.score; } }
    return { name: cleanName(Store.D.name) || 'Me', day: Shell.today(), streak: Shell.streak(), best: Math.max(Shell.streak(), Shell.bestStreak()), fund: Math.round(Shell.fund()), n, avg: n ? Math.round(s / n) : 0 };
  }
  function encode(p) {
    const body = b64(JSON.stringify([cleanName(p.name) || 'Friend', p.day, p.streak, p.best, p.fund, p.n, p.avg]));
    return `TA1-${body}-${sum(body)}`;
  }
  /* accepts a bare code, a link containing one, or a whole shared message; null if it isn't a good code */
  function decode(text) {
    const m = /TA1-([A-Za-z0-9_-]+)-([a-z]{2})(?![A-Za-z0-9_-])/.exec(String(text || ''));
    if (!m || sum(m[1]) !== m[2]) return null;
    try {
      const a = JSON.parse(unb64(m[1]));
      if (!Array.isArray(a) || a.length !== 7) return null;
      const name = cleanName(a[0]);
      const day = int(a[1], 0, 20000), streak = int(a[2], 0, 20000), best = int(a[3], 0, 20000), fund = int(a[4], -1e9, 1e9), n = int(a[5], 0, 20000), avg = int(a[6], 0, 100);
      if (!name || [day, streak, best, fund, n, avg].some(v => v == null)) return null;
      return { name, day, streak, best: Math.max(best, streak), fund, n, avg };
    } catch (e) { return null; }
  }
  const linkOf = code => { const s = String((window.TURNAROUND_BUILD || {}).site || '').replace(/\/?$/, '/'); return (s === '/' ? location.href.split('#')[0] : s) + '#f=' + code; };
  const list = () => (Store.D.friends = Array.isArray(Store.D.friends) ? Store.D.friends : []);
  const idOf = p => p.name.toLowerCase();
  function add(p) {
    const l = list(), i = l.findIndex(f => idOf(f) === idOf(p));
    if (i >= 0) { if (p.day >= l[i].day) l[i] = p; else return 'old'; }
    else { if (l.length >= MAX) return 'full'; l.push(p); }
    Store.save();
    return i >= 0 ? 'updated' : 'added';
  }
  const drop = name => { Store.D.friends = list().filter(f => idOf(f) !== name.toLowerCase()); Store.save(); };

  const TABS = [['streak', 'Streak', v => v + (v === 1 ? ' day' : ' days')], ['best', 'Best streak', v => v + (v === 1 ? ' day' : ' days')], ['fund', 'Fund', v => gbp(v)], ['avg', 'Average', (v, p) => p.n ? v + '/100' : '–']];
  let tab = 'streak';
  /* the board: me and my friends, best first; ties go to whoever has played more cases, then alphabetical */
  function board(by) {
    const me = { ...mine(), me: true };
    return [me, ...list()].sort((a, b) => b[by] - a[by] || b.n - a.n || a.name.localeCompare(b.name));
  }
  const ago = d => { const k = Shell.today() - d; return k <= 0 ? 'today' : k === 1 ? 'yesterday' : k + ' days ago'; };

  function sheet(from, note) {
    const t = TABS.find(x => x[0] === tab), rows = board(tab);
    Shell.sheet(`<h2 id="sheet-t">Friends</h2>
    <div class="ft" role="tablist" aria-label="Rank by">${TABS.map(x => `<button type="button" role="tab" class="${x[0] === tab ? 'on' : ''}" aria-selected="${x[0] === tab}" data-act="ftab" data-t="${x[0]}">${x[1]}</button>`).join('')}</div>
    <ol class="ladder fb">${rows.map((p, i) => `<li class="${p.me ? 'on' : ''}"><span class="fr">${i + 1}</span><span class="fn"><b>${esc(p.name)}${p.me ? ' (you)' : ''}</b>${p.me ? '' : `<small>updated ${esc(ago(p.day))}</small>`}</span><b class="fv">${U.esc(U.plain(t[2](p[tab], p)))}</b>${p.me ? '' : `<button type="button" class="fx" data-act="fdrop" data-n="${esc(p.name)}" aria-label="Remove ${esc(p.name)}">${ic('x', 16)}</button>`}</li>`).join('')}</ol>
    ${rows.length < 2 ? '<p class="small">No friends yet. Send your code, and paste theirs below.</p>' : ''}
    ${note ? `<p class="fnote" role="status">${esc(note)}</p>` : ''}
    <p class="sethead">Your name</p>
    <input class="finput" id="fname" type="text" maxlength="${NAME}" value="${esc(Store.D.name || '')}" placeholder="Your name" autocomplete="off" aria-label="Your name">
    <button type="button" class="btn" data-act="fshare" data-first>${ic('share')}Send my code</button>
    <p class="sethead">Add a friend</p>
    <input class="finput" id="fcode" type="text" placeholder="Paste their code or link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="A friend’s code">
    <button type="button" class="btn alt" data-act="fadd">${ic('plus')}Add friend</button>
    <p class="small">Friends’ numbers update when they send you a fresh code. Everything stays on your phone: nothing is uploaded.</p>`, { from, name: 'friends', onClose: Hub.greet });
    const fn = document.getElementById('fname');
    fn.addEventListener('change', () => { Store.D.name = cleanName(fn.value); Store.save(); });
  }
  const saveName = () => { const f = document.getElementById('fname'); if (f) { Store.D.name = cleanName(f.value); Store.save(); } };
  async function share(btn) {
    saveName();
    const code = encode(mine()), link = linkOf(code);
    const text = `Beat me on Turnaround! Open this to add me: ${link}\nOr paste this code in Friends: ${code}`;
    try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); Shell.toast('Copied your code. Paste it to a friend.'); }
    catch (e) { Shell.sheet(`<h2 id="sheet-t">Your code</h2><pre class="share" id="sharepre">${esc(text)}</pre><p class="small">Copying was blocked here. Copy it from there.</p>`, { from: btn, name: 'share' }); const r = document.createRange(); r.selectNodeContents(document.getElementById('sharepre')); getSelection().removeAllRanges(); getSelection().addRange(r); }
  }
  function addFrom(text) {
    const p = decode(text);
    if (!p) return 'That doesn’t look like a Turnaround code. Ask your friend to send it again.';
    if (idOf(p) === idOf(mine()) && p.fund === mine().fund && p.day === mine().day) return 'That’s your own code.';
    const r = add(p);
    return r === 'full' ? `You can have ${MAX} friends. Remove one first.` : r === 'old' ? `You already have a newer code from ${p.name}.` : r === 'updated' ? `Updated ${p.name}.` : `Added ${p.name}.`;
  }
  /* a link opened: ask before adding */
  function incoming(code) {
    const p = decode(code);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* no history here */ }
    if (!p) { Shell.toast('That friend link didn’t work. Ask for a fresh one.'); return; }
    /* a friend's link is how most people arrive, so once this is answered they still get the welcome */
    Shell.sheet(`<h2 id="sheet-t">Add ${esc(p.name)}?</h2>
    <p><b>${esc(p.name)}</b> has a ${p.streak}-day streak, ${gbp(p.fund)} in the Fund and an average of ${p.n ? p.avg + '/100' : 'no cases yet'}.</p>
    <button type="button" class="btn" data-act="faccept" data-first data-c="${esc(code)}">${ic('check')}Add to my leaderboard</button>
    <button type="button" class="linkbtn" data-act="close">Not now</button>`, { name: 'friend-in', onClose: Hub.greet });
  }
  const fromHash = () => { const m = /^#f=(TA1-[A-Za-z0-9_-]+)/.exec(location.hash); return m ? m[1] : null; };

  Shell.extend.act('friends', t => sheet(t));
  Shell.extend.act('ftab', t => { saveName(); tab = t.dataset.t; sheet(null); });
  Shell.extend.act('fdrop', t => { drop(t.dataset.n); sheet(null, `Removed ${t.dataset.n}.`); });
  Shell.extend.act('fshare', t => share(t));
  Shell.extend.act('fadd', () => { saveName(); const v = document.getElementById('fcode').value; sheet(null, addFrom(v)); });
  Shell.extend.act('faccept', t => sheet(null, addFrom(t.dataset.c)));
  addEventListener('hashchange', () => { const c = fromHash(); if (c) incoming(c); });
  addEventListener('DOMContentLoaded', () => {});
  setTimeout(() => { const c = fromHash(); if (c) incoming(c); }, 0);
  return { encode, decode, mine, add, list, board, addFrom, linkOf, cleanName, sheet };
})();
