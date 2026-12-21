# THE BRIDE RETURNS 《回门》

[![make.fun · best-horror-game-20261220-1600](https://make.fun/badge/best-horror-game-20261220-1600.svg)](https://make.fun/bounty/best-horror-game-20261220-1600?utm_source=github&utm_medium=readme&utm_campaign=best-horror-game-20261220-1600)
[![rank](https://make.fun/badge/best-horror-game-20261220-1600/bjh33396fan-hash/thawline-1220/rank.svg)](https://make.fun/bounty/best-horror-game-20261220-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-horror-game-20261220-1600)
[![reward](https://make.fun/badge/best-horror-game-20261220-1600/bjh33396fan-hash/thawline-1220/reward.svg)](https://make.fun/bounty/best-horror-game-20261220-1600?utm_source=github&utm_medium=readme&utm_campaign=best-horror-game-20261220-1600)

**Your red candle shows the way out — and shows her where you are.**

Chinese folk horror, first person: your hand and red candle low in frame,
WASD walks, mouse / arrow keys turn your head. The rooms are real 3D
solids rendered in WebGL: walls with thickness, wooden pillars, lattice
windows, plank and stone floors, beamed ceilings, roof eaves and a
moonlit sky over the courtyard, and volumetric furniture — coffins,
altar tables, the well, the stove, the bronze mirror, paper effigies —
standing where the floor plan puts them. No painted vista and no
parallax fake: perspective is true as you walk, turn and cross a
doorway cut through a shared wall, framed with carved wood, red
couplets, a stone threshold and hanging red lanterns. Your candle is a
real point light in the scene: it pools warm on the floor and walls
ahead of you, and walking close to a wall, the coffin, a paper effigy
or the bride brings the detail up; snuff it and the house drops to
silhouettes lit only by the door lanterns. Talismans and rice beacon amber with their
names in big letters — walk close, press E, the count jumps. Lanterns, mourning banners,
talismans and the rice bowl are all illustrated sprites; code draws only
light, shadow and UI. Your brother died before his wedding, so the family
married him to a dead bride. You keep his ancestral hall through the vigil
nights, and on the third night she returns to recognize her family. Do not
be recognized. Do not answer when she knocks and calls your name in your
brother's voice.

## The choice, every second

- **Keep the red candle lit (1):** you see the way out, tasks are fast,
  yang holds — and she follows the light, faster.
- **Snuff it (2 / Shift):** she loses you; hide still behind the coffin,
  a screen or a paper effigy and she drifts back. But yang drains in the
  dark, the paper effigies turn their heads, and low yang frosts the
  screen and slows your steps. Oil gone means total darkness and only
  your breathing.

## Content (recounted from the data tables)

- **18** vigil nights, each with its own brief, bride speed and tasks
- **72** old-house rooms in the house table; six are open and connected
  tonight, laid out as a siheyuan old house on a real floor plan: sealed
  south gate + screen wall on the central axis, open courtyard 天井 with
  the well, ancestral hall 祠堂 as the north main hall, dowry room 嫁妆房
  in the west wing, mourning hall 灵堂 in the east wing, kitchen 厨房
  south-west, paper-effigy corridor 纸人廊 south-east, nine lantern-flanked
  doors ringing the courtyard. Each room's background is one whole
  first-person perspective illustration (altar hall / coffin mourning hall /
  effigy corridor / bridal dowry room / stove kitchen / moonlit courtyard)
  with illustrated door frames, lanterns and mourning banners, near-black
  outside the candle pool; furniture collision on the floor plan
- **96** paper offerings, **48** talismans (title sum 234)
- Three located tasks a night: seal doors with talismans, burn paper
  money, strike the watch drum, light incense, face the bronze mirror
  without looking back, haul red silk from the well, and more — amber
  markers, room directions, E to complete
- Events: knocking that asks your name (Q answers — she learns your
  voice and speeds up; silence is safe), the mirror showing her behind
  you, effigies turning, suona approaching, tablets falling by themselves
- Fight her back: **G** talisman pins her 4s, **H** glutinous rice slows
  her crawl, **J** peachwood sword knocks her back, **K** bronze bell
  repels her and bows the effigies — talismans/rice are limited, picked
  up around the house, sword/bell have cooldowns, hits land with a banner
  and her distance readout jumps
- Four big readouts: candle oil, yang warmth, her distance, talismans;
  four endings

## Controls

Any key / click begins · WASD walks (forward/back/strafe) · mouse or
←/→ turns your head · Shift snuffs/relights · E pick up / task · F add oil ·
Q answer the knocking · G talisman · H rice · J peachwood sword ·
K bronze bell · 1/2 the choice · R restart.

## Run

`node serve.ts`, then open http://localhost:8080. Plain static files,
no library, no network. `MAKEFUN_OUTPUT_DIR=out node main.ts` builds the
judged dossier locally.
