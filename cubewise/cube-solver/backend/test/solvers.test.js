import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import {
  SOLVED, applyMoves, randomState, randomMoveScramble, validateState,
} from '../../shared/cube-core.js';
import { solveBeginner } from '../src/solvers/beginner.js';
import { solveCFOP } from '../src/solvers/cfop.js';
import { solveHard, startHardSolver, stopHardSolver } from '../src/solvers/hard.js';
import { REJECTED } from '../src/solvers/lastlayer.js';
import { solveCube } from '../src/server.js';
import { compareTime } from '../src/benchmarks.js';

before(() => startHardSolver());
after(() => stopHardSolver());

const cubes = [
  ...Array.from({ length: 80 }, () => randomState()),
  ...Array.from({ length: 20 }, () => applyMoves(SOLVED, randomMoveScramble(1 + Math.floor(Math.random() * 12)))),
];

function checkPlan(plan, start) {
  assert.equal(applyMoves(start, plan.moves), SOLVED);
  let s = start;
  for (const step of plan.steps) { s = applyMoves(s, step.moves); assert.ok(step.moves.length > 0); }
  assert.equal(s, SOLVED);
}

test('all verified last-layer algorithms were accepted', () => assert.deepEqual(REJECTED, []));

test('easy (beginner) solver solves 100 cubes', () => {
  for (const c of cubes) checkPlan(solveBeginner(c), c);
});

test('intermediate (CFOP) solver solves 100 cubes', () => {
  for (const c of cubes) checkPlan(solveCFOP(c), c);
});

test('hard (Kociemba) solver solves cubes in near-optimal length', async () => {
  let total = 0;
  const sample = cubes.slice(0, 15);
  for (const c of sample) {
    const plan = await solveHard(c);
    checkPlan(plan, c);
    assert.ok(plan.moves.length <= 23);
    total += plan.moves.length;
  }
  assert.ok(total / sample.length < 22);
});

test('solveCube handles solved cubes, bad modes and unsolvable cubes', async () => {
  const solved = await solveCube(SOLVED, 'easy');
  assert.equal(solved.alreadySolved, true);
  assert.equal(solved.moveCount, 0);
  await assert.rejects(() => solveCube(SOLVED, 'nope'), /mode must be/);
  const bad = `R${SOLVED.slice(1)}`;
  assert.ok(!validateState(bad).ok);
  await assert.rejects(() => solveCube(bad, 'hard'), /cannot be solved/);
});

test('the three modes land in their target time bands', async () => {
  const c = randomState();
  const easy = await solveCube(c, 'easy');
  const mid = await solveCube(c, 'intermediate');
  const hard = await solveCube(c, 'hard');
  assert.ok(easy.moveCount > mid.moveCount && mid.moveCount > hard.moveCount);
  assert.ok(easy.estimate.seconds > mid.estimate.seconds && mid.estimate.seconds > hard.estimate.seconds);
  assert.equal(easy.estimate.band.id, 'beginner');
  assert.equal(compareTime(5).band.id, 'expert');
});
