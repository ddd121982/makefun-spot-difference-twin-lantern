[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ddd121982/makefun-spot-difference-twin-lantern/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ddd121982/makefun-spot-difference-twin-lantern/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twin Lantern — Spot the Difference

Entry for the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

**Every picture has a twin, and the twin is lying 8 times.** Six
hand-drawn canvas scenes (Lantern Market, Harbor Dawn, Pine Cabin Snow,
Desert Oasis, Rooftop Garden, Coral Reef), 48 differences in all —
recolours, vanishings, moves, resizes, flips and things that exist only
in the twin.

Systems that interlock:

- **Lantern clock** — each scene's timer literally dims both pictures as
  it runs low; finishing early pays a time bonus.
- **Streak multiplier** — consecutive finds raise the multiplier to ×5;
  every 4-streak earns a firefly hint, so careful play buys help.
- **Firefly hints** — a glowing firefly orbits one unfound lie on both
  pictures for a few seconds.
- **Mistake cost** — a wrong click burns 8 seconds and your streak.
- **Magnifier lens** (M) — a 2.1× zoom lens over either picture.
- **Keyboard aim** — arrows + Enter, plus H / M / P shortcuts.
- Found lies get pulsing markers on both pictures, with a big
  "still hiding" counter, score, streak and accuracy rank at the end.
- Synthesised WebAudio chimes that rise in pitch with your streak.

## Run

```bash
node serve.ts        # then open http://localhost:8080
node main.ts         # hand-in: copies game/ + screenshots/ to /output, writes dossier.json
```

Static files only, no network, no dependencies. MIT licensed.
