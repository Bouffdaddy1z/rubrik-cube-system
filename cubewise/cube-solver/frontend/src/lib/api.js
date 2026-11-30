const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, body) {
  let res;
  try {
    res = await fetch(BASE + path, body
      ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }
      : undefined);
  } catch {
    throw new Error('Cannot reach the solver service. Start the backend (npm start inside /backend) and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Request failed');
    err.details = data.details;
    throw err;
  }
  return data;
}

export const api = {
  benchmarks: () => request('/api/benchmarks'),
  scramble: (preset) => request('/api/scramble', { preset }),
  solve: (state, mode) => request('/api/solve', { state, mode }),
  compare: (seconds) => request('/api/compare', { seconds }),
};

// Used until the backend answers, and when it is offline
export const DEFAULT_BENCH = {
  referenceAverageSec: 180,
  bands: [
    { id: 'expert', label: 'Expert', minSec: 0, maxSec: 10 },
    { id: 'advanced', label: 'Advanced', minSec: 10, maxSec: 30 },
    { id: 'intermediate', label: 'Intermediate', minSec: 30, maxSec: 60 },
    { id: 'beginner', label: 'Beginner / average solver', minSec: 60, maxSec: 300 },
  ],
  records: {
    single: { sec: 2.51, holder: 'Xuanyi Geng', date: 'Oct 2026' },
    average: { sec: 3.51, holder: 'Yiheng Wang', date: 'Jun 2026' },
  },
  sources: [],
};
