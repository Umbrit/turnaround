/* Turnaround: the website and app layer. scripts/build-web.js adds this after the game's own script, so U, Store
   and Shell already exist. It never changes how a game plays.
   Website: registers the service worker (offline play, new versions as soon as you're online) and offers to install.
   Android app (Capacitor): hides the launch screen once the first screen is drawn, makes the back button close
   sheets and games, copies through the native clipboard, and keeps itself up to date: new pages arrive as live
   updates (android/.../LiveUpdatePlugin.java) and a new native side as a new APK, offered as a plain download link (the app never installs anything itself). */
(() => {
  const B = window.TURNAROUND_BUILD || { version: 'dev', build: 0, date: '', site: '', apk: false };
  const { esc, ic } = U;
  const capx = window.capacitorExports;
  const native = !!(capx && capx.Capacitor && capx.Capacitor.isNativePlatform());
  const plugin = name => (native ? capx.registerPlugin(name) : null);
  const App = plugin('App'), Splash = plugin('SplashScreen'), Clip = plugin('Clipboard');
  /* the update plugin only exists in an APK made since live updates arrived; older ones keep the plain download link */
  const Live = native && capx.Capacitor.isPluginAvailable('LiveUpdate') ? plugin('LiveUpdate') : null;
  /* the daily reminder only exists in an APK made since it arrived; older ones just don't show the row */
  const Rem = native && capx.Capacitor.isPluginAvailable('Reminder') ? plugin('Reminder') : null;
  /* the home-screen widget only exists in an APK made since it arrived; older ones just don't show the row */
  const Wid = native && capx.Capacitor.isPluginAvailable('Widget') ? plugin('Widget') : null;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ua = navigator.userAgent;
  const android = /Android/i.test(ua);
  const ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const site = B.site ? B.site.replace(/\/?$/, '/') : '';

  /* this layer's own small save, apart from the games */
  const KEY = 'turnaround.platform.v1';
  let P = {};
  try { P = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { P = {}; }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* not saving here */ } };

  /* ---------- settings: version, getting the app, updates ---------- */
  let installEv = null;
  let info = null;      /* the native side: { nativeApi, versionCode, ... } */
  let staged = null;    /* a newer page, downloaded and waiting: { version, build } */
  let apk = null;       /* a newer app file that is wanted: { version, required } */
  let apkBusy = false;
  const row = (inner, attrs, tag = 'button') => `<${tag} class="switchrow app-row" ${attrs}>${inner}</${tag}>`;
  const txt = (title, desc, id) => `<span class="sw-txt"><b>${title}</b><span${id ? ` id="${id}"` : ''}>${desc}</span></span>`;
  const go = icon => `<span class="app-go" aria-hidden="true">${ic(icon, 20)}</span>`;
  function remindHtml() {
    if (!Rem) return '';
    const r = P.remind || {}, hh = String(r.h == null ? 19 : r.h).padStart(2, '0'), mm = String(r.m || 0).padStart(2, '0');
    return `<p class="sethead">Reminder</p><div class="setlist"><button type="button" class="switchrow" role="switch" id="remind-sw" aria-checked="${!!r.on}" data-act="remind-toggle"><span class="sw-txt"><b>Daily reminder</b><span id="remind-d">${esc(remindNote())}</span></span><span class="sw" aria-hidden="true"><i></i></span></button>`
      + `<label class="switchrow app-row" for="remind-time"><span class="sw-txt"><b>Remind me at</b><span>One quiet notification a day, skipped on days you have already played.</span></span><input type="time" id="remind-time" value="${hh}:${mm}" ${r.on ? '' : 'disabled'} style="font:inherit;font-weight:800;border:2px solid currentColor;border-radius:8px;padding:6px 8px;background:transparent;color:inherit"></label></div>`;
  }
  function remindNote() {
    const r = P.remind || {};
    if (!r.on) return 'Off. A nudge so your streak does not slip.';
    if (r.denied) return 'Notifications are blocked for Turnaround. Allow them in the phone’s settings.';
    return 'On.';
  }
  /* the next time to remind, and the words: tomorrow if today's case is already played or the time has gone */
  function nextRemind() {
    const r = P.remind, now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), r.h, r.m, 0, 0);
    const t = Shell.today(), played = Shell.counted(t);
    if (played || d <= now) d.setDate(d.getDate() + 1);
    const n = Shell.streak(); /* runs to today if played, else to yesterday */
    const day = Math.floor(d.getTime() / 864e5);
    const calm = ['Today’s case is ready. Five minutes, one decision.', 'A new business case just for today is waiting for you.', 'Take five: today’s case and the quick extras are ready.'];
    const body = (!played && n > 0 && d.toDateString() === now.toDateString())
      ? `Your ${n}-day streak is alive. Play today’s case to keep it going.`
      : (played && n > 1 ? `${n} days in a row. Keep your streak going with today’s case.` : calm[day % calm.length]);
    return { at: d.getTime(), title: 'Turnaround', body, alt: calm[(day + 1) % calm.length] };
  }
  async function remindSync() {
    const r = P.remind;
    if (!Rem) return;
    try {
      if (!r || !r.on) { await Rem.cancel(); return; }
      const m = nextRemind();
      const res = await Rem.schedule({ at: m.at, hour: r.h, minute: r.m, title: m.title, body: m.body, alt: m.alt });
      if (!!r.denied !== !res.allowed) { r.denied = !res.allowed; keep(); }
    } catch (e) { /* the reminder is a nicety */ }
  }
  if (Rem) Shell.extend.act('remind-toggle', async () => {
    const r = P.remind || (P.remind = { on: false, h: 19, m: 0 });
    r.on = !r.on;
    if (r.on) {
      let ok = true;
      try { ok = (await Rem.ask()).allowed; } catch (e) { ok = false; }
      r.denied = !ok;
    }
    keep();
    const sw = document.getElementById('remind-sw'), tm = document.getElementById('remind-time'), d = document.getElementById('remind-d');
    if (sw) sw.setAttribute('aria-checked', !!r.on);
    if (tm) tm.disabled = !r.on;
    if (d) d.textContent = remindNote();
    await remindSync();
    if (r.on && !r.denied) Shell.toast(`Reminder set for ${String(r.h).padStart(2, '0')}:${String(r.m).padStart(2, '0')} each day.`);
  });
  if (Rem) document.addEventListener('change', e => {
    if (!e.target || e.target.id !== 'remind-time') return;
    const m = /^(\d\d):(\d\d)$/.exec(e.target.value);
    if (!m || !P.remind) return;
    P.remind.h = +m[1]; P.remind.m = +m[2]; keep();
    remindSync();
  });
  /* keep the next reminder right: when the app opens, comes back, or is put away after playing */
  if (Rem) {
    remindSync();
    addEventListener('visibilitychange', () => remindSync());
  }
  function section() {
    const rows = [];
    if (native) {
      if (staged) rows.push(row(txt(`Version ${esc(staged.version)} is ready`, 'It opens by itself next time. Tap to use it now. Your games stay.') + go('down'), 'type="button" data-act="live-apply"'));
      if (apk) rows.push(row(txt(`Get version ${esc(apk.version)}`, 'Opens the download for the new app. Open the file to install it over this one. Your games stay.') + go('down'),
        `href="${esc(site + (P.remote && P.remote.apk || 'turnaround.apk'))}" target="_blank" rel="noopener"`, 'a'));
    } else if (!standalone()) {
      if (installEv) rows.push(row(txt('Install the app', 'Adds Turnaround to your home screen. It works offline and keeps your games.') + go('down'), 'type="button" data-act="app-install"'));
      else if (ios) rows.push(row(txt('Add it to your Home Screen', 'In Safari, tap Share, then Add to Home Screen. It works offline and keeps your games.'), 'aria-label="Add it to your Home Screen: in Safari, tap Share, then Add to Home Screen."', 'div'));
      if (android && B.apk) rows.push(row(txt('Download the Android app', 'The free APK file, no Play Store needed. It keeps its own saved games.') + go('down'),
        'href="./turnaround.apk" download="turnaround.apk"', 'a'));
    }
    const when = B.date ? ` · ${esc(B.date)}` : '';
    const state = native && P.remote && !rows.length ? ' · up to date' : '';
    return remindHtml() + `<p class="small app-ver">Version ${esc(B.version)}${when}${state}</p>`
      + (rows.length ? `<p class="sethead">${native ? 'Update' : 'Get the app'}</p><div class="setlist">${rows.join('')}</div>` : '');
  }
  Shell.extend.settings(section);
  Shell.extend.where(native ? 'in this app' : 'in this browser');

  /* ---------- the website ---------- */
  if (!native) {
    addEventListener('beforeinstallprompt', e => { installEv = e; });
    addEventListener('appinstalled', () => { installEv = null; });
    Shell.extend.act('app-install', async () => {
      const ev = installEv;
      if (!ev) return;
      installEv = null;
      Shell.closeSheet();
      try {
        await ev.prompt();
        const r = await ev.userChoice;
        if (r && r.outcome === 'accepted') Shell.toast('Installing. Turnaround will be on your home screen.');
      } catch (e) { Shell.toast('Your browser’s menu can install it: look for Install app.'); }
    });
    /* offline play and quick updates; only on a real website, never from a file or inside another page */
    const served = location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if ('serviceWorker' in navigator && served && window.top === window) {
      const reg = () => navigator.serviceWorker.register('./sw.js').catch(() => { /* still plays online */ });
      if (document.readyState === 'complete') reg(); else addEventListener('load', reg);
    }
    return;
  }

  /* ---------- the Android app ---------- */
  /* the launch screen stays until the first screen is drawn in the right font */
  const ready = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1200))]);
  ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
    Splash.hide().catch(() => {});
    /* the first screen is up: this page works, so the native side stops counting its starts */
    if (Live) Live.ok().catch(() => {});
  })));

  /* back: close a sheet, then leave a game, then put the app away (as Android does for home screens) */
  App.addListener('backButton', () => {
    if (Shell.sheetOpen) Shell.closeSheet();
    else if (Shell.view !== 'today') Shell.home();
    else App.minimizeApp().catch(() => App.exitApp());
  });

  /* copying: the WebView's clipboard can refuse, the native one doesn't */
  const write = text => Clip.write({ string: String(text) });
  try {
    if (navigator.clipboard) navigator.clipboard.writeText = write;
    if (!navigator.clipboard || navigator.clipboard.writeText !== write) Object.defineProperty(navigator, 'clipboard', { value: { writeText: write }, configurable: true });
  } catch (e) { /* the game's own fallback shows the text to copy by hand */ }

  /* sharing the picture scorecard: the native share sheet, through ShareImagePlugin (an APK made since it arrived;
     older ones fall back to the browser's own sharing, or saving the picture) */
  if (native && capx.Capacitor.isPluginAvailable('ShareImage')) {
    const SI = plugin('ShareImage');
    const b64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
    Shell.setShare(async o => { await SI.share({ data: await b64(o.blob), name: o.name, text: o.text, title: o.title }); });
  } else if (native && site) {
    Shell.setShare(null, `To share the picture straight from the app, <a href="${esc(site)}get/" target="_blank" rel="noopener">get the latest app</a> and install it over this one. You keep your games.`);
  }


  /* ---------- the home-screen widget: today's case played or not, and the streak ---------- */
  let widgetSync = () => {};
  if (Wid) {
    /* the phone's local day number, the same count the native side makes */
    const localDay = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
    let last = '';
    widgetSync = () => {
      try {
        if (Shell.today() !== Shell.real) return; /* a day picked in test mode isn't today: the widget is about the real day */
        const o = { day: localDay(), played: !!Shell.counted(Shell.today()), streak: Shell.streak() };
        const k = JSON.stringify(o);
        if (k !== last) { last = k; Wid.update(o).catch(() => {}); }
      } catch (e) { /* the widget is a nicety */ }
    };
    Shell.extend.settings(() => `<p class="sethead">Widget</p><div class="setlist"><button type="button" class="switchrow app-row" data-act="widget-pin"><span class="sw-txt"><b>Home-screen widget</b><span id="widget-d">Shows whether today’s case is played and your streak. Tap to add it.</span></span><span class="app-go" aria-hidden="true">${ic('down', 20)}</span></button></div>`);
    Shell.extend.act('widget-pin', async () => {
      let asked = false;
      try { asked = (await Wid.pin()).asked; } catch (e) { asked = false; }
      const d = document.getElementById('widget-d');
      if (!asked && d) d.textContent = 'Press and hold an empty spot on your home screen, tap Widgets, then pick Turnaround.';
    });
    setTimeout(widgetSync, 600);
    addEventListener('visibilitychange', widgetSync);
    setInterval(widgetSync, 60000);
  }

  /* Updates. At launch (and on coming back after a few hours) the website's version.json says what is newest:
       - a newer page: downloaded by the native side, checked, and used from the next start (or when you come back to
         the app, or at once from Settings). No install, nothing to do.
       - a newer app file (offered as a download link in Settings; quietly unless this page needs a newer native side).
     Offline, or with the site unreachable, nothing happens and the app plays as it is. */
  const toNum = n => Number(n) || 0;
  async function loadInfo() {
    if (!Live) return;
    try { info = await Live.getInfo(); } catch (e) { info = null; }
  }
  /* an app file is wanted when the page needs a newer native side than this app has; a newer one besides is offered quietly */
  const wantApk = v => {
    if (!v || !v.apk || !info) return null;
    const required = toNum(v.nativeApi) > toNum(info.nativeApi);
    return required || toNum(v.build) > toNum(info.versionCode) ? { version: String(v.version), required } : null;
  };
  function tell(text) {
    if (P.told === text || Shell.view !== 'today' || Shell.sheetOpen) return;
    P.told = text; keep();
    Shell.toast(text, 7000);
  }
  async function check() {
    if (!site) return;
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
      const r = await fetch(site + 'version.json', { cache: 'no-store', signal: ctl.signal });
      clearTimeout(t);
      if (!r.ok) return;
      const v = await r.json();
      P.remote = { version: String(v.version), build: toNum(v.build), apk: v.apk ? String(v.apk) : null, nativeApi: toNum(v.nativeApi) || 1,
        apkSha256: v.apkSha256 ? String(v.apkSha256) : '', apkSize: toNum(v.apkSize) };
      P.checked = Date.now(); keep();
      if (!Live) {
        /* an app from before live updates: the plain download link, as ever */
        apk = v.apk && toNum(v.build) > toNum(B.build) ? { version: P.remote.version, required: false } : null;
        if (apk) tell(`Version ${esc(apk.version)} of Turnaround is out. Settings has the download.`);
        return;
      }
      if (!info) await loadInfo();
      apk = wantApk(v);
      if (apk && apk.required) { tell(`Version ${esc(apk.version)} needs a new app file. Settings has the update.`); return; }
      if (v.live && toNum(v.live.build) > toNum(B.build) && !staged) {
        const r2 = await Live.stage({ site });
        if (r2 && r2.status === 'staged') {
          staged = { version: String(r2.version || v.version), build: toNum(r2.build) };
          tell(`Version ${esc(staged.version)} is ready. It opens by itself next time.`);
        }
      }
    } catch (e) { /* offline: try again later */ }
  }
  if (Live) {
    Shell.extend.act('live-apply', async () => {
      Shell.closeSheet();
      try { await Live.apply(); } catch (e) { Shell.toast('Couldn’t switch just now. It opens by itself next time.'); }
    });
  }
  setTimeout(async () => {
    await loadInfo();
    /* what the last check found, until this one answers */
    const r = P.remote;
    if (r && Live) apk = wantApk(r);
    else if (r && r.apk && toNum(r.build) > toNum(B.build)) apk = { version: r.version, required: false };
    check();
  }, 2500);
  App.addListener('appStateChange', s => {
    remindSync(); /* put away after playing: the next reminder moves to tomorrow */
    widgetSync(); /* put away after playing: the widget shows the new state */
    if (!s.isActive) return;
    /* coming back to the app: a page that was downloaded while it was away can start now. Not in the middle of the
       tutorial, though: a new player would land back on Today with it half done */
    if (staged && Live && !Shell.sheetOpen && Shell.view !== 'tut') Live.apply().catch(() => {});
    else if (Date.now() - (P.checked || 0) > 6 * 3600e3) check();
  });
})();
