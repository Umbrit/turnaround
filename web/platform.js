/* Turnaround: the website and app layer. scripts/build-web.js adds this after the game's own script, so U, Store
   and Shell already exist. It never changes how a game plays.
   Website: registers the service worker (offline play, new versions as soon as you're online) and offers to install.
   Android app (Capacitor): hides the launch screen once the first screen is drawn, makes the back button close
   sheets and games, copies through the native clipboard, and says when a newer version of the app is out. */
(() => {
  const B = window.TURNAROUND_BUILD || { version: 'dev', build: 0, date: '', site: '', apk: false };
  const { esc, ic } = U;
  const capx = window.capacitorExports;
  const native = !!(capx && capx.Capacitor && capx.Capacitor.isNativePlatform());
  const plugin = name => (native ? capx.registerPlugin(name) : null);
  const App = plugin('App'), Splash = plugin('SplashScreen'), Clip = plugin('Clipboard');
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
  let installEv = null, update = null;
  const row = (inner, attrs, tag = 'button') => `<${tag} class="switchrow app-row" ${attrs}>${inner}</${tag}>`;
  const txt = (title, desc) => `<span class="sw-txt"><b>${title}</b><span>${desc}</span></span>`;
  const go = icon => `<span class="app-go" aria-hidden="true">${ic(icon, 20)}</span>`;
  function section() {
    const rows = [];
    if (native) {
      if (update) rows.push(row(txt(`Get version ${esc(update.version)}`, 'Downloads the new app. Open the file to install it over this one. Your games stay.') + go('down'),
        `href="${esc(site + update.apk)}" target="_blank" rel="noopener"`, 'a'));
    } else if (!standalone()) {
      if (installEv) rows.push(row(txt('Install the app', 'Adds Turnaround to your home screen. It works offline and keeps your games.') + go('down'), 'type="button" data-act="app-install"'));
      else if (ios) rows.push(row(txt('Add it to your Home Screen', 'In Safari, tap Share, then Add to Home Screen. It works offline and keeps your games.'), 'aria-label="Add it to your Home Screen: in Safari, tap Share, then Add to Home Screen."', 'div'));
      if (android && B.apk) rows.push(row(txt('Download the Android app', 'The free APK file, no Play Store needed. It keeps its own saved games.') + go('down'),
        'href="./turnaround.apk" download="turnaround.apk"', 'a'));
    }
    const when = B.date ? ` · ${esc(B.date)}` : '';
    const state = native && P.remote && !update ? ' · up to date' : '';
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
  ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => Splash.hide().catch(() => {}))));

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

  /* a newer app: checked at launch and on coming back after a few hours; told once on the Today screen */
  const newer = v => (v && v.apk && Number(v.build) > Number(B.build || 0) ? v : null);
  function tell() {
    if (!update || P.told === update.build || Shell.view !== 'today' || Shell.sheetOpen) return;
    P.told = update.build; keep();
    Shell.toast(`Version ${esc(update.version)} of Turnaround is out. Settings has the download.`, 7000);
  }
  async function check() {
    if (!site) return;
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
      const r = await fetch(site + 'version.json', { cache: 'no-store', signal: ctl.signal });
      clearTimeout(t);
      if (!r.ok) return;
      const v = await r.json();
      P.remote = { version: String(v.version), build: Number(v.build), apk: v.apk ? String(v.apk) : null };
      P.checked = Date.now(); keep();
      update = newer(P.remote);
      tell();
    } catch (e) { /* offline: try again later */ }
  }
  update = newer(P.remote);
  setTimeout(() => { tell(); check(); }, 2500);
  App.addListener('appStateChange', s => { if (s.isActive && Date.now() - (P.checked || 0) > 6 * 3600e3) check(); });
})();
