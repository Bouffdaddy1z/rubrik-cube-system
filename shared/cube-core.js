// Shared cube engine used by both the Node backend and the React frontend.
//
// State format: a 54 character string in Kociemba facelet order U R F D L B (9 each),
// where every letter is the face the sticker belongs to when the cube is solved.
// All move tables are derived from 3D geometry, not typed in by hand, so they cannot drift.

export const FACE_ORDER = ['U', 'R', 'F', 'D', 'L', 'B'];
export const SOLVED = FACE_ORDER.map((f) => f.repeat(9)).join('');
export const CENTERS = [4, 13, 22, 31, 40, 49];

const NORMALS = {
  U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1],
  D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1],
};

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// x = right, y = up, z = toward the viewer (front face)
function stickerPos(face, i) {
  const r = Math.floor(i / 3);
  const c = i % 3;
  switch (face) {
    case 'U': return [c - 1, 1, r - 1];
    case 'R': return [1, 1 - r, 1 - c];
    case 'F': return [c - 1, 1 - r, 1];
    case 'D': return [c - 1, -1, 1 - r];
    case 'L': return [-1, 1 - r, c - 1];
    default: return [1 - c, 1 - r, -1]; // B
  }
}

export const FACELETS = [];
for (const face of FACE_ORDER) {
  for (let i = 0; i < 9; i++) {
    FACELETS.push({ face, index: i, pos: stickerPos(face, i), normal: NORMALS[face] });
  }
}
const keyOf = (p, n) => `${p[0] + 0},${p[1] + 0},${p[2] + 0}|${n[0] + 0},${n[1] + 0},${n[2] + 0}`;
const FACELET_BY_KEY = new Map(FACELETS.map((f, i) => [keyOf(f.pos, f.normal), i]));

// clockwise quarter turn (seen from outside the face) about outward normal n
function rotCW(n, v) {
  const c = cross(n, v);
  const d = dot(n, v);
  return [-c[0] + n[0] * d, -c[1] + n[1] * d, -c[2] + n[2] * d];
}

function quarterPerm(face) {
  const n = NORMALS[face];
  return FACELETS.map((f, i) => {
    if (dot(f.pos, n) !== 1) return i;
    return FACELET_BY_KEY.get(keyOf(rotCW(n, f.pos), rotCW(n, f.normal)));
  });
}

export const MOVE_NAMES = [];
export const MOVE_PERMS = [];
for (const face of FACE_ORDER) {
  const q = quarterPerm(face);
  const q2 = q.map((j) => q[j]);
  const q3 = q2.map((j) => q[j]);
  MOVE_NAMES.push(face, `${face}2`, `${face}'`);
  MOVE_PERMS.push(q, q2, q3);
}
export const MOVE_ID = Object.fromEntries(MOVE_NAMES.map((m, i) => [m, i]));
export const faceOfMove = (m) => m[0];

export function normalizeMove(token) {
  const m = /^([URFDLB])(2'|2|')?$/.exec(token.trim());
  if (!m) throw new Error(`Invalid move "${token}"`);
  const suffix = m[2] === "2'" ? '2' : m[2] || '';
  return m[1] + suffix;
}

export function parseMoves(input) {
  if (Array.isArray(input)) return input.map(normalizeMove);
  return String(input || '').split(/\s+/).filter(Boolean).map(normalizeMove);
}

export function invertMove(m) {
  if (m.endsWith('2')) return m;
  return m.endsWith("'") ? m[0] : `${m[0]}'`;
}
export const invertMoves = (moves) => parseMoves(moves).reverse().map(invertMove);

const OPPOSITE = { U: 'D', D: 'U', R: 'L', L: 'R', F: 'B', B: 'F' };

// Merge turns on the same face (also across a commuting opposite face): R R -> R2, R R' -> nothing
export function simplifyMoves(input) {
  const out = [];
  const amount = (m) => (m.endsWith('2') ? 2 : m.endsWith("'") ? 3 : 1);
  const build = (f, a) => (a === 1 ? f : a === 2 ? `${f}2` : `${f}'`);
  for (const m of parseMoves(input)) {
    const f = m[0];
    let idx = out.length - 1;
    if (idx >= 0 && out[idx][0] !== f && out[idx][0] === OPPOSITE[f] && idx >= 1 && out[idx - 1][0] === f) idx -= 1;
    if (idx >= 0 && out[idx][0] === f) {
      const total = (amount(out[idx]) + amount(m)) % 4;
      if (total === 0) out.splice(idx, 1);
      else out[idx] = build(f, total);
    } else out.push(m);
  }
  return out;
}

export function applyMoveToArray(arr, moveId) {
  const perm = MOVE_PERMS[moveId];
  const out = new Array(54);
  for (let i = 0; i < 54; i++) out[perm[i]] = arr[i];
  return out;
}

export function applyMoves(state, moves) {
  let arr = Array.from(state);
  for (const m of parseMoves(moves)) arr = applyMoveToArray(arr, MOVE_ID[m]);
  return arr.join('');
}

export const isSolved = (state) => state === SOLVED;

// Whole-cube rotation (x like R, y like U, z like F): perm[i] = where sticker i ends up
export function wholeCubeRotation(axis) {
  const n = { x: NORMALS.R, y: NORMALS.U, z: NORMALS.F }[axis];
  return FACELETS.map((f) => FACELET_BY_KEY.get(keyOf(rotCW(n, f.pos), rotCW(n, f.normal))));
}

/* ----------------- turning the cube over (half turn about the front-back axis) -----------------
 * Holding the cube white-side down swaps U with D and L with R while F and B stay put.
 * flipState() gives the cube as the solver sees it after the flip (letters renamed so a solved cube
 * is still the solved string); flipMove() converts a move written for the flipped hold back to the
 * letters of the standard hold (white up, green front). A turn keeps its direction, because a
 * half-turn of the whole cube is a rotation, not a mirror image.
 */
const Z_QUARTER = wholeCubeRotation('z');
const Z_HALF = Z_QUARTER.map((j) => Z_QUARTER[j]);
const FLIP_LETTER = { U: 'D', D: 'U', L: 'R', R: 'L', F: 'F', B: 'B' };

export function flipState(state) {
  const out = new Array(54);
  for (let i = 0; i < 54; i++) out[Z_HALF[i]] = FLIP_LETTER[state[i]];
  return out.join('');
}

export const flipMove = (m) => FLIP_LETTER[m[0]] + m.slice(1);
export const flipMoves = (moves) => moves.map(flipMove);

/* ------------------------------ cubie model ------------------------------ */

export const CORNER_NAMES = ['URF', 'UFL', 'ULB', 'UBR', 'DFR', 'DLF', 'DBL', 'DRB'];
export const EDGE_NAMES = ['UR', 'UF', 'UL', 'UB', 'DR', 'DF', 'DL', 'DB', 'FR', 'FL', 'BL', 'BR'];

const axisOf = (n) => (n[0] !== 0 ? 0 : n[1] !== 0 ? 1 : 2);
const EDGE_PRIORITY = { 1: 0, 2: 1, 0: 2 }; // y axis first, then z, then x

function slotFacelets(name) {
  const pos = [0, 0, 0];
  for (const ch of name) NORMALS[ch].forEach((v, i) => { pos[i] += v; });
  return FACELETS.map((f, i) => (f.pos.every((v, k) => v === pos[k]) ? i : -1)).filter((i) => i >= 0);
}

export const CORNER_SLOTS = CORNER_NAMES.map((name) => {
  const fs = slotFacelets(name);
  const yf = fs.find((i) => axisOf(FACELETS[i].normal) === 1);
  const rest = fs.filter((i) => i !== yf);
  const [a, b] = rest;
  const ordered = dot(cross(FACELETS[yf].normal, FACELETS[a].normal), FACELETS[b].normal) > 0 ? [yf, a, b] : [yf, b, a];
  return { name, facelets: ordered };
});

export const EDGE_SLOTS = EDGE_NAMES.map((name) => {
  const fs = slotFacelets(name).sort(
    (i, j) => EDGE_PRIORITY[axisOf(FACELETS[i].normal)] - EDGE_PRIORITY[axisOf(FACELETS[j].normal)],
  );
  return { name, facelets: fs };
});

const SLOT_OF_FACELET = new Array(54).fill(null);
CORNER_SLOTS.forEach((s, slot) => s.facelets.forEach((f, idx) => { SLOT_OF_FACELET[f] = { type: 'C', slot, idx }; }));
EDGE_SLOTS.forEach((s, slot) => s.facelets.forEach((f, idx) => { SLOT_OF_FACELET[f] = { type: 'E', slot, idx }; }));

export const HOME_CORNER = CORNER_SLOTS.map((s) => s.facelets.map((f) => SOLVED[f]));
export const HOME_EDGE = EDGE_SLOTS.map((s) => s.facelets.map((f) => SOLVED[f]));

// For each of the 18 moves: where each slot goes and how the orientation index shifts
export const CORNER_MOVE = MOVE_PERMS.map((perm) => {
  const target = [];
  const delta = [];
  CORNER_SLOTS.forEach((s, i) => {
    const to = SLOT_OF_FACELET[perm[s.facelets[0]]];
    target[i] = to.slot;
    delta[i] = to.idx;
  });
  return { target, delta };
});
export const EDGE_MOVE = MOVE_PERMS.map((perm) => {
  const target = [];
  const delta = [];
  EDGE_SLOTS.forEach((s, i) => {
    const to = SLOT_OF_FACELET[perm[s.facelets[0]]];
    target[i] = to.slot;
    delta[i] = to.idx;
  });
  return { target, delta };
});

// cp[slot] = piece id sitting in slot, co[slot] = index (within the slot) of the piece's reference sticker
export function toCubies(state) {
  const cp = []; const co = []; const ep = []; const eo = [];
  for (let s = 0; s < 8; s++) {
    const c = CORNER_SLOTS[s].facelets.map((f) => state[f]);
    let ok = false;
    for (let p = 0; p < 8 && !ok; p++) {
      const h = HOME_CORNER[p];
      for (let k = 0; k < 3; k++) {
        if (c[k] === h[0] && c[(k + 1) % 3] === h[1] && c[(k + 2) % 3] === h[2]) { cp[s] = p; co[s] = k; ok = true; break; }
      }
    }
    if (!ok) return null;
  }
  for (let s = 0; s < 12; s++) {
    const c = EDGE_SLOTS[s].facelets.map((f) => state[f]);
    let ok = false;
    for (let p = 0; p < 12 && !ok; p++) {
      const h = HOME_EDGE[p];
      if (c[0] === h[0] && c[1] === h[1]) { ep[s] = p; eo[s] = 0; ok = true; }
      else if (c[0] === h[1] && c[1] === h[0]) { ep[s] = p; eo[s] = 1; ok = true; }
    }
    if (!ok) return null;
  }
  return { cp, co, ep, eo };
}

export function fromCubies({ cp, co, ep, eo }) {
  const out = Array.from(SOLVED);
  for (let s = 0; s < 8; s++) {
    const h = HOME_CORNER[cp[s]];
    for (let j = 0; j < 3; j++) out[CORNER_SLOTS[s].facelets[(co[s] + j) % 3]] = h[j];
  }
  for (let s = 0; s < 12; s++) {
    const h = HOME_EDGE[ep[s]];
    for (let j = 0; j < 2; j++) out[EDGE_SLOTS[s].facelets[(eo[s] + j) % 2]] = h[j];
  }
  return out.join('');
}

const permParity = (p) => {
  const seen = new Array(p.length).fill(false);
  let parity = 0;
  for (let i = 0; i < p.length; i++) {
    if (seen[i]) continue;
    let len = 0;
    for (let j = i; !seen[j]; j = p[j]) { seen[j] = true; len++; }
    parity ^= (len - 1) & 1;
  }
  return parity;
};

// Returns { ok, errors: [{ code, message }] } - a cube is only solvable when every check below passes
export function validateState(state) {
  const errors = [];
  if (typeof state !== 'string' || state.length !== 54 || /[^URFDLB]/.test(state)) {
    return { ok: false, errors: [{ code: 'format', message: 'The cube must be 54 stickers using only U R F D L B.' }] };
  }
  const bad = FACE_ORDER.map((f) => [f, [...state].filter((c) => c === f).length]).filter(([, n]) => n !== 9);
  if (bad.length) {
    errors.push({
      code: 'count',
      message: `Each colour must appear exactly 9 times. Off by: ${bad.map(([f, n]) => `${f} x${n}`).join(', ')}.`,
    });
  }
  CENTERS.forEach((idx, i) => {
    if (state[idx] !== FACE_ORDER[i]) errors.push({ code: 'centers', message: 'The six centre stickers must be six different colours.' });
  });
  if (errors.length) return { ok: false, errors: [...new Map(errors.map((e) => [e.message, e])).values()] };

  const cubies = toCubies(state);
  if (!cubies) {
    return { ok: false, errors: [{ code: 'pieces', message: 'Some corner or edge shows a colour combination that does not exist on a real cube.' }] };
  }
  const { cp, co, ep, eo } = cubies;
  if (new Set(cp).size !== 8) errors.push({ code: 'duplicate_corner', message: 'Two corners are identical. Check the colours around each corner.' });
  if (new Set(ep).size !== 12) errors.push({ code: 'duplicate_edge', message: 'Two edges are identical. Check the colours on each edge.' });
  if (errors.length) return { ok: false, errors };
  if (co.reduce((a, b) => a + b, 0) % 3 !== 0) errors.push({ code: 'corner_twist', message: 'One corner is twisted in place. This cube cannot be solved by turning faces.' });
  if (eo.reduce((a, b) => a + b, 0) % 2 !== 0) errors.push({ code: 'edge_flip', message: 'One edge is flipped in place. This cube cannot be solved by turning faces.' });
  if (permParity(cp) !== permParity(ep)) errors.push({ code: 'parity', message: 'Two pieces are swapped. This cube cannot be solved by turning faces.' });
  return { ok: errors.length === 0, errors };
}

/* ------------------------------- scrambles ------------------------------- */

export function randomMoveScramble(length, rng = Math.random) {
  const out = [];
  let lastFace = '';
  let prevFace = '';
  while (out.length < length) {
    const f = FACE_ORDER[Math.floor(rng() * 6)];
    if (f === lastFace) continue;
    if (OPPOSITE[f] === lastFace && prevFace === f) continue;
    out.push(f + ['', '2', "'"][Math.floor(rng() * 3)]);
    prevFace = lastFace;
    lastFace = f;
  }
  return out;
}

function shuffle(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Uniformly random solvable cube
export function randomState(rng = Math.random) {
  const cp = shuffle([0, 1, 2, 3, 4, 5, 6, 7], rng);
  const ep = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], rng);
  if (permParity(cp) !== permParity(ep)) [ep[0], ep[1]] = [ep[1], ep[0]];
  const co = Array.from({ length: 8 }, () => Math.floor(rng() * 3));
  co[7] = (3 - (co.slice(0, 7).reduce((a, b) => a + b, 0) % 3)) % 3;
  const eo = Array.from({ length: 12 }, () => Math.floor(rng() * 2));
  eo[11] = eo.slice(0, 11).reduce((a, b) => a + b, 0) % 2;
  return fromCubies({ cp, co, ep, eo });
}
