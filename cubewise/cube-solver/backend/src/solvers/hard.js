// HARD mode: near-optimal (about 19-21 moves) Kociemba two-phase solutions.

import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { applyMoves, toCubies } from '../../../shared/cube-core.js';
import { Plan } from './plan.js';

let worker = null;
let nextId = 1;
const pending = new Map();
export let hardReady = false;
let readyResolve;
const readyPromise = new Promise((r) => { readyResolve = r; });

export function startHardSolver() {
  if (worker) return readyPromise;
  worker = new Worker(fileURLToPath(new URL('./hardWorker.js', import.meta.url)));
  worker.on('message', (msg) => {
    if (msg.ready) { hardReady = true; readyResolve(); return; }
    const p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    if (msg.error || !msg.moves) p.reject(new Error(msg.error || 'No solution found'));
    else p.resolve(msg.moves);
  });
  worker.on('error', (e) => { for (const p of pending.values()) p.reject(e); pending.clear(); });
  return readyPromise;
}

export function stopHardSolver() { if (worker) worker.terminate(); }

async function kociemba(state) {
  await startHardSolver();
  return new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    worker.postMessage({ id, state });
  });
}

// phase 2 of the two-phase algorithm starts once every piece is oriented and the middle-slice edges are home
function inPhase2Group(state) {
  const c = toCubies(state);
  return c.co.every((o) => o === 0) && c.eo.every((o) => o === 0) && [8, 9, 10, 11].every((s) => c.ep[s] >= 8);
}

export async function solveHard(start) {
  const moves = await kociemba(start);
  const plan = new Plan(start);
  let split = 0;
  while (split < moves.length && !inPhase2Group(applyMoves(start, moves.slice(0, split)))) split++;
  if (split > moves.length) split = moves.length;
  plan.add({
    group: '1. Phase 1', title: 'Phase 1: orient every piece',
    description: 'Twist and flip all corners and edges to their correct orientation and gather the four middle-layer edges in the middle layer. After this the cube can be finished using only U, D and half turns.',
    moves: moves.slice(0, split),
  });
  plan.add({
    group: '2. Phase 2', title: 'Phase 2: place every piece',
    description: 'Finish the solve with U and D quarter turns and half turns of the other faces. This is the shortest remaining route found by the two-phase search.',
    moves: moves.slice(split),
  });
  return plan.assertSolved('Kociemba');
}
