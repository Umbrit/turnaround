# Working on Turnaround

## The short version

1. Branch from `main`: `git switch -c my-change`.
2. Change the game in `src/` (or the website and app layer in `web/`), and add or update its checks in `test/`.
3. Build and test what you touched: `npm ci && npm run build`, then for example `npm run test:content`,
   `node test/fit.js 360x640,1280x800 jargon`, `node test/day.js` or `npm run test:web`. `npm test` runs everything.
4. Push and open a pull request to `main`. CI builds everything, checks the content, plays every game at seven
   screen sizes, checks the website and the app page, builds a test APK and plays it on Android emulators
   (`scripts/android-smoke.js`): Android 15 plays it through; Android 8, whose built-in WebView is too old for the
   game, must show the page that asks for a WebView update. The test APK and the emulators' screenshots are under
   the run's Artifacts; the APK installs beside the real app as "Turnaround Dev". To try other Android versions, run
   CI by hand from the Actions tab with a list of API levels, such as `[31, 33]`.
5. Merge when CI is green. Merging publishes: the website updates within a few minutes and a new Android
   release appears on the Releases page.

Prefer small pull requests that each do one thing. If two branches touch the same file, merge `main` into yours
and rerun the tests before you merge.

## Where things live

| Path | What it is |
| --- | --- |
| `build.js`, `src/`, `test/` | The game, one self-contained page (`dist/index.html`). See the README for its layout and rules. |
| `web/` | The website and app layer: `platform.js` (service worker, install, Android back button, clipboard, update notice), `sw.js`, `404.html`, the bundled Rubik font, icons, link preview and install screenshots. |
| `scripts/build-web.js` | Wraps `dist/index.html` into `site/` (the website, a PWA) and `www/` (the page inside the APK). |
| `scripts/make-icons.js`, `scripts/icon-svg.js` | Draw every icon, the link preview, Android's launcher icons and launch screen. Results are committed; run `npm run icons` after changing the logo. |
| `scripts/serve.js` | `npm run serve`: the website on http://localhost:8080/turnaround/, the way GitHub Pages serves it. |
| `android/` | The Capacitor Android project: icon, launch screen, phones held upright, signing. See [docs/ANDROID.md](docs/ANDROID.md). |
| `worker/` | The free Pitch judge: a Cloudflare Worker that holds the OpenRouter key. See `worker/README.md`. |
| `.github/workflows/` | `ci.yml` (every pull request) and `release.yml` (every merge to `main`). |

## Rules worth knowing

- `node build.js` must keep producing one self-contained `dist/index.html`, and `src/index.template.html` must keep its
  Google Fonts links as they are: the web build swaps them for the bundled font, and stops with a clear message if it
  can't find them.
- The game talks to the website and app layer only through `Shell.extend` in `src/core.js` (a block in settings,
  its own buttons, how saved games are described). Games themselves need no changes to work in the app.
- New content (cases, puzzles, games) needs nothing on the Android side: the next release carries it, and installed apps
  download it by themselves (live updates, docs/ANDROID.md). Only a change to `android/` or a new native plugin needs a new
  APK: raise `turnaround.nativeApi` in `package.json` and `NATIVE_API` in `LiveUpdatePlugin.java` together.
- A new UI test script? Add it to the matrix in `.github/workflows/ci.yml`, or CI won't run it.
- Saved games live in `localStorage` under `turnaround.app.v1`. If you change their shape, migrate old saves in `Store`
  (`src/core.js`), or players lose their streaks and Fund.
- Versions are `1.0.<build>`, where the build is the Release workflow's run number. For a bigger release, change the
  first two numbers of `version` in `package.json`.
- Never commit `dist/`, `site/`, `www/` or an unlocked signing key; `.gitignore` covers them.

## UI tests on your own computer

The UI tests load Playwright from `/opt/node22/lib/node_modules/playwright` and Chrome from `/usr/bin/google-chrome`,
as Claude's cloud environment has them. CI links its own Playwright to that path. On your computer, do the same
(`npm ci`, then link `node_modules/playwright` there), or point `CHROME` at your Chrome for `test/web.js` and
`scripts/make-icons.js`, which find Playwright in `node_modules` first.
