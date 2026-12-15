import { applyMoves, simplifyMoves, SOLVED } from '../../../shared/cube-core.js';

/** Collects solver steps while tracking the real cube state, so every step is checked against the engine. */
export class Plan {
  constructor(start) {
    this.start = start;
    this.state = start;
    this.steps = [];
  }

  add({ group, title, description, moves, algorithms = [], pieces = [] }) {
    const clean = simplifyMoves(moves);
    if (clean.length === 0) return false; // nothing to do for this step
    this.state = applyMoves(this.state, clean);
    this.steps.push({
      id: this.steps.length + 1, group, title, description, moves: clean, algorithms, pieces,
    });
    return true;
  }

  get moves() { return this.steps.flatMap((s) => s.moves); }

  assertSolved(method) {
    if (this.state !== SOLVED) throw new Error(`${method} solver ended on an unsolved cube`);
    return this;
  }
}
