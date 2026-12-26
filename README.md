# Turnaround

[![CI](https://github.com/Umbrit/turnaround/actions/workflows/ci.yml/badge.svg)](https://github.com/Umbrit/turnaround/actions/workflows/ci.yml)
[![Release](https://github.com/Umbrit/turnaround/actions/workflows/release.yml/badge.svg)](https://github.com/Umbrit/turnaround/actions/workflows/release.yml)
[![Latest APK](https://img.shields.io/github/v/release/Umbrit/turnaround?label=Android%20app&color=2448ff)](https://github.com/Umbrit/turnaround/releases/latest)

A free daily business puzzle game. Rescue one made-up company a day in **The Daily Case**, then play quick extras:
Jargon, Shockwave, Breakpoint and Cash Gap. Four more daily games, The Mix, Pecking Order, Staffroom and Shortcut,
wait under More games for anyone who wants them. Every Monday, **Rematch** brings back up to eight questions you got wrong.

**Play it:** https://umbrit.github.io/turnaround/

**Download page (send people here):** https://umbrit.github.io/turnaround/get/ (source: web/landing.html, pictures in web/landing/)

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

One page that holds the whole daily game: a Today screen, The Daily Case (ten weeks of 7 cases that take turns), the four launch
extras (Jargon, Shockwave, Breakpoint, Cash Gap), four more daily games with 56 days each (The Mix, Pecking Order,
Staffroom, Shortcut), one of them open each month, and Rematch, a weekly practice round made from the player's own mistakes.
`node build.js` inlines everything into `dist/index.html`; `scripts/build-web.js` then wraps that page into the website and the Android app.

## Layout

| Path | What it is |
| --- | --- |
| `src/index.template.html` | The page shell: app bar, view, sheet, toast. CSS and JS are dropped in by the build. |
| `src/core.js` | `U` (helpers, icons), `Store` (saves in localStorage, key `turnaround.app.v1`), `Shell` (app bar, sheets, settings, Fund, streak, test mode, moving between games). |
| `src/hub.js` | The Today screen: date, week strip, case card, extras, More games. Also the welcome a new player gets, which offers the tutorial. |
| `src/badges.js` | Achievement badges: worked out from the saves (live play only), a toast when one is earned, and the Badges sheet from the Fund sheet. Earn days live in `Store.D.badges`. |
| `src/friends.js` | `Friends`: the friends leaderboard. Share codes (`TA1-…`) carry a name and a few numbers, opened as `#f=CODE` links or pasted; friends live in `Store.D.friends`. No server. |
| `src/extras.js` | `XG`: the parts every quick game shares (how-to sheet, result block, share squares, practice flag), and the stats sheet and streak for the four more games. |
| `src/order.js` | `ORDER(n, seed)`: a fixed shuffle from a text seed, so an option's position never gives the answer away. |
| `src/case/` | The Daily Case: `engine.js` (the six-month sim and scoring), `cases.js` to `cases10.js` (the numbers, one file a week), `words.js` to `words10.js` (all their text), `weeks.js` (the weeks, in the order they play), `art.js` (pictures), `game.js` (screens, and which week a day plays). |
| `src/tutorial/` | The first-time tutorial: `case.js` (one small case and everything the guide says) and `game.js`, which plays it on the Daily Case's own screens. It has no day and saves nothing. Opens at `#tutorial`, from Settings and from a case's help. |
| `src/jargon/` | Jargon: 305-term glossary and 112 daily puzzles (`words.js`), matching and reveals (`engine.js`), screens (`game.js`). |
| `src/shock/` | Shockwave: `data.js` (42 headlines, six weeks of them, and the order they play in) and `game.js`. |
| `src/brk/` | Breakpoint: `data.js` (42 cost cards) and `game.js` (the card, the chart, the working). |
| `src/gap/` | Cash Gap: `calc.js` (the forecast maths, solver and hints), `data.js` (28 forecasts, and the order the days play them in), `game.js`. |
| `src/mix/`, `src/rank/`, `src/staff/`, `src/path/` | The four more games, each `data.js` (56 days) + `game.js`: The Mix (launches), Pecking Order (sets of five firms), Staffroom (three people a day), Shortcut (projects). |
| `src/rematch/` | Rematch, the weekly practice round: `ask.js` reads the mistakes in every game's saved results and turns any of them into a quick question; `game.js` picks the week's round and plays it. Its view borrows the other games' card styles (`SHARED` in `build.js`). |
| `src/css/` | `base.css` (tokens, buttons, sheets), `hub.css`, `extras.css`, then one file per game. Each game's CSS is scoped to its view (`.v-gap ...`) by the build. |

Each content file ends with `if (typeof module !== 'undefined') module.exports = ...` so the Node tests can load it; the build strips that line.

## Tests

- `node test/solve.js [id|w1|w2…]`, `node test/check.js`, `node test/art.js`: every week of cases (each best line scores 100 and is the only one that does, doing nothing fails, curveballs bite, stakes rescue but cap at 50; text style and glossary links, and right answers that stand in every place in the list about equally often; pictures).
- `node test/jargon-validate.js`: the Jargon word bank.
- `node test/extras-validate.js`: content of the extras and the four more games: 56 days each at the weekday levels, text lengths, unique firm and people names (Daily Case companies included), every Cash Gap blank solvable, numbers narrow enough for a 360px phone, and everything a forecast's words claim worked out again from its table (`test/gap-claims.js`: a new forecast needs an entry there); in Shockwave each answer spread evenly over the five places, and every headline once a round on its own weekday; in The Mix one fit, one close and one miss per P, with the fit spread across positions; in Pecking Order every figure exact at the precision shown, no ties or near-ties, at most one firm starting in its right place and the top firm starting somewhere new each day; in Staffroom four ideas per first question (always with the answer), no idea name shared by two kinds, words that never name it and the best move spread across positions; in Shortcut one critical path that isn't a straight row, no second path close behind it, every time in a lesson right and in the project's own unit, and no arrow running through a task box.
- `node test/tutorial-validate.js`: the tutorial's numbers and words: every move ends the way the guide says it does, and every £ amount in the text is one the game uses.
- `node test/tutorial.js [sizes]`: the tutorial in headless Chrome: every screen at 7 sizes, every choice and ending, eight ways out of it, friend links, and that nothing is saved and nobody who already plays is asked.
- `node test/day.js [WxH]`: a whole day in headless Chrome: welcome, all five games won, Fund +£10,000, streak 1, day share text, reload, test mode.
- `node test/fit.js [sizes] [games]`: every screen of every game (all nine) at 7 sizes; nothing may spill, and only the case's move list (and its desktop brief board) may scroll. `DARK=1` adds dark mode. The short scripts in `test/play/` play each quick game (a miss or two, then a win, or a loss where that screen is taller); Shortcut's also checks every task name fits its box.
- `node test/weeks.js [sizes] [days] [parts]`: every week of cases. The rotation and the test build's Next week and Today pill; the Today screen for every day at every size (nothing may scroll on phones); every case played to 100 at every size, each screen checked for fit, Fund +£10,000; and every possible plan of every case, with its result and detailed review checked for broken text and the one-screen result for each kind of ending. `JOBS=n` plays n at once, `DARK=1` adds dark mode.
- `node test/saves.js`: saved games keep the puzzle they were played with when a list gets longer, in every game.
- `node test/rematch.js [parts] [sizes]`: the weekly practice round. `content`: every question that any mistake in any game can turn into has one right answer, sums that come out, no option twice and clean text (new puzzles are covered by themselves); `fit`: all of them on real screens at 5 sizes, before and after each answer, with nothing scrolling or cut off; `pick`: which mistakes come back, and when; `flow`: a round from the Today screen, over a reload and into the next week, leaving the Fund, streak and badges alone.
- `node test/fit-days.js [sizes] [games] [days]`: all 56 days of the four more games, played through at 360x640 and 390x844, then again as practice and (The Mix) as a loss: every day's own words must fit every screen. CI runs it for every day of the extras too.

UI tests need Playwright (`/opt/node22/lib/node_modules/playwright`) and Chrome.

## Rules worth knowing

- Day 0 is Monday 7 December 2026. Day i plays place `i % length` in each game's list (the Daily Case's list is its weeks,
  seven days each), then the list goes round again. Results are saved by day number, so a repeat week starts fresh.
- A saved game remembers which puzzle it was played with (`p`, its place in the list), so a longer list never marks old
  answers against a new puzzle. Each game sets this up with `Store.deck(id, length)`, which also takes an order or a rule for
  days not played yet. **New puzzles go at the END of a list**, and the ones already there keep their place and the order of
  their options. (A Daily Case remembers its moves and diagnosis by id: their order can change, their ids can't.) Code and tests ask a game for a day's puzzle with `_puzzle(day)` (`_day(day)` for the Daily Case).
- Shockwave and Cash Gap have an order of their own (`SHOCK_ORDER` in `src/shock/data.js`, `GAP.order` in `src/gap/data.js`):
  the 35 headlines and 21 forecasts added on 25 December 2026 run from that day on, and each game's first seven come round
  after them. Add new ones a week at a time (the level goes with the weekday), and add their places to the order.
- Test mode (on by default in this build): tap any day of the week and it plays as today, counting towards the Fund and streak.
  On today, a Next week pill opens the same day a week on (the next week of cases); while testing another day, Today goes back.
  Off: future days lock, past days are practice.
- Only the Daily Case moves the Fund. Extras count towards the day ("Day done") and the day's share text. The four
  more games are optional: they don't count towards Day done, but each keeps its own stats and streak (games played on
  their own day only), and a finished one adds its line to the day's share text.
- Cash Gap uses four months, not six, so the table fits a phone without scrolling; negatives are shown in brackets, like exam papers.

## The Daily Case: ten weeks

Each case has 8 moves (pick up to 2) and one curveball, with a clue to it in the brief; Sunday's big case has 10 moves
(pick 3) and two curveballs. Difficulty rises through the week: gentle on Monday, steady on Tuesday, tricky on Wednesday
and Thursday, hard on Friday, hardest on Saturday. Each company, with what's really wrong there:

| Week | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Fernhollow Cycles: cash flow timing | Gullrock Creamery: capital spending at the wrong time | Boxfort Games: too much stock | Crustworthy Bakery: negative contribution | Kestrel Coffee Roasters: exchange rates | Stonecrop Brewery: wrong kind of finance | Hotfoot Sauce Co: overtrading |
| 2 | Tumbledough Pizza: labour turnover | Larkwater Leisure: competition | Heelstone Socks: spare capacity | Crispwell: product safety | Gingerbeck Drinks: legislation | Paperlark Cards: bad debt risk | Sablewood Hotel: spare capacity |
| 3 | Plumbline Plumbers: pricing | Hobbledon Coach Tours: break-even | Calderbeck Fabrication: customer concentration | Bramblecote Farm Shop: supplier power | Quickmend Phone Repairs: high overheads | Corbel & Stone Builders: fixed-price contracts | Skylark Festival: risk |
| 4 | Piper & Pine Pens: product life cycle | Wobbleberry Yoghurt: target market | Cobbleway Footwear: quality | Rolling Hills Caravans: interest rate risk | Flapjack Express: franchisee retention | Gleamway Car Wash: low productivity | Mistletoe & Co: peak season risk |
| 5 | Snippet & Co Salon: no-shows | Pennant Printers: overspending | Tarragon Takeaway: dependence on one channel | Little Acorn Nursery: higher staffing costs | Brightbarrel Cold Store: energy costs | Halcyon Robotics: funding choice | Marshbank Rovers FC: thin margin |
| 6 | Petalpost Florists: recession | Tunebox Music Shop: online competition | Foxglove Cafés: lack of delegation | Thistle & Thorn Landscaping: unlimited liability | Crunchwell Crisps: launch without research | Kindred Hospice Shops: falling donations | Oakheart Furniture: market stalled |
| 7 | Sparrowgate Signs: late payers | Ringlet Doughnuts: cannibalisation | Marigold Lane: too many returns | Clearpane Windows: the wrong incentive | Glenbrora Shortbread: the US tariff | Saltwood Grill: spending the VAT | Pawsworth Vets: a merger on paper |
| 8 | Barleymow Tavern: vanishing stock | Thimblewick Fabrics: the tram works | Whiskerbox: costly customers | Hartshill Tiles: unhappy staff | Babelbrook Translations: cheap AI | Emberfold Pottery: the wrong mix | Hollowmere Estate: spread too thin |
| 9 | Buttercup Custard: the new look | Orpheum Picture House: one price all week | Slumberwold Mattresses: nobody believes it | Zipwheel Couriers: riders without rights | Tollgate Haulage: no safe copies | Wildroam Campers: cash in the yard | Butterwick Tea Rooms: nothing was changed |
| 10 | Slurpsmith Noodles: the kitchen | Swotosaurus Revision: free users cost money | Inkling & Oak: free extras | Meadowsuds: can’t tell them apart | The Neon Heron: fewer nights out | Hedgepip: no protection | Tarnside Buses: short of drivers |

To add a week, start from the newest pair of files (`cases10.js` and `words10.js`): the numbers, then the words, then seven
pictures in `art.js`. Put the week's number at the end of `weeks.js`, which the build, the tests and the page for AI
assistants all read, and give its days their parts in `ci.yml`. `node test/solve.js w11` shows what every plan scores and
says what's wrong with a case that isn't fair.

## Breakpoint: six weeks of cost cards

42 days in `src/brk/data.js`, each a small firm with a price, variable costs and fixed costs, and one question: where does
it break even, after any change it names, or how much must it sell to hit a target? The week builds up: Monday and Tuesday
give one figure for each cost, Wednesday splits them into parts, Thursday changes one thing, Friday sets a profit target,
Saturday mixes parts, changes and a target, and Sunday weighs a saving against a new cost. Every day teaches its own idea
(`lesson`), shown under the working.

To add a day, put it at the end (whole weeks at a time) and run `node test/extras-validate.js`: every answer has to be a
whole number on the slider, every figure the question needs has to be in bold, and a day that is already live keeps its
place and its answer. No test can tell whether a day is believable, so work these out by hand before settling on figures:
what the firm sells a day, its yearly sales, how many hours of wages the fixed costs pay for, and what is left for the
owner. Prices and costs are those of a small British firm in 2026.

## Cash Gap: four weeks of forecasts

28 days in `src/gap/data.js`, each a small firm with one or two kinds of cash in, two or three kinds of cash out, and three
blanks. Every firm runs short for its own reason (`topic`), and its `lesson` works out a way to close the gap: a deposit,
rent paid monthly, an import loan, half a stage payment sooner. The blanks build up through the week, from one month's sums
on Monday to three steps back on Saturday. `GAP.order` says which forecast a day plays.

To add days, put them at the end (whole weeks at a time), add their places to `GAP.order`, and give each firm an entry in
`test/gap-claims.js`, which works out from the table everything the words claim. `node test/extras-validate.js` then checks
that every blank can be worked out, that no row gives its blank away and that every £ figure in the words comes from
somewhere. No test can tell whether a firm is believable: look up when that trade really pays and gets paid (VAT, rent days,
tax, trade credit, deposits), and check that its sales, wages and rent suit its size.

## The four more games (under More games)

56 days each, at the weekday levels (gentle Monday, hardest Saturday). Each has a stats sheet (the chart button in the app
bar: played, win rate, streak, best streak and a chart of results), a streak beside its result, share text (squares, score,
level) and a Practice tag on earlier days, which never count.

One of the four is open at a time, for a calendar month. `EXCL.turn` in `src/excl.js` picks the puzzle: each weekday takes the
next one in line for it, counting only days the game was open, so when its month comes round again it carries on with new
ones and nothing repeats for about 50 open days. Add new days at the end of a list, whole weeks at a time: a saved game
remembers its place in the list (`Store.deck`).

- **The Mix**: a launch and its target customer; pick one option for each of the 4 Ps. Three tries, and each says only how
  many of the four fit, not which, so the player has to reason about the customer. Every P has one fit, one close and one
  miss. Options show in a fixed shuffle per launch. Solved in three keeps the streak. On a 360px phone an option has room
  for three short lines, about 30 characters.
- **Pecking Order**: five firms and a few lines of their accounts; put them in order by one of 55 measures (margins,
  liquidity ratios, ROCE, gearing, payback, break-even, net present value, labour turnover, elasticity and more). Tap two
  firms to swap; three tries; right places lock in. Solved in three keeps the streak.
- **Staffroom**: three people say what's on their mind; name the idea behind it, from one of 18 kinds (theories, leadership,
  pay, Maslow's needs, job design, training, contracts, structure, hiring, managing people, leaving, flexible work, rights,
  communication, unions, staff figures, culture and change), then pick the best next move. One go each, with the reason
  straight after. Ideas always show in their kind's teaching order; moves in a fixed shuffle. 4 or more of 6 keeps the
  streak. Law and figures are the UK's as of December 2026, so check them when a law changes.
- **Shortcut**: a project as a network of tasks, timed in days or in its own `unit` (minute, hour, week or month); tap the
  critical path. Three tries; critical tasks you pick lock in; at the end every other task shows its spare time (float).
  Arrows are drawn at the diagram's real size, and one that skips a column runs along its own row. Solved in three keeps
  the streak.

## Rematch, the weekly practice round

A new round opens every Monday, made from the mistakes on the days before it, and stays open until Sunday. It holds up to
eight questions from any of the nine games, with one go at each and the reason straight after. Its tile sits beside the
monthly exclusive on today's screen, only in weeks with something to put right. It's practice: it never touches the
Fund, streaks, stats, badges or Day done.

- **What counts as a mistake**: a firm marked wrongly in Shockwave, a wrong answer in Staffroom, a wrong diagnosis or a plan
  that went under in the Daily Case, a blank that needed another check in Cash Gap, and any puzzle in the other games that was
  lost or took more than one go. The latest go is the one that counts, in the game itself or in an earlier Rematch.
- **What a round picks** (`choose` in `src/rematch/game.js`): questions missed in an earlier Rematch first (four at most), then
  last week's mistakes, then older ones; the worst before the near misses, and shared out between the games. The same saves always
  give the same round, and it's fixed once the first question is answered.
- **What's saved**: only the rounds, by week, in `Store.D.rematch`: `{ q: [[key, was, day]], a: [[answer, right, day]] }`. A key such as
  `gap:3:1` is the game, the puzzle's place in its list and the blank, firm or question inside it. That's another reason
  why new puzzles go at the end of a list and the parts of an old one keep their order.
- **Adding puzzles** needs nothing here. A new *kind* of question in a game does: give it an answer and a reason in `src/rematch/ask.js`.
