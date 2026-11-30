// EASY mode: the classic beginner layer-by-layer method.
// Bottom (D) layer first, then the middle layer, then the top (U) layer with four short algorithms.

import { CORNER_NAMES, EDGE_NAMES } from '../../../shared/cube-core.js';
import {
  searchMacros, trackedFrom, SINGLE_MACROS, makeMacro, allViewpoints,
} from './common.js';
import { searchAlgs, GOALS } from './lastlayer.js';
import { Plan } from './plan.js';

const U_SINGLES = ['U', "U'", 'U2'].map((m) => makeMacro([m]));

// bottom corners: sexy move (both hands) and the "pop it out" moves
const CORNER_MACROS = [
  ...allViewpoints("R U R' U'", 'sexy move'),
  ...allViewpoints("L' U' L U", 'left sexy move'),
  ...allViewpoints("R U R'", 'lift corner'),
  ...allViewpoints("L' U' L", 'lift corner left'),
  ...U_SINGLES,
];

// middle layer: the two classic edge-insertion algorithms, in all four orientations
const MIDDLE_MACROS = [
  ...allViewpoints("U R U' R' U' F' U F", 'insert right'),
  ...allViewpoints("U' L' U L U F U' F'", 'insert left'),
  ...U_SINGLES,
];

const edgePieces = (names) => names.map((n) => ['E', EDGE_NAMES.indexOf(n)]);
const cornerPieces = (names) => names.map((n) => ['C', CORNER_NAMES.indexOf(n)]);

function solveGroup(plan, { items, protectedPieces, macros, maxCost, describe, group, type }) {
  const remaining = [...items];
  const done = [...protectedPieces];
  while (remaining.length) {
    let best = null;
    for (const item of remaining) {
      const tracked = trackedFrom(plan.state, [...done, [type, item]]);
      let res = searchMacros(tracked, macros, { maxCost });
      if (!res) res = searchMacros(tracked, SINGLE_MACROS, { maxCost: 12, nodeLimit: 8_000_000 });
      if (!res) throw new Error(`Beginner solver could not place piece ${item} in ${group}`);
      if (!best || res.moves.length < best.res.moves.length) best = { item, res };
    }
    const names = type === 'C' ? CORNER_NAMES : EDGE_NAMES;
    const d = describe(names[best.item]);
    plan.add({ group, title: d.title, description: d.description, moves: best.res.moves, pieces: [names[best.item]] });
    done.push([type, best.item]);
    remaining.splice(remaining.indexOf(best.item), 1);
  }
}

function lastLayerStep(plan, { group, title, description, algKeys, goal, maxAlgs = 4 }) {
  const res = searchAlgs(plan.state, algKeys, goal, { maxAlgs });
  if (!res) throw new Error(`Beginner solver failed at "${title}"`);
  plan.add({
    group, title, description, moves: res.moves, algorithms: [...new Set(res.used)],
  });
}

export function solveBeginner(start) {
  const plan = new Plan(start);
  const crossHome = [4, 5, 6, 7]; // DR DF DL DB

  solveGroup(plan, {
    items: crossHome, protectedPieces: [], macros: SINGLE_MACROS, maxCost: 12, type: 'E',
    group: '1. Bottom cross',
    describe: (name) => ({
      title: `Place the [${name}] edge`,
      description: `Move the [${name}] edge to the bottom layer so it sits between the [${name[0]}] and [${name[1]}] centres, with its [${name[0]}] sticker facing down.`,
    }),
  });

  solveGroup(plan, {
    items: [4, 5, 6, 7], protectedPieces: edgePieces(['DR', 'DF', 'DL', 'DB']), macros: CORNER_MACROS, maxCost: 24, type: 'C',
    group: '2. Bottom corners',
    describe: (name) => ({
      title: `Place the [${name}] corner`,
      description: `Bring the [${name}] corner to the bottom layer, between the [${name[0]}], [${name[1]}] and [${name[2]}] centres. The first layer is complete when it matches all three centres.`,
    }),
  });

  solveGroup(plan, {
    items: [8, 9, 10, 11],
    protectedPieces: [...edgePieces(['DR', 'DF', 'DL', 'DB']), ...cornerPieces(['DFR', 'DLF', 'DBL', 'DRB'])],
    macros: MIDDLE_MACROS, maxCost: 30, type: 'E',
    group: '3. Middle layer',
    describe: (name) => ({
      title: `Insert the [${name}] edge`,
      description: `Slide the [${name}] edge into its slot between the [${name[0]}] and [${name[1]}] centres. Turn the top layer first so the edge lines up, then use the insertion algorithm.`,
    }),
  });

  lastLayerStep(plan, {
    group: '4. Top layer', title: 'Make the top cross',
    description: 'Make a cross on the top face. Repeat the algorithm, turning the top layer between repeats, until the four top edges show the top colour.',
    algKeys: ['edgeOrient'], goal: GOALS.edgesOriented,
  });
  lastLayerStep(plan, {
    group: '4. Top layer', title: 'Finish the top face',
    description: 'Turn the four top corners so the whole top face is one colour. Repeat Sune with a U turn in between until every top sticker matches.',
    algKeys: ['sune'], goal: GOALS.topFaceDone,
  });
  lastLayerStep(plan, {
    group: '4. Top layer', title: 'Position the top corners',
    description: 'Cycle the top corners until each one sits next to the centres it matches. The side stickers will line up in pairs.',
    algKeys: ['aPerm', 'tPerm'], goal: GOALS.cornersPlaced,
  });
  lastLayerStep(plan, {
    group: '4. Top layer', title: 'Position the top edges',
    description: 'Cycle the last three edges into place. Turn the top layer afterwards to finish the cube.',
    algKeys: ['uaPerm', 'ubPerm'], goal: GOALS.solved,
  });

  return plan.assertSolved('Beginner');
}
