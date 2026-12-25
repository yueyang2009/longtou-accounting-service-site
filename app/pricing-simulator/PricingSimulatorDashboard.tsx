"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, SlidersHorizontal } from "lucide-react";

const SCALES = [1000, 3000, 5000, 10000] as const;

export function PricingSimulatorDashboard() {
  const [baseRevenue, setBaseRevenue] = useState<number>(3000);
  const [marginPct, setMarginPct] = useState(25);
  const [priceChange, setPriceChange] = useState(-5);

  const baseGross = (baseRevenue * marginPct) / 100;
  const varCost = baseRevenue - baseGross;

  const newUnitMarginRatio = (marginPct + priceChange) / 100;
  const impossible = newUnitMarginRatio <= 0;
  const requiredVolPct = impossible ? null : ((marginPct / 100 / newUnitMarginRatio) - 1) * 100;
  const sameVolGross = baseRevenue * (1 + priceChange / 100) - varCost;
  const sameVolDiff = sameVolGross - baseGross;
  const lostMonths = baseGross > 0 ? Math.abs(sameVolDiff / (baseGross / 12)) : 0;

  const compareRows = [-10, -5, -3, 0, 3, 5, 10].map((chg) => {
    const nm = (marginPct + chg) / 100;
    const req = nm <= 0 ? null : ((marginPct / 100 / nm) - 1) * 100;
    return { chg, req };
  });

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" data-keep-dark="true" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(217,199,165,.24),transparent_32%),linear-gradient(135deg,#070d0a,#132119_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c7a5]/40 bg-[#d9c7a5]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#f0dfbd]">
                <SlidersHorizontal className="h-3 w-3" /> 13 · 谈单镇场神器 · 实时沙盘
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                降价与提价
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#e05a47] bg-clip-text text-transparent">利润测算器</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                选一下企业年营收体量，再拉动调价滑块——当场看清「降价 5% 如果销量没跟上，相当于全年白干几个月」。
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs text-white/50">营收体量：</span>
                {SCALES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setBaseRevenue(s)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      baseRevenue === s ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]" : "border-white/15 bg-white/[0.04] text-white/70"
                    }`}
                  >
                    {s >= 10000 ? `${s / 10000} 亿` : `${s.toLocaleString()} 万`}
                  </button>
                ))}
              </div>
            </div>
            <div className={`rounded-2xl border p-5 sm:p-7 ${priceChange < 0 ? "border-[#e05a47]/45 bg-[#1b0f0d]/80" : "border-[#4fb888]/40 bg-[#0c1a14]/80"}`}>
              <p className="text-xs font-semibold tracking-[.14em] text-[#d9c7a5]">保住原毛利所需销量变动</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className={`text-4xl font-bold tabular-nums sm:text-5xl ${impossible || (requiredVolPct ?? 0) > 0 ? "text-[#ff7a66]" : "text-[#6ee0ab]"}`}>
                  {impossible ? "无法保本" : `${(requiredVolPct ?? 0) >= 0 ? "+" : ""}${(requiredVolPct ?? 0).toFixed(1)}%`}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-white/65">
                {impossible
                  ? "降价幅度已吞光全部毛利，卖得越多亏得越多。"
                  : priceChange === 0
                    ? `当前维持原价，年毛利额 ${baseGross.toFixed(1)} 万元。`
                    : `若销量不变，年毛利将${sameVolDiff >= 0 ? "增加" : "蒸发"} ${Math.abs(sameVolDiff).toFixed(1)} 万（≈ ${lostMonths.toFixed(1)} 个月的毛利）。`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#0d1612] p-5">
            <div className="flex justify-between text-xs"><span className="text-white/65">当前产品毛利率</span><span className="font-bold tabular-nums text-[#f3e3c3]">{marginPct}%</span></div>
            <input type="range" min={10} max={60} step={1} value={marginPct} onChange={(e) => setMarginPct(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0d1612] p-5">
            <div className="flex justify-between text-xs"><span className="text-white/65">计划调价幅度</span><span className={`font-bold tabular-nums ${priceChange < 0 ? "text-[#ff7a66]" : "text-[#6ee0ab]"}`}>{priceChange > 0 ? "+" : ""}{priceChange}%</span></div>
            <input type="range" min={-15} max={15} step={1} value={priceChange} onChange={(e) => setPriceChange(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d1612] p-5 md:mt-8 md:p-8">
          <h2 className="text-base font-bold text-white sm:text-lg">在当前 {marginPct}% 毛利率下：不同调价的保本销量门槛</h2>
          <div className="mt-5 space-y-3">
            {compareRows.map((r) => {
              const active = r.chg === priceChange;
              const width = r.req === null ? 100 : Math.min(100, (Math.abs(r.req) / 100) * 100);
              return (
                <div key={r.chg} className={`rounded-lg border p-3 ${active ? "border-[#d9c7a5]/60 bg-white/[0.06]" : "border-white/[0.06] bg-white/[0.02]"}`}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{r.chg > 0 ? `提价 +${r.chg}%` : r.chg === 0 ? "维持原价 0%" : `降价 ${r.chg}%`}</span>
                    <span className={`font-bold tabular-nums ${r.req === null || r.req > 0 ? "text-[#ff8a75]" : r.req < 0 ? "text-[#6ee0ab]" : "text-[#f3e3c3]"}`}>
                      {r.req === null ? "直接亏损" : `销量需 ${r.req > 0 ? "+" : ""}${r.req.toFixed(1)}%`}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className={`h-full rounded-full ${r.req === null || r.req > 0 ? "bg-[#e05a47]" : "bg-[#4fb888]"}`} style={{ width: `${Math.max(4, width)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">把报价底线交给数据</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">为销售团队装上「报价审批底线测算器」，不再拍脑袋让利</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            定制企业定价系统 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
