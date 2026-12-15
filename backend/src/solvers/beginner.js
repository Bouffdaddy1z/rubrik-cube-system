// EASY mode: the layer-by-layer ("daisy") method from the document
// "Pseudocode for solving a Rubik's cube". Each function below is named after a line of that pseudocode.
//
//   1. InitializeRubiksCube()
//   2. SolveFirstLayer()                       white layer
//        a. AlignWhiteEdgesWithYellowCentre()        the daisy
//        b. AlignEdgePiecesWithCorrespondingCentreColors()   turn each petal down onto the white centre
//        c. AlignColorsInRespectiveRegions()         bring each white corner above its slot
//        d. OrientColorsToAlignWhiteVertices()       insert it with the corner algorithm
//   3. SolveSecondLayer()                      find, position, insert (x4)
//   4. SolveYellowCross()
//   5-7. SolveYellowCorners() = PositionYellowCorners() then OrientYellowCorners()
//   8. FinishCube()                            position the remaining edges (they are already oriented)
//   9. CubeSolved()
//
// The method holds the cube with white on the bottom and yellow on top. The app shows the cube white-up,
// so step 1 turns the cube over (flipState). Every move this solver returns is written for that flipped
// hold; the frontend converts it back with flipMove() for the 3D cube.

import {
  CORNER_NAMES, EDGE_NAMES, applyMoves, flipState, toCubies,
} from '../../../shared/cube-core.js';
import {
  searchMacros, trackedFrom, SINGLE_MACROS, makeMacro, allViewpoints, buildJointEdgeTable,
} from './common.js';
import { searchAlgs, GOALS } from './lastlayer.js';
import { Plan } from './plan.js';

export const CORNER_TWIST = {
  name: 'Corner twist (repeat until the yellow sticker faces up)',
  moves: "R' D' R D",
};

// colours as seen when the cube is held white-down, green facing you
const COLOR = { U: 'yellow', D: 'white', F: 'green', B: 'blue', R: 'orange', L: 'red' };
const colorsOf = (name) => [...name].map((ch) => COLOR[ch]);
const pieceName = (name, kind) => `${colorsOf(name).join('-')} ${kind}`;

const TOP_SLOTS = [0, 1, 2, 3]; // UR UF UL UB
const TOP_WHITE_UP = TOP_SLOTS.map((s) => [s, 0]);
const CROSS_EDGES = [4, 5, 6, 7]; // DR DF DL DB
const FIRST_LAYER_CORNERS = [4, 5, 6, 7]; // DFR DLF DBL DRB
const MIDDLE_EDGES = [8, 9, 10, 11]; // FR FL BL BR

const U_SINGLES = ['U', "U'", 'U2'].map((m) => makeMacro([m]));
const TURN_DOWN_MACROS = [...U_SINGLES, ...['R2', 'L2', 'F2', 'B2'].map((m) => makeMacro([m]))];

const CORNER_MACROS = [
  ...allViewpoints("R U R' U'", 'corner algorithm'),
  ...allViewpoints("L' U' L U", 'mirror corner algorithm'),
  ...allViewpoints("R U R'", 'lift corner'),
  ...allViewpoints("L' U' L", 'lift corner left'),
  ...U_SINGLES,
];

const MIDDLE_MACROS = [
  ...allViewpoints("U R U' R' U' F' U F", 'insert right'),
  ...allViewpoints("U' L' U L U F U' F'", 'insert left'),
  ...U_SINGLES,
];

const edgePieces = (ids) => ids.map((id) => ['E', id]);
const cornerPieces = (ids) => ids.map((id) => ['C', id]);

const permutations = (arr) => (arr.length <= 1
  ? [arr]
  : arr.flatMap((x, i) => permutations([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p])));

// optimal-length table for the daisy: all four white edges anywhere in the top layer, white sticker up
let daisyTable = null;
export function warmUpEasy() {
  if (!daisyTable) {
    daisyTable = buildJointEdgeTable(
      CROSS_EDGES,
      permutations(TOP_SLOTS).map((slots) => ({ slots, oris: [0, 0, 0, 0] })),
    );
  }
}

const petalCount = (state) => {
  const c = toCubies(state);
  return CROSS_EDGES.filter((p) => { const slot = c.ep.indexOf(p); return slot < 4 && c.eo[slot] === 0; }).length;
};

const firstTwoLayersSolved = (state) => {
  const c = toCubies(state);
  return FIRST_LAYER_CORNERS.every((i) => c.cp[i] === i && c.co[i] === 0)
    && [...CROSS_EDGES, ...MIDDLE_EDGES].every((i) => c.ep[i] === i && c.eo[i] === 0);
};

/* 1. InitializeRubiksCube: turn the cube over so white is on the bottom */
export function initializeRubiksCube(start) {
  return new Plan(flipState(start));
}

/* 2a. AlignWhiteEdgesWithYellowCentre: the daisy */
function alignWhiteEdgesWithYellowCentre(plan) {
  warmUpEasy();
  const moves = daisyTable.solve(plan.state);
  let state = plan.state;
  let best = petalCount(state);
  let from = 0;
  moves.forEach((m, i) => {
    state = applyMoves(state, [m]);
    const n = petalCount(state);
    if (n > best || i === moves.length - 1) {
      best = Math.max(best, n);
      plan.add({
        group: '1. First layer (white)',
        title: `Daisy: ${n} of 4 white edges around the yellow centre`,
        description: 'Bring white edge pieces into the top layer with the white sticker facing up, next to the yellow centre. They can sit in any order. This makes a daisy shape.',
        moves: moves.slice(from, i + 1),
        pieces: ['white edges'],
      });
      from = i + 1;
    }
  });
}

/* 2b. AlignEdgePiecesWithCorrespondingCentreColors: match each petal to its centre, turn it down */
function alignEdgePiecesWithCorrespondingCentreColors(plan) {
  const homed = [];
  const remaining = [...CROSS_EDGES];
  while (remaining.length) {
    let best = null;
    for (const p of remaining) {
      const tracked = trackedFrom(plan.state, [
        ...edgePieces(homed),
        ...remaining.filter((q) => q !== p).map((q) => ['E', q, TOP_WHITE_UP]),
        ['E', p],
      ]);
      const res = searchMacros(tracked, TURN_DOWN_MACROS, { maxCost: 8 });
      if (!res) throw new Error(`Easy solver could not turn down edge ${p}`);
      if (!best || res.moves.length < best.res.moves.length) best = { p, res };
    }
    const name = EDGE_NAMES[best.p];
    const colors = pieceName(name, 'edge');
    const side = COLOR[name[1]];
    plan.add({
      group: '1. First layer (white)',
      title: `Turn the ${colors} down to the white centre`,
      description: `Turn the top layer until the ${side} side of this edge sits above the ${side} centre, then turn that face a half turn. The edge drops onto the white face and the white cross grows.`,
      moves: best.res.moves,
      pieces: [name],
    });
    homed.push(best.p);
    remaining.splice(remaining.indexOf(best.p), 1);
  }
}

/* repeats "find the cheapest next piece, place it" for a group of pieces */
function placePieces(plan, {
  items, type, protectedPieces, macros, maxCost, group, describe,
}) {
  const remaining = [...items];
  const done = [...protectedPieces];
  const names = type === 'C' ? CORNER_NAMES : EDGE_NAMES;
  while (remaining.length) {
    let best = null;
    for (const item of remaining) {
      const tracked = trackedFrom(plan.state, [...done, [type, item]]);
      let res = searchMacros(tracked, macros, { maxCost });
      if (!res) res = searchMacros(tracked, SINGLE_MACROS, { maxCost: 12, nodeLimit: 8_000_000 });
      if (!res) throw new Error(`Easy solver could not place piece ${item} in ${group}`);
      if (!best || res.moves.length < best.res.moves.length) best = { item, res };
    }
    const name = names[best.item];
    const d = describe(name);
    plan.add({
      group, title: d.title, description: d.description, moves: best.res.moves, pieces: [name],
    });
    done.push([type, best.item]);
    remaining.splice(remaining.indexOf(best.item), 1);
  }
}

/* 2c + 2d. AlignColorsInRespectiveRegions + OrientColorsToAlignWhiteVertices: the white corners */
function solveWhiteCorners(plan) {
  placePieces(plan, {
    items: FIRST_LAYER_CORNERS, type: 'C', protectedPieces: edgePieces(CROSS_EDGES),
    macros: CORNER_MACROS, maxCost: 24, group: '1. First layer (white)',
    describe: (name) => {
      const [, a, b] = colorsOf(name);
      return {
        title: `Place the ${pieceName(name, 'corner')}`,
        description: `Turn the top layer until the ${a}, ${b} and white corner sits directly above its slot, between the ${a} and ${b} centres. Then repeat the corner algorithm until the white sticker faces down. When all four corners are in, the white layer is complete.`,
      };
    },
  });
}

/* 3. SolveSecondLayer: find an edge, position it, insert it (four times) */
function solveSecondLayer(plan) {
  placePieces(plan, {
    items: MIDDLE_EDGES, type: 'E',
    protectedPieces: [...edgePieces(CROSS_EDGES), ...cornerPieces(FIRST_LAYER_CORNERS)],
    macros: MIDDLE_MACROS, maxCost: 30, group: '2. Second layer',
    describe: (name) => {
      const [a, b] = colorsOf(name);
      return {
        title: `Insert the ${pieceName(name, 'edge')}`,
        description: `Find the ${a}-${b} edge (it has no yellow on it). Turn the top layer until its ${a} side matches the ${a} centre, then use the insertion algorithm to slide it into the middle layer between the ${a} and ${b} centres.`,
      };
    },
  });
}

function lastLayerStep(plan, {
  group, title, description, algKeys, goal,
}) {
  const res = searchAlgs(plan.state, algKeys, goal, { maxAlgs: 4 });
  if (!res) throw new Error(`Easy solver failed at "${title}"`);
  plan.add({
    group, title, description, moves: res.moves, algorithms: [...new Set(res.used)],
  });
}

/* 4. SolveYellowCross: orient the yellow edges */
function solveYellowCross(plan) {
  lastLayerStep(plan, {
    group: '3. Yellow cross', title: 'Make the yellow cross',
    description: "Turn the yellow edges so they form a cross on the top face. Repeat F R U R' U' F', turning the top layer between repeats, until the cross appears.",
    algKeys: ['edgeOrient'], goal: GOALS.edgesOriented,
  });
}

/* 6. PositionYellowCorners: move the corners to the right places, keeping the cross */
function positionYellowCorners(plan) {
  lastLayerStep(plan, {
    group: '4. Yellow corners', title: 'Position the yellow corners',
    description: 'Move each yellow corner to the spot where its three colours match the three centres around it. The yellow cross stays in place. The corners can still be twisted at this point.',
    algKeys: ['aPerm', 'tPerm'], goal: GOALS.cornersPlaced,
  });
}

/* 7. OrientYellowCorners: twist each corner until its yellow sticker faces up */
function orientYellowCorners(plan) {
  let s = plan.state;
  const rounds = [];
  for (let i = 0; i < 4; i++) {
    const seq = [];
    const run = (m) => { seq.push(...m); s = applyMoves(s, m); };
    let twists = 0;
    while (s[8] !== 'U') { // sticker at the top front-right corner
      if (twists++ >= 6) throw new Error('Easy solver could not twist a corner');
      run(["R'", "D'", 'R', 'D']);
    }
    if (i < 3) run(['U']);
    rounds.push({ seq, twisted: twists > 0 });
  }
  const last = rounds[3];
  let aligned = false;
  for (let k = 0; k < 4 && !aligned; k++) {
    if (GOALS.cornersPlaced(s) && GOALS.topFaceDone(s)) aligned = true;
    else { last.seq.push('U'); s = applyMoves(s, ['U']); }
  }
  if (!aligned || !firstTwoLayersSolved(s)) throw new Error('Easy solver corner twist left the cube unsolved');

  rounds.forEach((r, i) => {
    const more = i < 3 ? ' Then turn the top layer (U) to bring the next corner to the top front-right.' : ' Finish with a top-layer turn so the side colours match the centres.';
    plan.add({
      group: '4. Yellow corners',
      title: r.twisted ? `Orient yellow corner ${i + 1} of 4` : `Yellow corner ${i + 1} of 4 is already oriented`,
      description: r.twisted
        ? `Hold the cube so the unsolved corner is at the top front-right. Repeat R' D' R D until its yellow sticker faces up. The lower layers look scrambled while you do this and come back at the end.${more}`
        : `Its yellow sticker already faces up, so leave it alone.${more}`,
      moves: r.seq,
      algorithms: r.twisted ? [CORNER_TWIST.name] : [],
    });
  });
}

/* 5. SolveYellowCorners */
function solveYellowCorners(plan) {
  positionYellowCorners(plan);
  orientYellowCorners(plan);
}

/* 8. FinishCube: position the remaining edges (orientation is already right from the cross) */
function finishCube(plan) {
  lastLayerStep(plan, {
    group: '5. Finish', title: 'Position the remaining edges',
    description: 'Cycle the last three edges into their places so every side matches its centre. The yellow edges are already oriented from the cross, so only their positions change. Turn the top layer last to finish.',
    algKeys: ['uaPerm', 'ubPerm'], goal: GOALS.solved,
  });
}

/* 2. SolveFirstLayer */
function solveFirstLayer(plan) {
  alignWhiteEdgesWithYellowCentre(plan);
  alignEdgePiecesWithCorrespondingCentreColors(plan);
  solveWhiteCorners(plan);
}

export function solveBeginner(start) {
  const plan = initializeRubiksCube(start); // 1
  solveFirstLayer(plan); // 2
  solveSecondLayer(plan); // 3
  solveYellowCross(plan); // 4
  solveYellowCorners(plan); // 5, 6, 7
  finishCube(plan); // 8
  return plan.assertSolved('Beginner'); // 9. CubeSolved
}
