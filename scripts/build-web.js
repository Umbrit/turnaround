// Wrap the built game (dist/index.html, from `node build.js`) into the two things people install:
//   site/  the website: a PWA with its own fonts, icons, manifest, service worker, version.json and 404 page
//   www/   the Android app's files: the same page with the Capacitor runtime, which `npx cap sync` copies into the APK
// The game itself is untouched: this only adds a <head> block, the platform layer (web/platform.js) and files around it.
// Settings come from package.json ("turnaround") and the environment:
//   TURNAROUND_BUILD   build number (CI's run number; 0 locally)    TURNAROUND_COMMIT  git commit (optional)
//   TURNAROUND_APK=1   the website will carry turnaround.apk (the release workflow adds the file after the Android build)
//   TURNAROUND_SITE    the website's address, if not package.json's turnaround.site
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const P = (...a) => path.join(ROOT, ...a);
const pkg = JSON.parse(fs.readFileSync(P('package.json'), 'utf8'));
const cfg = pkg.turnaround || {};

const build = Math.max(0, parseInt(process.env.TURNAROUND_BUILD || '0', 10) || 0);
const site = (process.env.TURNAROUND_SITE || cfg.site || '').replace(/\/?$/, '/');
const version = build ? pkg.version.replace(/\.\d+$/, '') + '.' + build : pkg.version + '-dev';
const now = new Date();
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const date = `${now.getUTCDate()} ${MON[now.getUTCMonth()]} ${now.getUTCFullYear()}`;
/* nativeApi: the version of the app's native side (android/.../LiveUpdatePlugin.java, NATIVE_API) this page needs.
   Raise it, together with that constant, only when the page starts needing something a new APK adds. Until then
   every release reaches installed apps by itself, as a live update of the page (see docs/ANDROID.md). */
const nativeApi = Number.isInteger(cfg.nativeApi) ? cfg.nativeApi : 1;
const INFO = { version, build, date, commit: (process.env.TURNAROUND_COMMIT || '').slice(0, 12), site, apk: process.env.TURNAROUND_APK === '1', nativeApi };

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const must = (cond, msg) => { if (!cond) { console.error('build-web: ' + msg); process.exit(1); } };

/* ---------- the page ---------- */
must(fs.existsSync(P('dist/index.html')), 'dist/index.html is missing: run `node build.js` first (or `npm run build`)');
const page = fs.readFileSync(P('dist/index.html'), 'utf8');
/* the Google Fonts links are swapped for the bundled Rubik, so the website and app work offline and ask nobody else for anything */
const GF = /[ \t]*<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\n<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\n<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?[^"]*">\n/;
must(GF.test(page), 'could not find the Google Fonts links in dist/index.html (did src/index.template.html change?)');
must(page.includes('</head>') && page.includes('</body>'), 'dist/index.html has no </head> or </body>');
must(!page.includes('/*__'), 'dist/index.html still has a build placeholder in it');

const RANGES = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
};
const fontCSS = ['latin-ext', 'latin'].flatMap(sub => ['normal', 'italic'].map(st =>
  `@font-face{font-family:Rubik;font-style:${st};font-weight:300 900;font-display:swap;src:url(fonts/rubik-${sub}-wght-${st}.woff2) format("woff2");unicode-range:${RANGES[sub]}}`)).join('\n');
const FONT_FILES = fs.readdirSync(P('web/fonts')).filter(f => /\.(woff2|txt)$/.test(f));

/* small additions for both builds: safe areas at the foot of scrolling screens, and the settings rows of web/platform.js */
const PLATFORM_CSS = [
  'body:not(.fit) .view{padding-bottom:env(safe-area-inset-bottom,0px)}',
  'a.switchrow{text-decoration:none}',
  '.app-row .app-go{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:999px;background:var(--blue);color:var(--on-blue);border:2px solid var(--line)}',
  'div.app-row{cursor:default}div.app-row:hover{background:var(--card)}',
  '.app-ver{margin:8px 0 0}'
].join('\n');
const APP_CSS = 'button,.switchrow,.top{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}';

const platformJS = fs.readFileSync(P('web/platform.js'), 'utf8');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

function wrap(target) {
  const head = [];
  head.push(`<link rel="preload" href="fonts/rubik-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`);
  head.push(`<style>\n${fontCSS}\n${PLATFORM_CSS}${target === 'app' ? '\n' + APP_CSS : ''}\n</style>`);
  if (target === 'web') {
    const desc = (page.match(/<meta name="description" content="([^"]*)">/) || [])[1] || '';
    const title = cfg.title || 'Turnaround';
    head.push(
      `<link rel="manifest" href="manifest.webmanifest">`,
      `<link rel="icon" href="icons/favicon.svg" type="image/svg+xml">`,
      `<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">`,
      `<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">`,
      `<meta name="theme-color" content="#121212" media="(prefers-color-scheme: dark)">`,
      `<meta name="apple-mobile-web-app-capable" content="yes">`,
      `<meta name="mobile-web-app-capable" content="yes">`,
      `<meta name="apple-mobile-web-app-title" content="Turnaround">`,
      `<meta name="apple-mobile-web-app-status-bar-style" content="default">`,
      cfg.searchEngines ? '' : `<meta name="robots" content="noindex">`,
      site ? `<link rel="canonical" href="${esc(site)}">` : '',
      `<link rel="alternate" type="text/plain" href="llms-full.txt" title="Plain-text description for AI assistants">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="Turnaround">`,
      `<meta property="og:title" content="${esc(title)}">`,
      `<meta property="og:description" content="${esc(desc)}">`,
      site ? `<meta property="og:url" content="${esc(site)}">` : '',
      site ? `<meta property="og:image" content="${esc(site)}og.png">` : '',
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="Turnaround: the daily business puzzle game">`,
      `<meta name="twitter:card" content="summary_large_image">`
    );
  }
  head.push(`<script>window.TURNAROUND_BUILD=${json({ ...INFO, target })}</script>`);
  /* the theme-color for dark mode must come before the page's own (yellow) one, which has no media query */
  let html = page.replace(GF, '');
  const themeDark = head.find(h => h.includes('theme-color'));
  if (themeDark) html = html.replace('<meta name="theme-color"', () => themeDark + '\n<meta name="theme-color"');
  html = html.replace('</head>', () => head.filter(Boolean).filter(h => h !== themeDark).join('\n') + '\n</head>');
  const runtime = target === 'app' ? `<script>\n${fs.readFileSync(P('node_modules/@capacitor/core/dist/capacitor.js'), 'utf8').replace(/\n\/\/# sourceMappingURL=.*$/m, '')}\n</script>\n` : '';
  html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, () => `${runtime}<script>\n${platformJS}\n</script>\n</body>`);
  return html;
}

/* ---------- files ---------- */
const copyDir = (from, to, filter = () => true) => {
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from)) {
    const s = path.join(from, f), d = path.join(to, f);
    if (fs.statSync(s).isDirectory()) copyDir(s, d, filter); else if (filter(f)) fs.copyFileSync(s, d);
  }
};
const fresh = d => { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); };
const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

/* the website */
const SITE = P('site');
fresh(SITE);
write(path.join(SITE, 'index.html'), wrap('web'));
copyDir(P('web/fonts'), path.join(SITE, 'fonts'), f => FONT_FILES.includes(f));
copyDir(P('web/icons'), path.join(SITE, 'icons'), f => /\.(png|svg)$/.test(f));
if (fs.existsSync(P('web/screenshots'))) copyDir(P('web/screenshots'), path.join(SITE, 'screenshots'), f => /\.png$/.test(f));
fs.copyFileSync(P('web/og.png'), path.join(SITE, 'og.png'));
const scope = site ? new URL(site).pathname : '/';
const manifest = {
  id: scope,
  name: 'Turnaround',
  short_name: 'Turnaround',
  description: 'A free daily business puzzle game. Rescue one made-up company a day, then play four quick extras.',
  lang: 'en-GB',
  dir: 'ltr',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#ffd84d',
  theme_color: '#ffd84d',
  categories: ['games', 'education', 'puzzle'],
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    { src: 'icons/monochrome-512.png', sizes: '512x512', type: 'image/png', purpose: 'monochrome' }
  ],
  shortcuts: [
    { name: 'Today’s case', short_name: 'Case', url: './#case', icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }] },
    { name: 'Jargon', short_name: 'Jargon', url: './#jargon', icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }] }
  ]
};
const shots = [['phone.png', 'narrow', 'Today’s case and the four quick games'], ['wide.png', 'wide', 'Turnaround on a computer']];
for (const [f, form, label] of shots) {
  const fp = P('web/screenshots', f);
  if (!fs.existsSync(fp)) continue;
  const b = fs.readFileSync(fp); /* PNG size from the IHDR chunk */
  (manifest.screenshots = manifest.screenshots || []).push({ src: 'screenshots/' + f, sizes: `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`, type: 'image/png', form_factor: form, label });
}
write(path.join(SITE, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
/* the service worker keeps a copy of everything the page needs; a new version gets a new cache name */
const precache = ['./', 'manifest.webmanifest', ...FONT_FILES.filter(f => f.endsWith('.woff2')).map(f => 'fonts/' + f),
  'icons/favicon.svg', 'icons/favicon-32.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png', 'icons/monochrome-512.png', 'icons/apple-touch-icon.png'];
for (const f of precache.slice(1)) must(fs.existsSync(path.join(SITE, f)), `the service worker would cache ${f}, which isn't in site/`);
const crypto = require('crypto');
const hash = crypto.createHash('sha256');
for (const f of ['index.html', ...precache.slice(1)]) hash.update(fs.readFileSync(path.join(SITE, f)));
const cacheId = `${version}-${hash.digest('hex').slice(0, 10)}`;
write(path.join(SITE, 'sw.js'), fs.readFileSync(P('web/sw.js'), 'utf8').replace("'__CACHE__'", () => JSON.stringify(cacheId)).replace("['__PRECACHE__']", () => JSON.stringify(precache)));
/* the Android app's page, also served from the site (app/): installed apps fetch it as a live update. version.json lists
   every file with its hash, so an app only ever uses a complete set that matches (scripts/add-apk-info.js adds the APK's own hash later). */
const WWW = P('www');
fresh(WWW);
write(path.join(WWW, 'index.html'), wrap('app'));
copyDir(P('web/fonts'), path.join(WWW, 'fonts'), f => FONT_FILES.includes(f));
/* shown instead of the game on a phone whose WebView is too old for it (android.minWebViewVersion in capacitor.config.json) */
write(path.join(WWW, 'update-webview.html'), fs.readFileSync(P('web/update-webview.html'), 'utf8')
  .replace('__SITE__', () => esc(site)).replace('__SITE_TEXT__', () => esc(site.replace(/^https?:\/\//, '').replace(/\/$/, ''))));
const listFiles = (dir, rel = '') => fs.readdirSync(path.join(dir, rel)).sort().flatMap(f => {
  const r = rel ? rel + '/' + f : f;
  return fs.statSync(path.join(dir, r)).isDirectory() ? listFiles(dir, r) : [r];
});
const liveFiles = listFiles(WWW).map(f => {
  const b = fs.readFileSync(path.join(WWW, f));
  return { path: f, size: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') };
});
copyDir(WWW, path.join(SITE, 'app'));
write(path.join(SITE, 'version.json'), JSON.stringify({ version, build, date, commit: INFO.commit, apk: INFO.apk ? 'turnaround.apk' : null, nativeApi, live: { build, files: liveFiles } }, null, 2) + '\n');
/* the download page (site/get/): what to send people to. Its own page, so the game at the site root and its service worker are untouched */
const AI0 = require('./build-ai.js').build({ site, apk: INFO.apk, version });
const landing = fs.readFileSync(P('web/landing.html'), 'utf8')
  .replace('__AI__', () => `<link rel="alternate" type="text/plain" href="../llms-full.txt" title="Plain-text description for AI assistants">\n<script type="application/ld+json">${json(AI0.ld)}</script>\n`)
  .replace('__FONTS__', () => fontCSS.replace(/url\(fonts\//g, 'url(../fonts/'))
  .replace('__ROBOTS__', () => cfg.searchEngines ? '' : '<meta name="robots" content="noindex">\n')
  .replace(/__LANDING__/g, () => esc(site + 'get/'))
  .replace(/__SITE__/g, () => esc(site));
must(!/__[A-Z]+__/.test(landing), 'web/landing.html still has a placeholder');
write(path.join(SITE, 'get/index.html'), landing);
copyDir(P('web/landing'), path.join(SITE, 'get/img'), f => /\.png$/.test(f));
write(path.join(SITE, '404.html'), fs.readFileSync(P('web/404.html'), 'utf8').replace('__SCOPE__', () => esc(scope)));
const AIBOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bingbot', 'Googlebot'];
write(path.join(SITE, 'robots.txt'), cfg.searchEngines
  ? `User-agent: *\nAllow: /\n\n${AIBOTS.map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${site}sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`);
if (cfg.searchEngines) write(path.join(SITE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[site, site + 'get/', site + 'llms.txt', site + 'llms-full.txt'].map(u => `<url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
/* for AI assistants: llms.txt convention, same for every visitor (scripts/build-ai.js) */
const AI = require('./build-ai.js').build({ site, apk: INFO.apk, version });
write(path.join(SITE, 'llms.txt'), AI.llms);
write(path.join(SITE, 'llms-full.txt'), AI.full);
write(path.join(SITE, '.nojekyll'), '');

const kb = f => (fs.statSync(f).size / 1024).toFixed(1) + ' KB';
if (require.main === module) console.log(`built site/ and www/: Turnaround ${version} (${date})${site ? ' for ' + site : ''}; site/index.html ${kb(path.join(SITE, 'index.html'))}, www/index.html ${kb(path.join(WWW, 'index.html'))}`);
module.exports = { INFO };
