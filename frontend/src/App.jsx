import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  SOLVED, applyMoves, invertMove, randomMoveScramble, validateState,
} from '@shared/cube-core.js';
import CubeView from './components/CubeView.jsx';
import MovePad from './components/MovePad.jsx';
import CubeNet, { Palette } from './components/CubeNet.jsx';
import DifficultyPicker from './components/DifficultyPicker.jsx';
import TimeRuler from './components/TimeRuler.jsx';
import Transport from './components/Transport.jsx';
import StepDetails from './components/StepDetails.jsx';
import StepList from './components/StepList.jsx';
import Timer from './components/Timer.jsx';
import usePlayer from './lib/usePlayer.js';
import { api, DEFAULT_BENCH } from './lib/api.js';
import { MODE_COLORS } from './lib/colors.js';
import { prefersReducedMotion } from './lib/format.js';

const MODE_LABEL = { easy: 'Easy', intermediate: 'Intermediate', hard: 'Hard' };
const TABS = [
  { id: 'setup', label: 'Your cube', short: 'Cube' },
  { id: 'difficulty', label: 'Difficulty', short: 'Level' },
  { id: 'solve', label: 'Follow along', short: 'Solve' },
];

const Logo = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
    {['#F5F5F0', '#D8322B', '#1FA45B', '#F3C70F', '#F58A1D', '#2562D6', '#1FA45B', '#D8322B', '#2562D6'].map((c, i) => (
      <rect key={i} x={(i % 3) * 8} y={Math.floor(i / 3) * 8} width="7" height="7" rx="1.6" fill={c} />
    ))}
  </svg>
);

export default function App() {
  const cubeRef = useRef(null);
  const [bench, setBench] = useState(DEFAULT_BENCH);
  const [tab, setTab] = useState('setup');
  const [initial] = useState(() => applyMoves(SOLVED, randomMoveScramble(14)));
  const [cubeState, setCubeState] = useState(initial);
  const [paint, setPaint] = useState('U');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [userTime, setUserTime] = useState(null);
  const stateRef = useRef(cubeState);
  const [history, setHistory] = useState([]);
  const historyRef = useRef([]);
  const [solvedByHand, setSolvedByHand] = useState(false);
  const queue = useRef(Promise.resolve());
  const live = useRef({});

  const validity = useMemo(() => validateState(cubeState), [cubeState]);
  const isSolved = cubeState === SOLVED;
  const solution = chosen ? results?.[chosen]?.data : null;
  const player = usePlayer(cubeRef, solution, results?.for);

  useEffect(() => {
    api.benchmarks().then(setBench).catch(() => {});
  }, []);

  const updateCube = (next, { sync = true, manual = false } = {}) => {
    if (!manual) { historyRef.current = []; setHistory([]); setSolvedByHand(false); }
    stateRef.current = next;
    setCubeState(next);
    setResults(null); setChosen(null); setUserTime(null);
    if (sync) cubeRef.current?.setState(next);
  };

  live.current = { busy, tab };

  // Turn the cube by hand: moves are queued so quick clicks or key presses never overlap.
  const manualMove = useCallback((move) => {
    queue.current = queue.current.then(async () => {
      if (live.current.busy || live.current.tab !== 'setup') return;
      const ok = await cubeRef.current?.playMove(move, prefersReducedMotion() ? 1 : 240);
      if (!ok) return;
      const next = applyMoves(stateRef.current, [move]);
      updateCube(next, { sync: false, manual: true });
      historyRef.current = [...historyRef.current, move];
      setHistory(historyRef.current);
      setSolvedByHand(next === SOLVED);
    });
  }, []);

  const undo = useCallback(() => {
    queue.current = queue.current.then(async () => {
      const last = historyRef.current[historyRef.current.length - 1];
      if (!last || live.current.busy || live.current.tab !== 'setup') return;
      const back = invertMove(last);
      const ok = await cubeRef.current?.playMove(back, prefersReducedMotion() ? 1 : 240);
      if (!ok) return;
      updateCube(applyMoves(stateRef.current, [back]), { sync: false, manual: true });
      historyRef.current = historyRef.current.slice(0, -1);
      setHistory(historyRef.current);
      setSolvedByHand(false);
    });
  }, []);

  useEffect(() => {
    if (tab !== 'setup') return undefined;
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'Backspace') { e.preventDefault(); undo(); return; }
      const k = e.key.toUpperCase();
      if (e.key.length === 1 && 'URFDLB'.includes(k)) {
        e.preventDefault();
        manualMove(e.shiftKey ? `${k}'` : k);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, manualMove, undo]);

  const onPaint = (i) => {
    if (busy) return;
    updateCube(cubeState.slice(0, i) + paint + cubeState.slice(i + 1));
  };

  const scramble = async (preset) => {
    if (busy) return;
    setBusy(true); setNotice('');
    let moves;
    try {
      ({ moves } = await api.scramble(preset));
    } catch {
      moves = randomMoveScramble(preset === 'light' ? 6 : preset === 'full' ? 22 : 14);
      setNotice('The solver service is offline, so a local scramble was used.');
    }
    const cube = cubeRef.current;
    cube.setState(SOLVED);
    const ms = prefersReducedMotion() ? 1 : 110;
    for (const m of moves) {
      // eslint-disable-next-line no-await-in-loop
      await cube.playMove(m, ms);
    }
    updateCube(applyMoves(SOLVED, moves));
    setBusy(false);
  };

  const compute = async () => {
    const state = stateRef.current;
    setLoading(true); setResults(null);
    const entries = await Promise.all(['easy', 'intermediate', 'hard'].map((m) => api.solve(state, m)
      .then((data) => [m, { data }])
      .catch((e) => [m, { error: e.message }])));
    if (stateRef.current !== state) return; // the cube was edited meanwhile
    setResults({ for: state, ...Object.fromEntries(entries) });
    setLoading(false);
  };

  const goTab = (id) => {
    if (busy) return;
    setTab(id);
    if (id === 'difficulty' && !results && !loading) compute();
    if (id !== 'solve') {
      player.stop();
      cubeRef.current?.setState(cubeState);
      cubeRef.current?.setFlipped(false, 0); // back to the standard hold: white up, green front
    }
  };

  const pick = (mode) => { setChosen(mode); setTab('solve'); };

  const canDifficulty = validity.ok && !isSolved && !busy;
  const canSolve = Boolean(solution);

  const markers = useMemo(() => {
    const m = [];
    if (results) {
      ['easy', 'intermediate', 'hard'].forEach((id) => {
        const d = results[id]?.data;
        if (d) m.push({ label: MODE_LABEL[id], sec: d.estimate.seconds, color: MODE_COLORS[id], kind: 'mode' });
      });
    }
    if (userTime) m.push({ label: 'You', sec: userTime, color: '#161c2d', kind: 'you' });
    return m;
  }, [results, userTime]);

  return (
    <div className="app">
      <header className="top">
        <div className="brand"><Logo /><span>Cubewise</span></div>
        <nav className="tabs" aria-label="Steps">
          {TABS.map((t, i) => {
            const enabled = t.id === 'setup' || (t.id === 'difficulty' && canDifficulty) || (t.id === 'solve' && canSolve);
            return (
              <button
                key={t.id}
                type="button"
                className={`tab${tab === t.id ? ' on' : ''}`}
                aria-current={tab === t.id ? 'step' : undefined}
                disabled={!enabled}
                onClick={() => goTab(t.id)}
              >
                <span className="num" aria-hidden="true">{i + 1}</span>
                <span className="lbl-long">{t.label}</span>
                <span className="lbl-short">{t.short}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="layout">
        <div className="stage" aria-label="Cube simulation">
          <CubeView ref={cubeRef} initialState={initial} interactive={tab === 'setup' && !busy} onTurn={manualMove} />
          {tab === 'solve' && player.ready && <Transport player={player} onResetView={() => cubeRef.current?.resetView()} />}
          {tab !== 'solve' && (
            <button type="button" className="stage-btn" onClick={() => cubeRef.current?.resetView()}>Reset view</button>
          )}
          <p className="drag-hint">Drag the cube to look around</p>
        </div>

        <div className="panel">
          {tab === 'setup' && (
            <section className="pane" aria-labelledby="h-setup">
              <h1 id="h-setup">Enter your cube</h1>
              <p className="lede">
                Hold your cube with the white centre on top and the green centre facing you. Pick a colour, then tap
                stickers on the net until it matches your cube. Centres can&apos;t change.
              </p>
              <Palette value={paint} onChange={setPaint} disabled={busy} />
              <CubeNet state={cubeState} onPaint={onPaint} disabled={busy} />

              {!validity.ok && (
                <ul className="problems" role="alert">
                  {validity.errors.map((e) => <li key={e.message}>{e.message}</li>)}
                </ul>
              )}
              {validity.ok && isSolved && !solvedByHand && <p className="note">This cube is already solved. Scramble it, or paint your own cube, to continue.</p>}
              {notice && <p className="note">{notice}</p>}

              <MovePad onMove={manualMove} onUndo={undo} history={history} disabled={busy} />
              {solvedByHand && (
                <p className="note win" role="status">
                  Solved by hand in {history.length} {history.length === 1 ? 'move' : 'moves'}. Scramble it to go again.
                </p>
              )}

              <div className="row">
                <button type="button" className="btn ghost" disabled={busy} onClick={() => scramble('light')}>Light scramble</button>
                <button type="button" className="btn ghost" disabled={busy} onClick={() => scramble('medium')}>Medium scramble</button>
                <button type="button" className="btn ghost" disabled={busy} onClick={() => scramble('full')}>Full scramble</button>
                <button type="button" className="btn ghost" disabled={busy} onClick={() => updateCube(SOLVED)}>Reset to solved</button>
              </div>
              <button type="button" className="btn solid wide" disabled={!canDifficulty} onClick={() => goTab('difficulty')}>
                Choose a difficulty
              </button>
            </section>
          )}

          {tab === 'difficulty' && (
            <section className="pane" aria-labelledby="h-diff">
              <h1 id="h-diff">How hard do you want it?</h1>
              <p className="lede">
                Each mode solves your exact cube. Times are estimates for a person following the steps, measured against
                the average solver, who takes about {Math.round(bench.referenceAverageSec / 60)} minutes.
              </p>
              <DifficultyPicker results={results} loading={loading} onPick={pick} onRetry={compute} />
              <h3 className="sub">Where each mode lands</h3>
              <TimeRuler bench={bench} markers={markers} />
              <p className="fine">
                Estimate = moves at a realistic turning speed plus time to read each step. Average and band figures come from
                published speedcubing guides; the world record single is {bench.records.single.sec} s ({bench.records.single.holder}).
              </p>
              <button type="button" className="btn ghost" onClick={() => goTab('setup')}>Back to your cube</button>
            </section>
          )}

          {tab === 'solve' && solution && (
            <section className="pane" aria-label="Solution">
              <p className="mode-tag" style={{ '--mc': MODE_COLORS[chosen] }}>
                <i aria-hidden="true" />{MODE_LABEL[chosen]} mode, {solution.method}
              </p>
              {solution.orientation && <p className="note orient">{solution.orientation.note}</p>}
              <StepDetails player={player} algorithms={solution.algorithms} />
              <StepList player={player} />
              {solution.algorithms.length > 0 && (
                <details className="algs-box">
                  <summary>Algorithms used in this solution</summary>
                  <ul>
                    {solution.algorithms.map((a) => (
                      <li key={a.name}><span>{a.name}</span><code>{a.moves}</code></li>
                    ))}
                  </ul>
                </details>
              )}
              <TimeRulerBlock bench={bench} markers={markers} />
              <Timer mode={chosen} onResult={setUserTime} />
              <div className="row">
                <button type="button" className="btn ghost" onClick={() => goTab('difficulty')}>Change difficulty</button>
                <button type="button" className="btn ghost" onClick={() => goTab('setup')}>New cube</button>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

function TimeRulerBlock({ bench, markers }) {
  return (
    <section className="ruler-block">
      <h3>Your pace against the benchmarks</h3>
      <TimeRuler bench={bench} markers={markers} />
    </section>
  );
}
