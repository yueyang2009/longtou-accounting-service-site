"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

const IC_LOOPS = [
  { name: "资金与银行印鉴", score: 82, risk: "网银制单复核已分离，建议补充 U 盾月度盘点记录" },
  { name: "采购与应付付款", score: 58, risk: "存在先付款后补票现象，缺少三单匹配强制卡口" },
  { name: "销售与应收信用", score: 64, risk: "部分老客户超授信未冻结发货，缺月度账龄例会" },
  { name: "存货与仓储盘点", score: 71, risk: "年度大盘点正常，建议增加季度呆滞品抽盘" },
  { name: "薪酬与用工合规", score: 76, risk: "建议复核加班工资口径与外包合同边界" },
  { name: "税务申报与档案", score: 88, risk: "申报按期完成，建议固化重大事项证据链归档" },
];

export function InvestmentRoiDashboard() {
  const [tab, setTab] = useState<"roi" | "ic">("roi");
  const [capex, setCapex] = useState(300);
  const [annualCf, setAnnualCf] = useState(95);
  const [years, setYears] = useState(5);
  const discountRate = 0.08;

  const payback = annualCf > 0 ? capex / annualCf : 99;
  const npv = Array.from({ length: years }).reduce<number>((s, _, i) => s + annualCf / Math.pow(1 + discountRate, i + 1), -capex);
  const timeline = Array.from({ length: years + 1 }).map((_, i) => ({
    yr: i === 0 ? "期初" : `第${i}年`,
    cum: Math.round(-capex + annualCf * i),
  }));
  const maxAbs = Math.max(capex, Math.abs(timeline[timeline.length - 1].cum), 1);

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" data-keep-dark="true" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(217,199,165,.22),transparent_32%),linear-gradient(135deg,#070d0a,#101d16_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c7a5]/40 bg-[#d9c7a5]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#f0dfbd]">
                <Compass className="h-3 w-3" /> 18 · 扩产决策与内控体检 · 脱敏演示
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                投资测算与
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#6ee0ab] bg-clip-text text-transparent">内控自查</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                上新产线/开新店值不值？拉动滑块 3 秒算出静态回收期与折现净现值（NPV），同步查看 6 大内控循环健康体检。
              </p>
              <div className="mt-6 grid grid-cols-2 gap-2 sm:flex">
                <button type="button" onClick={() => setTab("roi")} className={`rounded-full border px-4 py-2 text-xs font-semibold ${tab === "roi" ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]" : "border-white/15 text-white/70"}`}>扩产投资测算</button>
                <button type="button" onClick={() => setTab("ic")} className={`rounded-full border px-4 py-2 text-xs font-semibold ${tab === "ic" ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]" : "border-white/15 text-white/70"}`}>内控健康体检</button>
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-[.14em] text-[#d9c7a5]">折现净现值 NPV（按 8% 资金成本）</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className={`text-4xl font-bold tabular-nums sm:text-5xl ${npv >= 0 ? "text-[#6ee0ab]" : "text-[#ff7a66]"}`}>{npv >= 0 ? "+" : ""}{npv.toFixed(1)}</span>
                <span className="text-sm text-white/55">万元</span>
              </div>
              <p className="mt-2 text-xs text-white/60">静态投资回收期约 <b className="text-[#f3e3c3]">{payback.toFixed(1)} 年</b> · {npv >= 0 ? "具备财务可行性" : "建议重议投资规模或增效路径"}。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        {tab === "roi" ? (
          <>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { label: "初始总投资（万元）", val: `${capex} 万`, min: 50, max: 1000, step: 25, v: capex, set: setCapex },
                { label: "年均净现金流（万元）", val: `${annualCf} 万/年`, min: 20, max: 300, step: 5, v: annualCf, set: setAnnualCf },
                { label: "测算周期（年）", val: `${years} 年`, min: 3, max: 10, step: 1, v: years, set: setYears },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-[#0d1612] p-5">
                  <div className="flex justify-between text-xs"><span className="text-white/65">{s.label}</span><span className="font-bold tabular-nums text-[#f3e3c3]">{s.val}</span></div>
                  <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d1612] p-5 md:p-8">
              <h2 className="text-base font-bold text-white sm:text-lg">累计净现金流回本进度（万元）</h2>
              <div className="mt-5 space-y-3">
                {timeline.map((t) => (
                  <div key={t.yr} className="grid grid-cols-[54px_1fr_76px] items-center gap-3 text-xs">
                    <span className="text-white/75">{t.yr}</span>
                    <div className="h-5 overflow-hidden rounded bg-white/[0.06]">
                      <div className={`h-full rounded transition-all ${t.cum >= 0 ? "bg-[#4fb888]" : "bg-[#e05a47]"}`} style={{ width: `${Math.max(5, (Math.abs(t.cum) / maxAbs) * 100)}%` }} />
                    </div>
                    <span className={`text-right font-bold tabular-nums ${t.cum >= 0 ? "text-[#6ee0ab]" : "text-[#ff8a75]"}`}>{t.cum >= 0 ? "+" : ""}{t.cum} 万</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IC_LOOPS.map((l) => {
              const cls = l.score >= 80 ? "text-[#6ee0ab]" : l.score >= 65 ? "text-[#f3e3c3]" : "text-[#ff7a66]";
              return (
                <div key={l.name} className="rounded-2xl border border-white/10 bg-[#0d1612] p-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-bold text-white">{l.name}</span>
                    <span className={`text-2xl font-bold tabular-nums ${cls}`}>{l.score}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                    <div className={`h-full rounded-full ${l.score >= 80 ? "bg-[#4fb888]" : l.score >= 65 ? "bg-[#d9c7a5]" : "bg-[#e05a47]"}`} style={{ width: `${l.score}%` }} />
                  </div>
                  <p className="mt-3 text-xs leading-5 text-white/60">{l.risk}</p>
                </div>
              );
            })}
          </div>
        )}

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">重大投资先算清，内控漏洞早补上</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">支持结合企业真实报表定制投前测算与年度内控整改清单</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            预约专项咨询 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
