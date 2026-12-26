"use client";

import React from "react";

export function ComboBarLine({
  labels,
  posBars,
  negBars,
  line,
  height = 200,
  threshold,
}: {
  labels: string[];
  posBars: number[];
  negBars?: number[];
  line: number[];
  height?: number;
  threshold?: { value: number; label: string };
}) {
  const W = 720;
  const H = height;
  const pad = { l: 42, r: 16, t: 24, b: 28 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const allVals = [...posBars, ...(negBars ?? []), ...line, ...(threshold ? [threshold.value] : []), 0];
  const minV = Math.min(...allVals);
  const maxV = Math.max(...allVals);
  const span = Math.max(0.5, maxV - minV) * 1.15;
  const lo = minV < 0 ? minV - span * 0.08 : 0;
  const hi = lo + span;
  const y = (v: number) => pad.t + innerH - ((v - lo) / (hi - lo)) * innerH;
  const y0 = y(0);
  const step = innerW / labels.length;
  const bw = Math.min(26, step * 0.48);

  const linePts = line.map((v, i) => `${pad.l + step * i + step / 2},${y(v)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const yy = pad.t + innerH * t;
        const val = hi - (hi - lo) * t;
        return (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={yy} y2={yy} stroke="#e6edf5" strokeDasharray={t === 1 ? undefined : "3 3"} />
            <text x={pad.l - 6} y={yy + 4} textAnchor="end" fontSize="10" fill="#64748b">
              {val.toFixed(1)}
            </text>
          </g>
        );
      })}
      <line x1={pad.l} x2={W - pad.r} y1={y0} y2={y0} stroke="#94a3b8" strokeWidth="1" />
      {labels.map((lb, i) => {
        const cx = pad.l + step * i + step / 2;
        const pv = posBars[i];
        const nv = negBars ? negBars[i] : 0;
        return (
          <g key={lb}>
            {pv >= 0 ? (
              <rect x={cx - bw / 2} y={y(pv)} width={bw} height={Math.max(1, y0 - y(pv))} rx="2" fill="#1d63dc" />
            ) : (
              <rect x={cx - bw / 2} y={y0} width={bw} height={Math.max(1, y(pv) - y0)} rx="2" fill="#60a5fa" />
            )}
            {negBars && nv !== 0 && (
              <rect
                x={cx - bw / 2}
                y={nv >= 0 ? y(nv) : y0}
                width={bw}
                height={Math.max(1, Math.abs(y(nv) - y0))}
                rx="2"
                fill="#93c5fd"
              />
            )}
            <text x={cx} y={H - 8} textAnchor="middle" fontSize="10" fill="#475569">
              {lb}
            </text>
          </g>
        );
      })}
      {threshold && (
        <g>
          <line x1={pad.l} x2={W - pad.r} y1={y(threshold.value)} y2={y(threshold.value)} stroke="#f97316" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x={pad.l + 6} y={y(threshold.value) - 5} fontSize="10" fontWeight="600" fill="#ea580c">
            {threshold.label}
          </text>
        </g>
      )}
      <polyline points={linePts} fill="none" stroke="#0b3c91" strokeWidth="2.2" />
      {line.map((v, i) => {
        const cx = pad.l + step * i + step / 2;
        return (
          <g key={i}>
            <circle cx={cx} cy={y(v)} r="3.4" fill="#fff" stroke="#0b3c91" strokeWidth="2" />
            <text x={cx} y={y(v) - 8} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0b3c91">
              {v.toFixed(2)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function SimpleLineChart({
  labels,
  series,
  threshold,
  height = 190,
}: {
  labels: string[];
  series: { name: string; values: number[]; color: string; dashed?: boolean }[];
  threshold?: { value: number; label: string };
  height?: number;
}) {
  const W = 680;
  const H = height;
  const pad = { l: 42, r: 22, t: 22, b: 28 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const all = [...series.flatMap((s) => s.values), ...(threshold ? [threshold.value] : []), 0];
  const minV = Math.min(...all);
  const maxV = Math.max(...all);
  const lo = minV < 0 ? minV - (maxV - minV) * 0.12 : 0;
  const hi = maxV + (maxV - minV) * 0.15;
  const y = (v: number) => pad.t + innerH - ((v - lo) / Math.max(0.5, hi - lo)) * innerH;
  const x = (i: number) => pad.l + (innerW / Math.max(1, labels.length - 1)) * i;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const yy = pad.t + innerH * t;
        const val = hi - (hi - lo) * t;
        return (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={yy} y2={yy} stroke="#e6edf5" strokeDasharray="3 3" />
            <text x={pad.l - 6} y={yy + 4} textAnchor="end" fontSize="10" fill="#64748b">
              {val.toFixed(1)}
            </text>
          </g>
        );
      })}
      {threshold && (
        <g>
          <line x1={pad.l} x2={W - pad.r} y1={y(threshold.value)} y2={y(threshold.value)} stroke="#f97316" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x={pad.l + 4} y={y(threshold.value) - 5} fontSize="10" fontWeight="600" fill="#ea580c">
            {threshold.label}
          </text>
        </g>
      )}
      {series.map((s) => {
        const pts = s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
        return (
          <g key={s.name}>
            <polyline points={pts} fill="none" stroke={s.color} strokeWidth="2.2" strokeDasharray={s.dashed ? "5 4" : undefined} />
            {s.values.map((v, i) => (
              <g key={i}>
                <circle cx={x(i)} cy={y(v)} r="3.2" fill="#fff" stroke={s.color} strokeWidth="2" />
                {(i === 0 || i === s.values.length - 1 || v === Math.min(...s.values)) && (
                  <text x={x(i)} y={y(v) - 8} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={v < (threshold?.value ?? -999) ? "#dc2626" : s.color}>
                    {v.toFixed(2)}
                  </text>
                )}
              </g>
            ))}
          </g>
        );
      })}
      {labels.map((lb, i) => (
        <text key={lb} x={x(i)} y={H - 8} textAnchor="middle" fontSize="9.5" fill="#475569">
          {lb}
        </text>
      ))}
    </svg>
  );
}

export function DonutChart({
  items,
  centerValue,
  centerLabel,
  size = 148,
}: {
  items: { name: string; value: number; color: string }[];
  centerValue: string;
  centerLabel: string;
  size?: number;
}) {
  const total = Math.max(0.0001, items.reduce((s, x) => s + x.value, 0));
  const r = 52;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="shrink-0">
      {items.map((it) => {
        const dash = (it.value / total) * c;
        const offset = -acc;
        acc += dash;
        return (
          <circle
            key={it.name}
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke={it.color}
            strokeWidth="20"
            strokeDasharray={`${dash} ${c - dash}`}
            strokeDashoffset={offset}
            transform="rotate(-90 70 70)"
          />
        );
      })}
      <text x="70" y="68" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">
        {centerValue}
      </text>
      <text x="70" y="84" textAnchor="middle" fontSize="10" fill="#64748b">
        {centerLabel}
      </text>
    </svg>
  );
}

export function WaterfallChart({
  steps,
  height = 190,
}: {
  steps: { label: string; value: number; isTotal?: boolean }[];
  height?: number;
}) {
  const W = 680;
  const H = height;
  const pad = { l: 38, r: 16, t: 24, b: 36 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;

  let run = 0;
  const bars = steps.map((s) => {
    if (s.isTotal) {
      run = s.value;
      return { ...s, start: 0, end: s.value };
    }
    const start = run;
    run += s.value;
    return { ...s, start, end: run };
  });
  const vals = bars.flatMap((b) => [b.start, b.end, 0]);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals) * 1.15;
  const y = (v: number) => pad.t + innerH - ((v - lo) / Math.max(0.1, hi - lo)) * innerH;
  const stepW = innerW / bars.length;
  const bw = Math.min(44, stepW * 0.58);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <line x1={pad.l} x2={W - pad.r} y1={y(0)} y2={y(0)} stroke="#cbd5e1" />
      {bars.map((b, i) => {
        const cx = pad.l + stepW * i + stepW / 2;
        const yTop = y(Math.max(b.start, b.end));
        const yBot = y(Math.min(b.start, b.end));
        const color = b.isTotal ? "#1d63dc" : b.value >= 0 ? "#16a34a" : "#ef4444";
        return (
          <g key={b.label}>
            <rect x={cx - bw / 2} y={yTop} width={bw} height={Math.max(2, yBot - yTop)} rx="3" fill={color} />
            <text x={cx} y={yTop - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill={color}>
              {b.isTotal ? b.value.toFixed(2) : (b.value >= 0 ? "+" : "") + b.value.toFixed(2)}
            </text>
            <text x={cx} y={H - 12} textAnchor="middle" fontSize="9.5" fill="#475569">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
