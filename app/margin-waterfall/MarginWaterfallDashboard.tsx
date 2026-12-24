"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type SceneKey = "manufacturing" | "trading";

const SCENES: Record<
  SceneKey,
  {
    name: string;
    revLast: number;
    revCurr: number;
    steps: { label: string; delta: number; kind: "start" | "pos" | "neg" | "end"; note: string }[];
    actions: string[];
  }
> = {
  manufacturing: {
    name: "制造业示例",
    revLast: 10000,
    revCurr: 11200,
    steps: [
      { label: "上期毛利率", delta: 24.0, kind: "start", note: "上期毛利 2,400 万" },
      { label: "销售定价", delta: -1.4, kind: "neg", note: "大客户降价让利 1.4 个百分点" },
      { label: "原料价格", delta: -2.8, kind: "neg", note: "主材涨价未及时传导" },
      { label: "产品结构", delta: 0.9, kind: "pos", note: "高毛利定制件占比提升" },
      { label: "良率/损耗", delta: -1.7, kind: "neg", note: "新产线磨合期废品率偏高" },
      { label: "本期毛利率", delta: 19.0, kind: "end", note: "本期毛利 2,128 万（增收未增利）" },
    ],
    actions: [
      "原料波动超 5% 触发报价联动，新签长单增加价格调整条款；",
      "单独复盘新产线良率损耗，定位废品集中工序并设月度考核；",
      "优先保障高毛利定制件产能，压缩低毛利走量订单比例。",
    ],
  },
  trading: {
    name: "商贸业示例",
    revLast: 5200,
    revCurr: 5850,
    steps: [
      { label: "上期毛利率", delta: 15.2, kind: "start", note: "上期毛利 790.4 万" },
      { label: "渠道结构", delta: -1.1, kind: "neg", note: "低毛利电商分销占比提升" },
      { label: "采购返利", delta: 1.6, kind: "pos", note: "年终阶梯返利集中兑现" },
      { label: "运保费用", delta: -0.9, kind: "neg", note: "跨区调货及退换货物流增加" },
      { label: "临期折价", delta: -0.6, kind: "neg", note: "滞销库存清理折价出清" },
      { label: "本期毛利率", delta: 14.2, kind: "end", note: "本期毛利 830.7 万" },
    ],
    actions: [
      "按渠道单独核算扣除运保与退货后的「净毛利」，避免误判爆品；",
      "滞销 SKU 设 60 天库龄预警，提前促销而非季末甩货；",
      "把供应商返利条款嵌入月度采购决策，避免年底盲目压货。",
    ],
  },
};

export function MarginWaterfallDashboard() {
  const [sceneKey, setSceneKey] = useState<SceneKey>("manufacturing");
  const scene = SCENES[sceneKey];
  const startRate = scene.steps[0].delta;
  const endRate = scene.steps[scene.steps.length - 1].delta;
  const diffPt = endRate - startRate;
  const gpLast = (scene.revLast * startRate) / 100;
  const gpCurr = (scene.revCurr * endRate) / 100;
  const gpDiff = gpCurr - gpLast;

  // 计算瀑布图每根柱的区间 [low, high]
  let running = startRate;
  const bars = scene.steps.map((s) => {
    if (s.kind === "start") return { ...s, low: 0, high: s.delta };
    if (s.kind === "end") return { ...s, low: 0, high: s.delta };
    const low = Math.min(running, running + s.delta);
    const high = Math.max(running, running + s.delta);
    running += s.delta;
    return { ...s, low, high };
  });

  const maxY = Math.ceil(Math.max(...bars.map((b) => b.high)) / 5) * 5 + 2;
  const chartH = 260;
  const chartW = 760;
  const padL = 44;
  const padB = 42;
  const padT = 24;
  const plotH = chartH - padB - padT;
  const colW = (chartW - padL - 20) / bars.length;
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH;

  return (
    <main>
      <section
        data-header-theme="dark"
        className="border-b border-white/10 bg-[radial-gradient(circle_at_78%_20%,rgba(217,199,165,.18),transparent_30%),linear-gradient(135deg,#0b120f,#132219_58%,#0c1712)]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs tracking-[.14em] text-[#d9c7a5]/85 hover:text-[#d9c7a5]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <p className="mt-6 text-xs font-semibold tracking-[.2em] text-[#d9c7a5]">09 · 可交付模板 · 演示数据</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">毛利率归因瀑布图</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
            专答老板最关心的问题：「营收涨了，利润怎么没跟着涨？」用连环替代把价格、成本、产品结构与损耗拆开，一眼定位掉利真凶。
          </p>
        </div>
      </section>

      <section className="section-surface bg-[#f6f2e9] text-[#172019]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="mb-6 flex flex-wrap gap-2">
            {(["manufacturing", "trading"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSceneKey(k)}
                className={`rounded-md border px-4 py-2 text-xs font-semibold transition ${
                  sceneKey === k ? "border-[#172019] bg-[#172019] text-[#d9c7a5]" : "border-[#27352c]/20 bg-white text-[#536158] hover:border-[#27352c]/50"
                }`}
              >
                {SCENES[k].name}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "上期毛利率", v: `${startRate.toFixed(1)}%`, sub: `收入 ${scene.revLast.toLocaleString()} 万` },
              { k: "本期毛利率", v: `${endRate.toFixed(1)}%`, sub: `收入 ${scene.revCurr.toLocaleString()} 万`, warn: diffPt < 0 },
              { k: "毛利率变动", v: `${diffPt >= 0 ? "+" : ""}${diffPt.toFixed(1)} pt`, sub: diffPt < 0 ? "盈利能力承压" : "盈利能力提升", warn: diffPt < 0 },
              { k: "毛利额变化（万元）", v: `${gpDiff >= 0 ? "+" : ""}${gpDiff.toFixed(1)}`, sub: `${gpLast.toFixed(1)} → ${gpCurr.toFixed(1)} 万`, warn: gpDiff < 0 },
            ].map((item) => (
              <div key={item.k} className="rounded-lg border border-[#27352c]/15 bg-white p-6">
                <p className="text-xs font-medium text-[#536158]">{item.k}</p>
                <p className={`mt-3 text-3xl font-bold tabular-nums ${item.warn ? "text-[#9a3426]" : "text-[#172019]"}`}>{item.v}</p>
                <p className="mt-2 text-xs text-[#6f7b73]">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-[#27352c]/15 bg-white p-6 md:p-8">
            <h2 className="text-lg font-bold">毛利率变动瀑布桥（百分点）</h2>
            <p className="mt-1 text-xs text-[#6f7b73]">绿色为拉升因素，红色为拉低因素；所有差异项与总变动严格勾稽（无未解释尾差）</p>
            <div className="mt-6 overflow-x-auto">
              <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full min-w-[620px]">
                {[0, 5, 10, 15, 20, 25].filter((v) => v <= maxY).map((v) => (
                  <g key={v}>
                    <line x1={padL} x2={chartW - 12} y1={yOf(v)} y2={yOf(v)} stroke="#e7e1d4" strokeDasharray="3 3" />
                    <text x={padL - 8} y={yOf(v) + 4} textAnchor="end" fontSize="11" fill="#6f7b73">
                      {v}%
                    </text>
                  </g>
                ))}
                {bars.map((b, idx) => {
                  const x = padL + idx * colW + colW * 0.16;
                  const w = colW * 0.68;
                  const yTop = yOf(b.high);
                  const h = Math.max(4, yOf(b.low) - yTop);
                  const fill = b.kind === "start" || b.kind === "end" ? "#172019" : b.kind === "pos" ? "#355843" : "#9a3426";
                  const txt = b.kind === "start" || b.kind === "end" ? `${b.delta.toFixed(1)}%` : `${b.delta > 0 ? "+" : ""}${b.delta.toFixed(1)}`;
                  return (
                    <g key={b.label}>
                      <rect x={x} y={yTop} width={w} height={h} rx="4" fill={fill} />
                      <text x={x + w / 2} y={yTop - 7} textAnchor="middle" fontSize="11" fontWeight="700" fill={fill}>
                        {txt}
                      </text>
                      <text x={x + w / 2} y={chartH - 16} textAnchor="middle" fontSize="12" fill="#27352c">
                        {b.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#27352c]/15 bg-white p-6">
              <h3 className="text-base font-bold">逐项差异说明</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {scene.steps.map((s) => (
                  <li key={s.label} className="flex justify-between gap-4 border-b border-[#27352c]/8 pb-2 last:border-b-0">
                    <span className="font-medium text-[#172019]">{s.label}</span>
                    <span className="text-right text-xs text-[#536158]">{s.note}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[#27352c]/15 bg-white p-6">
              <h3 className="text-base font-bold">建议管理动作</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#344239]">
                {scene.actions.map((a, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#172019] text-xs font-semibold text-[#d9c7a5]">
                      {i + 1}
                    </span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
