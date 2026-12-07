# Chroma Escape

A responsive sliding-block browser puzzle with original visuals and 12 deterministic, solvable levels. Inspired by the matching-exit puzzle genre; not affiliated with Rollic or Color Block Jam.

## Play

Drag blocks horizontally or vertically into matching colored exits. Matching symbols provide an additional cue. On desktop, Tab to a block and use arrow keys. Undo, restart, relaxed/timed modes, and a level picker are included. Timers pause while a dialog is open or the tab is hidden. Level completion is stored locally in each browser, not synchronized across devices.

## Run locally

Requires Node.js 18 or newer. No packages or installation required.

```sh
npm start
```

Open http://127.0.0.1:4173. Run `npm test` to check collision rules, boundary rules, deterministic layouts, and a complete solution for every puzzle.

## GitHub Pages

Publish the repository's `main` branch at `/` in Settings → Pages. All paths are relative so the game works under a repository subpath. There is no backend, tracking, advertising, or API key.

The source uses standard browser modules, Pointer Events, and responsive CSS for modern desktop browsers and iPhone Safari. Physical-device testing is recommended before broader release.
