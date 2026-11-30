export default function StepList({ player }) {
  const { steps, stepIndex, gotoStep, done } = player;
  let lastGroup = '';

  return (
    <section className="steps" aria-label="All steps">
      <h3>All steps</h3>
      <ol>
        {steps.map((s, k) => {
          const header = s.group !== lastGroup;
          lastGroup = s.group;
          const state = done || k < stepIndex ? 'done' : k === stepIndex ? 'now' : 'todo';
          return (
            <li key={s.id} className={state}>
              {header && <p className="group">{s.group.replace(/^\d+\.\s*/, '')}</p>}
              <button type="button" onClick={() => gotoStep(k)} aria-current={state === 'now' ? 'step' : undefined}>
                <span className="dot" aria-hidden="true" />
                <span className="t">{s.title}</span>
                <span className="n">{s.moves.length} {s.moves.length === 1 ? 'move' : 'moves'}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
