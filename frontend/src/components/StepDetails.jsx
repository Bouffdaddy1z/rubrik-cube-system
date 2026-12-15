import { describeMove } from '../lib/format.js';

export default function StepDetails({ player, algorithms }) {
  const {
    currentStep, stepIndex, steps, bounds, index, done, nextMove, pauseEachStep, setPauseEachStep, goto, speed, setSpeed,
  } = player;

  if (done) {
    return (
      <section className="done" aria-live="polite">
        <h2>Cube solved</h2>
        <p>All six faces are one colour. Scramble again, or time yourself doing the same solve without the simulation.</p>
        <button type="button" className="btn ghost" onClick={() => goto(0)}>Watch it again</button>
      </section>
    );
  }
  if (!currentStep) return null;
  const b = bounds[stepIndex];

  return (
    <section className="current" aria-live="polite">
      <p className="crumb">{currentStep.group.replace(/^\d+\.\s*/, '')}, step {stepIndex + 1} of {steps.length}</p>
      <h2>{currentStep.title}</h2>
      <p className="lede">{currentStep.description}</p>

      {nextMove && (
        <div className="next-move">
          <div className="big" aria-hidden="true">{nextMove}</div>
          <div>
            <p className="what">{describeMove(nextMove)}</p>
            <p className="hint">Clockwise and counter-clockwise are as you look straight at that face.</p>
          </div>
        </div>
      )}

      <ol className="chips" aria-label="Moves in this step">
        {currentStep.moves.map((m, k) => {
          const abs = b.start + k;
          const state = abs < index ? 'done' : abs === index ? 'now' : 'todo';
          return (
            <li key={abs}>
              <button type="button" className={`chip ${state}`} onClick={() => goto(abs)} aria-current={state === 'now' ? 'step' : undefined}>
                {m}
              </button>
            </li>
          );
        })}
      </ol>

      {currentStep.algorithms?.length > 0 && (
        <p className="algs">
          Uses {currentStep.algorithms.map((a, i) => (
            <span key={a}>{i > 0 ? ', ' : ''}<strong>{a}</strong></span>
          ))}
          {algorithms.length > 0 && ' (full list below)'}
        </p>
      )}

      <div className="controls-row">
        <label className="check">
          <input type="checkbox" checked={pauseEachStep} onChange={(e) => setPauseEachStep(e.target.checked)} />
          <span>Pause after each step</span>
        </label>
        <label className="speed">
          <span>Animation speed</span>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.25"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </label>
      </div>
    </section>
  );
}
