// Worker thread: Kociemba two-phase solver (cubejs). Table generation takes a few seconds,
// so it lives here and never blocks the HTTP server.

import { parentPort } from 'node:worker_threads';
import Cube from 'cubejs';
import {
  SOLVED, CENTERS, FACE_ORDER, wholeCubeRotation, applyMoves, simplifyMoves,
} from '../../../shared/cube-core.js';

Cube.initSolver();
parentPort.postMessage({ ready: true });

const ROT = { x: wholeCubeRotation('x'), y: wholeCubeRotation('y'), z: wholeCubeRotation('z') };
const VARIANTS = ['', 'y', 'yy', 'yyy', 'x', 'xxx', 'z', 'zzz', 'xx', 'zz'];

function rotate(arr, sequence) {
  let cur = arr;
  for (const axis of sequence) {
    const next = new Array(54);
    for (let i = 0; i < 54; i++) next[ROT[axis][i]] = cur[i];
    cur = next;
  }
  return cur;
}

function solveVariant(state, sequence) {
  const rotated = rotate(Array.from(state), sequence);
  // relabel so the centres are back on their own faces (what the solver requires)
  const toFace = {};
  CENTERS.forEach((idx, i) => { toFace[rotated[idx]] = FACE_ORDER[i]; });
  const fromFace = Object.fromEntries(Object.entries(toFace).map(([orig, face]) => [face, orig]));
  const relabeled = rotated.map((c) => toFace[c]).join('');
  const solution = Cube.fromString(relabeled).solve();
  if (solution === null || solution === undefined) return null;
  const moves = solution.split(/\s+/).filter(Boolean).map((m) => fromFace[m[0]] + m.slice(1));
  const clean = simplifyMoves(moves);
  return applyMoves(state, clean) === SOLVED ? clean : null;
}

parentPort.on('message', ({ id, state }) => {
  try {
    let best = null;
    for (const v of VARIANTS) {
      const sol = solveVariant(state, v);
      if (sol && (!best || sol.length < best.length)) best = sol;
    }
    parentPort.postMessage({ id, moves: best });
  } catch (e) {
    parentPort.postMessage({ id, error: e.message });
  }
});
