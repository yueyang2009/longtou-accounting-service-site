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
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section
        data-header-theme="dark" data-keep-dark="true"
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
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link
            href="/digital-dashboard"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 transition hover:text-[#f2e2c2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>

          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4fb888]/40 bg-[#4fb888]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#7be0b1]">
                <Sparkles className="h-3 w-3" />
                10 · 经营账引擎 · 脱敏演示
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                公私流水 →
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#6ee0ab] bg-clip-text text-transparent">
                  一页纸快报
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                抛弃繁琐凭证，导入公户 + 私户流水，自动剔除内部互转与股东拆借，3 秒出「盈利 / 去向 / 风险」指挥屏。
              </p>

              {/* 手机端两等分大按钮 */}
              <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap md:mt-7">
                <button
                  type="button"
                  onClick={() => setView("report")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2.5 text-xs font-semibold transition active:scale-[0.98] sm:px-5 sm:py-2 ${
                    view === "report"
                      ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f] shadow-[0_0_20px_rgba(217,199,165,.3)]"
                      : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5 shrink-0" /> 老板汇报视图
                </button>
                <button
                  type="button"
                  onClick={() => setView("work")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2.5 text-xs font-semibold transition active:scale-[0.98] sm:px-5 sm:py-2 ${
                    view === "work"
                      ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f] shadow-[0_0_20px_rgba(217,199,165,.3)]"
                      : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" /> 会计核对台
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl border border-[#4fb888]/35 bg-white/[0.04] p-5 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,.55),inset_0_1px_0_rgba(255,255,255,.1)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[.14em] text-[#7be0b1]">本期实收实付经营净额</span>
                <Layers className="h-4 w-4 text-[#6ee0ab]" />
              </div>
              <div className="mt-3 flex items-baseline gap-2 md:mt-4">
                <span className="text-4xl font-bold tracking-tight tabular-nums text-[#6ee0ab] sm:text-5xl md:text-6xl">
                  +{opProfit.toFixed(1)}
                </span>
                <span className="text-sm font-medium text-white/55">万元</span>
              </div>
              <p className="mt-2 text-xs text-white/55">
                净现金率 <b className="text-[#f3e3c3]">{netRate}%</b> · 已自动隔离 {excludedCnt} 笔（{excludedAmt.toFixed(1)} 万）
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 md:mt-6 md:pt-5">
                <div>
                  <div className="text-[11px] text-white/45">真实经营收款</div>
                  <div className="mt-1 text-lg font-bold tabular-nums text-white sm:text-xl">{opIn.toFixed(1)} 万</div>
                </div>
                <div>
                  <div className="text-[11px] text-white/45">无票支出预警</div>
                  <div className="mt-1 text-lg font-bold tabular-nums text-[#ff8a75] sm:text-xl">{noInvOut.toFixed(1)} 万</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="rounded-2xl border border-white/10 bg-[#0d1612] p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white sm:text-lg">公私流水智能清洗分流</h2>
              <p className="mt-1 text-xs text-white/45">把 {totalRaw.toFixed(1)} 万原始流水自动拆成「收 / 支 / 隔离」，绝不虚增利润</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4fb888]/30 bg-[#4fb888]/10 px-2.5 py-1 text-[10px] font-semibold text-[#7be0b1] sm:px-3 sm:text-[11px]">
              <ShieldCheck className="h-3.5 w-3.5" /> 防重导入预检
            </span>
          </div>
          <div className="mt-5 flex h-6 gap-1 overflow-hidden rounded-lg bg-white/[0.05] p-1 sm:mt-6 sm:h-7">
            <div className="rounded bg-gradient-to-r from-[#2f7d5b] to-[#6ee0ab]" style={{ width: `${(opIn / totalRaw) * 100}%` }} />
            <div className="rounded bg-gradient-to-r from-[#b89763] to-[#f0dfbd]" style={{ width: `${(opOut / totalRaw) * 100}%` }} />
            <div className="rounded bg-white/25" style={{ width: `${(excludedAmt / totalRaw) * 100}%` }} />
          </div>
          <div className="mt-4 grid gap-2.5 text-xs sm:grid-cols-3 sm:gap-3">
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
          <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-6">
            <div className="rounded-2xl border border-[#4fb888]/30 bg-[#0d1914] p-5 sm:p-7">
              <div className="text-[11px] font-semibold tracking-[.16em] text-[#6ee0ab] sm:text-xs">01 · 盈利结论</div>
              <h3 className="mt-2.5 text-lg font-bold text-white sm:mt-3 sm:text-xl">本月赚钱了吗？</h3>
              <p className="mt-3 text-sm leading-6 text-white/70 sm:mt-4 sm:leading-7">
                经营收款 <b className="text-white">{opIn.toFixed(1)} 万</b>，经营支出 <b className="text-white">{opOut.toFixed(1)} 万</b>，实收实付净结余 <b className="text-[#6ee0ab]">{opProfit.toFixed(1)} 万</b>（净现金率 {netRate}%）。
              </p>
            </div>
            <div className="rounded-2xl border border-[#d9c7a5]/30 bg-[#121611] p-5 sm:p-7">
              <div className="text-[11px] font-semibold tracking-[.16em] text-[#d9c7a5] sm:text-xs">02 · 资金真相</div>
              <h3 className="mt-2.5 text-lg font-bold text-white sm:mt-3 sm:text-xl">钱到底去哪了？</h3>
              <p className="mt-3 text-sm leading-6 text-white/70 sm:mt-4 sm:leading-7">
                内部互转 <b className="text-white">15.0 万</b> 与股东拆借 <b className="text-white">30.0 万</b> 已彻底隔离，不污染经营利润，避免老板把周转款误看成业绩。
              </p>
            </div>
            <div className="rounded-2xl border border-[#e05a47]/40 bg-[#180f0e] p-5 sm:p-7">
              <div className="text-[11px] font-semibold tracking-[.16em] text-[#ff8a75] sm:text-xs">03 · 合规警报</div>
              <h3 className="mt-2.5 text-lg font-bold text-white sm:mt-3 sm:text-xl">下一步盯什么？</h3>
              <p className="mt-3 text-sm leading-6 text-white/75 sm:mt-4 sm:leading-7">
                私户无票支出 <b className="text-[#ff8a75]">{noInvOut.toFixed(1)} 万</b>、私户收款 <b className="text-[#ff8a75]">24.5 万</b>，建议立即补齐合同发票并收口公私混收风险。
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d1612] p-5 md:mt-8 md:p-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`rounded-md border px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                    catFilter === c
                      ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]"
                      : "border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* 手机端专属金融账单流卡片（零横向滚动） */}
            <div className="mt-5 space-y-2.5 md:hidden">
              {visibleRows.map((f) => (
                <div key={f.id} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-white">{f.party}</div>
                      <div className="mt-0.5 text-[11px] text-white/45">{f.summary}</div>
                    </div>
                    <div className={`shrink-0 text-base font-bold tabular-nums ${f.dir === "in" ? "text-[#6ee0ab]" : "text-[#ff8a75]"}`}>
                      {f.dir === "in" ? "+" : "−"}
                      {f.amount.toFixed(1)} 万
                    </div>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2 text-[11px]">
                    <div className="text-white/50">
                      {f.date} · {f.account}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[#d9c7a5]">{f.category}</span>
                      {f.exclude ? (
                        <span className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-white/60">不计利润</span>
                      ) : f.hasInvoice ? (
                        <span className="text-[#6ee0ab]">有票</span>
                      ) : (
                        <span className="rounded border border-[#e05a47]/40 bg-[#e05a47]/15 px-1.5 py-0.5 font-semibold text-[#ff8a75]">
                          缺票
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 桌面端核对表格 */}
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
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

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 shadow-[0_24px_70px_rgba(0,0,0,.5)] md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#4fb888]/15 blur-3xl" />
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5] sm:text-xs">数据不出企业 · 支持三种部署</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">云端独立域 / 企业本地服务器 / 会计电脑单机版</p>
            <p className="mt-2 text-xs text-white/60 sm:text-sm">配套 3-2-1 防勒索快照备份、去重导入预检与角色权限隔离。</p>
          </div>
          <Link
            href="/contact"
            className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] shadow-[0_0_32px_rgba(217,199,165,.28)] transition hover:brightness-110 active:scale-[0.98] md:mt-0 md:w-auto"
          >
            定制企业经营账 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
