import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SOLVED, validateState, randomState, randomMoveScramble, invertMoves, applyMoves,
} from '../../shared/cube-core.js';
import { solveBeginner, warmUpEasy, CORNER_TWIST } from './solvers/beginner.js';
import { solveCFOP } from './solvers/cfop.js';
import { solveHard, startHardSolver, hardReady } from './solvers/hard.js';
import { ALGS } from './solvers/lastlayer.js';
import { BENCHMARKS, MODES, estimate, compareTime } from './benchmarks.js';

export const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb' }));

const algorithmMoves = {
  ...Object.fromEntries(Object.values(ALGS).map((a) => [a.name, a.moves.join(' ')])),
  [CORNER_TWIST.name]: CORNER_TWIST.moves,
};

// Easy mode follows the daisy method, which holds the cube white-side down. Its moves are written for that hold.
const WHITE_BOTTOM = {
  id: 'white-bottom',
  note: 'Turn your cube over so the white centre is on the bottom and the yellow centre is on top. Keep the green centre facing you. Every move below is for this hold.',
};

export async function solveCube(state, mode) {
  if (!MODES[mode]) throw Object.assign(new Error('mode must be easy, intermediate or hard'), { status: 400 });
  const check = validateState(state);
  if (!check.ok) throw Object.assign(new Error('This cube cannot be solved'), { status: 422, details: check.errors });

  let plan;
  if (state === SOLVED) plan = { steps: [], moves: [] };
  else if (mode === 'easy') plan = solveBeginner(state);
  else if (mode === 'intermediate') plan = solveCFOP(state);
  else plan = await solveHard(state);

  const used = [...new Set(plan.steps.flatMap((s) => s.algorithms || []))];
  return {
    mode,
    method: MODES[mode].method,
    orientation: mode === 'easy' && plan.steps.length > 0 ? WHITE_BOTTOM : null,
    alreadySolved: plan.steps.length === 0,
    moveCount: plan.moves.length,
    moves: plan.moves,
    steps: plan.steps,
    algorithms: used.map((name) => ({ name, moves: algorithmMoves[name] })),
    estimate: estimate(mode, plan.moves.length, plan.steps.length),
  };
}

app.get('/api/health', (req, res) => res.json({ ok: true, hardSolverReady: hardReady }));

app.get('/api/benchmarks', (req, res) => {
  res.json({ ...BENCHMARKS, modes: Object.values(MODES) });
});

app.post('/api/validate', (req, res) => {
  res.json(validateState(req.body?.state));
});

app.post('/api/scramble', async (req, res, next) => {
  try {
    const preset = req.body?.preset || 'medium';
    const lengths = { light: 6, medium: 14 };
    if (lengths[preset]) {
      const moves = randomMoveScramble(lengths[preset]);
      return res.json({ preset, moves, state: applyMoves(SOLVED, moves) });
    }
    // "full": a uniformly random cube, scrambled the way official competitions do (inverse of its solution)
    const state = randomState();
    let moves;
    if (hardReady) {
      const plan = await solveHard(state);
      moves = invertMoves(plan.moves);
    } else {
      moves = randomMoveScramble(25);
      return res.json({ preset: 'full', moves, state: applyMoves(SOLVED, moves) });
    }
    return res.json({ preset: 'full', moves, state });
  } catch (e) { return next(e); }
});

app.post('/api/solve', async (req, res, next) => {
  try {
    res.json(await solveCube(req.body?.state, req.body?.mode));
  } catch (e) { next(e); }
});

app.post('/api/compare', (req, res) => {
  const sec = Number(req.body?.seconds);
  if (!Number.isFinite(sec) || sec <= 0 || sec > 86400) return res.status(400).json({ error: 'seconds must be a positive number' });
  return res.json(compareTime(sec));
});

// serve the built React app when it exists (single-process production setup)
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../frontend/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  res.status(err.status || 500).json({ error: err.message, details: err.details });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`Cube solver API on http://localhost:${port}`));
  startHardSolver().then(() => console.log('Hard-mode solver tables ready'));
  setTimeout(() => { warmUpEasy(); console.log('Easy-mode tables ready'); }, 0);
}
