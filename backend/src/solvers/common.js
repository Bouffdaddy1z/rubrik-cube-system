// Shared machinery for the human-method solvers (beginner and CFOP).
//
// Pieces are tracked individually (slot + orientation) and searched with IDA*, using a
// per-piece distance table as the heuristic. "Macros" are short move sequences that are
// searched as one unit, which keeps the solutions human-looking (R U R', insertion algs...).

import {
  CORNER_MOVE, EDGE_MOVE, MOVE_ID, MOVE_NAMES, parseMoves, simplifyMoves, toCubies,
} from '../../../shared/cube-core.js';

const MODS = { C: 3, E: 2 };

// moves needed to bring one piece from any (slot, orientation) to the nearest of the given start states
function bfsFrom(type, starts) {
  const mod = MODS[type];
  const n = type === 'C' ? 8 : 12;
  const table = type === 'C' ? CORNER_MOVE : EDGE_MOVE;
  const dist = new Int8Array(n * mod).fill(-1);
  starts.forEach((st) => { dist[st] = 0; });
  let frontier = [...starts];
  while (frontier.length) {
    const next = [];
    for (const st of frontier) {
      const slot = Math.floor(st / mod);
      const ori = st % mod;
      for (let m = 0; m < 18; m++) {
        const t = table[m].target[slot];
        const o = type === 'C' ? (ori + table[m].delta[slot]) % 3 : ori ^ table[m].delta[slot];
        const ns = t * mod + o;
        if (dist[ns] < 0) { dist[ns] = dist[st] + 1; next.push(ns); }
      }
    }
    frontier = next;
  }
  return dist;
}

function bfsTables(type) {
  const mod = MODS[type];
  const n = type === 'C' ? 8 : 12;
  return Array.from({ length: n }, (_, piece) => bfsFrom(type, [piece * mod]));
}
const DIST = { C: bfsTables('C'), E: bfsTables('E') };

// a piece that may finish in any one of several (slot, orientation) states, e.g. "somewhere in the top layer, white up"
const SET_CACHE = new Map();
function distToSet(type, goals) {
  const key = `${type}:${goals.map((g) => g.join('.')).join(',')}`;
  if (!SET_CACHE.has(key)) SET_CACHE.set(key, bfsFrom(type, goals.map(([slot, ori]) => slot * MODS[type] + ori)));
  return SET_CACHE.get(key);
}

export function makeMacro(movesInput, name) {
  const moves = simplifyMoves(parseMoves(movesInput));
  const ids = moves.map((m) => MOVE_ID[m]);
  const cT = []; const cD = []; const eT = []; const eD = [];
  for (let s = 0; s < 8; s++) {
    let slot = s; let d = 0;
    for (const id of ids) { d += CORNER_MOVE[id].delta[slot]; slot = CORNER_MOVE[id].target[slot]; }
    cT[s] = slot; cD[s] = d % 3;
  }
  for (let s = 0; s < 12; s++) {
    let slot = s; let d = 0;
    for (const id of ids) { d ^= EDGE_MOVE[id].delta[slot]; slot = EDGE_MOVE[id].target[slot]; }
    eT[s] = slot; eD[s] = d;
  }
  return {
    name: name || moves.join(' '), moves, cost: moves.length, first: moves[0], last: moves[moves.length - 1],
    C: { target: cT, delta: cD }, E: { target: eT, delta: eD },
  };
}

export const SINGLE_MACROS = MOVE_NAMES.map((m) => makeMacro([m]));

// whole-cube viewpoints: write an algorithm for "front = F" and re-express it for another front face
const VIEWPOINTS = [
  { F: 'F', R: 'R', B: 'B', L: 'L' },
  { F: 'R', R: 'B', B: 'L', L: 'F' },
  { F: 'B', R: 'L', B: 'F', L: 'R' },
  { F: 'L', R: 'F', B: 'R', L: 'B' },
];
export function rotateAlg(movesInput, viewpoint) {
  return parseMoves(movesInput).map((m) => (VIEWPOINTS[viewpoint][m[0]] || m[0]) + m.slice(1));
}
export const allViewpoints = (movesInput, name) => [0, 1, 2, 3].map((v) => makeMacro(rotateAlg(movesInput, v), `${name || movesInput} (view ${v})`));

const invertName = (m) => (m.endsWith('2') ? m : m.endsWith("'") ? m[0] : `${m[0]}'`);

/** Find where a piece currently sits. */
export function locate(cubies, type, piece) {
  const perm = type === 'C' ? cubies.cp : cubies.ep;
  const ori = type === 'C' ? cubies.co : cubies.eo;
  const slot = perm.indexOf(piece);
  return { type, piece, slot, ori: ori[slot] };
}

// pieces = [[type, piece, goals?], ...]; goals = [[slot, orientation], ...] when the piece may finish in several places
export function trackedFrom(state, pieces) {
  const cubies = toCubies(state);
  return pieces.map(([type, piece, goals]) => ({ ...locate(cubies, type, piece), goals }));
}

export const isHome = (t) => t.slot === t.piece && t.ori === 0;

/**
 * IDA* over macros. `tracked` = pieces that must all end up home (goal + protected ones).
 * Returns the flattened, simplified move list or null.
 */
export function searchMacros(tracked, macros, { maxCost = 14, nodeLimit = 4_000_000 } = {}) {
  const n = tracked.length;
  const tables = tracked.map((t) => (t.goals ? distToSet(t.type, t.goals) : DIST[t.type][t.piece]));
  const mods = tracked.map((t) => MODS[t.type]);
  const heur = (slots, oris) => {
    let h = 0;
    for (let i = 0; i < n; i++) {
      const d = tables[i][slots[i] * mods[i] + oris[i]];
      if (d > h) h = d;
    }
    return h;
  };
  const slots0 = Int8Array.from(tracked.map((t) => t.slot));
  const oris0 = Int8Array.from(tracked.map((t) => t.ori));
  const h0 = heur(slots0, oris0);
  if (h0 === 0) return { moves: [], macros: [] };

  const path = [];
  let nodes = 0;
  const levelSlots = []; const levelOris = [];
  for (let i = 0; i < maxCost + 2; i++) { levelSlots.push(new Int8Array(n)); levelOris.push(new Int8Array(n)); }

  const dfs = (g, bound, depth, prev) => {
    if (++nodes > nodeLimit) return false;
    const slots = depth === 0 ? slots0 : levelSlots[depth];
    const oris = depth === 0 ? oris0 : levelOris[depth];
    const h = heur(slots, oris);
    if (g + h > bound) return false;
    if (h === 0) return true;
    for (const mac of macros) {
      if (g + mac.cost > bound) continue;
      if (prev && invertName(prev.last) === mac.first) continue;
      if (prev && prev.moves.length === 1 && mac.moves.length === 1 && prev.last[0] === mac.first[0]) continue;
      const ns = levelSlots[depth + 1]; const no = levelOris[depth + 1];
      for (let i = 0; i < n; i++) {
        const tbl = mac[tracked[i].type];
        ns[i] = tbl.target[slots[i]];
        no[i] = tracked[i].type === 'C' ? (oris[i] + tbl.delta[slots[i]]) % 3 : oris[i] ^ tbl.delta[slots[i]];
      }
      path.push(mac);
      if (dfs(g + mac.cost, bound, depth + 1, mac)) return true;
      path.pop();
      if (nodes > nodeLimit) return false;
    }
    return false;
  };

  for (let bound = h0; bound <= maxCost; bound++) {
    path.length = 0;
    nodes = 0;
    if (dfs(0, bound, 0, null)) {
      return { moves: simplifyMoves(path.flatMap((m) => m.moves)), macros: path.map((m) => m.name) };
    }
  }
  return null;
}

/** Optimal (fewest moves) solution for several edges at once, using a full BFS table over their joint state. */
export function buildJointEdgeTable(edgePieces, goals = null) {
  const k = edgePieces.length;
  const size = 12 ** k * 2 ** k;
  const dist = new Int8Array(size).fill(-1);
  const encode = (slots, oris) => {
    let a = 0; let b = 0;
    for (let i = 0; i < k; i++) { a = a * 12 + slots[i]; b = b * 2 + oris[i]; }
    return a * 2 ** k + b;
  };
  const decode = (code) => {
    const b = code % 2 ** k; let a = Math.floor(code / 2 ** k);
    const slots = []; const oris = [];
    for (let i = k - 1; i >= 0; i--) { slots[i] = a % 12; a = Math.floor(a / 12); oris[i] = (b >> (k - 1 - i)) & 1; }
    return { slots, oris };
  };
  // goals = [{ slots, oris }, ...]; default is every piece in its own home slot, correctly flipped
  const starts = goals
    ? goals.map((g) => encode(g.slots, g.oris))
    : [encode(edgePieces, Array(k).fill(0))];
  starts.forEach((c) => { dist[c] = 0; });
  let frontier = [...starts];
  while (frontier.length) {
    const next = [];
    for (const code of frontier) {
      const { slots, oris } = decode(code);
      for (let m = 0; m < 18; m++) {
        const ns = []; const no = [];
        for (let i = 0; i < k; i++) { ns[i] = EDGE_MOVE[m].target[slots[i]]; no[i] = oris[i] ^ EDGE_MOVE[m].delta[slots[i]]; }
        const c = encode(ns, no);
        if (dist[c] < 0) { dist[c] = dist[code] + 1; next.push(c); }
      }
    }
    frontier = next;
  }
  const solve = (state) => {
    const cubies = toCubies(state);
    let slots = edgePieces.map((p) => cubies.ep.indexOf(p));
    let oris = edgePieces.map((p) => cubies.eo[cubies.ep.indexOf(p)]);
    const moves = [];
    while (dist[encode(slots, oris)] > 0) {
      const cur = dist[encode(slots, oris)];
      let picked = false;
      for (let m = 0; m < 18 && !picked; m++) {
        const ns = []; const no = [];
        for (let i = 0; i < k; i++) { ns[i] = EDGE_MOVE[m].target[slots[i]]; no[i] = oris[i] ^ EDGE_MOVE[m].delta[slots[i]]; }
        if (dist[encode(ns, no)] === cur - 1) { slots = ns; oris = no; moves.push(MOVE_NAMES[m]); picked = true; }
      }
    }
    return moves;
  };
  return { solve };
}
