"use client";

export type WaterfallStep = {
  label: string;
  value: number;
  kind: "start" | "pos" | "neg" | "end";
};

export function NavyWaterfallChart({
  steps,
  height = 240,
  unit = "",
  onBarClick,
}: {
  steps: WaterfallStep[];
  height?: number;
  unit?: string;
  onBarClick?: (step: WaterfallStep) => void;
}) {
  let run = 0;
  const bars = steps.map((s) => {
    if (s.kind === "start") {
      run = s.value;
      return { ...s, low: Math.min(0, s.value), high: Math.max(0, s.value) };
    }
    if (s.kind === "end") {
      return { ...s, low: Math.min(0, s.value), high: Math.max(0, s.value) };
    }
    const low = Math.min(run, run + s.value);
    const high = Math.max(run, run + s.value);
    run += s.value;
    return { ...s, low, high };
  });

  const maxRaw = Math.max(...bars.map((b) => b.high), 1);
  const minRaw = Math.min(...bars.map((b) => b.low), 0);
  // 若全为正且最小值较大，抬高基线以便看清波动
  const allPos = minRaw >= 0 && bars[0]?.value > 8 && bars.every((b) => b.kind !== "start" && b.kind !== "end" ? b.low > 6 : true);
  const baseMin = allPos ? Math.floor(Math.min(...bars.filter((b) => b.kind !== "start" && b.kind !== "end").map((b) => b.low), bars[0].value) - 1) : Math.floor(minRaw * 1.1);
  const baseMax = maxRaw * 1.12;
  const span = Math.max(0.5, baseMax - baseMin);

  const W = 720;
  const H = height;
  const pL = 44;
  const pR = 14;
  const pT = 26;
  const pB = 42;
  const plotH = H - pT - pB;
  const colW = (W - pL - pR) / bars.length;
  const yOf = (v: number) => pT + ((baseMax - v) / span) * plotH;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => baseMin + span * t);

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[520px]">
        {ticks.map((v, i) => (
          <g key={i}>
            <line x1={pL} x2={W - pR} y1={yOf(v)} y2={yOf(v)} stroke="#E6EEF8" strokeDasharray="3 3" />
            <text x={pL - 6} y={yOf(v) + 3.5} textAnchor="end" fontSize="10" fill="#64748B">
              {v.toFixed(span < 5 ? 2 : 1)}
            </text>
          </g>
        ))}

        {bars.map((b, idx) => {
          if (idx >= bars.length - 1) return null;
          const x1 = pL + idx * colW + colW * 0.8;
          const x2 = pL + (idx + 1) * colW + colW * 0.2;
          const lvl = b.kind === "start" ? b.value : b.value >= 0 ? b.high : b.low;
          return <line key={`c-${idx}`} x1={x1} x2={x2} y1={yOf(lvl)} y2={yOf(lvl)} stroke="#94A3B8" strokeDasharray="3 3" />;
        })}

        {bars.map((b, idx) => {
          const x = pL + idx * colW + colW * 0.2;
          const bw = colW * 0.6;
          const drawLow = b.kind === "start" || b.kind === "end" ? Math.max(baseMin, b.low) : b.low;
          const yTop = yOf(b.high);
          const h = Math.max(4, yOf(drawLow) - yTop);
          const fill = b.kind === "start" || b.kind === "end" ? "#0B2C6B" : b.kind === "pos" ? "#10B981" : "#FF8124";
          const lblColor = b.kind === "start" || b.kind === "end" ? "#071D52" : b.kind === "pos" ? "#047857" : "#C2410C";
          const txt = b.kind === "start" || b.kind === "end" ? b.value.toFixed(2) : `${b.value > 0 ? "+" : ""}${b.value.toFixed(2)}`;
          return (
            <g key={`${b.label}-${idx}`} onClick={() => onBarClick?.(b)} className={onBarClick ? "cursor-pointer" : ""}>
              <rect x={x} y={yTop} width={bw} height={h} rx="3" fill={fill} />
              <text x={x + bw / 2} y={yTop - 6} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={lblColor}>
                {txt}
                {unit}
              </text>
              <text x={x + bw / 2} y={H - 18} textAnchor="middle" fontSize="10.5" fill="#334155">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DualLineChart({
  labels,
  s1,
  s2,
  s1Name,
  s2Name,
  safeLine,
  height = 240,
}: {
  labels: string[];
  s1: number[];
  s2: number[];
  s1Name: string;
  s2Name: string;
  safeLine?: number;
  height?: number;
}) {
  const all = [...s1, ...s2, ...(safeLine !== undefined ? [safeLine] : [])];
  const minV = Math.floor(Math.min(...all) - 1);
  const maxV = Math.ceil(Math.max(...all) + 1);
  const span = Math.max(1, maxV - minV);
  const W = 720, H = height, pL = 44, pR = 16, pT = 26, pB = 34;
  const xOf = (i: number) => pL + (i / Math.max(1, labels.length - 1)) * (W - pL - pR);
  const yOf = (v: number) => pT + ((maxV - v) / span) * (H - pT - pB);
  const pathOf = (arr: number[]) => arr.map((v, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[480px]">
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const val = minV + span * t;
          return (
            <g key={i}>
              <line x1={pL} x2={W - pR} y1={yOf(val)} y2={yOf(val)} stroke="#E6EEF8" strokeDasharray="3 3" />
              <text x={pL - 6} y={yOf(val) + 3.5} textAnchor="end" fontSize="10" fill="#64748B">{val.toFixed(1)}</text>
            </g>
          );
        })}
        {safeLine !== undefined && (
          <g>
            <line x1={pL} x2={W - pR} y1={yOf(safeLine)} y2={yOf(safeLine)} stroke="#FF8124" strokeDasharray="5 4" strokeWidth="1.5" />
            <text x={pL + 8} y={yOf(safeLine) - 5} fontSize="10" fontWeight="600" fill="#C2410C">安全线 {safeLine.toFixed(2)}</text>
          </g>
        )}
        <path d={pathOf(s1)} fill="none" stroke="#1559D0" strokeWidth="2.6" />
        <path d={pathOf(s2)} fill="none" stroke="#FF8124" strokeWidth="2.4" strokeDasharray="5 3" />
        {labels.map((lb, i) => (
          <g key={lb}>
            <circle cx={xOf(i)} cy={yOf(s1[i])} r="3.5" fill="#1559D0" />
            <circle cx={xOf(i)} cy={yOf(s2[i])} r="3.5" fill="#FF8124" />
            <text x={xOf(i)} y={H - 12} textAnchor="middle" fontSize="10.5" fill="#475569">{lb}</text>
          </g>
        ))}
        <g transform={`translate(${W - 220}, 10)`}>
          <line x1="0" x2="16" y1="0" y2="0" stroke="#1559D0" strokeWidth="2.6" />
          <text x="20" y="3.5" fontSize="10.5" fill="#334155">{s1Name}</text>
          <line x1="90" x2="106" y1="0" y2="0" stroke="#FF8124" strokeWidth="2.4" strokeDasharray="4 2" />
          <text x="110" y="3.5" fontSize="10.5" fill="#334155">{s2Name}</text>
        </g>
      </svg>
    </div>
  );
}

export function BarTrendChart({
  actual,
  forecast,
  labels,
  height = 240,
}: {
  actual: number[];
  forecast: number[];
  labels: string[];
  height?: number;
}) {
  const all = [...actual, ...forecast];
  const maxV = Math.max(...all, 1) * 1.15;
  const W = 720, H = height, pL = 44, pR = 14, pT = 26, pB = 34;
  const colW = (W - pL - pR) / all.length;
  const yOf = (v: number) => pT + ((maxV - v) / maxV) * (H - pT - pB);

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[520px]">
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const val = maxV * t;
          return (
            <g key={i}>
              <line x1={pL} x2={W - pR} y1={yOf(val)} y2={yOf(val)} stroke="#E6EEF8" strokeDasharray="3 3" />
              <text x={pL - 6} y={yOf(val) + 3.5} textAnchor="end" fontSize="10" fill="#64748B">{val.toFixed(1)}</text>
            </g>
          );
        })}
        {all.map((v, i) => {
          const isFc = i >= actual.length;
          const x = pL + i * colW + colW * 0.2;
          const bw = colW * 0.6;
          const y = yOf(v);
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={bw}
                height={Math.max(2, yOf(0) - y)}
                rx="3"
                fill={isFc ? "#DBEAFE" : "#1559D0"}
                stroke={isFc ? "#1559D0" : "none"}
                strokeDasharray={isFc ? "3 2" : "none"}
              />
              <text x={x + bw / 2} y={y - 5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isFc ? "#1D4ED8" : "#071D52"}>
                {v.toFixed(1)}
              </text>
              <text x={x + bw / 2} y={H - 12} textAnchor="middle" fontSize="10" fill="#475569">
                {labels[i]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
