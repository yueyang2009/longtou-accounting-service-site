"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Factory } from "lucide-react";

const COST_ITEMS = [
  { label: "直接材料（单件）", std: 120.0, act: 129.6, reason: "主材单价上涨 + 裁切损耗偏高" },
  { label: "直接人工（单件）", std: 38.0, act: 41.2, reason: "新员工熟手率不足导致加班增多" },
  { label: "制造费用（单件）", std: 27.0, act: 25.8, reason: "产能利用率提高摊薄折旧" },
];

export function ProductionCostDashboard() {
  const [yieldGain, setYieldGain] = useState(2);
  const annualOutput = 50000;
  const stdSum = COST_ITEMS.reduce((s, x) => s + x.std, 0);
  const actSum = COST_ITEMS.reduce((s, x) => s + x.act, 0);
  const diffPerUnit = actSum - stdSum;
  const annualSave = ((actSum * yieldGain) / 100) * annualOutput / 10000;

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" data-keep-dark="true" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(217,199,165,.22),transparent_32%),linear-gradient(135deg,#070d0a,#121c16_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c7a5]/40 bg-[#d9c7a5]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#f0dfbd]">
                <Factory className="h-3 w-3" /> 17 · 制造业降本手术刀 · 脱敏演示
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                生产成本与
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#6ee0ab] bg-clip-text text-transparent">良率降本</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                按单件拆开直接材料、直接人工与制造费用，秒查标准成本与实际成本偏差，模拟良率每提升 1% 能多挤出多少利润。
              </p>
            </div>
            <div className="rounded-2xl border border-[#4fb888]/35 bg-white/[0.04] p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-[.14em] text-[#7be0b1]">良率提升 +{yieldGain}% 年度降本测算</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold tabular-nums text-[#6ee0ab] sm:text-5xl">+{annualSave.toFixed(1)}</span>
                <span className="text-sm text-white/55">万元 / 年</span>
              </div>
              <p className="mt-2 text-xs text-white/55">按年产量 5 万件、当前单件实际成本 {actSum.toFixed(1)} 元测算（示例）。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="rounded-xl border border-white/10 bg-[#0d1612] p-5">
          <div className="flex flex-wrap justify-between gap-2 text-xs">
            <span className="text-white/70">模拟产线良率提升幅度</span>
            <span className="font-bold tabular-nums text-[#6ee0ab]">+{yieldGain}% → 年增利润 ≈ {annualSave.toFixed(1)} 万</span>
          </div>
          <input type="range" min={0} max={8} step={0.5} value={yieldGain} onChange={(e) => setYieldGain(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {COST_ITEMS.map((c) => {
            const diff = c.act - c.std;
            const bad = diff > 0;
            return (
              <div key={c.label} className={`rounded-2xl border p-5 ${bad ? "border-[#e05a47]/35 bg-[#160f0e]/60" : "border-[#4fb888]/35 bg-[#0d1a14]"}`}>
                <p className="text-xs text-white/55">{c.label}</p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-bold tabular-nums text-white">{c.act.toFixed(1)} 元</span>
                  <span className={`text-xs font-bold tabular-nums ${bad ? "text-[#ff8a75]" : "text-[#6ee0ab]"}`}>{diff > 0 ? "+" : ""}{diff.toFixed(1)} 元</span>
                </div>
                <p className="mt-1 text-[11px] text-white/45">标准成本 {c.std.toFixed(1)} 元</p>
                <p className="mt-3 border-t border-white/10 pt-2.5 text-xs text-white/65">{c.reason}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#0d1612] p-5 text-xs text-white/70 sm:text-sm">
          单件合计偏差：<b className="text-[#ff8a75] tabular-nums">+{diffPerUnit.toFixed(1)} 元/件</b>（{stdSum.toFixed(1)} → {actSum.toFixed(1)} 元）。按年产 5 万件计，仅成本超支一项就少赚 <b className="text-[#ff8a75]">{((diffPerUnit * annualOutput) / 10000).toFixed(1)} 万元/年</b>。
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">产销研一体精细核算</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">对接 BOM 清单与车间报工，按批次/产线实时追踪成本偏差</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            定制成本核算模块 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
