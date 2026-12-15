# twin-atlas-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zoldix/twin-atlas-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zoldix/twin-atlas-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Twin Atlas** — a spot-the-difference atlas of 9 hand-drawn procedural cases,
108 differences, 12 feats, 8 lens upgrades and 4 named characters. Two near-identical
plates sit side by side; click either picture to ring a difference, watch the
REMAINING counter fall, spend limited hints, and beat the clock. Every scene,
name and sound is original and generated in code — no assets, no network.

Cases: Harbor Dawn · Night Market · Clockwork Library · Desert Observatory ·
Rainy Greenhouse · Snowbound Station · Coral Arcade · Autumn Fair · Moonlit Rooftops.
Differences hide as recolors, vanishings, extras, shifts, growth, flips, pattern
changes, lamp toggles, sign letters, shape swaps, missing shadows and copy counts.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080 in a desktop browser
```

Keyboard: arrows move the brass lens, Tab switches plate, Enter marks,
H hint, P pause, M case map, F feats & lenses.

Hand-in check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
