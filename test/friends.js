// The friends leaderboard: share codes, links, ranking, saving, fit at phone size. usage: node test/friends.js
const { open, close, seen, overflow } = require('./ui.js');
(async () => {
  let bad = 0; const ok = (c, m) => { if (!c) bad++; console.log((c ? '  ok  ' : '  FAIL ') + m); };
  const base = await open({ save: seen(), w: 390, h: 844 });
  const t = await base.evaluate(() => Shell.today());
  const days = {}; days[t - 2] = { case: { score: 80, fund: 3000, survived: true } }; days[t - 1] = { case: { score: 60, fund: -1000, survived: true } }; days[t] = { case: { score: 70, fund: 500, survived: true } };
  const p = await open({ save: seen({ days }), w: 390, h: 844 });
  await p.evaluate(() => Shell.closeSheet());

  /* codes */
  const r = await p.evaluate(() => {
    const m = Friends.mine(), code = Friends.encode(m), back = Friends.decode(code);
    const bad1 = Friends.decode(code.slice(0, -1) + (code.endsWith('a') ? 'b' : 'a'));
    const link = Friends.linkOf(code);
    const fromLink = Friends.decode('Beat me! ' + link + '\nOr paste ' + code);
    const uni = Friends.decode(Friends.encode({ name: 'Zoë 😀 <b>x</b>', day: 3, streak: 2, best: 4, fund: -5000, n: 3, avg: 70 }));
    return { m, code, back, bad1, fromLink, uni, junk: [Friends.decode(''), Friends.decode('TA1-%%%-aa'), Friends.decode('hello'), Friends.decode(null)], len: code.length, link };
  });
  ok(r.m.streak === 3 && r.m.n === 3 && r.m.avg === 70 && r.m.fund === 102500, 'my numbers: streak 3, 3 cases, average 70, Fund £102,500');
  ok(r.back && r.back.streak === 3 && r.back.fund === 102500 && r.back.avg === 70 && r.back.name === 'Me', 'a code decodes back to the same numbers');
  ok(r.bad1 === null, 'a mistyped code is refused');
  ok(r.fromLink && r.fromLink.fund === 102500, 'a code is found inside a link or a whole message');
  ok(r.uni && r.uni.name.includes('😀') && !/[<>]/.test(r.uni.name) && r.uni.fund === -5000, 'unicode names work, angle brackets are stripped');
  ok(r.junk.every(x => x === null), 'junk is refused');
  ok(r.len < 80 && /#f=TA1-/.test(r.link), `codes are short (${r.len} chars) and links carry #f=`);

  /* the board and its sheet */
  const codes = await p.evaluate(t => ['Asha', 'Ben', 'Cleo'].map((n, i) => Friends.encode({ name: n, day: t - i, streak: [9, 3, 12][i], best: [9, 5, 12][i], fund: [90000, 140000, 100000][i], n: [10, 7, 12][i], avg: [60, 80, 75][i] })), t);
  await p.click('#fund'); await p.click('[data-act="friends"]'); await p.waitForTimeout(200);
  ok(/Friends/.test(await p.textContent('#sheet')) && /No friends yet/.test(await p.textContent('#sheet')), 'sheet opens from the Fund sheet, empty at first');
  await p.fill('#fname', 'Amrit');
  await p.fill('#fcode', codes[0]); await p.click('[data-act="fadd"]'); await p.waitForTimeout(100);
  ok(/Added Asha/.test(await p.textContent('#sheet')), 'a pasted code adds a friend');
  await p.fill('#fcode', 'Hey add me ' + codes[1] + ' thanks'); await p.click('[data-act="fadd"]');
  await p.fill('#fcode', codes[2]); await p.click('[data-act="fadd"]');
  await p.fill('#fcode', 'rubbish'); await p.click('[data-act="fadd"]');
  ok(/doesn’t look like/.test(await p.textContent('#sheet')), 'a bad code gets a clear message');
  const order = async () => p.$$eval('.fb li .fn b', e => e.map(x => x.textContent));
  ok((await order()).join('|') === 'Cleo|Asha|Ben|Amrit (you)', 'ranked by streak: Cleo 12, Asha 9, then Ben and me on 3 (tie: more cases first)');
  await p.click('[data-t="fund"]');
  ok((await order())[0] === 'Ben', 'Fund tab: Ben (£140,000) first');
  await p.click('[data-t="avg"]');
  ok((await order())[0] === 'Ben' && /80\/100/.test(await p.textContent('.fb')), 'Average tab: Ben 80/100 first');
  ok(await p.evaluate(() => Store.D.name) === 'Amrit', 'my name is remembered');
  const o = await overflow(p);
  ok(o.h <= 0 && !o.wide.length, 'no sideways overflow at 390x844', o);
  /* a newer code updates, an older one doesn't */
  const upd = await p.evaluate(t => [Friends.addFrom(Friends.encode({ name: 'ASHA', day: t, streak: 10, best: 10, fund: 91000, n: 11, avg: 61 })), Friends.addFrom(Friends.encode({ name: 'Asha', day: t - 5, streak: 1, best: 1, fund: 1, n: 1, avg: 1 })), Friends.list().length, Friends.list().find(f => f.name === 'ASHA').streak], t);
  ok(/Updated/.test(upd[0]) && /newer/.test(upd[1]) && upd[2] === 3 && upd[3] === 10, 'a fresher code updates the friend (names match ignoring case); an older one is ignored');
  /* remove, and it all survives a reload */
  await p.evaluate(() => Friends.sheet(null));
  await p.click('[data-act="fdrop"] >> nth=0'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => Friends.list().length) === 2, 'remove takes a friend off');
  const saved = await p.evaluate(() => localStorage.getItem('turnaround.app.v1'));
  const q = await open({ save: JSON.parse(saved), w: 390, h: 844 });
  ok(await q.evaluate(() => Friends.list().length) === 2, 'friends are still there after a reload');
  /* opening a link asks first */
  const lnk = await p.evaluate(t => Friends.encode({ name: 'Dev', day: t, streak: 4, best: 6, fund: 120000, n: 5, avg: 66 }), t);
  const l = await open({ save: seen(), hash: 'f=' + lnk, w: 390, h: 844 });
  ok(/Add Dev\?/.test(await l.textContent('#sheet')) && /4-day streak/.test(await l.textContent('#sheet')), 'opening a friend link asks "Add Dev?"');
  ok(await l.evaluate(() => Friends.list().length) === 0, 'nothing is added until you say yes');
  await l.click('[data-act="faccept"]'); await l.waitForTimeout(150);
  ok(await l.evaluate(() => Friends.list().length) === 1 && /Added Dev/.test(await l.textContent('#sheet')) && !(await l.evaluate(() => location.hash)), 'accepting adds the friend and clears the link from the address');
  const bl = await open({ save: seen(), hash: 'f=TA1-garbage-zz', w: 390, h: 844 });
  ok(/didn’t work/.test(await bl.textContent('#toast')) && !bl.errors.length, 'a broken link gives a gentle message');
  /* share */
  await p.evaluate(() => { window.__s = null; navigator.share = async d => { window.__s = d.text; }; Friends.sheet(null); });
  await p.click('[data-act="fshare"]');
  const sh = await p.evaluate(() => window.__s);
  ok(sh && /#f=TA1-/.test(sh) && (await p.evaluate(t => Friends.decode(t), sh)).name === 'Amrit', 'Send my code shares a link and the code');
  /* small phone, dark, many friends */
  for (const [w, h, dark] of [[360, 640, false], [390, 844, true], [1280, 800, false]]) {
    const z = await open({ save: seen({ days }), w, h, dark });
    await z.evaluate(t => { for (let i = 0; i < 12; i++) Friends.add({ name: 'A very long friend name ' + i, day: t, streak: i, best: i, fund: 100000 + i * 1000, n: i, avg: 50 }); Friends.sheet(null); }, t);
    const oo = await overflow(z); const box = await z.evaluate(() => { const s = document.getElementById('sheet-in').getBoundingClientRect(); return [s.right <= innerWidth + 1, s.left >= -1]; });
    ok(oo.h <= 0 && !oo.wide.length && box[0] && box[1] && !z.errors.length, `fits at ${w}x${h}${dark ? ' dark' : ''} with 13 on the board`, oo);
  }
  ok(!p.errors.length && !q.errors.length && !l.errors.length, 'no page errors', p.errors);
  await close();
  process.exit(bad ? 1 : 0);
})();
