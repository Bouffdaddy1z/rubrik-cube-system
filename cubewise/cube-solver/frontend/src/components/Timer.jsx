import { useEffect, useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { fmtTime, vsAverageText } from '../lib/format.js';

const KEY = 'cubewise.best';
const readBest = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const writeBest = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage unavailable */ } };

export default function Timer({ mode, onResult }) {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [best, setBest] = useState(() => readBest()[mode]);
  const t0 = useRef(0);
  const raf = useRef(0);

  useEffect(() => { setBest(readBest()[mode]); }, [mode]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const tick = () => {
    setElapsed((performance.now() - t0.current) / 1000);
    raf.current = requestAnimationFrame(tick);
  };

  const start = () => {
    setResult(null); setError(''); onResult(null);
    t0.current = performance.now();
    setRunning(true);
    raf.current = requestAnimationFrame(tick);
  };

  const stop = async () => {
    cancelAnimationFrame(raf.current);
    const sec = (performance.now() - t0.current) / 1000;
    setElapsed(sec); setRunning(false);
    try {
      const r = await api.compare(sec);
      setResult(r); onResult(sec);
      const all = readBest();
      if (!all[mode] || sec < all[mode]) { all[mode] = sec; writeBest(all); setBest(sec); }
    } catch (e) { setError(e.message); }
  };

  return (
    <section className="timer" aria-label="Time your own solve">
      <h3>Time your own solve</h3>
      <p className="muted">Solve your physical cube with the steps above, then see where your time lands.</p>
      <div className="timer-row">
        <output className="clock" aria-live="off">{fmtTime(elapsed)}</output>
        {running
          ? <button type="button" className="btn solid" onClick={stop}>Stop</button>
          : <button type="button" className="btn solid" onClick={start}>{result ? 'Try again' : 'Start timer'}</button>}
      </div>
      {result && (
        <p className="verdict" aria-live="polite">
          <strong>{result.band.label}.</strong> {vsAverageText(result.vsAverage)}, and {result.vsWorldRecordSingle}x the world record single.
        </p>
      )}
      {best && <p className="muted">Your best in this mode: {fmtTime(best)}</p>}
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  );
}
