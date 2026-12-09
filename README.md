# Turnaround

[![CI](https://github.com/Umbrit/turnaround/actions/workflows/ci.yml/badge.svg)](https://github.com/Umbrit/turnaround/actions/workflows/ci.yml)
[![Release](https://github.com/Umbrit/turnaround/actions/workflows/release.yml/badge.svg)](https://github.com/Umbrit/turnaround/actions/workflows/release.yml)
[![Latest APK](https://img.shields.io/github/v/release/Umbrit/turnaround?label=Android%20app&color=2448ff)](https://github.com/Umbrit/turnaround/releases/latest)

A free daily business puzzle game. Rescue one made-up company a day in **The Daily Case**, then play quick extras:
Jargon, Shockwave, Breakpoint and Cash Gap, with The Mix, Pecking Order, Staffroom and Shortcut on the way.

**Play it:** https://umbrit.github.io/turnaround/

**Android app:** [download the APK](https://umbrit.github.io/turnaround/turnaround.apk), or pick a version from [Releases](https://github.com/Umbrit/turnaround/releases). No Play Store needed.

| To | Run |
| --- | --- |
| Build everything | `npm ci && npm run build`: `dist/index.html` (the game, one page), `site/` (the website), `www/` (the Android app's page) |
| Test everything | `npm test` (content checks, every game at seven screen sizes, the website and app page); `node test/live.js` checks the live site |
| Try the website | `npm run serve`, then open http://localhost:8080/turnaround/ |
| Build a test APK | `npm run android:build` (needs the Android SDK; CI does this on every pull request) |
| Redraw the icons | `npm run icons` |

Every merge to `main` runs the checks, then publishes the website on GitHub Pages and a signed APK as a new release.
How to make a change: [CONTRIBUTING.md](CONTRIBUTING.md). How the Android app is built, signed and updated: [docs/ANDROID.md](docs/ANDROID.md).

Every company and person in Turnaround is made up.

---

## The game

One page that holds the whole daily game: a Today screen, The Daily Case (a week of 7 cases), the four launch
extras (Jargon, Shockwave, Breakpoint, Cash Gap) and starting versions of the newer mini games.
`node build.js` inlines everything into `dist/index.html`; `scripts/build-web.js` then wraps that page into the website and the Android app.

## Layout

| Path | What it is |
| --- | --- |
| `src/index.template.html` | The page shell: app bar, view, sheet, toast. CSS and JS are dropped in by the build. |
| `src/core.js` | `U` (helpers, icons), `Store` (saves in localStorage, key `turnaround.app.v1`), `Shell` (app bar, sheets, settings, Fund, streak, test mode, moving between games). |
| `src/hub.js` | The Today screen: date, week strip, case card, extras, More games. |
| `src/extras.js` | `XG`: the parts every quick game shares (how-to sheet, result block, share squares, practice flag). |
| `src/order.js` | `ORDER(n, seed)`: a fixed shuffle from a text seed, so an option's position never gives the answer away. |
| `src/case/` | The Daily Case: `engine.js` (the six-month sim and scoring), `cases.js` (numbers), `words.js` (all text), `art.js` (pictures), `game.js` (screens). |
| `src/jargon/` | Jargon: 287-term glossary and 28 daily puzzles (`words.js`), matching and reveals (`engine.js`), screens (`game.js`). |
| `src/shock/`, `src/brk/` | Shockwave and Breakpoint: `data.js` (7 days each) and `game.js`. |
| `src/gap/` | Cash Gap: `calc.js` (the forecast maths, solver and hints), `data.js` (7 forecasts), `game.js`. |
| `src/mix/`, `src/rank/`, `src/staff/`, `src/path/` | Starting versions, each `data.js` + `game.js`: The Mix (4 launches), Pecking Order (4 measures), Staffroom (3 days), Shortcut (3 projects). |
| `src/css/` | `base.css` (tokens, buttons, sheets), `hub.css`, `extras.css`, then one file per game. Each game's CSS is scoped to its view (`.v-gap ...`) by the build. |

Each content file ends with `if (typeof module !== 'undefined') module.exports = ...` so the Node tests can load it; the build strips that line.

## Tests

- `node test/solve.js`, `node test/check.js`, `node test/art.js`: the case week (best lines score 100, text, pictures).
- `node test/jargon-validate.js`: the Jargon word bank.
- `node test/extras-validate.js`: content of the extras and the starting versions: levels, text lengths, unique firm names (Daily Case companies included), every Cash Gap blank solvable, numbers narrow enough for a 360px phone, one fit per P in The Mix and spread across positions, no ties or near-ties in Pecking Order and the top firm starting somewhere new each day, one critical path in Shortcut that isn't a straight row, and no arrow running through a task box.
- `node test/day.js [WxH]`: a whole day in headless Chrome: welcome, all five games won, Fund +£10,000, streak 1, day share text, reload, test mode.
- `node test/fit.js [sizes] [games]`: every screen of every game (all nine) at 7 sizes; nothing may spill, and only the case's move list (and its desktop brief board) may scroll. `DARK=1` adds dark mode. The short scripts in `test/play/` play each quick game (a miss or two, then a win); Shortcut's also checks every task name fits its box.

UI tests need Playwright (`/opt/node22/lib/node_modules/playwright`) and Chrome.

## Rules worth knowing

- Day 0 is Monday 7 December 2026. Each day's games come from `i % 7` (the newer games from `i % length`).
- Test mode (on by default in this build): tap any day of the week and it plays as today, counting towards the Fund and streak.
  Off: future days lock, past days are practice.
- Only the Daily Case moves the Fund. Extras count towards the day ("Day done") and the day's share text; the newer games don't yet.
- Cash Gap uses four months, not six, so the table fits a phone without scrolling; negatives are shown in brackets, like exam papers.

## The starting versions (under More games)

They have a Preview badge, save like the others, and don't count towards the day, streak or Fund yet.

- **The Mix**: a launch and its target customer; pick one option for each of the 4 Ps. Four tries; each P says fit, close or miss, and fits lock in. Options show in a fixed shuffle per launch.
- **Pecking Order**: five firms and two lines of their accounts; put them in order by one measure (gross margin, net margin, current ratio, ROCE). Tap two firms to swap; three tries; right places lock in.
- **Staffroom**: three people say what's on their mind; name the idea behind it (motivation theory, leadership style or pay method), then the best move. One go each, with the reason straight after. Ideas always show in the same teaching order; moves in a fixed shuffle.
- **Shortcut**: a project as a network of tasks; tap the critical path. Three tries; critical tasks you pick lock in; at the end every other task shows its spare days (float). Arrows are drawn at the diagram's real size, and one that skips a column runs along its own row.
