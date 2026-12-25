"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Activity, AlertTriangle } from "lucide-react";

const BASE_WEEKS = [
  { wk: "W1", arIn: 48, outPay: 36, payroll: 0, tax: 0 },
  { wk: "W2", arIn: 32, outPay: 28, payroll: 42, tax: 0 },
  { wk: "W3", arIn: 56, outPay: 34, payroll: 0, tax: 18 },
  { wk: "W4", arIn: 24, outPay: 40, payroll: 0, tax: 0 },
  { wk: "W5", arIn: 45, outPay: 30, payroll: 0, tax: 0 },
  { wk: "W6", arIn: 28, outPay: 32, payroll: 42, tax: 0 },
  { wk: "W7", arIn: 60, outPay: 38, payroll: 0, tax: 16 },
  { wk: "W8", arIn: 30, outPay: 35, payroll: 0, tax: 0 },
  { wk: "W9", arIn: 40, outPay: 29, payroll: 0, tax: 0 },
  { wk: "W10", arIn: 26, outPay: 33, payroll: 42, tax: 0 },
  { wk: "W11", arIn: 52, outPay: 31, payroll: 0, tax: 19 },
  { wk: "W12", arIn: 38, outPay: 36, payroll: 0, tax: 0 },
  { wk: "W13", arIn: 44, outPay: 28, payroll: 0, tax: 0 },
];

const SCRIPTS = [
  { label: "稳健经营", init: 110, delay: 0, extra: 0 },
  { label: "大客户拖款压力", init: 80, delay: 2, extra: 0 },
  { label: "旺季集中备货", init: 75, delay: 1, extra: 8 },
];

export function RollingCashForecastDashboard() {
  const [initCash, setInitCash] = useState(80);
  const [delayWeeks, setDelayWeeks] = useState(2);
  const [extraCost, setExtraCost] = useState(0);

  const safetyLine = 40;
  let bal = initCash;
  const rows = BASE_WEEKS.map((w, idx) => {
    const shiftedIn = idx - delayWeeks >= 0 ? BASE_WEEKS[idx - delayWeeks].arIn : w.arIn * 0.35;
    const totalOut = w.outPay + w.payroll + w.tax + extraCost;
    bal = Math.round((bal + shiftedIn - totalOut) * 10) / 10;
    return { ...w, inAmt: Math.round(shiftedIn * 10) / 10, outAmt: totalOut, bal };
  });

  const plannedTotalIn = BASE_WEEKS.reduce((s, w) => s + w.arIn, 0);
  const actualTotalIn = rows.reduce((s, r) => s + r.inAmt, 0);
  const deferredIn = Math.max(0, Math.round((plannedTotalIn - actualTotalIn) * 10) / 10);

  const minPoint = rows.reduce((m, r) => (r.bal < m.bal ? r : m), rows[0]);
  const breakWeek = rows.find((r) => r.bal < 0);
  const warnWeeks = rows.filter((r) => r.bal < safetyLine).length;
  const endBal = rows[rows.length - 1].bal;

  const maxV = Math.max(initCash, safetyLine + 20, ...rows.map((r) => r.bal)) + 15;
  const minV = Math.min(0, ...rows.map((r) => r.bal)) - 15;
  const range = Math.max(1, maxV - minV);
  const W = 780, H = 260, pL = 48, pR = 16, pT = 20, pB = 34;
  const xOf = (i: number) => pL + (i / (rows.length - 1)) * (W - pL - pR);
  const yOf = (v: number) => pT + ((maxV - v) / range) * (H - pT - pB);
  const linePath = rows.map((r, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(r.bal).toFixed(1)}`).join(" ");

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" data-keep-dark="true" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(79,184,136,.2),transparent_32%),radial-gradient(circle_at_15%_85%,rgba(224,90,71,.16),transparent_35%),linear-gradient(135deg,#070d0a,#0e1e17_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4fb888]/40 bg-[#4fb888]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#7be0b1]">
                <Activity className="h-3 w-3" /> 11 · 现金流防断链 · 3套模拟剧本
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                13周资金
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#6ee0ab] bg-clip-text text-transparent">滚动预测</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                切换不同经营剧本或拖动回款延迟周数，提前 90 天看见现金断点——账没亏，但现金流断了同样致命。
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {SCRIPTS.map((sc) => (
                  <button
                    key={sc.label}
                    type="button"
                    onClick={() => { setInitCash(sc.init); setDelayWeeks(sc.delay); setExtraCost(sc.extra); }}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      initCash === sc.init && delayWeeks === sc.delay && extraCost === sc.extra
                        ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]"
                        : "border-white/15 bg-white/[0.04] text-white/75"
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>
            <div className={`relative rounded-2xl border p-5 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,.55)] sm:p-7 ${breakWeek ? "border-[#e05a47]/50 bg-[#1b0f0d]/80" : "border-[#4fb888]/35 bg-white/[0.04]"}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold tracking-[.14em] ${breakWeek ? "text-[#ff9b8d]" : "text-[#7be0b1]"}`}>
                  {breakWeek ? "资金断点警报" : "未来 13 周资金安全"}
                </span>
                {breakWeek && <AlertTriangle className="h-4 w-4 text-[#ff7a66]" />}
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className={`text-4xl font-bold tabular-nums sm:text-5xl ${breakWeek ? "text-[#ff7a66]" : "text-[#6ee0ab]"}`}>
                  {breakWeek ? breakWeek.wk : `${minPoint.bal.toFixed(1)}`}
                </span>
                <span className="text-sm text-white/55">{breakWeek ? "预计跌破 0 现金" : "万 · 最低谷值"}</span>
              </div>
              <p className="mt-2 text-xs text-white/55">
                {breakWeek
                  ? `第 ${breakWeek.wk} 周缺口 ${Math.abs(breakWeek.bal).toFixed(1)} 万 · 滚入下期未到账回款 ${deferredIn.toFixed(1)} 万。`
                  : `低于安全线（${safetyLine}万）的周数：${warnWeeks} 周，期末余额 ${endBal.toFixed(1)} 万。`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: "期初可用现金（万元）", val: `${initCash} 万`, min: 20, max: 200, step: 5, v: initCash, set: setInitCash },
            { label: "下游回款延迟（周）", val: `延迟 ${delayWeeks} 周`, min: 0, max: 3, step: 1, v: delayWeeks, set: setDelayWeeks },
            { label: "每周额外刚性支出（万）", val: `+${extraCost} 万/周`, min: 0, max: 20, step: 2, v: extraCost, set: setExtraCost },
          ].map((c) => (
            <div key={c.label} className="rounded-xl border border-white/10 bg-[#0d1612] p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">{c.label}</span>
                <span className="font-bold tabular-nums text-[#f3e3c3]">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} step={c.step} value={c.v} onChange={(e) => c.set(Number(e.target.value))} className="mt-3 w-full accent-[#d9c7a5]" />
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            { k: "最低现金谷值", v: `${minPoint.bal.toFixed(1)} 万`, sub: `出现在 ${minPoint.wk}`, warn: minPoint.bal < safetyLine },
            { k: "期末可用余额", v: `${endBal.toFixed(1)} 万`, sub: "13 周后预计", warn: endBal < safetyLine },
            { k: "滚入下期回款", v: `${deferredIn.toFixed(1)} 万`, sub: "未丢账 · 仅延迟", warn: deferredIn > 40 },
            { k: "警戒周数", v: `${warnWeeks} 周`, sub: `低于安全线 ${safetyLine} 万`, warn: warnWeeks > 0 },
          ].map((it) => (
            <div key={it.k} className="rounded-xl border border-white/10 bg-[#0d1612] p-4 sm:p-5">
              <p className="text-[11px] text-white/50 sm:text-xs">{it.k}</p>
              <p className={`mt-2 text-2xl font-bold tabular-nums sm:text-3xl ${it.warn ? "text-[#ff8370]" : "text-[#6ee0ab]"}`}>{it.v}</p>
              <p className="mt-1 text-[11px] text-white/45">{it.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d1612] p-5 md:mt-8 md:p-8">
          <h2 className="text-base font-bold text-white sm:text-lg">未来 13 周现金余额曲线（万元）</h2>
          <p className="mt-1 text-xs text-white/45">红虚线 = 0 现金断点；金虚线 = 安全底线（{safetyLine} 万）</p>
          <div className="mt-5 hidden md:block">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
              <line x1={pL} x2={W - pR} y1={yOf(0)} y2={yOf(0)} stroke="#e05a47" strokeDasharray="5 4" strokeWidth="1.5" />
              <line x1={pL} x2={W - pR} y1={yOf(safetyLine)} y2={yOf(safetyLine)} stroke="#d9c7a5" strokeDasharray="4 4" strokeOpacity="0.65" />
              <text x={pL - 8} y={yOf(0) + 4} textAnchor="end" fontSize="10" fill="#ff8a75">0</text>
              <text x={pL - 8} y={yOf(safetyLine) + 4} textAnchor="end" fontSize="10" fill="#d9c7a5">{safetyLine}</text>
              <path d={linePath} fill="none" stroke="#6ee0ab" strokeWidth="3" strokeLinejoin="round" />
              {rows.map((r, i) => (
                <g key={r.wk}>
                  <circle cx={xOf(i)} cy={yOf(r.bal)} r="5" fill={r.bal < 0 ? "#ff6b57" : r.bal < safetyLine ? "#d9c7a5" : "#6ee0ab"} />
                  <text x={xOf(i)} y={yOf(r.bal) - 10} textAnchor="middle" fontSize="10" fill={r.bal < 0 ? "#ff8a75" : "#eef4ff"}>{r.bal.toFixed(0)}</text>
                  <text x={xOf(i)} y={H - 12} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,.55)">{r.wk}</text>
                </g>
              ))}
            </svg>
          </div>
          <div className="mt-4 space-y-2.5 md:hidden">
            {rows.map((r) => {
              const pct = Math.max(4, Math.min(100, ((r.bal - minV) / range) * 100));
              return (
                <div key={r.wk} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white/85">{r.wk} · 入 {r.inAmt} / 出 {r.outAmt}</span>
                    <span className={`font-bold tabular-nums ${r.bal < 0 ? "text-[#ff7a66]" : r.bal < safetyLine ? "text-[#f3e3c3]" : "text-[#6ee0ab]"}`}>{r.bal.toFixed(1)} 万</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className={`h-full rounded-full ${r.bal < 0 ? "bg-[#e05a47]" : r.bal < safetyLine ? "bg-[#d9c7a5]" : "bg-[#4fb888]"}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">把资金安全锁进每周例会</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">接入你家真实应收计划与刚性支出，每周自动滚动预警</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            预约定制部署 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
