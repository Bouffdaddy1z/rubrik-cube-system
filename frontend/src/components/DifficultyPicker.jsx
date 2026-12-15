import { fmtTime, vsAverageText } from '../lib/format.js';
import { MODE_COLORS } from '../lib/colors.js';

const MODES = [
  {
    id: 'easy', label: 'Easy', method: 'Daisy method, layer by layer',
    blurb: 'Solve the white layer first, then the middle layer, then the yellow layer, with the white side down. The most moves, but every step is short and easy to follow.',
  },
  {
    id: 'intermediate', label: 'Intermediate', method: 'CFOP (cross, F2L, OLL, PLL)',
    blurb: 'The method most speedcubers use. Fewer moves, with pairs of pieces solved together.',
  },
  {
    id: 'hard', label: 'Hard', method: 'Two-phase, near-optimal',
    blurb: 'About 20 moves in two big steps. Nothing to memorise, but every turn has to be exact and quick.',
  },
];

export default function DifficultyPicker({ results, loading, onPick, onRetry }) {
  return (
    <div className="modes">
      {MODES.map((m) => {
        const r = results?.[m.id];
        const data = r?.data;
        return (
          <article key={m.id} className="mode" style={{ '--mc': MODE_COLORS[m.id] }}>
            <header>
              <h3>{m.label}</h3>
              <p className="method">{m.method}</p>
            </header>
            <p className="blurb">{m.blurb}</p>
            {loading && !r && <p className="muted" aria-live="polite">Working out the solution</p>}
            {r?.error && <p className="error" role="alert">{r.error}</p>}
            {data && (
              <>
                <dl className="stats">
                  <div><dt>Moves</dt><dd>{data.moveCount}</dd></div>
                  <div><dt>Steps</dt><dd>{data.steps.length}</dd></div>
                  <div><dt>Likely time</dt><dd>{fmtTime(data.estimate.seconds)}</dd></div>
                </dl>
                <p className="band">
                  <strong>{data.estimate.band.label} pace.</strong> {vsAverageText(data.estimate.vsAverage)}.
                </p>
                <button type="button" className="btn solid" onClick={() => onPick(m.id)}>
                  Solve in {m.label.toLowerCase()} mode
                </button>
              </>
            )}
            {r?.error && <button type="button" className="btn ghost" onClick={onRetry}>Try again</button>}
          </article>
        );
      })}
    </div>
  );
}
