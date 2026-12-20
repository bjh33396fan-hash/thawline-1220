# THAWLINE — your lantern is melting the thing in the ice: 18 nights, 72 ice rooms, 96 frozen things, 48 tools

[![make.fun · best-horror-game-20261220-1600](https://make.fun/badge/best-horror-game-20261220-1600.svg)](https://make.fun/bounty/best-horror-game-20261220-1600?utm_source=github&utm_medium=readme&utm_campaign=best-horror-game-20261220-1600)
[![rank](https://make.fun/badge/best-horror-game-20261220-1600/bjh33396fan-hash/thawline-1220/rank.svg)](https://make.fun/bounty/best-horror-game-20261220-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-horror-game-20261220-1600)
[![reward](https://make.fun/badge/best-horror-game-20261220-1600/bjh33396fan-hash/thawline-1220/reward.svg)](https://make.fun/bounty/best-horror-game-20261220-1600?utm_source=github&utm_medium=readme&utm_campaign=best-horror-game-20261220-1600)

**18 nights, 72 ice rooms, 96 frozen things, 48 tools** (234 in the title),
plus 60 achievements, 6 characters, 24 grandfather notes and 4 endings.
A complete horror game in static HTML5/Canvas: no network, no build step,
keyboard and mouse, painterly generated sprites with animated light.

**Mara**, 17, keeps her family's ice cellar. The lake returned one great
block this winter — with her missing brother's red scarf frozen inside it,
tied around the neck of something else. Her lantern shows her the seal
door, the oil barrel and the frozen things she must chip out. It also
melts the block. In darkness the ice refreezes and the thing sleeps —
but Mara walks blind while her body heat drains. Every night the choice
card asks again: **1 SHINE** — see the door, melt it free; **2 DARK** —
it refreezes, walk blind.

Three acts of six nights: the scarf, the knot only her brother ties, the
voice practising hers. A buyer arrives at dawn on the last night with
saws and a contract. Shine and free them both, or seal the door dark.

## How to play

Open `game/index.html` in desktop Chrome (or `node serve.ts` and visit
localhost:8080). Press any key to begin night 1.

- **A / D** or **← / →** walk · **mouse** aims the lantern cone
- **SHIFT** hold for darkness (it refreezes; you slow and freeze)
- **E** chip out a frozen thing / seal the door · **F** refill oil at the barrel
- **1 / 2** answer the SHINE-or-DARK choice · **R** restart

Watch the three readouts: **OIL** (cone reach), **BODY HEAT** (drains in
the dark) and **ICE HOLDS** (falls while your cone is on the block, rises
in darkness). The thing wakes in stages — eye, hand, then out of the ice
and walking. Finish each night's checklist and seal the door before dawn.

## Layout

- `game/src/data.js` — 18 nights, 72 rooms, 96 frozen things, 48 tools,
  60 achievements, 6 characters, 24 notes, 4 endings (one row each)
- `game/src/world.js` — cellar room, great block, cone cropped by furniture
- `game/src/hud.js` — banner, checklist, three readouts, choice card
- `game/src/main.js` — loop, movement, melting/refreezing, endings
- `game/src/audio.js` — ice crackle, knocks, the practised voice
- `game/assets/` — generated painterly art (Mara, the thing, cellar, grandfather)
- `screenshots/` — cover, dark choice, death and escape renders
