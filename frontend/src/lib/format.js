const FACE = { U: 'top', D: 'bottom', F: 'front', B: 'back', L: 'left', R: 'right' };

export function describeMove(m) {
  const face = FACE[m[0]];
  if (m.endsWith('2')) return `Turn the ${face} face a half turn (180 degrees)`;
  if (m.endsWith("'")) return `Turn the ${face} face a quarter turn counter-clockwise`;
  return `Turn the ${face} face a quarter turn clockwise`;
}

export function moveBadge(m) {
  if (m.endsWith('2')) return 'half turn';
  return m.endsWith("'") ? 'counter-clockwise' : 'clockwise';
}

export function fmtTime(sec) {
  if (sec < 60) return `${sec.toFixed(sec < 10 ? 1 : 0)} s`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec - m * 60);
  return s === 0 ? `${m} min` : `${m} min ${s} s`;
}

export function vsAverageText(ratio) {
  if (ratio < 1) return `${Math.round((1 - ratio) * 100)}% faster than the average solver`;
  if (ratio > 1) return `${Math.round((ratio - 1) * 100)}% slower than the average solver`;
  return 'Same as the average solver';
}

export const prefersReducedMotion = () => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
};
