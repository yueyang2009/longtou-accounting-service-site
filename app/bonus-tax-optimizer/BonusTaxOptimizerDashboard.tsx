"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calculator, AlertTriangle } from "lucide-react";

const ANNUAL_BRACKETS = [
  { up: 36000, rate: 0.03, quick: 0 },
  { up: 144000, rate: 0.1, quick: 2520 },
  { up: 300000, rate: 0.2, quick: 16920 },
  { up: 420000, rate: 0.25, quick: 31920 },
  { up: 660000, rate: 0.3, quick: 52920 },
  { up: 960000, rate: 0.35, quick: 85920 },
  { up: Infinity, rate: 0.45, quick: 181920 },
];

const MONTHLY_BRACKETS = [
  { up: 3000, rate: 0.03, quick: 0 },
  { up: 12000, rate: 0.1, quick: 210 },
  { up: 25000, rate: 0.2, quick: 1410 },
  { up: 35000, rate: 0.25, quick: 2660 },
  { up: 55000, rate: 0.3, quick: 4410 },
  { up: 80000, rate: 0.35, quick: 7160 },
  { up: Infinity, rate: 0.45, quick: 15160 },
];

function calcAnnualTax(taxable: number) {
  if (taxable <= 0) return 0;
  const b = ANNUAL_BRACKETS.find((x) => taxable <= x.up)!;
  return taxable * b.rate - b.quick;
}

function calcBonusSeparateTax(bonus: number) {
  if (bonus <= 0) return 0;
  const m = bonus / 12;
  const b = MONTHLY_BRACKETS.find((x) => m <= x.up)!;
  return bonus * b.rate - b.quick;
}

const CLIFF_ZONES = [
  { safe: "36,000 元", cliff: "36,001 – 38,566 元", note: "多发 1 元，税多约 2,310 元" },
  { safe: "144,000 元", cliff: "144,001 – 160,500 元", note: "多发 1 元，税多约 13,200 元" },
  { safe: "300,000 元", cliff: "300,001 – 318,333 元", note: "多发 1 元，税多约 13,750 元" },
];

export function BonusTaxOptimizerDashboard() {
  const [salaryTaxable, setSalaryTaxable] = useState(120000);
  const [bonus, setBonus] = useState(40000);

  const taxSep = calcAnnualTax(salaryTaxable) + calcBonusSeparateTax(bonus);
  const taxMerge = calcAnnualTax(salaryTaxable + bonus);
  const diff = Math.abs(taxSep - taxMerge);
  const bestMode = taxSep <= taxMerge ? "单独计税更优" : "并入综合所得更优";

  const inCliff =
    (bonus > 36000 && bonus <= 38566) ||
    (bonus > 144000 && bonus <= 160500) ||
    (bonus > 300000 && bonus <= 318333) ||
    (bonus > 420000 && bonus <= 447500) ||
    (bonus > 660000 && bonus <= 706538) ||
    (bonus > 960000 && bonus <= 1120000);

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(217,199,165,.24),transparent_32%),linear-gradient(135deg,#070d0a,#121c16_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c7a5]/40 bg-[#d9c7a5]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#f0dfbd]">
                <Calculator className="h-3 w-3" /> 15 · 个税合规对比 · 实时测算
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                年终奖个税
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#6ee0ab] bg-clip-text text-transparent">测算与优化</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                按现行综合所得与全年一次性奖金单独计税政策，现场对比两种申报方式税负差异，自动警示跳档盲区。
              </p>
            </div>
            <div className={`rounded-2xl border p-5 sm:p-7 ${inCliff ? "border-[#e05a47]/50 bg-[#1b0f0d]/85" : "border-[#4fb888]/40 bg-[#0c1a14]/85"}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[.14em] text-[#d9c7a5]">{bestMode}</span>
                {inCliff && <AlertTriangle className="h-4 w-4 text-[#ff7a66]" />}
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold tabular-nums text-[#6ee0ab] sm:text-5xl">{Math.round(diff).toLocaleString()}</span>
                <span className="text-sm text-white/55">元 · 两种方式税差</span>
              </div>
              <p className="mt-2 text-xs text-white/60">
                {inCliff ? "⚠ 当前年终奖金额踩中单独计税跳档盲区！建议评估调整发放结构。" : "当前年终奖未踩入主要跳档盲区，可按更低税负方案申报。"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#0d1612] p-5">
            <div className="flex justify-between text-xs"><span className="text-white/65">全年应纳税所得额（不含年终奖）</span><span className="font-bold tabular-nums text-[#f3e3c3]">{salaryTaxable.toLocaleString()} 元</span></div>
            <input type="range" min={0} max={500000} step={10000} value={salaryTaxable} onChange={(e) => setSalaryTaxable(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0d1612] p-5">
            <div className="flex justify-between text-xs"><span className="text-white/65">年终奖发放总额</span><span className="font-bold tabular-nums text-[#f3e3c3]">{bonus.toLocaleString()} 元</span></div>
            <input type="range" min={0} max={400000} step={2000} value={bonus} onChange={(e) => setBonus(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          <div className={`rounded-2xl border p-5 sm:p-6 ${taxSep <= taxMerge ? "border-[#4fb888]/50 bg-[#0d1d16]" : "border-white/10 bg-[#0d1612]"}`}>
            <p className="text-xs text-white/55">方案 A · 年终奖单独计税</p>
            <p className="mt-2 text-2xl font-bold tabular-nums text-white sm:text-4xl">{Math.round(taxSep).toLocaleString()} <span className="text-xs font-normal text-white/50">元</span></p>
            <p className="mt-2 text-xs text-white/50">到手 ≈ {Math.round(salaryTaxable + bonus - taxSep).toLocaleString()} 元（口径基准）</p>
          </div>
          <div className={`rounded-2xl border p-5 sm:p-6 ${taxMerge < taxSep ? "border-[#4fb888]/50 bg-[#0d1d16]" : "border-white/10 bg-[#0d1612]"}`}>
            <p className="text-xs text-white/55">方案 B · 并入综合所得计税</p>
            <p className="mt-2 text-2xl font-bold tabular-nums text-white sm:text-4xl">{Math.round(taxMerge).toLocaleString()} <span className="text-xs font-normal text-white/50">元</span></p>
            <p className="mt-2 text-xs text-white/50">到手 ≈ {Math.round(salaryTaxable + bonus - taxMerge).toLocaleString()} 元（口径基准）</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d1612] p-5 md:mt-8 md:p-8">
          <h2 className="text-base font-bold text-white sm:text-lg">高频跳档盲区速查（单独计税口径）</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {CLIFF_ZONES.map((z) => (
              <div key={z.safe} className="rounded-xl border border-[#e05a47]/30 bg-[#170f0e]/60 p-4">
                <div className="text-xs text-white/50">临界档位：<b className="text-[#6ee0ab]">{z.safe}</b></div>
                <div className="mt-1.5 text-sm font-bold text-[#ff8a75]">避开：{z.cliff}</div>
                <p className="mt-1.5 text-xs text-white/60">{z.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-white/40">口径说明：本页面用于现行个税政策下的税负对比测算（未计入专项附加扣除变动），具体申报以企业年度汇算与主管税务机关口径为准。</p>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">发薪前一键批量测算</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">支持全员花名册批量导入，自动输出每人最优计税建议</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            预约薪酬税务合规诊断 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
