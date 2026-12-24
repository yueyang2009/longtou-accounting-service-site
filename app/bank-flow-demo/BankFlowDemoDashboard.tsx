"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, FileSpreadsheet } from "lucide-react";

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
  const excludedCnt = SAMPLE_FLOWS.filter((f) => f.exclude).length;

  const categories = ["全部", "营业收入", "采购成本", "人工薪酬", "税费", "内部互转", "股东往来"];
  const visibleRows = catFilter === "全部" ? SAMPLE_FLOWS : SAMPLE_FLOWS.filter((f) => f.category === catFilter);

  return (
    <main>
      <section
        data-header-theme="dark"
        className="border-b border-white/10 bg-[radial-gradient(circle_at_78%_20%,rgba(217,199,165,.18),transparent_30%),linear-gradient(135deg,#0b120f,#132219_58%,#0c1712)]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs tracking-[.14em] text-[#d9c7a5]/85 hover:text-[#d9c7a5]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <p className="mt-6 text-xs font-semibold tracking-[.2em] text-[#d9c7a5]">10 · 可交付模板 · 演示数据</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">公私流水 → 一页纸经营快报</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
            不用会计凭证和复式分录，导入公户 + 私户银行流水，自动剔除内部互转与股东往来，一键生成老板看得懂的资金、利润与欠票快报。
          </p>
        </div>
      </section>

      <section className="section-surface bg-[#f6f2e9] text-[#172019]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setView("report")}
                className={`inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-xs font-semibold transition ${
                  view === "report" ? "border-[#172019] bg-[#172019] text-[#d9c7a5]" : "border-[#27352c]/20 bg-white text-[#536158]"
                }`}
              >
                <Eye className="h-3.5 w-3.5" /> 汇报视图（老板一页纸）
              </button>
              <button
                type="button"
                onClick={() => setView("work")}
                className={`inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-xs font-semibold transition ${
                  view === "work" ? "border-[#172019] bg-[#172019] text-[#d9c7a5]" : "border-[#27352c]/20 bg-white text-[#536158]"
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> 工作视图（流水分类明细）
              </button>
            </div>
            <span className="rounded-full border border-[#d9c7a5] bg-white px-3 py-1 text-xs text-[#6f5d3a]">
              已自动剔除内部互转/股东往来 {excludedCnt} 笔
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "本期经营收款（万元）", v: opIn.toFixed(1), sub: "含公户 86.0 + 私户 24.5" },
              { k: "本期经营支出（万元）", v: opOut.toFixed(1), sub: "采购 + 薪酬 + 税费" },
              { k: "实收实付经营净额（万）", v: `${opProfit >= 0 ? "+" : ""}${opProfit.toFixed(1)}`, sub: "已剔除非经营性往来" },
              { k: "无票支出预警（万元）", v: noInvOut.toFixed(1), sub: "需重点跟进补票/证据链", warn: true },
            ].map((item) => (
              <div key={item.k} className="rounded-lg border border-[#27352c]/15 bg-white p-6">
                <p className="text-xs font-medium text-[#536158]">{item.k}</p>
                <p className={`mt-3 text-3xl font-bold tabular-nums ${item.warn ? "text-[#9a3426]" : "text-[#172019]"}`}>{item.v}</p>
                <p className="mt-2 text-xs text-[#6f7b73]">{item.sub}</p>
              </div>
            ))}
          </div>

          {view === "report" ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-lg border border-[#27352c]/15 bg-white p-6">
                <h3 className="text-base font-bold">1. 本月赚钱了吗？</h3>
                <p className="mt-3 text-sm leading-7 text-[#344239]">
                  经营收款 <b>{opIn.toFixed(1)} 万</b>，经营支出 <b>{opOut.toFixed(1)} 万</b>，净结余 <b>{opProfit.toFixed(1)} 万</b>（净现金率 {((opProfit / opIn) * 100).toFixed(1)}%）。
                </p>
              </div>
              <div className="rounded-lg border border-[#27352c]/15 bg-white p-6">
                <h3 className="text-base font-bold">2. 钱去哪了？</h3>
                <p className="mt-3 text-sm leading-7 text-[#344239]">
                  内部互转 <b>15.0 万</b> 与股东拆借 <b>30.0 万</b> 已单独隔离，不污染营业利润，避免老板把借款误看成收入。
                </p>
              </div>
              <div className="rounded-lg border border-[#27352c]/15 bg-white p-6">
                <h3 className="text-base font-bold">3. 下一步盯什么？</h3>
                <p className="mt-3 text-sm leading-7 text-[#9a3426]">
                  私户无票支出 <b>{noInvOut.toFixed(1)} 万</b>、私户收款 <b>24.5 万</b>，建议及时补齐合同/发票并规范公私收付路径。
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-[#27352c]/15 bg-white p-6 md:p-8">
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCatFilter(c)}
                    className={`rounded border px-2.5 py-1 text-xs font-medium ${
                      catFilter === c ? "border-[#172019] bg-[#172019] text-[#d9c7a5]" : "border-[#27352c]/20 text-[#536158]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#27352c]/15 text-xs text-[#6f7b73]">
                      <th className="py-2.5 pr-3">日期</th>
                      <th className="py-2.5 pr-3">账户</th>
                      <th className="py-2.5 pr-3">对方 / 摘要</th>
                      <th className="py-2.5 pr-3">自动分类</th>
                      <th className="py-2.5 pr-3 text-right">金额(万)</th>
                      <th className="py-2.5">票据 / 口径</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((f) => (
                      <tr key={f.id} className="border-b border-[#27352c]/8 last:border-b-0">
                        <td className="py-3 pr-3 tabular-nums text-xs text-[#536158]">{f.date}</td>
                        <td className="py-3 pr-3 text-xs">{f.account}</td>
                        <td className="py-3 pr-3">
                          <div className="font-medium text-[#172019]">{f.party}</div>
                          <div className="text-xs text-[#6f7b73]">{f.summary}</div>
                        </td>
                        <td className="py-3 pr-3 text-xs font-medium">{f.category}</td>
                        <td className={`py-3 pr-3 text-right font-semibold tabular-nums ${f.dir === "in" ? "text-[#355843]" : "text-[#9a3426]"}`}>
                          {f.dir === "in" ? "+" : "−"}{f.amount.toFixed(1)}
                        </td>
                        <td className="py-3 text-xs">
                          {f.exclude ? (
                            <span className="rounded bg-[#f1ede3] px-2 py-0.5 text-[#6f5d3a]">不计利润</span>
                          ) : f.hasInvoice ? (
                            <span className="text-[#355843]">有票/合规</span>
                          ) : (
                            <span className="font-semibold text-[#9a3426]">缺票预警</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-8 rounded-lg border border-[#d9c7a5]/70 bg-[#172019] p-6 text-white md:flex md:items-center md:justify-between md:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[.16em] text-[#d9c7a5]">数据不出企业 · 支持三种部署</p>
              <p className="mt-2 text-lg font-bold">云端独立域 / 企业本地服务器 / 会计电脑单机版</p>
              <p className="mt-1 text-xs text-white/65">配套 3-2-1 防勒索快照备份、去重导入预检与角色权限隔离。</p>
            </div>
            <Link href="/contact" className="mt-4 inline-flex items-center rounded-md bg-[#d9c7a5] px-5 py-2.5 text-sm font-semibold text-[#172019] transition hover:bg-[#e7d7b8] md:mt-0">
              定制企业经营账
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
