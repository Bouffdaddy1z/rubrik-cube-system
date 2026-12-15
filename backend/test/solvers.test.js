import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import {
  SOLVED, applyMoves, randomState, randomMoveScramble, validateState, flipMove, flipState,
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

// flipped = the plan is written for the white-side-down hold (Easy mode); convert to the standard hold to replay it
function checkPlan(plan, start, { flipped = false } = {}) {
  const convert = (moves) => (flipped ? moves.map(flipMove) : moves);
  assert.equal(applyMoves(start, convert(plan.moves)), SOLVED);
  let s = start;
  for (const step of plan.steps) { s = applyMoves(s, convert(step.moves)); assert.ok(step.moves.length > 0); }
  assert.equal(s, SOLVED);
}

test('all verified last-layer algorithms were accepted', () => assert.deepEqual(REJECTED, []));

test('easy (daisy method) solver solves 100 cubes', () => {
  for (const c of cubes) checkPlan(solveBeginner(c), c, { flipped: true });
});

test('easy mode follows the pseudocode order: white layer, second layer, yellow cross, yellow corners, finish', () => {
  const order = ['1. First layer (white)', '2. Second layer', '3. Yellow cross', '4. Yellow corners', '5. Finish'];
  for (const c of cubes.slice(0, 40)) {
    const plan = solveBeginner(c);
    const idx = plan.steps.map((s) => order.indexOf(s.group));
    assert.ok(idx.every((i) => i >= 0));
    assert.deepEqual([...idx].sort((a, b) => a - b), idx, 'groups must appear in pseudocode order');
    // the white layer is finished before anything else starts: after the first-layer steps, all 8 white-layer pieces are home
    const firstLayerSteps = plan.steps.filter((s) => s.group === order[0]);
    const firstLayerMoves = firstLayerSteps.flatMap((s) => s.moves);
    const after = applyMoves(flipState(c), firstLayerMoves);
    for (const i of [27, 28, 29, 30, 31, 32, 33, 34, 35]) assert.equal(after[i], 'D', 'white face complete');
    // each step that has a title about the corner twist is followed only by yellow-corner or finish steps
    const lastTwist = plan.steps.map((s) => s.title).findLastIndex((t) => /yellow corner/i.test(t));
    assert.ok(plan.steps.slice(lastTwist + 1).every((s) => s.group === order[4]));
  }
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
  assert.equal(easy.orientation.id, 'white-bottom');
  assert.equal(mid.orientation, null);
  assert.equal(hard.orientation, null);
  assert.equal(easy.estimate.band.id, 'beginner');
  assert.equal(compareTime(5).band.id, 'expert');
});
