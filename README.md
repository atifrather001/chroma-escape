# Chroma Escape

**[Play Chroma Escape](https://atifrather001.github.io/chroma-escape/)**

![Chroma Escape](preview.png)

A responsive sliding-block browser puzzle with original visuals and 48 deterministic, solvable levels. Inspired by the matching-exit puzzle genre; not affiliated with Rollic or Color Block Jam.

## Version 4 — Inferno and boosters

Inferno adds twelve original layouts, each with fourteen pieces occupying 37 of 44 available cells, seven empty cells, axis-restricted pieces, frozen pieces and ordered exits. No block can clear immediately from the starting position. Limits range from 90 to 68 seconds. All layouts have verified unassisted solutions; these are not claims of shortest routes or measured human difficulty. Precomputed layouts keep level loading fast on phones. Regenerate with `node generate-inferno.js`.

Solid saturated colors replace the earlier pastel palette. Frozen blocks retain their color, with an ice outline and counter. Symbols remain available as a second matching cue.

Four optional boosters, one use each per attempt, are available across the collections:

- Freeze: pause the countdown for ten seconds (timed games only).
- Hammer: reduce a frozen block's remaining requirement by one, or remove an unfrozen block.
- Rocket: remove one chosen block, including a frozen block.
- Vacuum: remove every block matching the selected block's color.

Target a piece after choosing Hammer, Rocket or Vacuum. Tap the selected booster again to cancel. Undo restores the board but never refunds a used booster; strict modes also charge the usual five-second Undo penalty. Wins report whether boosters were used. Removing blocks with boosters advances gate and ice counters. No purchases, advertisements or accounts are required.

Booster reference: https://rollic.helpshift.com/hc/de/24-color-block-jam/faq/1232-what-is-a-booster-what-are-they-for/?p=all. Our implementation uses the explicit rules above; it does not promise identical behavior for every original-game obstacle.

## Version 3 — Nightmare

Twelve new boards fill 35 of 44 available cells (about 80%, compared with 26/44 in Advanced). Twelve pieces include an L shape, two coral blocks sharing an exit, and long rectangular blocks. Exit counters enforce a clearing sequence and frozen pieces add constraints. Timers decrease from 120 to 76 seconds across the collection. These limits are an initial challenge setting, not a measured human difficulty rating.

The board remains hidden until Start. Nightmare uses an absolute deadline: menus and background tabs do not pause it, moves are rejected after expiry, and Undo costs five seconds. Restart begins a fresh attempt. Classic and Advanced remain available with their previous progress.

Tests replay complete legal solutions for every new board, validate density and overlap, check ordered exits, and verify deadline and penalty arithmetic. The stored solution witnesses are not claimed to be shortest paths; there is no literal “50× harder” measurement.

Play at https://atifrather001.github.io/chroma-escape/.

## Version 2

The new Advanced collection has twelve 6×8 puzzles with ten blocks, irregular boundaries made from fixed walls, and an L-shaped piece. Level 4 introduces frozen blocks, level 5 introduces locked exits, and later puzzles combine higher counters. Each cleared block reduces all remaining counters by one. Frozen blocks cannot move; locked exits cannot accept blocks until their counters reach zero. These are original, explicitly defined rules inspired by the reference, not a claim of identical Color Block Jam behavior.

The Classic collection retains the original twelve puzzles. Existing completion marks migrate from the previous browser save. Progress remains per device; an in-progress board resets on reload. Use All levels to switch collections or jump directly to a mechanic.

Advanced layouts are constructed from a legal exit arrangement with deterministic legal scrambling. Tests replay the inverse path and clear all pieces while enforcing locks. This proves solvability, not minimum solution length or a perfectly calibrated difficulty curve.

## Play

Drag blocks horizontally or vertically into matching colored exits. Matching symbols provide an additional cue. On desktop, Tab to a block and use arrow keys. Undo, restart, relaxed/timed modes, and a level picker are included. Timers pause while a dialog is open or the tab is hidden. Level completion is stored locally in each browser, not synchronized across devices.

## Run locally

Requires Node.js 22 or newer for the test suite. No packages or installation required.

```sh
npm start
```

Open http://127.0.0.1:4173. Run `npm test` to check collision rules, boundary rules, deterministic layouts, and a complete solution for every puzzle.

## GitHub Pages

Publish the repository's `main` branch at `/` in Settings → Pages. All paths are relative so the game works under a repository subpath. There is no backend, tracking, advertising, or API key.

The source uses standard browser modules, Pointer Events, and responsive CSS for modern desktop browsers and iPhone Safari. Physical-device testing is recommended before broader release.
