# Chroma Escape

A responsive sliding-block browser puzzle with original visuals and 24 deterministic, solvable levels. Inspired by the matching-exit puzzle genre; not affiliated with Rollic or Color Block Jam.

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
