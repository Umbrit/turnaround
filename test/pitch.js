// Pitch mode: type a diagnosis, a (pretend) free AI picks the closest one. Needs no network: the Worker is faked.
// usage: node test/pitch.js [WxH,...]   (run `node build.js` first)
const fs = require('fs'), path = require('path'), os = require('os');
const { open, close, seen, overflow } = require('./ui.js');
const sizes = (process.argv[2] || '390x844,360x640,1280x800').split(',');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ok  ' : '  FAIL ') + m); };
const URL_ = 'https://pitch.test/judge';
const src = fs.readFileSync(path.join(__dirname, '..', 'dist', 'index.html'), 'utf8');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pitch-'));
const withUrl = path.join(dir, 'index.html');
const noUrl = path.join(dir, 'none.html');
fs.writeFileSync(noUrl, src.replace(/const PITCH_URL = "[^"]*";/, 'const PITCH_URL = "";'));
fs.writeFileSync(withUrl, src.replace(/const PITCH_URL = "[^"]*";/, `const PITCH_URL = ${JSON.stringify(URL_)};`));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type' };

async function fake(p, answer) {
  const calls = [];
  await p.route(URL_, async r => {
    const req = r.request();
    if (req.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    calls.push(JSON.parse(req.postData()));
    const a = typeof answer === 'function' ? answer(calls.length, calls[calls.length - 1]) : answer;
    return r.fulfill({ status: a.status || 200, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify(a.body) });
  });
  return calls;
}
async function toDiag(p) {
  await p.evaluate(() => { const b = document.querySelector('[data-act=close][data-first]'); if (b && !document.getElementById('sheet').hidden) b.click(); });
  if (await p.evaluate(() => document.body.dataset.step) === 'diag') return;
  const deck = await p.$('.deck');
  if (deck) { for (let k = 0; k < 6 && await p.$('#bnext'); k++) { await p.click('#bnext'); await p.waitForTimeout(350); } }
  else await p.click('[data-act=go][data-to=diag]');
  await p.waitForTimeout(300);
}
const typeIn = async (p, t) => { await p.fill('#pitch-t', t); };

(async () => {
  for (const sz of sizes) {
    const [w, h] = sz.split('x').map(Number);
    console.log('\n' + sz);
    // 1. no URL set: no Pitch switch at all
    let p = await open({ w, h, save: seen(), hash: 'case', file: 'file://' + noUrl });
    await toDiag(p);
    ok(await p.$('.opt') !== null && await p.$('.seg') === null, 'no Worker set: plain Pick, no switch');
    await p.close();

    // 2. happy path
    const url = 'file://' + withUrl;
    p = await open({ w, h, save: seen(), hash: 'case', file: url });
    const good = await p.evaluate(() => CaseGame._days[Shell.sel % 7].K.diag.find(x => x.pts === 20).id);
    const calls = await fake(p, { body: { ok: true, match: good, summary: 'You say the cash runs out before the money arrives.', tip: 'Add the month numbers.' } });
    await toDiag(p);
    ok(await p.$('.seg') !== null, 'Pick / Pitch switch shows when the Worker is set');
    ok(await p.$('.opt') !== null, 'Pick is the way in by default');
    await p.click('[data-act=pmode][data-m=pitch]'); await p.waitForTimeout(150);
    ok(await p.$('#pitch-t') !== null && await p.$('.opt') === null, 'Pitch shows a text box instead of the options');
    ok(await p.$eval('#next', e => e.disabled), 'Next stays off until a pitch is judged');
    ok(await p.$eval('#pitch-go', e => e.disabled), 'Lock in is off while the box is empty');
    await typeIn(p, 'The money goes out for three months before Northway pays.');
    const o1 = await overflow(p); ok(o1.h === 0 && o1.clip === 0 && !o1.wide.length, 'pitch box fits ' + JSON.stringify(o1));
    await p.click('#pitch-go'); await p.waitForSelector('.pitch-done', { timeout: 5000 });
    ok(calls.length === 1 && calls[0].options.length >= 3 && calls[0].text.includes('Northway') && !JSON.stringify(calls[0]).includes('"pts"'), 'sends the text and the options, never the points');
    ok(await p.$eval('#next', e => !e.disabled), 'Next opens once judged');
    ok((await p.textContent('.pitch-done')).includes('Counted as'), 'shows which diagnosis it counted as');
    ok(await p.$eval('[data-act=pmode][data-m=pick]', e => e.disabled), 'Pick is locked after judging');
    const o2 = await overflow(p); ok(o2.h === 0 && o2.clip === 0 && !o2.wide.length, 'judged view fits ' + JSON.stringify(o2));
    // reload keeps the lock
    await p.reload(); await p.waitForTimeout(500);
    await toDiag(p);
    ok(await p.$('.pitch-done') !== null, 'a reload keeps the locked pitch' + (await p.$('.pitch-done') ? '' : ' ' + await p.evaluate(() => document.body.dataset.step + ' ' + JSON.stringify(Store.peek(Shell.sel, 'cdraft')) + ' ' + document.getElementById('view').innerText.slice(0, 200))));
    // finish the case
    await p.click('#next'); await p.waitForTimeout(300);
    const best = await p.evaluate(() => CaseGame._days[Shell.sel % 7].E.BEST);
    for (const id of best) await p.click(`#mv-${id} .mv-hit`);
    await p.click('#next'); await p.waitForTimeout(300);
    await p.click('[data-act=preset][data-v="20000"]'); await p.click('[data-act=run]'); await p.waitForTimeout(600);
    await p.click('[data-act=skip]').catch(() => {}); await p.waitForTimeout(400);
    await p.click('#seescore'); await p.waitForTimeout(1200);
    const rec = await p.evaluate(() => JSON.stringify(Store.peek(Shell.sel, 'case')));
    ok(/"pitch":\{"text":"The money goes out/.test(rec), 'the result saves the pitch');
    ok(p.errors.length === 0, 'no page errors ' + p.errors.join('|'));
    await p.close();

    // 3. busy -> falls back to Pick with a message
    p = await open({ w, h, save: seen(), hash: 'case', file: url });
    await fake(p, { status: 429, body: { ok: false, error: 'busy' } });
    await toDiag(p); await p.click('[data-act=pmode][data-m=pitch]'); await typeIn(p, 'Customers just stopped buying our bikes');
    await p.click('#pitch-go'); await p.waitForSelector('.opt', { timeout: 5000 });
    ok((await p.textContent('#toast')).includes('busy'), 'busy AI: back to Pick, and says so');
    ok(await p.$eval('#next', e => e.disabled), 'nothing was picked for the player');
    await p.close();

    // 4. nothing matches twice -> Pick
    p = await open({ w, h, save: seen(), hash: 'case', file: url });
    const c4 = await fake(p, { body: { ok: true, match: 'none', summary: 'x', tip: 't' } });
    await toDiag(p); await p.click('[data-act=pmode][data-m=pitch]'); await typeIn(p, 'asdf asdf asdf asdf');
    await p.click('#pitch-go'); await p.waitForFunction(() => /couldn.t tell/.test(document.getElementById('pitch-m')?.textContent || ''), null, { timeout: 5000 });
    ok(await p.$('#pitch-t') !== null, 'first miss lets you try again');
    await p.click('#pitch-go'); await p.waitForSelector('.opt', { timeout: 5000 });
    ok(c4.length === 2, 'second miss falls back to Pick (2 calls only)');
    await p.close();

    // one bad answer -> asked again, and the player never notices
    p = await open({ w, h, save: seen(), hash: 'case', file: url });
    const again = await p.evaluate(() => CaseGame._days[Shell.sel % 7].K.diag[0].id);
    const c5 = await fake(p, n => (n === 1 ? { status: 503, body: { ok: false, error: 'unavailable' } } : { body: { ok: true, match: again, summary: 's', tip: 't' } }));
    await toDiag(p); await p.click('[data-act=pmode][data-m=pitch]'); await typeIn(p, 'Cash timing is the issue here');
    await p.click('#pitch-go'); await p.waitForSelector('.pitch-done', { timeout: 5000 });
    ok(c5.length === 2, 'one empty AI answer is asked again');
    await p.close();

    // 5. network down
    p = await open({ w, h, save: seen(), hash: 'case', file: url });
    await p.route(URL_, r => r.abort());
    await toDiag(p); await p.click('[data-act=pmode][data-m=pitch]'); await typeIn(p, 'Cash timing is the issue here');
    await p.click('#pitch-go'); await p.waitForSelector('.opt', { timeout: 5000 });
    await p.click('[data-act=pmode][data-m=pitch]');
    ok(await p.$eval('#pitch-t', e => e.value) === 'Cash timing is the issue here', 'offline: back to Pick, and the words are kept');
    await p.close();
  }
  await close();
  console.log(fails.length ? `\n${fails.length} FAILED` : '\nall ok');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
