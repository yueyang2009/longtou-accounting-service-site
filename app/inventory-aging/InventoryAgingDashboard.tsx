"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Package } from "lucide-react";

type PackKey = "mfg" | "trade";

const PACKS: Record<
  PackKey,
  {
    name: string;
    buckets: { label: string; val: number; color: string; note: string }[];
    skus: { name: string; days: number; value: number; advice: string }[];
  }
> = {
  mfg: {
    name: "精密制造样本",
    buckets: [
      { label: "0–30 天", val: 142.0, color: "#3d9970", note: "健康周转" },
      { label: "31–60 天", val: 86.5, color: "#6ab38e", note: "正常备货" },
      { label: "61–90 天", val: 54.0, color: "#d9c7a5", note: "关注促销" },
      { label: "91–180 天", val: 62.4, color: "#d97a32", note: "积压预警" },
      { label: "180 天+", val: 48.2, color: "#d65242", note: "呆滞止损" },
    ],
    skus: [
      { name: "定制件 A-204（示例）", days: 215, value: 28.4, advice: "捆绑老客户返利消化，或折价 20% 回收现金" },
      { name: "标准阀体 B-11（示例）", days: 148, value: 34.0, advice: "暂停下月采购计划，优先消化在库批次" },
      { name: "包装耗材 C-09（示例）", days: 112, value: 18.6, advice: "排查是否换版遗留，协调包材商退换" },
      { name: "通用主材 M-01（示例）", days: 24, value: 64.5, advice: "主力畅销料，维持 30 天安全库存" },
    ],
  },
  trade: {
    name: "商贸流通样本",
    buckets: [
      { label: "0–30 天", val: 98.0, color: "#3d9970", note: "动销主力" },
      { label: "31–60 天", val: 52.0, color: "#6ab38e", note: "渠道铺货" },
      { label: "61–90 天", val: 41.5, color: "#d9c7a5", note: "临期预警" },
      { label: "91–180 天", val: 38.0, color: "#d97a32", note: "清仓折扣" },
      { label: "180 天+", val: 26.5, color: "#d65242", note: "滞销处理" },
    ],
    skus: [
      { name: "礼盒装 SKU-08（示例）", days: 196, value: 26.5, advice: "节前满赠引流捆绑消化，减少报废损耗" },
      { name: "区域专供款 K-03（示例）", days: 132, value: 21.0, advice: "跨区调拨至高动销门店，停止返利压货" },
      { name: "常规通货 T-15（示例）", days: 46, value: 38.0, advice: "毛利稳定，关注采购阶梯价窗口" },
      { name: "爆品单品 H-01（示例）", days: 14, value: 52.0, advice: "高周转核心品，重点防断货" },
    ],
  },
};

export function InventoryAgingDashboard() {
  const [packKey, setPackKey] = useState<PackKey>("mfg");
  const [discount, setDiscount] = useState(15);
  const pack = PACKS[packKey];
  const total = pack.buckets.reduce((s, b) => s + b.val, 0);
  const slow = pack.buckets[3].val + pack.buckets[4].val;
  const recoverCash = slow * (1 - discount / 100);
  const maxB = Math.max(...pack.buckets.map((b) => b.val));

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" data-keep-dark="true" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(217,199,165,.22),transparent_32%),linear-gradient(135deg,#070d0a,#121c15_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c7a5]/40 bg-[#d9c7a5]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#f0dfbd]">
                <Package className="h-3 w-3" /> 12 · 资产盘活利器 · 双行业样本
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                库存积压与
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#e05a47] bg-clip-text text-transparent">库龄优化</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                仓库里压着的不是货，是冻死的现金。按库龄切片锁定 90 天以上呆滞品，现场测算折价清理能盘活多少活钱。
              </p>
              <div className="mt-5 flex gap-2">
                {(["mfg", "trade"] as const).map((k) => (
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
            <div className="rounded-2xl border border-[#e05a47]/40 bg-[#18100f]/80 p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-[.14em] text-[#ff9b8d]">90 天以上呆滞占资</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold tabular-nums text-[#ff7a66] sm:text-5xl">{slow.toFixed(1)}</span>
                <span className="text-sm text-white/55">万元（占 {((slow / total) * 100).toFixed(1)}%）</span>
              </div>
              <div className="mt-4 border-t border-white/10 pt-4 text-xs text-white/65">
                模拟让利 <b className="text-[#f3e3c3]">{discount}%</b> 出清，预计立刻回笼现金 <b className="text-[#6ee0ab]">{recoverCash.toFixed(1)} 万</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="rounded-xl border border-white/10 bg-[#0d1612] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-white/70">拖动模拟呆滞库存清理折价幅度</span>
            <span className="font-bold tabular-nums text-[#f3e3c3]">折价 {discount}% · 预计回收 {recoverCash.toFixed(1)} 万（损益影响 −{(slow - recoverCash).toFixed(1)} 万）</span>
          </div>
          <input type="range" min={0} max={40} step={5} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d1612] p-5 md:mt-8 md:p-8">
          <h2 className="text-base font-bold text-white sm:text-lg">库龄结构分布（总库存 {total.toFixed(1)} 万元）</h2>
          <div className="mt-5 space-y-4">
            {pack.buckets.map((b) => (
              <div key={b.label} className="space-y-1.5 sm:grid sm:grid-cols-[92px_1fr_130px] sm:items-center sm:gap-4 sm:space-y-0">
                <div className="flex justify-between text-xs sm:block">
                  <span className="font-semibold text-white/85">{b.label}</span>
                  <span className="tabular-nums text-white sm:hidden">{b.val.toFixed(1)} 万 · {b.note}</span>
                </div>
                <div className="h-5 overflow-hidden rounded bg-white/[0.06] sm:h-7">
                  <div className="h-full rounded transition-all duration-300" style={{ width: `${(b.val / maxB) * 100}%`, backgroundColor: b.color }} />
                </div>
                <span className="hidden text-right text-xs font-semibold tabular-nums text-white sm:block">{b.val.toFixed(1)} 万 <span className="font-normal text-white/45">· {b.note}</span></span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:mt-8">
          {pack.skus.map((s) => (
            <div key={s.name} className={`rounded-xl border p-4 sm:p-5 ${s.days >= 90 ? "border-[#e05a47]/35 bg-[#160f0e]/60" : "border-white/10 bg-[#0d1612]"}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="font-semibold text-white">{s.name}</div>
                <span className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-bold tabular-nums ${s.days >= 90 ? "bg-[#e05a47]/20 text-[#ff8a75]" : "bg-[#4fb888]/20 text-[#6ee0ab]"}`}>{s.days} 天</span>
              </div>
              <div className="mt-2 text-lg font-bold tabular-nums text-[#f3e3c3]">{s.value.toFixed(1)} 万</div>
              <p className="mt-1.5 text-xs text-white/60">{s.advice}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">让仓库重新流出真金白银</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">对接你家进销存表，自动标记超 90 天呆滞品与补货警戒线</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            预约库存体检 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
