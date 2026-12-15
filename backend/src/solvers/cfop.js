// INTERMEDIATE mode: CFOP (Cross, F2L, OLL, PLL) with 2-look OLL and 2-look PLL.
// Cross is solved optimally from a lookup table; F2L pairs are found as short "slot macros".

import { CORNER_NAMES, EDGE_NAMES, MOVE_NAMES } from '../../../shared/cube-core.js';
import {
  searchMacros, trackedFrom, SINGLE_MACROS, makeMacro, buildJointEdgeTable,
} from './common.js';
import { searchAlgs, GOALS } from './lastlayer.js';
import { Plan } from './plan.js';

const CROSS = buildJointEdgeTable([4, 5, 6, 7]); // DR DF DL DB

// X U^k X' conjugates only disturb the top layer plus one F2L slot, which is how humans insert pairs
const F2L_MACROS = [
  ...['R', "R'", 'L', "L'", 'F', "F'", 'B', "B'"].flatMap((x) => {
    const inv = x.endsWith("'") ? x[0] : `${x}'`;
    return ['U', 'U2', "U'"].map((u) => makeMacro([x, u, inv], `${x} ${u} ${inv}`));
  }),
  ...['U', 'U2', "U'"].map((u) => makeMacro([u])),
];

const PAIRS = [
  { corner: 4, edge: 8 }, { corner: 5, edge: 9 }, { corner: 6, edge: 10 }, { corner: 7, edge: 11 },
];
const crossPieces = [4, 5, 6, 7].map((p) => ['E', p]);

export function solveCFOP(start) {
  const plan = new Plan(start);

  plan.add({
    group: '1. Cross', title: 'Solve the bottom cross',
    description: 'Solve all four bottom edges at once, in the fewest moves, so each one matches its side centre.',
    moves: CROSS.solve(plan.state), pieces: ['DR', 'DF', 'DL', 'DB'],
  });

  const solvedPairs = [];
  const remaining = [...PAIRS];
  while (remaining.length) {
    let best = null;
    for (const pair of remaining) {
      const tracked = trackedFrom(plan.state, [
        ...crossPieces, ...solvedPairs.flatMap((p) => [['C', p.corner], ['E', p.edge]]), ['C', pair.corner], ['E', pair.edge],
      ]);
      let res = searchMacros(tracked, F2L_MACROS, { maxCost: 20 });
      if (!res) res = searchMacros(tracked, SINGLE_MACROS, { maxCost: 11, nodeLimit: 8_000_000 });
      if (!res) throw new Error(`CFOP solver could not insert pair ${pair.corner}/${pair.edge}`);
      if (!best || res.moves.length < best.res.moves.length) best = { pair, res };
    }
    const c = CORNER_NAMES[best.pair.corner];
    const e = EDGE_NAMES[best.pair.edge];
    plan.add({
      group: '2. F2L', title: `Insert the [${c}] / [${e}] pair`,
      description: `Pair up the [${c}] corner with its [${e}] edge in the top layer, then slide the pair into its slot between the [${c[1]}] and [${c[2]}] centres.`,
      moves: best.res.moves, pieces: [c, e],
    });
    solvedPairs.push(best.pair);
    remaining.splice(remaining.indexOf(best.pair), 1);
  }

  const ll = (group, title, description, algKeys, goal) => {
    const res = searchAlgs(plan.state, algKeys, goal, { maxAlgs: 4 });
    if (!res) throw new Error(`CFOP solver failed at "${title}"`);
    plan.add({ group, title, description, moves: res.moves, algorithms: [...new Set(res.used)] });
  };
  ll('3. OLL', 'OLL, part 1: orient the edges',
    'Make the top cross (all four top edges show the top colour).', ['edgeOrient', 'edgeOrient2'], GOALS.edgesOriented);
  ll('3. OLL', 'OLL, part 2: orient the corners',
    'Turn the corners so the whole top face is a single colour.', ['sune', 'antisune'], GOALS.topFaceDone);
  ll('4. PLL', 'PLL, part 1: permute the corners',
    'Move the top corners into their correct places (side stickers match their centres).', ['aPerm', 'yPerm', 'tPerm', 'jPerm'], GOALS.cornersPlaced);
  ll('4. PLL', 'PLL, part 2: permute the edges',
    'Cycle the last edges into place and finish with a U turn.', ['uaPerm', 'ubPerm', 'hPerm'], GOALS.solved);

  return plan.assertSolved('CFOP');
}

export { MOVE_NAMES };
