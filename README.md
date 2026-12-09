# Turnaround

[![CI](https://github.com/Umbrit/turnaround/actions/workflows/ci.yml/badge.svg)](https://github.com/Umbrit/turnaround/actions/workflows/ci.yml)
[![Release](https://github.com/Umbrit/turnaround/actions/workflows/release.yml/badge.svg)](https://github.com/Umbrit/turnaround/actions/workflows/release.yml)
[![Latest APK](https://img.shields.io/github/v/release/Umbrit/turnaround?label=Android%20app&color=2448ff)](https://github.com/Umbrit/turnaround/releases/latest)

A free daily business puzzle game. Rescue one made-up company a day in **The Daily Case**, then play quick extras:
Jargon, Shockwave, Breakpoint and Cash Gap. Four more daily games, The Mix, Pecking Order, Staffroom and Shortcut,
wait under More games for anyone who wants them.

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
extras (Jargon, Shockwave, Breakpoint, Cash Gap) and four more daily games with 28 days each (The Mix, Pecking
Order, Staffroom, Shortcut).
`node build.js` inlines everything into `dist/index.html`; `scripts/build-web.js` then wraps that page into the website and the Android app.

## Layout

| Path | What it is |
| --- | --- |
| `src/index.template.html` | The page shell: app bar, view, sheet, toast. CSS and JS are dropped in by the build. |
| `src/core.js` | `U` (helpers, icons), `Store` (saves in localStorage, key `turnaround.app.v1`), `Shell` (app bar, sheets, settings, Fund, streak, test mode, moving between games). |
| `src/hub.js` | The Today screen: date, week strip, case card, extras, More games. |
| `src/extras.js` | `XG`: the parts every quick game shares (how-to sheet, result block, share squares, practice flag), and the stats sheet and streak for the four more games. |
| `src/order.js` | `ORDER(n, seed)`: a fixed shuffle from a text seed, so an option's position never gives the answer away. |
| `src/case/` | The Daily Case: `engine.js` (the six-month sim and scoring), `cases.js` (numbers), `words.js` (all text), `art.js` (pictures), `game.js` (screens). |
| `src/jargon/` | Jargon: 287-term glossary and 28 daily puzzles (`words.js`), matching and reveals (`engine.js`), screens (`game.js`). |
| `src/shock/`, `src/brk/` | Shockwave and Breakpoint: `data.js` (7 days each) and `game.js`. |
| `src/gap/` | Cash Gap: `calc.js` (the forecast maths, solver and hints), `data.js` (7 forecasts), `game.js`. |
| `src/mix/`, `src/rank/`, `src/staff/`, `src/path/` | The four more games, each `data.js` (28 days) + `game.js`: The Mix (launches), Pecking Order (sets of five firms), Staffroom (three people a day), Shortcut (projects). |
| `src/css/` | `base.css` (tokens, buttons, sheets), `hub.css`, `extras.css`, then one file per game. Each game's CSS is scoped to its view (`.v-gap ...`) by the build. |

Each content file ends with `if (typeof module !== 'undefined') module.exports = ...` so the Node tests can load it; the build strips that line.

## Tests

- `node test/solve.js`, `node test/check.js`, `node test/art.js`: the case week (best lines score 100, text, pictures).
- `node test/jargon-validate.js`: the Jargon word bank.
- `node test/extras-validate.js`: content of the extras and the four more games: 28 days each at the weekday levels, text lengths, unique firm and people names (Daily Case companies included), every Cash Gap blank solvable, numbers narrow enough for a 360px phone; in The Mix one fit, one close and one miss per P, with the fit spread across positions; in Pecking Order every figure exact at the precision shown, no ties or near-ties, at most one firm starting in its right place and the top firm starting somewhere new each day; in Staffroom four ideas per first question (always with the answer), words that never name it and the best move spread across positions; in Shortcut one critical path that isn't a straight row, no second path within two days of it, every lesson's day counts right, and no arrow running through a task box.
- `node test/day.js [WxH]`: a whole day in headless Chrome: welcome, all five games won, Fund +£10,000, streak 1, day share text, reload, test mode.
- `node test/fit.js [sizes] [games]`: every screen of every game (all nine) at 7 sizes; nothing may spill, and only the case's move list (and its desktop brief board) may scroll. `DARK=1` adds dark mode. The short scripts in `test/play/` play each quick game (a miss or two, then a win, or a loss where that screen is taller); Shortcut's also checks every task name fits its box.
- `node test/fit-days.js [sizes] [games] [days]`: all 28 days of the four more games, played through at 360x640 and 390x844, then again as practice and (The Mix) as a loss: every day's own words must fit every screen.

UI tests need Playwright (`/opt/node22/lib/node_modules/playwright`) and Chrome.

## Rules worth knowing

- Day 0 is Monday 7 December 2026. Each day's games come from `i % 7` (the newer games from `i % length`).
- Test mode (on by default in this build): tap any day of the week and it plays as today, counting towards the Fund and streak.
  Off: future days lock, past days are practice.
- Only the Daily Case moves the Fund. Extras count towards the day ("Day done") and the day's share text. The four
  more games are optional: they don't count towards Day done, but each keeps its own stats and streak (games played on
  their own day only), and a finished one adds its line to the day's share text.
- Cash Gap uses four months, not six, so the table fits a phone without scrolling; negatives are shown in brackets, like exam papers.

## The four more games (under More games)

28 days each, a new one every day from `i % 28`, at the weekday levels (gentle Monday, hardest Saturday). Each has a
stats sheet (the chart button in the app bar: played, win rate, streak, best streak and a chart of results), a
streak beside its result, share text (squares, score, level) and a Practice tag on earlier days, which never count.

- **The Mix**: a launch and its target customer; pick one option for each of the 4 Ps. Two tries: after the first,
  each P says fit, close or miss, and fits lock in. Every P has one fit, one close and one miss, so the second try is a
  real choice between the two left. Options show in a fixed shuffle per launch. Solved in two keeps the streak.
- **Pecking Order**: five firms and a few lines of their accounts; put them in order by one measure (margins, liquidity
  ratios, ROCE, gearing, payback, break-even, inventory turnover, elasticity and more). Tap two firms to swap; three tries; right places
  lock in. Solved in three keeps the streak.
- **Staffroom**: three people say what's on their mind; name the idea behind it (a motivation theory, leadership style,
  way to pay, one of Maslow's needs, a way to design a job, a kind of training, a contract or a word for how a firm is
  organised), then pick the best next move. One go each, with the reason straight after. Ideas always show in their
  kind's teaching order; moves in a fixed shuffle. 4 or more of 6 keeps the streak.
- **Shortcut**: a project as a network of tasks; tap the critical path. Three tries; critical tasks you pick lock in;
  at the end every other task shows its spare days (float). Arrows are drawn at the diagram's real size, and one that
  skips a column runs along its own row. Solved in three keeps the streak.
