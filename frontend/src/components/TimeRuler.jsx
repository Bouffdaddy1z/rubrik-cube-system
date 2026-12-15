import { useEffect, useRef, useState } from 'react';
import { fmtTime } from '../lib/format.js';

const MIN = 2;
const MAX = 600;
const BAND_FILL = ['#1d6b55', '#2f7f9a', '#4d6bb0', '#7f7fb8', '#c9ccda'];
const TICKS = [3, 10, 30, 60, 180, 300, 600];
const LEVEL_GAP = 18;

const tickLabel = (t) => (t < 60 ? `${t} s` : `${t / 60} min`);

/**
 * A log-scale ruler from 2 s to 10 min. Bands show which level a time belongs to,
 * markers show where each difficulty's estimated time (and the user's own time) lands.
 * Labels are packed into rows so none of them overlap.
 */
export default function TimeRuler({ bench, markers }) {
  const wrap = useRef(null);
  const [w, setW] = useState(320);

  useEffect(() => {
    const el = wrap.current;
    const ro = new ResizeObserver(() => setW(Math.max(260, el.clientWidth)));
    ro.observe(el);
    setW(Math.max(260, el.clientWidth));
    return () => ro.disconnect();
  }, []);

  const pad = 14;
  const x = (t) => pad + ((Math.log(Math.min(Math.max(t, MIN), MAX)) - Math.log(MIN)) / (Math.log(MAX) - Math.log(MIN))) * (w - pad * 2);

  const edges = [MIN, 10, 30, 60, 300, MAX];
  const names = ['Expert', 'Advanced', 'Intermediate', 'Beginner', 'Over 5 min'];

  const all = [
    { label: 'World record', sec: bench.records.single.sec, color: '#161c2d', kind: 'record' },
    { label: 'Average solver', sec: bench.referenceAverageSec, color: '#161c2d', kind: 'ref' },
    ...markers,
  ].sort((a, b) => a.sec - b.sec);

  const placed = [];
  const items = all.map((m) => {
    const px = x(m.sec);
    const suffix = m.kind === 'record' ? ` ${m.sec} s` : m.kind === 'mode' || m.kind === 'you' ? ` ${fmtTime(m.sec)}` : '';
    const text = `${m.label}${suffix}`;
    const tw = text.length * 6.7 + 6;
    const anchor = px < tw / 2 + 4 ? 'start' : px > w - tw / 2 - 4 ? 'end' : 'middle';
    let left;
    if (anchor === 'start') left = Math.max(px - 6, 2);
    else if (anchor === 'end') left = Math.min(px + 6, w - 2) - tw;
    else left = px - tw / 2;
    const right = left + tw;
    const labelsOverlap = (L) => placed.some((p) => p.level === L && left < p.right + 6 && right > p.left - 6);
    const linesCross = (L) => placed.some((p) => {
      if (p.level > L) return p.px > left - 4 && p.px < right + 4; // their line passes through this row
      if (p.level < L) return px > p.left - 4 && px < p.right + 4; // my line passes through their row
      return false;
    });
    // best: a row with no overlaps and no crossed labels; otherwise the first row where labels do not overlap
    let level = -1;
    for (let L = 0; L < 6 && level < 0; L++) if (!labelsOverlap(L) && !linesCross(L)) level = L;
    if (level < 0) {
      level = 0;
      while (labelsOverlap(level)) level += 1;
    }
    placed.push({ level, left, right, px });
    return {
      ...m, px, text, anchor, level, tx: anchor === 'start' ? left : anchor === 'end' ? right : px,
    };
  });

  const maxLevel = Math.max(...items.map((i) => i.level));
  const barH = 24;
  const barY = 30 + maxLevel * LEVEL_GAP;
  const H = barY + barH + 26;

  return (
    <div className="ruler" ref={wrap}>
      <svg width={w} height={H} role="img" aria-label="Time ruler comparing your estimated solve times with the average solver and the world record">
        {edges.slice(0, -1).map((e, i) => (
          <g key={names[i]}>
            <rect x={x(e)} y={barY} width={Math.max(0, x(edges[i + 1]) - x(e))} height={barH} fill={BAND_FILL[i]} />
            {x(edges[i + 1]) - x(e) > 62 && (
              <text x={(x(e) + x(edges[i + 1])) / 2} y={barY + 16} textAnchor="middle" className="ruler-band" fill={i === 4 ? '#3b4157' : '#fff'}>
                {names[i]}
              </text>
            )}
          </g>
        ))}
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={barY + barH} y2={barY + barH + 5} stroke="#6a7189" />
            <text x={x(t)} y={barY + barH + 18} textAnchor="middle" className="ruler-tick">{tickLabel(t)}</text>
          </g>
        ))}
        {items.map((m) => {
          const ly = barY - 12 - m.level * LEVEL_GAP;
          const dashed = m.kind === 'ref' || m.kind === 'record';
          return (
            <g key={`${m.label}-${m.sec}`}>
              <line x1={m.px} x2={m.px} y1={ly + 4} y2={barY} stroke={m.color} strokeWidth={dashed ? 1.25 : 2} strokeDasharray={dashed ? '3 3' : undefined} />
              {!dashed && <circle cx={m.px} cy={barY} r="5.5" fill={m.color} stroke="#fff" strokeWidth="2" />}
              <text x={m.tx} y={ly} textAnchor={m.anchor} className="ruler-label" fill={m.color}>{m.text}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
