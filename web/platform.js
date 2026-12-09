/* Turnaround: the website and app layer. scripts/build-web.js adds this after the game's own script, so U, Store
   and Shell already exist. It never changes how a game plays.
   Website: registers the service worker (offline play, new versions as soon as you're online) and offers to install.
   Android app (Capacitor): hides the launch screen once the first screen is drawn, makes the back button close
   sheets and games, copies through the native clipboard, and keeps itself up to date: new pages arrive as live
   updates (android/.../LiveUpdatePlugin.java) and a new native side as a new APK, downloaded and installed from here. */
(() => {
  const B = window.TURNAROUND_BUILD || { version: 'dev', build: 0, date: '', site: '', apk: false };
  const { esc, ic } = U;
  const capx = window.capacitorExports;
  const native = !!(capx && capx.Capacitor && capx.Capacitor.isNativePlatform());
  const plugin = name => (native ? capx.registerPlugin(name) : null);
  const App = plugin('App'), Splash = plugin('SplashScreen'), Clip = plugin('Clipboard');
  /* the update plugin only exists in an APK made since live updates arrived; older ones keep the plain download link */
  const Live = native && capx.Capacitor.isPluginAvailable('LiveUpdate') ? plugin('LiveUpdate') : null;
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
  function section() {
    const rows = [];
    if (native) {
      if (staged) rows.push(row(txt(`Version ${esc(staged.version)} is ready`, 'It opens by itself next time. Tap to use it now. Your games stay.') + go('down'), 'type="button" data-act="live-apply"'));
      if (apk && Live) rows.push(row(txt(`Update the app to ${esc(apk.version)}`, apk.required
        ? 'This needs the newer app. It downloads here and Android asks once before installing it. Your games stay.'
        : 'Optional. The newest app file, downloaded here. Android asks once before installing it. Your games stay.', 'apk-desc') + go('down'), 'type="button" data-act="apk-install"'));
      else if (apk) rows.push(row(txt(`Get version ${esc(apk.version)}`, 'Downloads the new app. Open the file to install it over this one. Your games stay.') + go('down'),
        `href="${esc(site + (P.remote && P.remote.apk || 'turnaround.apk'))}" target="_blank" rel="noopener"`, 'a'));
    } else if (!standalone()) {
      if (installEv) rows.push(row(txt('Install the app', 'Adds Turnaround to your home screen. It works offline and keeps your games.') + go('down'), 'type="button" data-act="app-install"'));
      else if (ios) rows.push(row(txt('Add it to your Home Screen', 'In Safari, tap Share, then Add to Home Screen. It works offline and keeps your games.'), 'aria-label="Add it to your Home Screen: in Safari, tap Share, then Add to Home Screen."', 'div'));
      if (android && B.apk) rows.push(row(txt('Download the Android app', 'The free APK file, no Play Store needed. It keeps its own saved games.') + go('down'),
        'href="./turnaround.apk" download="turnaround.apk"', 'a'));
    }
    const when = B.date ? ` · ${esc(B.date)}` : '';
    const state = native && P.remote && !rows.length ? ' · up to date' : '';
    return `<p class="small app-ver">Version ${esc(B.version)}${when}${state}</p>`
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

  /* Updates. At launch (and on coming back after a few hours) the website's version.json says what is newest:
       - a newer page: downloaded by the native side, checked, and used from the next start (or when you come back to
         the app, or at once from Settings). No install, nothing to do.
       - a newer app file, only when this page needs a newer native side than the installed app has (nativeApi), or
         when you ask for it: downloaded here, then handed to Android's installer.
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
    const bar = pct => { const el = document.getElementById('apk-desc'); if (el) el.textContent = pct; };
    Live.addListener('apkProgress', e => { if (e && e.total > 0) bar(`Downloading… ${Math.min(100, Math.round(100 * e.done / e.total))}%`); });
    Live.addListener('installResult', e => {
      if (e && e.status === 'failed') { apkBusy = false; bar('Android couldn’t install it' + (e.message ? ` (${esc(e.message)})` : '') + '. Tap to try again.'); }
      else if (e && e.status === 'prompted') bar('Android is asking. Choose Update to finish.');
    });
    Shell.extend.act('apk-install', async () => {
      const v = P.remote;
      if (apkBusy || !v || !v.apk) return;
      apkBusy = true;
      try {
        let st = info && info.apkReady && P.apkFile === v.build ? { status: 'downloaded' } : null;
        if (!st) {
          bar('Downloading…');
          st = await Live.downloadApk({ url: site + v.apk, sha256: v.apkSha256, size: v.apkSize });
        }
        if (st.status !== 'downloaded') {
          bar(st.status === 'old' ? 'You already have the newest app.' : 'The download didn’t work' + (st.message ? ` (${esc(st.message)})` : '') + '. Tap to try again.');
          apkBusy = false;
          return;
        }
        P.apkFile = v.build; keep();
        info = await Live.getInfo().catch(() => info);
        const r = await Live.installApk();
        if (r.status === 'needsPermission') { bar('Android needs your OK once: allow Turnaround to install apps, then come back and tap this again.'); apkBusy = false; }
        else if (r.status === 'installing') { bar('Installing…'); setTimeout(() => { apkBusy = false; }, 15000); }
        else { bar('Couldn’t start the install' + (r.message ? ` (${esc(r.message)})` : '') + '. Tap to try again.'); apkBusy = false; }
      } catch (e) { bar('Couldn’t update just now. Tap to try again.'); apkBusy = false; }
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
    if (!s.isActive) return;
    /* coming back to the app: a page that was downloaded while it was away can start now */
    if (staged && Live && !Shell.sheetOpen) Live.apply().catch(() => {});
    else if (Date.now() - (P.checked || 0) > 6 * 3600e3) check();
  });
})();
