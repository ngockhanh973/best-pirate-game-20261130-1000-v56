[![make.fun](https://make.fun/badge/best-pirate-game-20261130-1000.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000)
[![rank](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v56/rank.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000)
[![reward](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v56/reward.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000)

https://make.fun/bounty/best-pirate-game-20261130-1000

# LANTERNDUSK — A Pirate Game

Sail the brig LANTERNDUSK through a storm on a charted sea. Read the wind,
buy cacao deep at Copperlaw, dump cargo to out-turn the crimson sloop, take
the prize, and tally the voyage: 1,240 → 1,060 → 2,460 → 2,860 gold.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` statically).
No network request, no build step.

- **WASD / arrows** — helm (W trims sail and moves the ship)
- **Space** — fire the cannon; the arc bends with heel, so read the wind first
- **C** — dump cargo (drops heel 20° → 9° and steadies the shot)
- **1 / 2 / 3** — buy cacao, powder or crew at Copperlaw
- **Enter** — sail on to the next leg
- **M** — start the adaptive music (calm 72 BPM, battle 96 BPM)

## What is in the game

- **Wind that changes how you sail** (`wind.js`): heel follows ballast and
  wind, and the cannon arc bends with heel (`arc.js`).
- **Cargo and crew trading against speed and guns** (`decisions.js`,
  `economy.js`): every buy is utility-scored; cacao loads the ship down,
  powder reloads faster, crew costs wages every voyage.
- **A sea worth exploring** (`level.js`): six ports on a room graph, three
  voyage legs, and a route the chart proves reachable.
- **A real enemy** (`ai.js`): the crimson sloop runs a PATROL / CLOSING /
  ATTACK / FLEEING FSM with 5.0 / 6.5 nm hysteresis, flees at hull ≤ 50,
  and sails slower into the wind. A second black sloop holds fire at 3.4 nm.
- **Feel** (`feel.js`, `camera.js`): trauma shake, compact impact bursts,
  cannon recoil, and a camera with smoothing, a 24 px deadzone and 80 px
  look-ahead. No hit-stop freeze: the helm always answers.
- **Save** (`save.js`): versioned save, written tmp → .bak → primary.
- **Music** (`audio.js`): synthesized WebAudio, no audio files.

## The voyage (canon numbers, one source of truth in `game/src/state.js`)

| Leg | Gold | Heel | Speed | Wind | Notes |
| --- | --- | --- | --- | --- | --- |
| Set sail | 1,240 | 14° | 9.2 kn | NW 14 | Ballast 44t / 120t (37%) |
| Copperlaw | 1,060 | 20° | 7.8 kn | NW 14 | Cacao +12 crates, −180g |
| Battle | 2,460 | 9° | 8.4 kn | W 18 | Prize +1,400g, hull 31% (−69) |
| Tally | 2,860 | 9° | 8.4 kn | W 18 | Cargo +640g, wages −240g, grade A |

Prize = 100 hull × 14g. Cargo sold: 18 crates × 35 + 2 × 5 = 640g.
Wages: 24 hands × 10 = 240g. Net +1,620g.

## Screenshots

`?shot=1` sail, `?shot=2` port, `?shot=3` battle, `?shot=4` tally — real
renders of the running game, taken in a headless browser through CDP.

## Art provenance

The dusk-sky background (`game/assets/media-generation-dusk-sea-bg-0-*.jpg`)
was generated in this build session with Muse's image tool from the prompt
"painterly dusk sea, indigo starry sky, orange sunset glow on the right
horizon, dark teal rolling waves, no ships, no text". Every ship, sloop,
island, chart, compass, portrait and crate is drawn in code. No Scenario
credits were used (plan exhausted); no third-party art is bundled.
