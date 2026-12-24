"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Eye, FileSpreadsheet, Layers, ShieldCheck, Sparkles } from "lucide-react";

const SAMPLE_FLOWS = [
  { id: "F01", date: "2026-12-02", account: "基本户（公户）", party: "华东精密设备（示例）", dir: "in", amount: 86.0, category: "营业收入", exclude: false, hasInvoice: true, summary: "货款结算" },
  { id: "F02", date: "2026-12-05", account: "经营私户（示例）", party: "零售散客合并收款", dir: "in", amount: 24.5, category: "营业收入", exclude: false, hasInvoice: false, summary: "门店微信提现" },
  { id: "F03", date: "2026-12-08", account: "基本户（公户）", party: "某钢材供应商（示例）", dir: "out", amount: 42.0, category: "采购成本", exclude: false, hasInvoice: true, summary: "原材料货款" },
  { id: "F04", date: "2026-12-10", account: "经营私户（示例）", party: "某劳务班组（示例）", dir: "out", amount: 18.6, category: "采购成本", exclude: false, hasInvoice: false, summary: "临时安装费（欠票）" },
  { id: "F05", date: "2026-12-12", account: "基本户（公户）", party: "公司自有备用户", dir: "out", amount: 15.0, category: "内部互转", exclude: true, hasInvoice: true, summary: "内部资金归集（自动剔除）" },
  { id: "F06", date: "2026-12-15", account: "基本户（公户）", party: "工资代发批次", dir: "out", amount: 16.8, category: "人工薪酬", exclude: false, hasInvoice: true, summary: "11 月工资" },
  { id: "F07", date: "2026-12-18", account: "经营私户（示例）", party: "股东个人账户", dir: "in", amount: 30.0, category: "股东往来", exclude: true, hasInvoice: false, summary: "股东拆借周转（单列）" },
  { id: "F08", date: "2026-12-20", account: "基本户（公户）", party: "主管税务机关", dir: "out", amount: 5.2, category: "税费", exclude: false, hasInvoice: true, summary: "增值税及附加" },
];

export function BankFlowDemoDashboard() {
  const [view, setView] = useState<"report" | "work">("report");
  const [catFilter, setCatFilter] = useState<string>("全部");

  const opIn = SAMPLE_FLOWS.filter((f) => !f.exclude && f.dir === "in").reduce((s, f) => s + f.amount, 0);
  const opOut = SAMPLE_FLOWS.filter((f) => !f.exclude && f.dir === "out").reduce((s, f) => s + f.amount, 0);
  const opProfit = opIn - opOut;
  const noInvOut = SAMPLE_FLOWS.filter((f) => !f.exclude && f.dir === "out" && !f.hasInvoice).reduce((s, f) => s + f.amount, 0);
  const excludedAmt = SAMPLE_FLOWS.filter((f) => f.exclude).reduce((s, f) => s + f.amount, 0);
  const excludedCnt = SAMPLE_FLOWS.filter((f) => f.exclude).length;
  const netRate = ((opProfit / opIn) * 100).toFixed(1);

  const categories = ["全部", "营业收入", "采购成本", "人工薪酬", "税费", "内部互转", "股东往来"];
  const visibleRows = catFilter === "全部" ? SAMPLE_FLOWS : SAMPLE_FLOWS.filter((f) => f.category === catFilter);

  const totalRaw = opIn + opOut + excludedAmt;

  return (
    <main className="bg-[#070d0a] text-white">
      <section
        data-header-theme="dark"
        className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_18%,rgba(79,184,136,.2),transparent_32%),radial-gradient(circle_at_20%_85%,rgba(217,199,165,.16),transparent_35%),linear-gradient(135deg,#070d0a,#0e1e17_58%,#08120d)]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-12 md:pb-20 md:pt-16">
          <Link
            href="/digital-dashboard"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[.16em] text-[#d9c7a5]/80 transition hover:text-[#f2e2c2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4fb888]/40 bg-[#4fb888]/12 px-3.5 py-1 text-[11px] font-semibold tracking-[.18em] text-[#7be0b1]">
                <Sparkles className="h-3 w-3" />
                10 · 经营账引擎演示 · 脱敏演示数据
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
                公私流水 →
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#6ee0ab] bg-clip-text text-transparent">
                  一页纸快报
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
                抛弃繁琐凭证和复式分录。把公户、私户流水直接倒进去，系统自动识别并剔除内部互转与股东拆借，3 秒输出老板看得懂的「盈利 / 去向 / 风险」指挥屏。
              </p>

              {/* 双视图切换 */}
              <div className="mt-7 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setView("report")}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                    view === "report"
                      ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f] shadow-[0_0_24px_rgba(217,199,165,.3)]"
                      : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" /> 老板汇报视图
                </button>
                <button
                  type="button"
                  onClick={() => setView("work")}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                    view === "work"
                      ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f] shadow-[0_0_24px_rgba(217,199,165,.3)]"
                      : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" /> 会计核对台
                </button>
              </div>
            </div>

            {/* 经营净额主卡 */}
            <div className="relative rounded-2xl border border-[#4fb888]/35 bg-white/[0.04] p-7 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,.55),inset_0_1px_0_rgba(255,255,255,.1)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[.16em] text-[#7be0b1]">本期实收实付经营净额</span>
                <Layers className="h-4 w-4 text-[#6ee0ab]" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight tabular-nums text-[#6ee0ab] md:text-6xl">
                  +{opProfit.toFixed(1)}
                </span>
                <span className="text-sm font-medium text-white/55">万元</span>
              </div>
              <p className="mt-2 text-xs text-white/55">
                净现金率 <b className="text-[#f3e3c3]">{netRate}%</b> · 已自动隔离非经营流水 {excludedCnt} 笔（{excludedAmt.toFixed(1)} 万）
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <div>
                  <div className="text-[11px] text-white/45">真实经营收款</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-white">{opIn.toFixed(1)} 万</div>
                </div>
                <div>
                  <div className="text-[11px] text-white/45">无票支出预警</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#ff8a75]">{noInvOut.toFixed(1)} 万</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-14">
        {/* 资金清洗分流比例条 */}
        <div className="rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-white">公私流水智能清洗分流</h2>
              <p className="mt-1 text-xs text-white/45">把 {totalRaw.toFixed(1)} 万原始流水自动拆成「经营收 / 经营支 / 隔离项」，绝不让借款虚增利润</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4fb888]/30 bg-[#4fb888]/10 px-3 py-1 text-[11px] font-semibold text-[#7be0b1]">
              <ShieldCheck className="h-3.5 w-3.5" /> 防重复导入预检
            </span>
          </div>
          <div className="mt-6 flex h-7 overflow-hidden rounded-lg bg-white/[0.05] p-1 gap-1">
            <div
              className="rounded bg-gradient-to-r from-[#2f7d5b] to-[#6ee0ab]"
              style={{ width: `${(opIn / totalRaw) * 100}%` }}
              title="经营收款"
            />
            <div
              className="rounded bg-gradient-to-r from-[#b89763] to-[#f0dfbd]"
              style={{ width: `${(opOut / totalRaw) * 100}%` }}
              title="经营支出"
            />
            <div
              className="rounded bg-white/25"
              style={{ width: `${(excludedAmt / totalRaw) * 100}%` }}
              title="隔离剔除"
            />
          </div>
          <div className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 text-white/75">
                <i className="h-2.5 w-2.5 rounded-sm bg-[#5cc496]" /> 经营收款（公+私）
              </span>
              <span className="font-bold tabular-nums text-[#6ee0ab]">{opIn.toFixed(1)} 万</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 text-white/75">
                <i className="h-2.5 w-2.5 rounded-sm bg-[#d9c7a5]" /> 经营支出
              </span>
              <span className="font-bold tabular-nums text-[#f3e3c3]">{opOut.toFixed(1)} 万</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 text-white/75">
                <i className="h-2.5 w-2.5 rounded-sm bg-white/35" /> 自动剔除互转/拆借
              </span>
              <span className="font-bold tabular-nums text-white/70">{excludedAmt.toFixed(1)} 万</span>
            </div>
          </div>
        </div>

        {view === "report" ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#4fb888]/30 bg-[#0d1914] p-7">
              <div className="text-xs font-semibold tracking-[.16em] text-[#6ee0ab]">01 · 盈利结论</div>
              <h3 className="mt-3 text-xl font-bold text-white">本月赚钱了吗？</h3>
              <p className="mt-4 text-sm leading-7 text-white/70">
                经营收款 <b className="text-white">{opIn.toFixed(1)} 万</b>，经营支出 <b className="text-white">{opOut.toFixed(1)} 万</b>，实收实付净结余 <b className="text-[#6ee0ab]">{opProfit.toFixed(1)} 万</b>（净现金率 {netRate}%）。
              </p>
            </div>
            <div className="rounded-2xl border border-[#d9c7a5]/30 bg-[#121611] p-7">
              <div className="text-xs font-semibold tracking-[.16em] text-[#d9c7a5]">02 · 资金真相</div>
              <h3 className="mt-3 text-xl font-bold text-white">钱到底去哪了？</h3>
              <p className="mt-4 text-sm leading-7 text-white/70">
                内部互转 <b className="text-white">15.0 万</b> 与股东拆借 <b className="text-white">30.0 万</b> 已彻底隔离，不污染经营利润，避免老板把周转款误看成业绩。
              </p>
            </div>
            <div className="rounded-2xl border border-[#e05a47]/40 bg-[#180f0e] p-7">
              <div className="text-xs font-semibold tracking-[.16em] text-[#ff8a75]">03 · 合规警报</div>
              <h3 className="mt-3 text-xl font-bold text-white">下一步盯什么？</h3>
              <p className="mt-4 text-sm leading-7 text-white/75">
                私户无票支出 <b className="text-[#ff8a75]">{noInvOut.toFixed(1)} 万</b>、私户收款 <b className="text-[#ff8a75]">24.5 万</b>，建议立即补齐合同发票并收口公私混收风险。
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:p-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                    catFilter === c
                      ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]"
                      : "border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-white/45">
                    <th className="py-3 pr-3 font-medium">日期</th>
                    <th className="py-3 pr-3 font-medium">账户</th>
                    <th className="py-3 pr-3 font-medium">对方 / 摘要</th>
                    <th className="py-3 pr-3 font-medium">自动分类</th>
                    <th className="py-3 pr-3 text-right font-medium">金额(万)</th>
                    <th className="py-3 font-medium">票据 / 口径</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((f) => (
                    <tr key={f.id} className="border-b border-white/[0.06] transition hover:bg-white/[0.03] last:border-b-0">
                      <td className="py-3.5 pr-3 tabular-nums text-xs text-white/55">{f.date}</td>
                      <td className="py-3.5 pr-3 text-xs text-white/75">{f.account}</td>
                      <td className="py-3.5 pr-3">
                        <div className="font-medium text-white">{f.party}</div>
                        <div className="text-xs text-white/45">{f.summary}</div>
                      </td>
                      <td className="py-3.5 pr-3 text-xs font-semibold text-[#d9c7a5]">{f.category}</td>
                      <td className={`py-3.5 pr-3 text-right font-bold tabular-nums ${f.dir === "in" ? "text-[#6ee0ab]" : "text-[#ff8a75]"}`}>
                        {f.dir === "in" ? "+" : "−"}
                        {f.amount.toFixed(1)}
                      </td>
                      <td className="py-3.5 text-xs">
                        {f.exclude ? (
                          <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 text-white/60">不计利润</span>
                        ) : f.hasInvoice ? (
                          <span className="text-[#6ee0ab]">有票/合规</span>
                        ) : (
                          <span className="rounded border border-[#e05a47]/40 bg-[#e05a47]/15 px-2 py-0.5 font-semibold text-[#ff8a75]">
                            缺票预警
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 鎏金黑卡级 CTA */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-8 shadow-[0_24px_70px_rgba(0,0,0,.5)] md:flex md:items-center md:justify-between md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#4fb888]/15 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-[.2em] text-[#d9c7a5]">数据不出企业 · 支持三种部署</p>
            <p className="mt-2.5 text-2xl font-bold text-white">云端独立域 / 企业本地服务器 / 会计电脑单机版</p>
            <p className="mt-2 text-sm text-white/60">配套 3-2-1 防勒索快照备份、去重导入预检与角色权限隔离。</p>
          </div>
          <Link
            href="/contact"
            className="relative mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] shadow-[0_0_32px_rgba(217,199,165,.28)] transition hover:brightness-110 active:scale-[0.98] md:mt-0"
          >
            定制企业经营账 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
