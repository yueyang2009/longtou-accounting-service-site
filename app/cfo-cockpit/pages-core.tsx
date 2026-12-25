"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, Clock, FileCheck2, ShieldAlert, Wallet } from "lucide-react";
import { type CfoSnapshot, calcFinancialSummary } from "./data";
import { BarTrendChart, NavyWaterfallChart } from "./charts";

export type PageCtx = {
  snap: CfoSnapshot;
  setSnap: (fn: (prev: CfoSnapshot) => CfoSnapshot) => void;
  go: (id: string) => void;
  openModal: (title: string, subtitle: string, items: { k: string; v: string; cls?: string }[], tip?: string, goPage?: string) => void;
  selectedCustomerId: string;
  setSelectedCustomerId: (id: string) => void;
};

export function KpiCard({
  label,
  value,
  unit = "亿元",
  sub,
  tone = "blue",
  onClick,
}: {
  label: string;
  value: string;
  unit?: string;
  sub: string;
  tone?: "blue" | "orange" | "green" | "navy";
  onClick?: () => void;
}) {
  const accent =
    tone === "orange"
      ? "text-[#D95D00]"
      : tone === "green"
        ? "text-[#059669]"
        : tone === "navy"
          ? "text-[#071D52]"
          : "text-[#1559D0]";
  const iconBg =
    tone === "orange"
      ? "bg-[#FFF1E6] text-[#FF8124]"
      : tone === "green"
        ? "bg-[#ECFDF5] text-[#10B981]"
        : "bg-[#EBF2FF] text-[#1559D0]";

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-start gap-3.5 rounded-xl border border-[#DCE6F4] bg-white p-4 text-left shadow-[0_2px_10px_rgba(7,29,82,0.04)] transition hover:-translate-y-0.5 hover:border-[#6D9FE8]"
    >
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${iconBg}`}>
        {tone === "orange" ? <AlertTriangle className="h-5 w-5" /> : tone === "green" ? <CheckCircle2 className="h-5 w-5" /> : <Wallet className="h-5 w-5" />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold text-[#475569]">{label}</div>
        <div className="mt-1 flex items-baseline gap-1">
          <span className={`text-2xl font-extrabold tracking-tight tabular-nums ${accent}`}>{value}</span>
          {unit && <span className="text-xs font-medium text-[#64748B]">{unit}</span>}
        </div>
        <div className="mt-1 truncate text-[11px] text-[#64748B]">{sub}</div>
      </div>
    </button>
  );
}

export function Page01({ snap, go, openModal }: PageCtx) {
  const f = calcFinancialSummary(snap.financials);
  const openRisks = snap.risks.filter((r) => r.stage !== "已关闭");
  const minPrudent = Math.min(...snap.week13.map((w) => w.prudent));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="集团可用资金" value={f.availCash.toFixed(2)} sub="存在支付缺口法人：1 家 · 按法人查看" tone="blue" onClick={() => go("p12")} />
        <KpiCard label="未来13周审慎现金低点" value={minPrudent.toFixed(2)} sub="安全线 6.00，余量 0.20 亿" tone="blue" onClick={() => go("p12")} />
        <KpiCard label="全年营业利润预测" value="16.20" sub="累计实际 12.94 + 剩余预测 3.26" tone="orange" onClick={() => go("p03")} />
        <KpiCard label="待CFO决策" value={String(openRisks.length)} unit="项" sub="高风险 3 项 · 含独立复核闭环" tone="navy" onClick={() => go("p18")} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">优先决策清单（按影响金额与截止时间）</h3>
            <span className="text-[11px] text-[#64748B]">共 {Math.min(3, openRisks.length)} 项急办</span>
          </div>
          <div className="space-y-3">
            {openRisks.slice(0, 3).map((r, i) => (
              <div
                key={r.id}
                className={`flex flex-col gap-3 rounded-lg border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                  i === 0 ? "border-[#FF8124]/60 bg-[#FFF9F4]" : "border-[#E2E8F0] bg-[#F8FBFF]"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#071D52]">{r.title}</span>
                    <span className="rounded bg-[#FFE8D6] px-1.5 py-0.5 text-[11px] font-bold text-[#C2410C] tabular-nums">{r.amount}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">{r.reason}</p>
                </div>
                <div className="flex shrink-0 items-center justify-between gap-2 sm:flex-col sm:items-end">
                  <span className="rounded-full border border-[#FDBA74] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#C2410C]">{r.stage}</span>
                  <button
                    type="button"
                    onClick={() => go(r.sourcePage)}
                    className="inline-flex items-center gap-1 rounded-md bg-[#1559D0] px-3 py-1 text-xs font-semibold text-white hover:bg-[#0D47A1]"
                  >
                    穿透处理 <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
            <h3 className="mb-3 border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">经营异常（关键指标提醒）</h3>
            <div className="space-y-2 text-xs">
              {[
                { k: "收入预算差", v: `${(snap.financials.revenue - snap.financials.revBudget).toFixed(2)} 亿元`, to: "p03" },
                { k: "营业利润预算差", v: `${(f.opProfit - 13.6).toFixed(2)} 亿元`, to: "p04" },
                { k: "逾期应收总额", v: `${snap.credits.reduce((s, c) => s + c.arOverdue, 0).toFixed(2)} 亿元（+其他）`, to: "p11" },
              ].map((x) => (
                <button
                  key={x.k}
                  type="button"
                  onClick={() => go(x.to)}
                  className="flex w-full items-center justify-between rounded-lg bg-[#F8FAFC] px-3 py-2.5 hover:bg-[#EBF2FF]"
                >
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#334155]">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#FF8124]" /> {x.k}
                  </span>
                  <span className="font-bold tabular-nums text-[#D95D00]">{x.v} ›</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
            <h3 className="mb-2.5 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">未来 7 天内部工作日历</h3>
            <div className="divide-y divide-[#EEF2F6] text-xs">
              {[
                { d: "11-09 (周一)", w: "资金安排", c: "国际贸易法人缺口 0.35 亿", st: "进行中" },
                { d: "11-10 (周二)", w: "授信评审", c: "华远集团新增占用 1.50 亿", st: "待评审" },
                { d: "11-11 (周三)", w: "关联复核", c: "关联调整影响金额复核", st: "进行中" },
              ].map((row) => (
                <div key={row.d} className="flex items-center justify-between gap-2 py-2">
                  <div>
                    <div className="font-semibold text-[#071D52]">{row.d} · {row.w}</div>
                    <div className="text-[11px] text-[#64748B]">{row.c}</div>
                  </div>
                  <span className="shrink-0 rounded bg-[#EBF2FF] px-2 py-0.5 text-[10px] font-semibold text-[#1559D0]">{row.st}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <h3 className="mb-3 border-l-4 border-[#10B981] pl-2.5 text-sm font-bold text-[#071D52]">上次决策的落实与效果</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2.5 font-semibold">决策事项</th>
                <th className="px-3 py-2.5 font-semibold">责任人</th>
                <th className="px-3 py-2.5 font-semibold">执行状态</th>
                <th className="px-3 py-2.5 font-semibold">效果指标</th>
                <th className="px-3 py-2.5 font-semibold">复核结论</th>
                <th className="px-3 py-2.5 text-right font-semibold">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {snap.lastDecisions.map((d) => (
                <tr key={d.matter} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5 font-bold text-[#071D52]">{d.matter}</td>
                  <td className="px-3 py-2.5 text-[#475569]">{d.owner}</td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 font-semibold text-[#047857]">
                      {d.state === "措施已完成" ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {d.state}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-[#334155] tabular-nums">{d.metric}</td>
                  <td className={`px-3 py-2.5 font-semibold ${d.result === "效果待复核" ? "text-[#D95D00]" : "text-[#059669]"}`}>{d.result}</td>
                  <td className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        openModal(
                          d.matter,
                          "历史决策效果追踪与证据链",
                          [
                            { k: "责任部门/人", v: d.owner },
                            { k: "执行状态", v: d.state },
                            { k: "达成情况", v: d.metric },
                            { k: "独立复核结论", v: d.result, cls: d.result === "效果待复核" ? "orange" : "green" },
                          ],
                          "所有已关闭或待复核事项均保留原承诺指标与证据来源，支持 CFO 二次抽查。"
                        )
                      }
                      className="rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#1559D0] hover:bg-[#1559D0] hover:text-white"
                    >
                      查看证据
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Page02({ snap, go, openModal }: PageCtx) {
  const f = calcFinancialSummary(snap.financials);
  const fin = snap.financials;
  const cashFlowBridge = [
    { label: "期初现金", value: fin.cashBegin, kind: "start" as const },
    { label: "经营净额", value: fin.cashOp, kind: "pos" as const },
    { label: "投资流出", value: fin.cashInv, kind: "neg" as const },
    { label: "融资流出", value: fin.cashFin, kind: "neg" as const },
    { label: "期末现金", value: f.endCash, kind: "end" as const },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="营业收入" value={fin.revenue.toFixed(2)} sub={`同期预算 ${fin.revBudget.toFixed(2)} ｜ 差 ${(fin.revenue - fin.revBudget).toFixed(2)} 亿`} tone="blue" onClick={() => openModal("营业收入", "合并快报口径（2026年1–10月）", [{ k: "实际收入", v: `${fin.revenue.toFixed(2)} 亿元` }, { k: "预算收入", v: `${fin.revBudget.toFixed(2)} 亿元` }, { k: "毛利率", v: `${f.grossRate ?? "—"}%` }], "与第17页合并收入 92.40 亿完全一致。", "p17")} />
        <KpiCard label="净利润" value={f.netProfit.toFixed(2)} sub="不含内部抵消重复计算" tone="navy" onClick={() => openModal("净利润形成", "营业利润 + 营业外 − 所得税", [{ k: "毛利", v: `${f.gross.toFixed(2)} 亿` }, { k: "营业利润", v: `${f.opProfit.toFixed(2)} 亿` }, { k: "营业外净影响", v: `${fin.nonOp.toFixed(2)} 亿` }, { k: "所得税费用", v: `-${fin.tax.toFixed(2)} 亿` }, { k: "净利润", v: `${f.netProfit.toFixed(2)} 亿`, cls: "green" }])} />
        <KpiCard label="经营活动现金净额" value={fin.cashOp.toFixed(2)} sub={`与净利润差 +${(fin.cashOp - f.netProfit).toFixed(2)} 亿`} tone="green" onClick={() => go("p12")} />
        <KpiCard label="资产总额" value={f.assets.toFixed(2)} sub={`负债 ${f.liab.toFixed(2)} ｜ 权益 ${fin.equity.toFixed(2)} ｜ ${f.bsBalanced ? "试算平衡" : "存在差异"}`} tone={f.bsBalanced ? "blue" : "orange"} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
          <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">利润形成（亿元）</h3>
          <div className="divide-y divide-[#EEF2F6] text-xs">
            {[
              { k: "营业收入", v: fin.revenue.toFixed(2), b: true },
              { k: "营业成本", v: (-fin.cost).toFixed(2) },
              { k: "毛利", v: f.gross.toFixed(2), hi: true },
              { k: "期间费用", v: (-fin.opex).toFixed(2) },
              { k: "其他经营净影响", v: fin.otherOp.toFixed(2) },
              { k: "营业利润", v: f.opProfit.toFixed(2), hi: true },
              { k: "营业外净影响", v: fin.nonOp.toFixed(2) },
              { k: "所得税费用", v: (-fin.tax).toFixed(2) },
              { k: "净利润", v: f.netProfit.toFixed(2), b: true, g: true },
            ].map((r) => (
              <div key={r.k} className={`flex justify-between px-2 py-2 ${r.hi ? "bg-[#EFF6FF] font-bold text-[#1559D0]" : r.b ? "font-bold text-[#071D52]" : "text-[#334155]"}`}>
                <span>{r.k}</span>
                <span className={`tabular-nums ${r.g ? "text-[#059669]" : ""}`}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
          <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">资产负债结构（{f.assets.toFixed(2)} 亿）</h3>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <div className="mb-2 text-center text-xs font-bold text-[#071D52]">资产端</div>
              <div className="flex h-48 flex-col overflow-hidden rounded-lg border border-[#DCE6F4]">
                <div className="flex items-center justify-center bg-[#6D9FE8] text-xs font-bold text-white" style={{ flex: fin.nonCurAssets }}>
                  非流动 {fin.nonCurAssets.toFixed(1)}
                </div>
                <div className="flex items-center justify-center bg-[#1559D0] text-xs font-bold text-white" style={{ flex: fin.curAssets }}>
                  流动 {fin.curAssets.toFixed(1)}
                </div>
              </div>
            </div>
            <div>
              <div className="mb-2 text-center text-xs font-bold text-[#071D52]">负债与权益</div>
              <div className="flex h-48 flex-col overflow-hidden rounded-lg border border-[#DCE6F4]">
                <div className="flex items-center justify-center bg-[#6366F1] text-xs font-bold text-white" style={{ flex: fin.equity }}>
                  权益 {fin.equity.toFixed(1)}
                </div>
                <div className="flex items-center justify-center bg-[#93C5FD] text-xs font-bold text-[#071D52]" style={{ flex: fin.nonCurLiab }}>
                  非流负 {fin.nonCurLiab.toFixed(1)}
                </div>
                <div className="flex items-center justify-center bg-[#0B2C6B] text-xs font-bold text-white" style={{ flex: fin.curLiab }}>
                  流负 {fin.curLiab.toFixed(1)}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-[#ECFDF5] px-3 py-2 text-center text-xs font-semibold text-[#047857]">
            {f.bsBalanced ? `✓ 勾稽平衡：资产 ${f.assets.toFixed(2)} = 负债 ${f.liab.toFixed(2)} + 权益 ${fin.equity.toFixed(2)}` : "⚠ 存在资产负债表差异"}
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
          <h3 className="mb-2 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">现金变化（亿元）</h3>
          <NavyWaterfallChart steps={cashFlowBridge} height={220} />
          <div className="mt-2 flex flex-wrap justify-between gap-2 rounded-lg bg-[#F4F8FD] px-3 py-2 text-xs text-[#334155]">
            <span>期末 <b>{f.endCash.toFixed(2)}</b></span>
            <span>受限 <b className="text-[#D95D00]">{fin.restricted.toFixed(2)}</b></span>
            <span>可用 <b className="text-[#1559D0]">{f.availCash.toFixed(2)}</b></span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">利润到经营现金的核对桥（亿元）</h3>
          <button type="button" onClick={() => go("p10")} className="text-xs font-semibold text-[#1559D0] hover:underline">
            进入营运资金分析 →
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {fin.cashBridge.map((step) => (
            <div
              key={step.label}
              className={`rounded-lg border p-2.5 text-center ${
                step.kind === "end"
                  ? "border-[#1559D0] bg-[#1559D0] text-white"
                  : step.kind === "start"
                    ? "border-[#071D52] bg-[#EFF6FF] text-[#071D52]"
                    : step.kind === "neg"
                      ? "border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C]"
                      : "border-[#BFDBFE] bg-[#F8FBFF] text-[#1559D0]"
              }`}
            >
              <div className="text-[11px] opacity-85">{step.label}</div>
              <div className="mt-1 text-base font-extrabold tabular-nums">
                {step.kind === "start" || step.kind === "end" ? step.value.toFixed(2) : `${step.value > 0 ? "+" : ""}${step.value.toFixed(2)}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Page03({ snap, setSnap }: PageCtx) {
  const [revAdj, setRevAdj] = useState(snap.forecast.remainRevAdj);
  const [costAdj, setCostAdj] = useState(snap.forecast.remainCostAdj);
  const [appliedMsg, setAppliedMsg] = useState("");
  const fcRev = +(116.0 + revAdj).toFixed(2);
  const fcProfit = +(16.2 + revAdj * 0.28 - costAdj).toFixed(2);
  const labels = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月(预)", "12月(预)"];
  const fcMonths = [+(11.6 + revAdj / 2).toFixed(2), +(12.0 + revAdj / 2).toFixed(2)];

  const applyForecast = () => {
    setSnap((prev) => ({
      ...prev,
      forecast: { ...prev.forecast, remainRevAdj: revAdj, remainCostAdj: costAdj },
    }));
    setAppliedMsg("已应用试算假设到当前会话预测版本（未改写历史实际）");
    setTimeout(() => setAppliedMsg(""), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="同期收入预算达成率" value="96.25" unit="%" sub="92.40 / 96.00 亿元 · 差 -3.60" tone="blue" />
        <KpiCard label="累计营业利润预算差" value="-0.66" sub="12.94 / 13.60 亿元" tone="orange" />
        <KpiCard label="全年营业收入预测" value={fcRev.toFixed(2)} sub={`年度目标 120.00 ｜ 距目标 ${(120 - fcRev).toFixed(2)} 亿`} tone="navy" />
        <KpiCard label="全年营业利润预测" value={fcProfit.toFixed(2)} sub="实时随右侧试算假设联动" tone="green" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">营业收入：实际（1–10月）与滚动预测（11–12月）</h3>
          <BarTrendChart actual={snap.forecast.monthlyActualRev} forecast={fcMonths} labels={labels} height={240} />
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">驱动假设试算（不改历史实际）</h3>
          <div className="space-y-4 text-xs">
            <div>
              <div className="mb-1 flex justify-between"><span className="text-[#475569]">11–12月收入调整（亿元）</span><b className="text-[#1559D0] tabular-nums">{revAdj >= 0 ? "+" : ""}{revAdj.toFixed(1)}</b></div>
              <input type="range" min={-6} max={6} step={0.5} value={revAdj} onChange={(e) => setRevAdj(Number(e.target.value))} className="w-full accent-[#1559D0]" />
            </div>
            <div>
              <div className="mb-1 flex justify-between"><span className="text-[#475569]">11–12月增量成本/费用（亿元）</span><b className="text-[#D95D00] tabular-nums">{costAdj >= 0 ? "+" : ""}{costAdj.toFixed(1)}</b></div>
              <input type="range" min={-2} max={3} step={0.2} value={costAdj} onChange={(e) => setCostAdj(Number(e.target.value))} className="w-full accent-[#FF8124]" />
            </div>
            <div className="flex gap-2 pt-1">
              <button type="button" onClick={applyForecast} className="flex-1 rounded-lg bg-[#1559D0] py-2 text-xs font-semibold text-white hover:bg-[#0D47A1]">应用至预测版本</button>
              <button type="button" onClick={() => { setRevAdj(0); setCostAdj(0); }} className="rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#475569]">还原</button>
            </div>
            {appliedMsg && <div className="rounded-lg bg-[#ECFDF5] px-3 py-2 text-[11px] font-semibold text-[#047857]">✓ {appliedMsg}</div>}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">三情景结果与行动（亿元）</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2.5">情景方案</th>
                <th className="px-3 py-2.5 text-right">全年收入</th>
                <th className="px-3 py-2.5 text-right">营业利润</th>
                <th className="px-3 py-2.5 text-right">年末可用现金</th>
                <th className="px-3 py-2.5">关键假设</th>
                <th className="px-3 py-2.5">主要经营动作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {snap.forecast.scenarios.map((s) => (
                <tr key={s.name} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5 font-bold text-[#071D52]">{s.name}</td>
                  <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{s.rev.toFixed(2)}</td>
                  <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{s.opProfit.toFixed(2)}</td>
                  <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-[#1559D0]">{s.endCash.toFixed(2)}</td>
                  <td className="px-3 py-2.5 text-[#475569]">{s.key}</td>
                  <td className="px-3 py-2.5 text-[#334155]">{s.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Page04({ snap, openModal }: PageCtx) {
  const f = calcFinancialSummary(snap.financials);
  const fin = snap.financials;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="营业利润" value={f.opProfit.toFixed(2)} sub="预算 13.60 ｜ 差 -0.66 亿" tone="navy" />
        <KpiCard label="净利润" value={f.netProfit.toFixed(2)} sub="净利率 10.39%" tone="blue" />
        <KpiCard label="综合毛利率" value={(f.grossRate ?? 0).toFixed(2)} unit="%" sub={`毛利 ${f.gross.toFixed(2)} 亿元`} tone="green" />
        <KpiCard label="期间费用" value={fin.opex.toFixed(2)} sub={`预算 ${fin.opexBudget.toFixed(2)} ｜ 超支 +${(fin.opex - fin.opexBudget).toFixed(2)}`} tone="orange" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-2 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">营业利润预算差异瀑布图（点击柱体看解释）</h3>
          <NavyWaterfallChart
            steps={fin.profitBridge}
            height={250}
            onBarClick={(b) =>
              openModal(
                `利润驱动 · ${b.label}`,
                "营业利润预算差异拆解",
                [
                  { k: "影响金额", v: `${b.value > 0 ? "+" : ""}${b.value.toFixed(2)} 亿元`, cls: b.kind === "neg" ? "orange" : "green" },
                  { k: "总预算差", v: "-0.66 亿元（13.60 → 12.94）" },
                ],
                "各驱动因素按固定顺序归因，交互影响统一归入「其他」，确保瀑布合计与总差额严格闭合。"
              )
            }
          />
        </div>
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">费用责任与预算对比（亿元）</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-2 py-2 text-left">费用项目</th>
                <th className="px-2 py-2 text-right">实际</th>
                <th className="px-2 py-2 text-right">预算</th>
                <th className="px-2 py-2 text-right">差额</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {fin.opexBreakdown.map((x) => {
                const diff = x.actual - x.budget;
                return (
                  <tr key={x.name}>
                    <td className="px-2 py-2.5 font-medium text-[#071D52]">{x.name}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{x.actual.toFixed(2)}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums text-[#64748B]">{x.budget.toFixed(2)}</td>
                    <td className={`px-2 py-2.5 text-right font-bold tabular-nums ${diff > 0 ? "text-[#D95D00]" : "text-[#059669]"}`}>+{diff.toFixed(2)}</td>
                  </tr>
                );
              })}
              <tr className="bg-[#EFF6FF] font-bold text-[#071D52]">
                <td className="px-2 py-2.5">合计</td>
                <td className="px-2 py-2.5 text-right tabular-nums">{fin.opex.toFixed(2)}</td>
                <td className="px-2 py-2.5 text-right tabular-nums">{fin.opexBudget.toFixed(2)}</td>
                <td className="px-2 py-2.5 text-right tabular-nums text-[#D95D00]">+{(fin.opex - fin.opexBudget).toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Page05({ snap, openModal }: PageCtx) {
  const [stageFilter, setStageFilter] = useState("全部");
  const stages = ["签约", "备货/生产", "发运", "签收", "验收"];
  const finStages = ["履约复核", "收入确认", "结算开票", "应收/资产", "回款"];
  const rows = stageFilter === "全部" ? snap.contracts : snap.contracts.filter((c) => c.stage === stageFilter);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="累计新签订单" value="108.00" sub="年度累计含税签约" tone="blue" />
        <KpiCard label="期末待履约订单" value="37.50" sub="不含已验收结转部分" tone="navy" />
        <KpiCard label="累计已确认收入" value="92.40" sub="与合并收入严格勾稽" tone="green" />
        <KpiCard label="待核实收入事项金额" value="0.87" sub="4 项重点复核合同" tone="orange" />
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">合同履约与财务确认双泳道</h3>
          {stageFilter !== "全部" && (
            <button type="button" onClick={() => setStageFilter("全部")} className="text-xs font-semibold text-[#1559D0]">清除阶段筛选</button>
          )}
        </div>
        <div className="space-y-3 overflow-x-auto pb-1">
          <div className="flex min-w-[600px] items-center gap-2">
            <span className="w-16 shrink-0 text-xs font-bold text-[#1559D0]">业务流</span>
            {stages.map((st, idx) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(stageFilter === st ? "全部" : st)}
                className={`flex flex-1 items-center justify-center gap-1 rounded-lg border px-2 py-2.5 text-xs font-semibold transition ${
                  stageFilter === st
                    ? "border-[#FF8124] bg-[#FFF1E6] text-[#C2410C]"
                    : idx === 4
                      ? "border-[#FDBA74] bg-[#FFF9F4] text-[#C2410C]"
                      : "border-[#BFDBFE] bg-[#F4F8FD] text-[#071D52]"
                }`}
              >
                <FileCheck2 className="h-3.5 w-3.5" /> {st}
              </button>
            ))}
          </div>
          <div className="flex min-w-[600px] items-center gap-2">
            <span className="w-16 shrink-0 text-xs font-bold text-[#059669]">财务流</span>
            {finStages.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(stageFilter === st ? "全部" : st)}
                className={`flex flex-1 items-center justify-center rounded-lg border px-2 py-2.5 text-xs font-semibold transition ${
                  stageFilter === st ? "border-[#1559D0] bg-[#1559D0] text-white" : "border-[#D1FAE5] bg-[#ECFDF5] text-[#047857]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-[#64748B]">口径铁律：开票不自动等于收入，未开票不自动等于合同资产；点击阶段可筛选下方重点合同。</p>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <h3 className="mb-3 border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">重点合同复核清单（{rows.length} 项）</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2.5">合同 / 客户</th>
                <th className="px-3 py-2.5">业务口径</th>
                <th className="px-3 py-2.5 text-right">涉及金额</th>
                <th className="px-3 py-2.5">缺失证据 / 复核要点</th>
                <th className="px-3 py-2.5">状态</th>
                <th className="px-3 py-2.5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {rows.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5"><div className="font-bold text-[#071D52]">{c.id}</div><div className="text-[11px] text-[#64748B]">{c.customer}</div></td>
                  <td className="px-3 py-2.5 text-[#475569]">{c.bu} · {c.type}</td>
                  <td className="px-3 py-2.5 text-right font-bold tabular-nums">{c.amount.toFixed(2)} 亿</td>
                  <td className="px-3 py-2.5 text-[#C2410C]">{c.issue}</td>
                  <td className="px-3 py-2.5"><span className="rounded-full bg-[#FFF1E6] px-2 py-0.5 font-semibold text-[#C2410C]">{c.status}</span></td>
                  <td className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => openModal(c.id, c.customer, [{ k: "当前阶段", v: c.stage }, { k: "涉及金额", v: `${c.amount.toFixed(2)} 亿元` }, { k: "责任人 / 截止", v: `${c.owner} / ${c.due}` }, { k: "待核问题", v: c.issue, cls: "orange" }])}
                      className="rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#1559D0]"
                    >
                      查看证据
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Page06({ snap, selectedCustomerId, setSelectedCustomerId, go }: PageCtx) {
  const c = snap.credits.find((x) => x.id === selectedCustomerId) || snap.credits[0];
  const curUsed = +(c.ar + c.contractAsset + c.orderReserve).toFixed(2);
  const afterUsed = +(curUsed + c.newApply).toFixed(2);
  const over = Math.max(0, +(afterUsed - c.limit).toFixed(2));
  const hasQuote = !!c.quoteId && c.quoteRev !== undefined;
  const contrib = hasQuote ? +(c.quoteRev! - (c.quoteCost || 0) - (c.quoteFulfill || 0) - (c.quoteFinance || 0)).toFixed(2) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE6F4] bg-white px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[#475569]">切换客户集团（与第11页实时联动）：</span>
          {snap.credits.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setSelectedCustomerId(x.id)}
              className={`rounded-full border px-3 py-1 font-semibold transition ${
                x.id === c.id ? "border-[#1559D0] bg-[#1559D0] text-white" : "border-[#CBD5E1] text-[#334155]"
              }`}
            >
              {x.name}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go("p11")} className="font-semibold text-[#1559D0] hover:underline">查看该客户应收与催收 →</button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="拟签合同收入" value={hasQuote ? c.quoteRev!.toFixed(2) : "—"} unit={hasQuote ? "亿元" : ""} sub={hasQuote ? `报价单 ${c.quoteId}` : "该客户当前无待审报价"} tone="blue" />
        <KpiCard label="预计贡献利润" value={hasQuote ? contrib.toFixed(2) : "—"} unit={hasQuote ? "亿元" : ""} sub={hasQuote ? `贡献率 ${((contrib / c.quoteRev!) * 100).toFixed(1)}%` : "关联报价后测算"} tone="green" />
        <KpiCard label="新增申请信用占用" value={c.newApply.toFixed(2)} sub="信用台账口径" tone="navy" />
        <KpiCard label="批准后超额度" value={over.toFixed(2)} sub={`核定总额度 ${c.limit.toFixed(2)} 亿元`} tone={over > 0 ? "orange" : "green"} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-2 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">合同经济性测算（贡献利润瀑布）</h3>
          {hasQuote ? (
            <NavyWaterfallChart
              height={230}
              steps={[
                { label: "收入", value: c.quoteRev!, kind: "start" },
                { label: "制造成本", value: -(c.quoteCost || 0), kind: "neg" },
                { label: "履约费用", value: -(c.quoteFulfill || 0), kind: "neg" },
                { label: "资金成本", value: -(c.quoteFinance || 0), kind: "neg" },
                { label: "贡献利润", value: contrib, kind: "end" },
              ]}
            />
          ) : (
            <div className="flex h-48 items-center justify-center rounded-lg bg-[#F8FBFF] text-xs text-[#64748B]">
              当前所选客户「{c.name}」暂无关联待审报价，不沿用旧客户收益测算。
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">{c.name} · 信用占用分层（非重叠）</h3>
          <div className="space-y-2 text-xs">
            {[
              { k: "核定信用额度", v: c.limit.toFixed(2), b: true },
              { k: "应收占用（含逾期 " + c.arOverdue.toFixed(2) + "）", v: c.ar.toFixed(2) },
              { k: "非重叠合同资产占用", v: c.contractAsset.toFixed(2) },
              { k: "未转应收订单预占", v: c.orderReserve.toFixed(2) },
              { k: "当前占用合计", v: curUsed.toFixed(2), b: true },
              { k: "批准后合计占用", v: afterUsed.toFixed(2), hi: true },
              { k: "超出核定额度", v: over.toFixed(2), warn: over > 0 },
              { k: "担保情况（单列不抵扣）", v: `${c.guarantee.toFixed(2)} 亿元` },
            ].map((r) => (
              <div key={r.k} className={`flex justify-between rounded px-2.5 py-1.5 ${r.warn ? "bg-[#FFF1E6] font-bold text-[#C2410C]" : r.hi ? "bg-[#EFF6FF] font-bold text-[#1559D0]" : r.b ? "font-bold text-[#071D52]" : "text-[#475569]"}`}>
                <span>{r.k}</span>
                <span className="tabular-nums">{r.v} 亿</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
