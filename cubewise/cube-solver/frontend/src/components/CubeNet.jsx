import { FACE_ORDER, CENTERS } from '@shared/cube-core.js';
import { COLOR_NAMES, FACE_COLORS } from '../lib/colors.js';

// Where each face sits on the unfolded net (column, row), 3x3 stickers each
const POS = { U: [4, 1], L: [1, 4], F: [4, 4], R: [7, 4], B: [10, 4], D: [4, 7] };
const FACE_LABEL = { U: 'Top', L: 'Left', F: 'Front', R: 'Right', B: 'Back', D: 'Bottom' };

export function Palette({ value, onChange, disabled }) {
  return (
    <div className="palette" role="radiogroup" aria-label="Sticker colour">
      {FACE_ORDER.map((f) => (
        <button
          key={f}
          type="button"
          role="radio"
          aria-checked={value === f}
          aria-label={COLOR_NAMES[f]}
          disabled={disabled}
          className={`swatch${value === f ? ' on' : ''}`}
          style={{ '--c': FACE_COLORS[f] }}
          onClick={() => onChange(f)}
        >
          <span>{COLOR_NAMES[f]}</span>
        </button>
      ))}
    </div>
  );
}

export default function CubeNet({ state, onPaint, disabled }) {
  return (
    <div className="net" role="group" aria-label="Cube net: unfolded view of all six faces">
      {FACE_ORDER.map((face) => {
        const [col, row] = POS[face];
        return (
          <div
            key={face}
            className="net-face"
            style={{ gridColumn: `${col} / span 3`, gridRow: `${row} / span 3` }}
          >
            {Array.from({ length: 9 }, (_, k) => {
              const i = FACE_ORDER.indexOf(face) * 9 + k;
              const centre = CENTERS.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  disabled={disabled || centre}
                  className={`sticker${centre ? ' centre' : ''}`}
                  style={{ background: FACE_COLORS[state[i]] }}
                  aria-label={`${FACE_LABEL[face]} face, sticker ${k + 1}, ${COLOR_NAMES[state[i]]}${centre ? ' (centre, fixed)' : ''}`}
                  onClick={() => onPaint(i)}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
