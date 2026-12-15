const Icon = ({ d, children }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">{d ? <path d={d} /> : children}</svg>
);

const PLAY = 'M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z';
const PAUSE = 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z';

export default function Transport({ player, onResetView }) {
  const {
    index, total, playing, toggle, stepMove, nextStep, prevStep, goto,
  } = player;
  const pct = total ? (index / total) * 100 : 0;

  return (
    <div className="transport">
      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index}
        aria-label="Solution progress"
      >
        <i style={{ width: `${pct}%` }} />
      </div>
      <div className="transport-row">
        <button type="button" className="tbtn" aria-label="Restart" onClick={() => goto(0)} disabled={index === 0}>
          <Icon><path d="M6 5h2v14H6zM9.5 12 19 5.5v13z" /></Icon>
        </button>
        <button type="button" className="tbtn" aria-label="Previous step" onClick={prevStep} disabled={index === 0}>
          <Icon><path d="M5 6h2v12H5zM20 6v12l-9-6zM12 6v12l-9-6z" transform="translate(1 0)" /></Icon>
        </button>
        <button type="button" className="tbtn" aria-label="Back one move" onClick={() => stepMove(-1)} disabled={index === 0}>
          <Icon><path d="M15.5 5.5v13L6 12z" /></Icon>
        </button>
        <button type="button" className="tbtn play" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>
          <Icon d={playing ? PAUSE : PLAY} />
        </button>
        <button type="button" className="tbtn" aria-label="Forward one move" onClick={() => stepMove(1)} disabled={index >= total}>
          <Icon><path d="M8.5 5.5v13L18 12z" /></Icon>
        </button>
        <button type="button" className="tbtn" aria-label="Next step" onClick={nextStep} disabled={index >= total}>
          <Icon><path d="M17 6h2v12h-2zM4 6l9 6-9 6zM12 6l9 6-9 6z" transform="translate(-1 0)" /></Icon>
        </button>
      </div>
      <div className="transport-meta">
        <span className="count">Move {Math.min(index + (index < total ? 1 : 0), total)} of {total}</span>
        <button type="button" className="link" onClick={onResetView}>Reset view</button>
      </div>
    </div>
  );
}
