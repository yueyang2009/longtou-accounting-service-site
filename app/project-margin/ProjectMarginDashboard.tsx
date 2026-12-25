"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderKanban } from "lucide-react";

type PackKey = "equip" | "eng";

const PACKS: Record<
  PackKey,
  {
    name: string;
    items: { id: string; name: string; contract: number; cost: number; collected: number; paid: number; months: number; status: string }[];
  }
> = {
  equip: {
    name: "装备定制样本",
    items: [
      { id: "P1", name: "智能产线改造项目（示例）", contract: 320, cost: 224, collected: 128, paid: 210, months: 9, status: "垫资预警" },
      { id: "P2", name: "园区配套设备 B 期（示例）", contract: 180, cost: 135, collected: 162, paid: 122, months: 5, status: "健康" },
      { id: "P3", name: "非标自动化 C 线（示例）", contract: 240, cost: 192, collected: 144, paid: 184, months: 8, status: "垫资预警" },
      { id: "P4", name: "年度维保服务包（示例）", contract: 96, cost: 52, collected: 96, paid: 48, months: 12, status: "已结清" },
    ],
  },
  eng: {
    name: "市政工程样本",
    items: [
      { id: "E1", name: "管网更新标段一（示例）", contract: 560, cost: 430, collected: 280, paid: 390, months: 14, status: "垫资预警" },
      { id: "E2", name: "厂区钢结构工程（示例）", contract: 260, cost: 205, collected: 220, paid: 185, months: 6, status: "健康" },
      { id: "E3", name: "机电安装总包（示例）", contract: 410, cost: 340, collected: 210, paid: 310, months: 11, status: "垫资预警" },
      { id: "E4", name: "道路修缮快单（示例）", contract: 120, cost: 88, collected: 114, paid: 82, months: 3, status: "已结清" },
    ],
  },
};

export function ProjectMarginDashboard() {
  const [packKey, setPackKey] = useState<PackKey>("equip");
  const [filter, setFilter] = useState<"all" | "warn">("all");
  const projects = PACKS[packKey].items;
  const list = filter === "warn" ? projects.filter((p) => p.collected - p.paid < 0) : projects;

  const totalProfit = projects.reduce((s, p) => s + (p.contract - p.cost), 0);
  const totalCash = projects.reduce((s, p) => s + (p.collected - p.paid), 0);
  const carryCost = projects.reduce((s, p) => {
    const gap = Math.max(0, p.paid - p.collected);
    return s + gap * 0.06 * (p.months / 12);
  }, 0);
  const warnCnt = projects.filter((p) => p.collected - p.paid < 0).length;

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" data-keep-dark="true" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(224,90,71,.2),transparent_32%),linear-gradient(135deg,#070d0a,#101d16_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c7a5]/40 bg-[#d9c7a5]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#f0dfbd]">
                <FolderKanban className="h-3 w-3" /> 14 · 工程/定制刚需 · 双行业样本
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                项目利润与
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#e05a47] bg-clip-text text-transparent">回款追踪</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                很多老板年底算总账才发现：「纸面赚了 {totalProfit} 万，账上反而亏了垫资现金。」一项目一表，照出隐形吞金单与资金利息侵蚀。
              </p>
              <div className="mt-5 flex gap-2">
                {(["equip", "eng"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setPackKey(k)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${packKey === k ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]" : "border-white/15 bg-white/[0.04] text-white/75"}`}
                  >
                    {PACKS[k].name}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-white/50">合同账面毛利</p>
                  <p className="mt-2 text-3xl font-bold tabular-nums text-[#f3e3c3] sm:text-4xl">{totalProfit} 万</p>
                </div>
                <div>
                  <p className="text-xs text-white/50">真实净回款现金</p>
                  <p className={`mt-2 text-3xl font-bold tabular-nums sm:text-4xl ${totalCash < 0 ? "text-[#ff7a66]" : "text-[#6ee0ab]"}`}>{totalCash >= 0 ? "+" : ""}{totalCash} 万</p>
                </div>
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-[#ff9b8d]">
                {warnCnt} 个项目净垫资 · 按 6% 年化估资金占用成本 ≈ {carryCost.toFixed(1)} 万。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="mb-5 flex gap-2">
          <button type="button" onClick={() => setFilter("all")} className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${filter === "all" ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]" : "border-white/15 text-white/70"}`}>全部项目 ({projects.length})</button>
          <button type="button" onClick={() => setFilter("warn")} className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${filter === "warn" ? "border-[#e05a47] bg-[#e05a47] text-white" : "border-white/15 text-white/70"}`}>仅看垫资预警 ({warnCnt})</button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((p) => {
            const bookProfit = p.contract - p.cost;
            const rate = ((bookProfit / p.contract) * 100).toFixed(1);
            const cashNet = p.collected - p.paid;
            const colRate = ((p.collected / p.contract) * 100).toFixed(0);
            const pCarry = Math.max(0, p.paid - p.collected) * 0.06 * (p.months / 12);
            return (
              <div key={p.id} className={`rounded-2xl border p-5 sm:p-6 ${cashNet < 0 ? "border-[#e05a47]/40 bg-[#170f0e]/70" : "border-white/10 bg-[#0d1612]"}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-base font-bold text-white">{p.name}</div>
                    <div className="mt-1 text-xs text-white/50">合同 {p.contract} 万 · 工期 {p.months} 月 · 回款 {colRate}%</div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${cashNet < 0 ? "bg-[#e05a47]/20 text-[#ff8a75]" : "bg-[#4fb888]/20 text-[#6ee0ab]"}`}>{p.status}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-black/25 p-3.5 text-xs">
                  <div>
                    <span className="text-white/45">账面毛利 / 率</span>
                    <div className="mt-1 text-base font-bold tabular-nums text-[#f3e3c3]">{bookProfit} 万 ({rate}%)</div>
                  </div>
                  <div className="text-right">
                    <span className="text-white/45">实收 − 实付现金</span>
                    <div className={`mt-1 text-base font-bold tabular-nums ${cashNet < 0 ? "text-[#ff7a66]" : "text-[#6ee0ab]"}`}>{cashNet >= 0 ? "+" : ""}{cashNet} 万</div>
                  </div>
                </div>
                {pCarry > 0 && <div className="mt-2.5 text-[11px] text-[#ff9b8d]">垫资利息侵蚀估算：−{pCarry.toFixed(1)} 万（按年化 6%）</div>}
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#d9c7a5] to-[#6ee0ab]" style={{ width: `${colRate}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">每个项目单独立项、单独核算</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">把合同、采购、回款与发票绑进同一张项目作战图</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            定制项目核算系统 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
