# Cubewise: Rubik's cube solving assistant

React frontend, Node.js backend. You describe your cube, pick a difficulty, and a 3D simulation shows every turn
with plain-language instructions. Each difficulty is measured against the average solver's time.

## Run it

Requires Node 18 or newer.

```bash
npm run install:all     # installs backend and frontend dependencies

# Option A: one process (builds the React app, Express serves it and the API)
npm start               # open http://localhost:4000

# Option B: development with hot reload (two terminals)
npm run dev:backend     # API on http://localhost:4000
npm run dev:frontend    # app on http://localhost:5173 (proxies /api to the backend)

npm test                # 14 tests: engine, all three solvers, API logic
```

## The three difficulties

| Mode | Method | Typical length | Likely time | Level it lands in |
| --- | --- | --- | --- | --- |
| Easy | Daisy method, layer by layer (follows the supplied pseudocode, see below) | about 135 moves in about 21 steps | about 3 min (143 to 206 s in 60 test cubes) | Beginner (1 to 5 min band), about the same as the 3 min average |
| Intermediate | CFOP: optimal cross, four F2L pairs, two-look OLL, two-look PLL | about 71 moves | about 37 s | Intermediate (30 to 60 s band) |
| Hard | Kociemba two-phase, best of 10 cube orientations | about 21 moves | about 11 s | Advanced (10 to 30 s), sometimes Expert |

Averages are over 60 random cubes. Easy mode lands near the average solver because it is the longest route; it is
meant to be easy to follow, not fast.

### Easy mode and the pseudocode

Easy mode implements the document "Pseudocode for solving a Rubik's cube" step for step
(`backend/src/solvers/beginner.js`, one function per line of the pseudocode):

| Pseudocode | What the app does |
| --- | --- |
| 1. InitializeRubiksCube | Turns the cube over: white centre on the bottom, yellow on top, green still facing you |
| 2a. AlignWhiteEdgesWithYellowCentre | The daisy: four white edges around the yellow centre, white sticker up |
| 2b. AlignEdgePiecesWithCorrespondingCentreColors | Turn each petal until its side colour matches its centre, then a half turn drops it onto the white face |
| 2c, 2d. AlignColorsInRespectiveRegions, OrientColorsToAlignWhiteVertices | Each white corner goes above its slot, then the corner algorithm inserts it |
| 3. SolveSecondLayer | Find an edge with no yellow, position it, insert it, four times |
| 4. SolveYellowCross | F R U R' U' F' until the yellow cross appears |
| 5, 6. SolveYellowCorners, PositionYellowCorners | Move the yellow corners to their places while keeping the cross |
| 7. OrientYellowCorners | Repeat R' D' R D on each corner until its yellow sticker faces up |
| 8. FinishCube | Cycle the last edges into place. They are already oriented by the cross, so only positions change |
| 9. CubeSolved | The solver replays every step and refuses to answer unless the cube is solved |

The moves for Easy mode are written for the white-down hold. The 3D cube turns over when you start, and the
frontend converts each move for the cube it draws (`flipMove` in `shared/cube-core.js`).

Time estimate = moves / turns per second + steps x pause to read each step. The turning speeds and pauses are in
`backend/src/benchmarks.js`. They are modelling assumptions, so adjust them if you want different pacing.

Benchmarks used (checked November 2026):
- Typical bands: beginner 1 to 5 min, intermediate 30 to 60 s, advanced 10 to 30 s, expert under 10 s
  ([ExpertBeacon](https://expertbeacon.com/is-1-minute-a-good-time-for-rubiks-cube/)).
- "Average solver" reference is 3 minutes, the middle of the beginner band.
- World record single 2.51 s, Xuanyi Geng; record average of 5 is 3.51 s, Yiheng Wang
  ([Ruwix](https://ruwix.com/the-rubiks-cube/history-of-the-world-record-evolution/),
  [Wikipedia](https://en.wikipedia.org/wiki/List_of_world_records_in_speedcubing)).
  Wikipedia's page still listed 2.76 s for the single when checked, so records may be out of date; edit
  `BENCHMARKS.records` in `backend/src/benchmarks.js` to update.

## How it works

```
shared/cube-core.js          cube model (move tables derived from 3D geometry), validation, scrambles
backend/src/solvers/
  beginner.js, cfop.js       human-method solvers (IDA* over short algorithm "macros")
  lastlayer.js               verified last-layer algorithms, checked against the engine on load
  hard.js + hardWorker.js    Kociemba two-phase in a worker thread (cubejs), never blocks the server
backend/src/server.js        Express API
frontend/src/                React app, three.js cube, step player, benchmark ruler, timer
```

API: `GET /api/benchmarks`, `POST /api/validate`, `POST /api/scramble {preset}`,
`POST /api/solve {state, mode}`, `POST /api/compare {seconds}`, `GET /api/health`.

The cube state is a 54-character string (faces U R F D L B, nine stickers each). Every solution is replayed against
the engine before it is returned, so a wrong solution cannot reach the UI. Unsolvable cubes (twisted corner, flipped
edge, swapped pieces) are rejected with a readable reason.

## Solving by hand in the simulator

On the "Your cube" tab you can turn the 3D cube yourself, on any scramble or a cube you painted:
- drag a face on the cube (the drag direction decides which way it turns),
- tap the move pad (U R F D L B, each as X, X' and X2),
- or press the letter on your keyboard (Shift for counter-clockwise, Backspace to undo).

Middle layers stay put, so the centres never move. Your moves are listed under the pad, Undo steps back, and the
app tells you when you have solved it. Choosing a difficulty still solves whatever state the cube is in now.

## Using it with a real cube

Hold the cube with the white centre on top and the green centre facing you, then paint the net to match. The net is
the cube unfolded: top above the front, with left, front, right, back in a row, and bottom below.

Fonts load from Google Fonts. Offline, the app falls back to system fonts and works the same.
