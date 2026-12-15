import test from 'node:test';
import assert from 'node:assert/strict';
import Cube from 'cubejs';
import {
  SOLVED, MOVE_NAMES, MOVE_ID, MOVE_PERMS, applyMoves, parseMoves, simplifyMoves, invertMoves,
  toCubies, fromCubies, validateState, randomState, randomMoveScramble,
  CORNER_MOVE, EDGE_MOVE, flipState, flipMove,
} from '../../shared/cube-core.js';

test('every move permutation is a bijection and quarter turns have order 4', () => {
  for (const perm of MOVE_PERMS) assert.equal(new Set(perm).size, 54);
  for (const f of 'URFDLB') {
    assert.equal(applyMoves(SOLVED, `${f} ${f} ${f} ${f}`), SOLVED);
    assert.equal(applyMoves(SOLVED, `${f} ${f}`), applyMoves(SOLVED, `${f}2`));
    assert.equal(applyMoves(SOLVED, `${f} ${f}'`), SOLVED);
  }
});

test('sexy move has order 6', () => {
  assert.equal(applyMoves(SOLVED, Array(6).fill("R U R' U'").join(' ')), SOLVED);
  assert.notEqual(applyMoves(SOLVED, Array(5).fill("R U R' U'").join(' ')), SOLVED);
});

test('facelet order and move directions match the cubejs reference implementation', () => {
  const seqs = ["R", "U", "F", "D", "L", "B", "R U R' U'", "F2 L' B D2 R U'", "R2 D' F L2 B' U R"];
  for (let i = 0; i < 40; i++) seqs.push(randomMoveScramble(25).join(' '));
  for (const seq of seqs) {
    const ref = new Cube();
    ref.move(seq);
    assert.equal(applyMoves(SOLVED, seq), ref.asString(), `mismatch for ${seq}`);
  }
});

test('cubie move tables agree with facelet moves', () => {
  for (let n = 0; n < 60; n++) {
    const seq = randomMoveScramble(1 + (n % 20));
    const state = applyMoves(SOLVED, seq);
    // replay on cubies
    let cp = [0, 1, 2, 3, 4, 5, 6, 7]; let co = Array(8).fill(0);
    let ep = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; let eo = Array(12).fill(0);
    for (const m of seq) {
      const id = MOVE_ID[m];
      const ncp = []; const nco = []; const nep = []; const neo = [];
      for (let s = 0; s < 8; s++) {
        const t = CORNER_MOVE[id].target[s];
        ncp[t] = cp[s]; nco[t] = (co[s] + CORNER_MOVE[id].delta[s]) % 3;
      }
      for (let s = 0; s < 12; s++) {
        const t = EDGE_MOVE[id].target[s];
        nep[t] = ep[s]; neo[t] = eo[s] ^ EDGE_MOVE[id].delta[s];
      }
      cp = ncp; co = nco; ep = nep; eo = neo;
    }
    assert.equal(fromCubies({ cp, co, ep, eo }), state);
    assert.deepEqual(toCubies(state), { cp, co, ep, eo });
  }
});

test('validation accepts legal cubes and rejects illegal ones', () => {
  assert.ok(validateState(SOLVED).ok);
  for (let i = 0; i < 100; i++) assert.ok(validateState(randomState()).ok);
  for (let i = 0; i < 20; i++) assert.ok(validateState(applyMoves(SOLVED, randomMoveScramble(20))).ok);
  // twist a corner
  const c = toCubies(SOLVED); c.co[0] = 1;
  assert.equal(validateState(fromCubies(c)).errors[0].code, 'corner_twist');
  // flip an edge
  const e = toCubies(SOLVED); e.eo[0] = 1;
  assert.equal(validateState(fromCubies(e)).errors[0].code, 'edge_flip');
  // swap two edges
  const p = toCubies(SOLVED); [p.ep[0], p.ep[1]] = [p.ep[1], p.ep[0]];
  assert.equal(validateState(fromCubies(p)).errors[0].code, 'parity');
  // bad letters / counts
  assert.equal(validateState('X'.repeat(54)).errors[0].code, 'format');
  assert.equal(validateState(`R${SOLVED.slice(1)}`).errors[0].code, 'count');
});

test('turning the cube over: flipState is an involution and flipMove converts moves exactly', () => {
  assert.equal(flipState(SOLVED), SOLVED);
  for (let i = 0; i < 60; i++) {
    const s = randomState();
    const seq = randomMoveScramble(15);
    assert.equal(flipState(flipState(s)), s);
    assert.equal(applyMoves(s, seq.map(flipMove)), flipState(applyMoves(flipState(s), seq)));
  }
  assert.equal(flipMove("R'"), "L'");
  assert.equal(flipMove('U2'), 'D2');
  assert.equal(flipMove('F'), 'F');
});

test('simplify and invert', () => {
  assert.deepEqual(simplifyMoves("R R"), ['R2']);
  assert.deepEqual(simplifyMoves("R R'"), []);
  assert.deepEqual(simplifyMoves("R L R'"), ['L']);
  assert.deepEqual(simplifyMoves("U R R' U'"), []);
  assert.deepEqual(invertMoves("R U2 F'"), ['F', 'U2', "R'"]);
  const seq = randomMoveScramble(30);
  assert.equal(applyMoves(applyMoves(SOLVED, seq), invertMoves(seq)), SOLVED);
  assert.equal(applyMoves(SOLVED, seq), applyMoves(SOLVED, simplifyMoves(seq)));
  assert.deepEqual(parseMoves("R2' U"), ['R2', 'U']);
  assert.equal(MOVE_NAMES.length, 18);
});
