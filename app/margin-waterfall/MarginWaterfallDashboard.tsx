"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Crosshair, TrendingDown } from "lucide-react";

type SceneKey = "manufacturing" | "trading";

const SCENES: Record<
  SceneKey,
  {
    name: string;
    shortName: string;
    killer: string;
    killerImpact: string;
    revLast: number;
    revCurr: number;
    steps: { label: string; delta: number; kind: "start" | "pos" | "neg" | "end"; note: string }[];
    actions: string[];
  }
> = {
  manufacturing: {
    name: "制造业 · 增收不增利",
    shortName: "制造业示例",
    killer: "主材原料涨价未传导",
    killerImpact: "单一项拖累毛利 −2.8 pt（≈ −313.6 万）",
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
      "原料波动超 5% 自动触发报价联动，新签长单锁死价格调整条款；",
      "单独复盘新产线良率损耗，定位废品集中工序并设月度奖惩；",
      "优先保障高毛利定制件产能，果断压缩低毛利走量订单比例。",
    ],
  },
  trading: {
    name: "商贸业 · 渠道侵蚀",
    shortName: "商贸业示例",
    killer: "低毛利分销占比拉高",
    killerImpact: "渠道稀释 −1.1 pt，叠运保与折价共 −2.6 pt",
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
      "按渠道单独核算扣除运保与退货后的「净毛利」，避免误判假爆品；",
      "滞销 SKU 设 60 天库龄预警，提前促销而非季末流血甩货；",
      "把供应商返利条款嵌入月度采购决策，杜绝年底盲目压货。",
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
  const revGrowth = (((scene.revCurr - scene.revLast) / scene.revLast) * 100).toFixed(1);

  let running = startRate;
  const bars = scene.steps.map((s) => {
    if (s.kind === "start" || s.kind === "end") return { ...s, low: 0, high: s.delta };
    const low = Math.min(running, running + s.delta);
    const high = Math.max(running, running + s.delta);
    running += s.delta;
    return { ...s, low, high };
  });

  const maxY = Math.ceil(Math.max(...bars.map((b) => b.high)) / 5) * 5 + 3;
  const maxAbsDelta = Math.max(...scene.steps.filter((s) => s.kind === "pos" || s.kind === "neg").map((s) => Math.abs(s.delta)));
  const chartH = 310;
  const chartW = 820;
  const padL = 48;
  const padB = 48;
  const padT = 36;
  const plotH = chartH - padB - padT;
  const colW = (chartW - padL - 20) / bars.length;
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH;

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section
        data-header-theme="dark" data-keep-dark="true"
        className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_18%,rgba(217,199,165,.22),transparent_32%),radial-gradient(circle_at_15%_85%,rgba(224,90,71,.16),transparent_35%),linear-gradient(135deg,#070d0a,#101d16_58%,#09120e)]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link
            href="/digital-dashboard"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 transition hover:text-[#f2e2c2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>

          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c7a5]/40 bg-[#d9c7a5]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#f0dfbd]">
                <Crosshair className="h-3 w-3" />
                09 · 利润归因手术刀 · 脱敏演示
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                毛利率归因
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#e05a47] bg-clip-text text-transparent">
                  瀑布桥
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                营收涨了 +{revGrowth}%，钱却没多赚？连环替代逐刀切开价格、原料、结构、损耗，当场锁定掉利真凶。
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap md:mt-7">
                {(["manufacturing", "trading"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSceneKey(k)}
                    className={`rounded-full border px-3 py-2 text-center text-xs font-semibold transition active:scale-[0.98] sm:px-5 ${
                      sceneKey === k
                        ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f] shadow-[0_0_20px_rgba(217,199,165,.3)]"
                        : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    <span className="sm:hidden">{SCENES[k].shortName}</span>
                    <span className="hidden sm:inline">{SCENES[k].name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative rounded-2xl border border-[#e05a47]/40 bg-white/[0.04] p-5 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,.55),inset_0_1px_0_rgba(255,255,255,.1)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[.14em] text-[#ff9b8d]">锁定头号掉利真凶</span>
                <TrendingDown className="h-4 w-4 text-[#ff7a66]" />
              </div>
              <div className="mt-2.5 text-xl font-bold text-white sm:text-2xl md:text-3xl">{scene.killer}</div>
              <p className="mt-1.5 text-xs text-[#ff9b8d]">{scene.killerImpact}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 md:mt-6 md:pt-5">
                <div>
                  <div className="text-[11px] text-white/45">毛利率变动</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#ff7a66] sm:text-2xl">
                    {diffPt >= 0 ? "+" : ""}
                    {diffPt.toFixed(1)} pt
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-white/45">毛利额净变动</div>
                  <div className={`mt-1 text-xl font-bold tabular-nums sm:text-2xl ${gpDiff < 0 ? "text-[#ff7a66]" : "text-[#6ee0ab]"}`}>
                    {gpDiff >= 0 ? "+" : ""}
                    {gpDiff.toFixed(1)} 万
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="rounded-2xl border border-white/10 bg-[#0d1612] p-5 shadow-[0_20px_60px_rgba(0,0,0,.45)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-white sm:text-lg">毛利率变动瀑布桥（严格闭合）</h2>
              <p className="mt-1 text-xs text-white/45">翡翠拉升 · 朱红拖累 · 鎏金为期初期末锚点</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-white/60 sm:gap-4">
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 rounded-sm bg-[#d9c7a5]" /> 锚点
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 rounded-sm bg-[#4fb888]" /> 拉升
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 rounded-sm bg-[#e05a47]" /> 拖累
              </span>
            </div>
          </div>

          {/* 手机端专属纵向瀑布条（零横向滚动，一屏读完） */}
          <div className="mt-5 space-y-3 md:hidden">
            {scene.steps.map((s) => {
              const isAnchor = s.kind === "start" || s.kind === "end";
              const widthPct = isAnchor ? (s.delta / maxY) * 100 : (Math.abs(s.delta) / maxAbsDelta) * 78 + 12;
              const barColor = isAnchor
                ? "from-[#f3e3c3] to-[#a88b58]"
                : s.kind === "pos"
                  ? "from-[#6ee0ab] to-[#2c7555]"
                  : "from-[#ff8a75] to-[#b53325]";
              const textColor = isAnchor ? "text-[#f3e3c3]" : s.kind === "pos" ? "text-[#6ee0ab]" : "text-[#ff8a75]";
              return (
                <div key={s.label} className={`rounded-xl border p-3.5 ${isAnchor ? "border-[#d9c7a5]/30 bg-[#141a15]" : "border-white/[0.07] bg-white/[0.02]"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{s.label}</span>
                    <span className={`text-sm font-bold tabular-nums ${textColor}`}>
                      {isAnchor ? `${s.delta.toFixed(1)}%` : `${s.delta > 0 ? "+" : ""}${s.delta.toFixed(1)} pt`}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className={`h-full rounded-full bg-gradient-to-r ${barColor}`} style={{ width: `${Math.min(100, widthPct)}%` }} />
                  </div>
                  <p className="mt-1.5 text-[11px] text-white/50">{s.note}</p>
                </div>
              );
            })}
          </div>

          {/* 桌面端发光 SVG 瀑布桥 */}
          <div className="mt-6 hidden overflow-x-auto md:block">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full min-w-[660px]">
              <defs>
                <linearGradient id="wfGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f3e3c3" />
                  <stop offset="100%" stopColor="#a88b58" />
                </linearGradient>
                <linearGradient id="wfGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6ee0ab" />
                  <stop offset="100%" stopColor="#2c7555" />
                </linearGradient>
                <linearGradient id="wfRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff8a75" />
                  <stop offset="100%" stopColor="#b53325" />
                </linearGradient>
              </defs>

              {[0, 5, 10, 15, 20, 25]
                .filter((v) => v <= maxY)
                .map((v) => (
                  <g key={v}>
                    <line x1={padL} x2={chartW - 12} y1={yOf(v)} y2={yOf(v)} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                    <text x={padL - 10} y={yOf(v) + 4} textAnchor="end" fontSize="11" fill="rgba(255,255,255,0.45)">
                      {v}%
                    </text>
                  </g>
                ))}

              {bars.map((b, idx) => {
                if (idx >= bars.length - 1) return null;
                const x1 = padL + idx * colW + colW * 0.84;
                const x2 = padL + (idx + 1) * colW + colW * 0.16;
                const level = b.kind === "start" ? b.delta : b.kind === "pos" ? b.high : b.low;
                return (
                  <line
                    key={`conn-${b.label}`}
                    x1={x1}
                    x2={x2}
                    y1={yOf(level)}
                    y2={yOf(level)}
                    stroke="rgba(217,199,165,0.35)"
                    strokeDasharray="3 3"
                  />
                );
              })}

              {bars.map((b, idx) => {
                const x = padL + idx * colW + colW * 0.16;
                const w = colW * 0.68;
                const yTop = yOf(b.high);
                const h = Math.max(6, yOf(b.low) - yTop);
                const fill =
                  b.kind === "start" || b.kind === "end"
                    ? "url(#wfGold)"
                    : b.kind === "pos"
                      ? "url(#wfGreen)"
                      : "url(#wfRed)";
                const labelColor =
                  b.kind === "start" || b.kind === "end" ? "#f3e3c3" : b.kind === "pos" ? "#6ee0ab" : "#ff8a75";
                const txt =
                  b.kind === "start" || b.kind === "end" ? `${b.delta.toFixed(1)}%` : `${b.delta > 0 ? "+" : ""}${b.delta.toFixed(1)}`;
                return (
                  <g key={b.label}>
                    <rect x={x} y={yTop} width={w} height={h} rx="6" fill={fill} />
                    <text x={x + w / 2} y={yTop - 10} textAnchor="middle" fontSize="13" fontWeight="700" fill={labelColor}>
                      {txt}
                    </text>
                    <text x={x + w / 2} y={chartH - 18} textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.78)">
                      {b.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:mt-8 md:grid-cols-2 md:gap-6">
          <div className="hidden rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:block md:p-8">
            <h3 className="text-base font-bold text-white">逐项差异核验账</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {scene.steps.map((s) => (
                <li key={s.label} className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3 last:border-b-0">
                  <span className="font-semibold text-white/90">{s.label}</span>
                  <div className="text-right">
                    <div
                      className={`text-xs font-bold tabular-nums ${
                        s.kind === "neg" ? "text-[#ff8a75]" : s.kind === "pos" ? "text-[#6ee0ab]" : "text-[#d9c7a5]"
                      }`}
                    >
                      {s.kind === "start" || s.kind === "end" ? `${s.delta.toFixed(1)}%` : `${s.delta > 0 ? "+" : ""}${s.delta.toFixed(1)} pt`}
                    </div>
                    <div className="mt-0.5 text-xs text-white/45">{s.note}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#d9c7a5]/25 bg-[#0f1913] p-5 md:col-span-1 md:p-8">
            <h3 className="text-base font-bold text-[#f3e3c3]">可直接落地的止血动作</h3>
            <ul className="mt-4 space-y-3.5 text-sm leading-6 text-white/80 sm:mt-5 sm:space-y-4 sm:leading-7">
              {scene.actions.map((a, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#d9c7a5]/45 bg-[#d9c7a5]/15 text-[11px] font-bold text-[#f3e3c3] sm:h-6 sm:w-6 sm:text-xs">
                    {i + 1}
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-[11px] text-white/55 sm:mt-6 sm:p-4 sm:text-xs">
              对比基准：收入 {scene.revLast.toLocaleString()} → {scene.revCurr.toLocaleString()} 万（{gpLast.toFixed(1)} → {gpCurr.toFixed(1)} 万毛利）
            </div>
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 shadow-[0_24px_70px_rgba(0,0,0,.5)] md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#d9c7a5]/15 blur-3xl" />
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5] sm:text-xs">把毛利表变成老板的决策武器</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">用你家近两期真实数据，现场拆出一张掉利瀑布图</p>
            <p className="mt-2 text-xs text-white/60 sm:text-sm">按产品线 / 客户群 / 渠道三维度下钻，直达经营问题源头。</p>
          </div>
          <Link
            href="/contact"
            className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] shadow-[0_0_32px_rgba(217,199,165,.28)] transition hover:brightness-110 active:scale-[0.98] md:mt-0 md:w-auto"
          >
            预约毛利归因诊断 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
