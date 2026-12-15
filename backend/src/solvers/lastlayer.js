// Last-layer algorithms. Every algorithm is verified against the cube engine when this module loads;
// an algorithm that does not do exactly what its category promises is dropped (and reported).

import {
  SOLVED, MOVE_ID, applyMoveToArray, applyMoves, parseMoves, simplifyMoves, toCubies,
} from '../../../shared/cube-core.js';

const RAW = [
  { key: 'edgeOrient', name: "Edge algorithm  F R U R' U' F'", kind: 'eo', moves: "F R U R' U' F'" },
  { key: 'edgeOrient2', name: "Edge algorithm  F U R U' R' F'", kind: 'eo', moves: "F U R U' R' F'" },
  { key: 'sune', name: 'Sune', kind: 'co', moves: "R U R' U R U2 R'" },
  { key: 'antisune', name: 'Anti-Sune', kind: 'co', moves: "R U2 R' U' R U' R'" },
  { key: 'aPerm', name: 'A-perm (corner 3-cycle)', kind: 'cp', moves: "R' F R' B2 R F' R' B2 R2" },
  { key: 'tPerm', name: 'T-perm (swaps two corners and two edges)', kind: 'pll', moves: "R U R' U' R' F R2 U' R' U' R U R' F'" },
  { key: 'yPerm', name: 'Y-perm (swaps diagonal corners)', kind: 'pll', moves: "F R U' R' U' R U R' F' R U R' U' R' F R F'" },
  { key: 'jPerm', name: 'J-perm', kind: 'pll', moves: "R U R' F' R U R' U' R' F R2 U' R'" },
  { key: 'uaPerm', name: 'U-perm (clockwise edge 3-cycle)', kind: 'ep', moves: "R U' R U R U R U' R' U' R2" },
  { key: 'ubPerm', name: 'U-perm (counter-clockwise edge 3-cycle)', kind: 'ep', moves: "R2 U R U R' U' R' U' R' U R'" },
  { key: 'hPerm', name: 'H-perm (swaps opposite edges)', kind: 'ep', moves: "R2 U2 R U2 R2 U2 R2 U2 R U2 R2" },
];

const isIdentityRange = (perm, ori, slots) => slots.every((s) => perm[s] === s && ori[s] === 0);
const F2L_CORNERS = [4, 5, 6, 7];
const F2L_EDGES = [4, 5, 6, 7, 8, 9, 10, 11];
const ALL_CORNERS = [0, 1, 2, 3, 4, 5, 6, 7];
const ALL_EDGES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const noTwist = (c) => c.co.every((o) => o === 0) && c.eo.every((o) => o === 0);

function verify(alg) {
  const c = toCubies(applyMoves(SOLVED, alg.moves));
  const f2l = isIdentityRange(c.cp, c.co, F2L_CORNERS) && isIdentityRange(c.ep, c.eo, F2L_EDGES);
  if (!f2l) return false;
  switch (alg.kind) {
    case 'eo': case 'co': return true;
    case 'cp': return isIdentityRange(c.ep, c.eo, ALL_EDGES) && c.co.every((o) => o === 0);
    case 'ep': return isIdentityRange(c.cp, c.co, ALL_CORNERS) && c.eo.every((o) => o === 0);
    case 'pll': return noTwist(c);
    default: return false;
  }
}

export const ALGS = {};
export const REJECTED = [];
for (const raw of RAW) {
  const moves = simplifyMoves(raw.moves);
  const alg = { ...raw, moves };
  if (verify(alg)) ALGS[alg.key] = alg;
  else REJECTED.push(alg.key);
}

const identity = Array.from({ length: 54 }, (_, i) => i);
const permOf = (moves) => moves.reduce((arr, m) => applyMoveToArray(arr, MOVE_ID[m]), identity);
const applyPerm = (state, perm) => perm.map((src) => state[src]);

const U_TURNS = [[], ['U'], ['U2'], ["U'"]];
const U_PERMS = U_TURNS.map(permOf);

/* ------------------------------- goals ----------------------------------- */
export const GOALS = {
  edgesOriented: (s) => s[1] === 'U' && s[3] === 'U' && s[5] === 'U' && s[7] === 'U',
  topFaceDone: (s) => s.slice(0, 9).split('').every((c) => c === 'U'),
  cornersPlaced: (s) => { const c = toCubies(s); return c.cp[0] === 0 && c.cp[1] === 1 && c.cp[2] === 2 && c.cp[3] === 3; },
  solved: (s) => s === SOLVED,
};

/**
 * Breadth-first over sequences of (U-turn, algorithm) pairs followed by a final U-turn.
 * Returns the shortest number of algorithms that reaches the goal, preferring fewer total moves.
 */
export function searchAlgs(state, algKeys, goal, { maxAlgs = 4 } = {}) {
  const algs = algKeys.map((k) => ALGS[k]).filter(Boolean).map((a) => ({ ...a, perm: permOf(a.moves) }));
  let level = [{ arr: Array.from(state), moves: [], used: [] }];
  const seen = new Set([state]);

  for (let n = 0; n <= maxAlgs; n++) {
    let best = null;
    for (const node of level) {
      for (let u = 0; u < 4; u++) {
        const arr = u === 0 ? node.arr : applyPerm(node.arr, U_PERMS[u]);
        if (!goal(arr.join(''))) continue;
        const moves = simplifyMoves([...node.moves, ...U_TURNS[u]]);
        if (!best || moves.length < best.moves.length) best = { moves, used: node.used };
      }
    }
    if (best) return best;
    if (n === maxAlgs) break;
    const next = [];
    for (const node of level) {
      for (const alg of algs) {
        for (let u = 0; u < 4; u++) {
          const arr = applyPerm(applyPerm(node.arr, U_PERMS[u]), alg.perm);
          const key = arr.join('');
          if (seen.has(key)) continue;
          seen.add(key);
          next.push({ arr, moves: [...node.moves, ...U_TURNS[u], ...alg.moves], used: [...node.used, alg.name] });
        }
      }
    }
    level = next;
  }
  return null;
}

export { parseMoves };
