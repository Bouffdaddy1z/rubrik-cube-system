// Benchmarks every difficulty is measured against.
// Figures: typical solver bands from ExpertBeacon's "Is 1 minute a good time for Rubik's cube?",
// world records from Ruwix's record history and Wikipedia's speedcubing records list (checked Nov 2026).

export const BENCHMARKS = {
  asOf: '2026-11',
  // "standard average solver" reference: midpoint of the 1 to 5 minute beginner band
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
  sources: [
    { title: 'Ruwix: history of the Rubik\'s Cube world records', url: 'https://ruwix.com/the-rubiks-cube/history-of-the-world-record-evolution/' },
    { title: 'Wikipedia: list of world records in speedcubing', url: 'https://en.wikipedia.org/wiki/List_of_world_records_in_speedcubing' },
    { title: 'ExpertBeacon: is 1 minute a good time for a Rubik\'s cube?', url: 'https://expertbeacon.com/is-1-minute-a-good-time-for-rubiks-cube/' },
  ],
};

// Time model: seconds = moves / turns-per-second + steps x pause (reading the next step, recognising the case)
export const MODES = {
  easy: {
    id: 'easy', label: 'Easy', method: 'Beginner layer-by-layer (daisy method)', tps: 1.5, pausePerStep: 4,
    tagline: 'Longest route, simplest steps. White layer first, then the middle layer, then the yellow layer.',
    targetBand: 'beginner',
  },
  intermediate: {
    id: 'intermediate', label: 'Intermediate', method: 'CFOP (2-look OLL and PLL)', tps: 3, pausePerStep: 1.5,
    tagline: 'The method most speedcubers use. Cross, F2L pairs, then two-look last layer.',
    targetBand: 'intermediate',
  },
  hard: {
    id: 'hard', label: 'Hard', method: 'Kociemba two-phase (near-optimal)', tps: 3.5, pausePerStep: 2.5,
    tagline: 'About 20 moves. Nothing to memorise, but you must execute every turn accurately and fast.',
    targetBand: 'advanced',
  },
};

export function classify(sec) {
  if (sec < 10) return BENCHMARKS.bands[0];
  if (sec < 30) return BENCHMARKS.bands[1];
  if (sec < 60) return BENCHMARKS.bands[2];
  if (sec <= 300) return BENCHMARKS.bands[3];
  return { id: 'learning', label: 'Still learning (over 5 min)', minSec: 300, maxSec: Infinity };
}

export function compareTime(sec) {
  const band = classify(sec);
  return {
    seconds: Math.round(sec * 10) / 10,
    band: { id: band.id, label: band.label },
    vsAverage: Math.round((sec / BENCHMARKS.referenceAverageSec) * 100) / 100, // 0.5 = twice as fast as average
    vsWorldRecordSingle: Math.round((sec / BENCHMARKS.records.single.sec) * 10) / 10,
    vsWorldRecordAverage: Math.round((sec / BENCHMARKS.records.average.sec) * 10) / 10,
  };
}

export function estimate(modeId, moveCount, stepCount) {
  const m = MODES[modeId];
  const sec = moveCount / m.tps + stepCount * m.pausePerStep;
  return { ...compareTime(sec), model: { tps: m.tps, pausePerStep: m.pausePerStep, moves: moveCount, steps: stepCount } };
}
