import {
  useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import { applyMoves, flipMoves, invertMove } from '@shared/cube-core.js';
import { prefersReducedMotion } from './format.js';

const sleep = (ms) => new Promise((r) => { setTimeout(r, ms); });

/**
 * Drives the 3D cube through a solution. `index` is the number of moves already applied.
 * Every jump (restart, next step, clicking a step) rebuilds the state from the start,
 * so the cube can never drift away from the solution.
 */
export default function usePlayer(cubeRef, solution, startState) {
  // `moves` are what the person does with the cube in their hands (the hold the solution describes).
  // `simMoves` are the same turns written for the standard hold the 3D cube's state uses.
  const moves = useMemo(() => solution?.moves || [], [solution]);
  const turnedOver = Boolean(solution?.orientation);
  const simMoves = useMemo(() => (turnedOver ? flipMoves(moves) : moves), [moves, turnedOver]);
  const steps = useMemo(() => solution?.steps || [], [solution]);
  const total = moves.length;

  const bounds = useMemo(() => {
    let s = 0;
    return steps.map((st) => { const b = { start: s, end: s + st.moves.length }; s = b.end; return b; });
  }, [steps]);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeedState] = useState(1);
  const [pauseEachStep, setPauseEachStepState] = useState(true);

  const idxRef = useRef(0);
  const playRef = useRef(false);
  const runRef = useRef(0);
  const speedRef = useRef(1);
  const pauseRef = useRef(true);
  const boundsRef = useRef(bounds);
  boundsRef.current = bounds;

  const stop = useCallback(() => {
    playRef.current = false;
    runRef.current += 1;
    setPlaying(false);
  }, []);

  const moveMs = () => (prefersReducedMotion() ? 1 : 520 / speedRef.current);

  const goto = useCallback((i) => {
    stop();
    const n = Math.max(0, Math.min(total, i));
    idxRef.current = n;
    setIndex(n);
    cubeRef.current?.setState(applyMoves(startState, simMoves.slice(0, n)));
  }, [stop, total, startState, simMoves, cubeRef]);

  // a new solution always starts from the beginning
  useEffect(() => {
    if (!solution) return;
    stop();
    idxRef.current = 0;
    setIndex(0);
    cubeRef.current?.setState(startState);
    cubeRef.current?.setFlipped(turnedOver, 700); // Easy mode: turn the cube over, white to the bottom
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solution]);

  useEffect(() => stop, [stop]);

  const play = useCallback(async () => {
    if (!total) return;
    if (idxRef.current >= total) goto(0);
    playRef.current = true;
    const run = ++runRef.current;
    setPlaying(true);
    while (playRef.current && runRef.current === run && idxRef.current < total) {
      const i = idxRef.current;
      // eslint-disable-next-line no-await-in-loop
      const ok = await cubeRef.current.playMove(simMoves[i], moveMs());
      if (!ok || runRef.current !== run) return;
      idxRef.current = i + 1;
      setIndex(i + 1);
      if (pauseRef.current && boundsRef.current.some((b) => b.end === i + 1) && i + 1 < total) break;
      // eslint-disable-next-line no-await-in-loop
      await sleep(prefersReducedMotion() ? 0 : 140 / speedRef.current);
    }
    if (runRef.current === run) { playRef.current = false; setPlaying(false); }
  }, [total, goto, simMoves, cubeRef]);

  const toggle = useCallback(() => { if (playRef.current) stop(); else play(); }, [play, stop]);

  const stepMove = useCallback(async (dir) => {
    stop();
    const i = idxRef.current;
    const run = ++runRef.current;
    if (dir > 0 && i < total) {
      const ok = await cubeRef.current.playMove(simMoves[i], moveMs());
      if (ok && runRef.current === run) { idxRef.current = i + 1; setIndex(i + 1); }
    } else if (dir < 0 && i > 0) {
      const ok = await cubeRef.current.playMove(invertMove(simMoves[i - 1]), moveMs());
      if (ok && runRef.current === run) { idxRef.current = i - 1; setIndex(i - 1); }
    }
  }, [stop, total, simMoves, cubeRef]);

  const stepIndex = useMemo(() => {
    const k = bounds.findIndex((b) => index >= b.start && index < b.end);
    return k;
  }, [bounds, index]);

  const nextStep = useCallback(() => {
    const k = boundsRef.current.findIndex((b) => idxRef.current >= b.start && idxRef.current < b.end);
    if (k >= 0) goto(boundsRef.current[k].end);
  }, [goto]);
  const prevStep = useCallback(() => {
    const k = boundsRef.current.findIndex((b) => idxRef.current >= b.start && idxRef.current < b.end);
    const cur = k >= 0 ? boundsRef.current[k] : boundsRef.current[boundsRef.current.length - 1];
    if (!cur) return;
    if (idxRef.current > cur.start) goto(cur.start);
    else if (k > 0) goto(boundsRef.current[k - 1].start);
    else goto(0);
  }, [goto]);
  const gotoStep = useCallback((k) => goto(boundsRef.current[k]?.start ?? 0), [goto]);

  const setSpeed = (v) => { speedRef.current = v; setSpeedState(v); };
  const setPauseEachStep = (v) => { pauseRef.current = v; setPauseEachStepState(v); };

  return {
    ready: Boolean(solution),
    moves, steps, bounds, total, index, playing, speed, pauseEachStep,
    stepIndex, done: total > 0 && index >= total,
    currentStep: stepIndex >= 0 ? steps[stepIndex] : null,
    nextMove: index < total ? moves[index] : null,
    toggle, stop, goto, gotoStep, nextStep, prevStep, stepMove, setSpeed, setPauseEachStep,
  };
}
