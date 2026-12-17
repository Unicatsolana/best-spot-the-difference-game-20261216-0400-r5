# The Counterfeit Atlas — Blink Edition: 40 plates, 755 forgeries, 40 moths

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Unicatsolana/best-spot-the-difference-game-20261216-0400-r5/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Unicatsolana/best-spot-the-difference-game-20261216-0400-r5/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entry for the Make.fun bounty `best-spot-the-difference-game-20261216-0400`.

Plate forger Maren Voss copied the atlas a second time and slipped the new
forgery into the guild vault: five chapters of eight plates, 17 to 22 lies
woven into every copy. Each plate is a layered scene, skyline behind,
landmarks at the back, small objects in front, shown as a pair: the
original and Maren's copy. The lies live inside the picture: a shadow
pointing the wrong way, a reflection in the wrong color, one lit window
gone dark, a pennant swapped on its string, a sun that lost two rays.
Ring all 755. Her moth signature hides on every plate too, painted into
both panels, worth +250 if you ring it.

## Chapters

- Chapter I, The Coast She Fled: Harbor at Dusk, Shell Cove, Tidepool
  Ledger, The Glass Reef, The Sunken Post Office, Banners of Brine, Storm
  Lighthouse, and the boss plate The Wreck of the Velvet Gull.
- Chapter II, Towns She Sold In: Lantern Market, The Corner Bakery, Canal
  of Paper Boats, Clocktower Square, Last Train North, Kite Festival, The
  Forger's Fair, and the boss plate Maren's Printshop.
- Chapter III, Wilds She Hid In: Mushroom Hollow, Clockwork Garden,
  Orchard of Brass Bees, Pumpkin Farm, Vineyard Harvest, Oasis of Bells,
  Caravan of Bells, and the boss plate The Hollow Stag's Glade.
- Chapter IV, Nights She Worked: The Owl Library, The Night Teahouse,
  Pinewood Chapel, Snowglobe Village, Frozen Canal Fair, Midnight
  Observatory, Rocket Post Depot, and the boss plate The Eclipse Ballroom.
- Chapter V, The Route She Never Drew: Emberfall Foundry, The Coral
  Observatory, Skyport of Paper Cranes, The Amber Menagerie, Velvet Dunes
  Caravanserai, The Drowned Cathedral, Aurora Observatory Ridge, and the
  final boss plate, Maren's Last Plate.

Every chapter ends in a 22-forgery boss plate. Progress, stars, master
stamps, badges and the daily streak persist in `localStorage`.

## Play

Serve `game/` with any static server and open `index.html`, for example:

    python3 -m http.server 8080 --directory game

No network requests, no build step, no assets. Every plate is procedural
canvas art from a 65-kind painted prop library, 24 props per plate, and
every forgery is a recorded mutation of the original — verified by
`node verify.mjs`: 755 built, 0 ghosts, 0 click failures.

## Modes and tools

- **Daily Plate** — one plate chosen by the calendar date, the same for
  every player that day. Clear it to feed your 🔥 streak; miss a day and
  the streak resets. The menu shows today's plate and your streak.
- **Normal** — relaxed hunt against your own best time.
- **Blitz** — 75 seconds on the clock, every find buys +6s, every miss
  costs −5s.
- **Pursuit** — chase Maren Voss herself: 90 seconds, every find buys +4s
  and moves you up the rail, every miss costs −6s and lets her gain ground.
- **Narrowing hint** — nine steps per plate. Each press closes in on one
  forgery: dashed region box (hint 1/3), then a shrinking circle
  (hint 2/3), then the exact ring (hint 3/3), −50 pts per step.
- **Blink compare** — hold `Space` or the button and the original flashes
  over Maren's copy at 2.4 Hz, so changed details jump out of the scene.
- **Maren's moth** — one signature moth per plate, identical in both
  panels, at least 58px from every forgery. Ring it for +250, once.
- **Case notes** — each chapter carries a guild note on how Maren worked
  there, shown above the panels while you hunt.
- **Brass loupe** — toggle or hold `M`; a 2.6× loupe follows the pointer.
  Found rings carry their find-order number.
- **Stars** — 3 per plate, 120 total, shown per card, in the HUD and on
  the win card.
- **Master stamps** — clear a plate with no misses and no hints to stamp
  it ♛, with an S accuracy grade on the win card (S/A/B/C/D).
- **Badges** — 12 to earn, from First Ring to Atlas Restored and the
  7-day Week of Lies streak.
- **Combo** — consecutive finds raise the multiplier up to ×9; a miss
  resets it.
- **Keyboard** — arrow keys move the crosshair, `Tab` swaps panel,
  `Enter` rings, hold `Space` blink compare, `H` narrowing hint, `M`
  loupe, `B` Blitz, `P` Pursuit, `D` Daily, `Esc` back to the plates.

## Layout

- `gen_plates.py` — generator for the 40 plate definitions (5 chapters,
  palettes, biomes, forgery counts) writing `game/js/plates.js`
- `game/js/scenes.js` — depth-classed plate composition (skyline
  landmarks back, small objects front), recorded forgery mutations,
  moth placement, spacing and click detection
- `game/js/props.js` — the painted object library (65 prop kinds)
- `game/js/render.js` — sky, sun glow, skyline backdrop, haze, water
  reflections, foreground framing, paper grain, numbered found rings,
  moth, narrowing hint, ripples, crosshair
- `game/js/main.js` — atlas menu, Normal/Blitz/Pursuit/Daily flow,
  streak, scoring, badges, input
- `game/js/state.js` — saved progress, stars, master stamps, grades
- `game/js/audio.js` — synthesized WebAudio chimes
- `game/js/rng.js` — deterministic seeded randomness
- `verify.mjs` — programmatic proof: counts, ghosts, click detection
- `shots.py` — real Chromium screenshots with real mouse clicks
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the
  output and writes `dossier.json`

MIT licensed; see `LICENSE`.

<sub>Entered on [make.fun](https://make.fun/?ref=e576rhpe&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
