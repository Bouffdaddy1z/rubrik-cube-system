import { FACE_COLORS } from '../lib/colors.js';

const FACES = ['U', 'R', 'F', 'D', 'L', 'B'];

export default function MovePad({
  onMove, onUndo, history, disabled,
}) {
  const shown = history.slice(-16);
  return (
    <section className="movepad" aria-label="Turn the cube yourself">
      <h3>Turn it yourself</h3>
      <p className="muted">
        U is the top face, D bottom, F front, B back, L left and R right. A plain letter turns that face clockwise,
        a letter with &apos; turns it counter-clockwise, and 2 is a half turn. You can also press the letter on your
        keyboard (hold Shift for counter-clockwise) or drag a face on the cube. Middle layers stay put.
      </p>
      <div className="pad">
        {FACES.map((f) => (
          <div key={f} className="pad-col" style={{ '--c': FACE_COLORS[f] }}>
            {[f, `${f}'`, `${f}2`].map((m) => (
              <button key={m} type="button" className="mv" disabled={disabled} onClick={() => onMove(m)}>{m}</button>
            ))}
          </div>
        ))}
      </div>
      <div className="hist">
        <button type="button" className="btn ghost" disabled={disabled || history.length === 0} onClick={onUndo}>
          Undo
        </button>
        {history.length === 0
          ? <span className="muted">Your moves will appear here.</span>
          : (
            <>
              <span className="muted">{history.length} {history.length === 1 ? 'move' : 'moves'}</span>
              <ol className="chips small" aria-label="Your moves">
                {history.length > shown.length && <li className="more" aria-hidden="true">...</li>}
                {shown.map((m, i) => <li key={history.length - shown.length + i}><span className="chip done">{m}</span></li>)}
              </ol>
            </>
          )}
      </div>
    </section>
  );
}
