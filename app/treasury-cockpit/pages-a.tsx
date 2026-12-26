"use client";

import React, { useMemo, useState } from "react";
import { ComboBarLine, DonutChart, SimpleLineChart, WaterfallChart } from "./charts";
import {
  ACCOUNT_TYPES, AVAIL_END_12, BANK_ACCOUNTS, BANK_DIST, CASH_IN_12, CASH_OUT_12,
  CF_WEEKS_13, ENTITIES, exportSafeCsv, FORECAST_12M_BASE_IN, FORECAST_12M_BASE_OUT,
  FORECAST_12M_LABELS, MONTHS_12, RISK_ITEMS, WORKING_CAP_COMPANIES,
  type EntityFilter,
} from "./data";

function KpiCard({ title, value, unit, sub, highlight, badge }: { title: string; value: string; unit?: string; sub: string; highlight?: boolean; badge?: string }) {
  return (
    <div className={`rounded-xl border p-3.5 sm:p-4 transition ${highlight ? "border-[#1d63dc] bg-[#eff6ff]" : "border-[#e2e8f0] bg-white"}`}>
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#475569]">
        <span>{title}</span>
        {badge && <span className="rounded bg-[#dbeafe] px-1.5 py-0.5 text-[10px] font-semibold text-[#1d4ed8]">{badge}</span>}
      </div>
      <div className={`mt-1.5 flex items-baseline gap-1 font-extrabold tabular-nums ${highlight ? "text-[#1d4ed8]" : "text-[#0f172a]"}`}>
        <span className="text-2xl sm:text-[26px] leading-tight">{value}</span>
        {unit && <span className="text-xs font-semibold text-[#64748b]">{unit}</span>}
      </div>
      <div className="mt-1 text-[11px] text-[#64748b]">{sub}</div>
    </div>
  );
}

const levelBadge = (lv: string) =>
  lv === "正常" || lv === "低" || lv === "低风险" || lv === "已落实"
    ? "bg-[#dcfce7] text-[#15803d]"
    : lv === "关注" || lv === "中" || lv === "中风险"
    ? "bg-[#fef3c7] text-[#b45309]"
    : "bg-[#fee2e2] text-[#dc2626]";

export function DashboardPage({ entity, onNav }: { entity: EntityFilter; onNav: (id: string) => void }) {
  const rows = entity === "ALL" ? ENTITIES : ENTITIES.filter((e) => e.id === entity);
  const cash = rows.reduce((s, r) => s + r.cash, 0);
  const avail = rows.reduce((s, r) => s + r.avail, 0);
  const restricted = rows.reduce((s, r) => s + r.restricted, 0);
  const riskCount = rows.filter((r) => r.level === "预警").length;
  const treemapColors = ["#1d63dc", "#2563eb", "#16a34a", "#0d9488", "#7c3aed"];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard title="账面货币资金" value={cash.toFixed(2)} unit="亿元" sub="较上月末 +0.35 亿元  +7.5%" />
        <KpiCard title="可用流动资金" value={avail.toFixed(2)} unit="亿元" sub="较上月末 +0.32 亿元  +8.2%" highlight />
        <KpiCard title="受限资金" value={restricted.toFixed(2)} unit="亿元" sub={`占账面资金 ${((restricted / Math.max(0.01, cash)) * 100).toFixed(1)}%`} />
        <KpiCard title="有息负债" value="6.80" unit="亿元" sub="较上月末 -0.20 亿元  -2.9%" />
        <KpiCard title="未使用授信" value="2.00" unit="亿元" sub="授信总额 8.00 亿元" badge="备用融资" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0f172a]">资金余额及收支趋势（亿元）</h3>
            <span className="text-[11px] text-[#64748b]">蓝柱=流入 ｜ 浅柱=流出 ｜ 折线=期末可用</span>
          </div>
          <ComboBarLine labels={MONTHS_12} posBars={CASH_IN_12} negBars={CASH_OUT_12} line={AVAIL_END_12} />
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
          <h3 className="mb-3 text-sm font-bold text-[#0f172a]">资金健康状态</h3>
          <div className="space-y-3 text-xs">
            {[
              { lb: "安全储备天数", val: "42 天", goal: "目标 ≥30天", pct: 84, color: "#16a34a" },
              { lb: "未来30天资金缺口", val: "0.00 亿元", goal: "目标 =0", pct: 100, color: "#16a34a" },
              { lb: "未来90天到期债务", val: "1.40 亿元", goal: "较上月 -0.20", pct: 68, color: "#1d63dc" },
              { lb: "资金集中管理率", val: "82.0%", goal: "目标 ≥80%", pct: 82, color: "#0ea5a4" },
              { lb: "风险子公司数量", val: `${riskCount} 家`, goal: "较上月 +1家", pct: 35, color: "#dc2626" },
            ].map((x) => (
              <div key={x.lb}>
                <div className="flex justify-between">
                  <span className="text-[#334155]">{x.lb}</span>
                  <span className="font-bold text-[#0f172a]">{x.val} <span className="font-normal text-[#94a3b8]">｜{x.goal}</span></span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-[#e2e8f0] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${x.pct}%`, background: x.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
          <h3 className="mb-3 text-sm font-bold text-[#0f172a]">各公司可用资金分布（亿元，合计 {avail.toFixed(2)}）</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {rows.map((r, i) => (
              <div key={r.id} className="rounded-lg p-3 text-white" style={{ background: treemapColors[i % treemapColors.length] }}>
                <div className="text-xs opacity-90">{r.name}</div>
                <div className="mt-2 text-lg font-extrabold tabular-nums">{r.avail.toFixed(2)} 亿</div>
                <div className="text-[11px] opacity-80">占比 {((r.avail / Math.max(0.01, avail)) * 100).toFixed(1)}%</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0f172a]">未来13周资金余额预测（亿元）</h3>
            <button onClick={() => onNav("forecast13w")} className="text-xs font-semibold text-[#1d63dc] hover:underline">查看明细 →</button>
          </div>
          <SimpleLineChart
            labels={CF_WEEKS_13.map((w) => w.w)}
            series={[{ name: "预测余额", values: CF_WEEKS_13.map((w) => w.end), color: "#0ea5a4", dashed: true }]}
            threshold={{ value: 1.2, label: "安全储备线 1.20" }}
            height={165}
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
          <h3 className="mb-2 text-sm font-bold text-[#0f172a]">子公司资金情况矩阵（亿元）</h3>
          <table className="w-full min-w-[460px] text-xs">
            <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
              <th className="py-2 text-left">公司名称</th><th className="py-2 text-right">账面资金</th><th className="py-2 text-right">可用资金</th><th className="py-2 text-right">受限比例</th><th className="py-2 text-right">经营现金流</th><th className="py-2 text-center">风险等级</th>
            </tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-[#f1f5f9]">
                  <td className="py-2 font-medium text-[#0f172a]">{r.name}</td>
                  <td className="py-2 text-right tabular-nums">{r.cash.toFixed(2)}</td>
                  <td className="py-2 text-right tabular-nums font-semibold">{r.avail.toFixed(2)}</td>
                  <td className="py-2 text-right tabular-nums">{((r.restricted / r.cash) * 100).toFixed(1)}%</td>
                  <td className={`py-2 text-right tabular-nums font-semibold ${r.opCf >= 0 ? "text-[#15803d]" : "text-[#dc2626]"}`}>{r.opCf >= 0 ? "+" : ""}{r.opCf.toFixed(2)}</td>
                  <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${levelBadge(r.level)}`}>{r.level}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0f172a]">重点风险与待办事项</h3>
            <button onClick={() => onNav("risks")} className="text-xs font-semibold text-[#1d63dc] hover:underline">查看更多 →</button>
          </div>
          <table className="w-full min-w-[420px] text-xs">
            <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
              <th className="py-2 text-left">风险/事项</th><th className="py-2 text-left">涉及公司</th><th className="py-2 text-right">金额(亿)</th><th className="py-2 text-center">状态</th>
            </tr></thead>
            <tbody>
              {RISK_ITEMS.slice(0, 4).map((x) => (
                <tr key={x.id} className="border-b border-[#f1f5f9]">
                  <td className="py-2 font-medium text-[#0f172a]">{x.title}</td>
                  <td className="py-2 text-[#475569]">{x.entity}</td>
                  <td className="py-2 text-right tabular-nums font-semibold">{x.amt.toFixed(2)}</td>
                  <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${levelBadge(x.level)}`}>{x.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AccountsPage() {
  const [bankFilter, setBankFilter] = useState("全部");
  const [kw, setKw] = useState("");
  const filtered = BANK_ACCOUNTS.filter((a) => (bankFilter === "全部" || a.bank === bankFilter) && (!kw || `${a.entity}${a.bank}${a.masked}${a.type}`.includes(kw)));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard title="账户总数" value="126" unit="个" sub="较上月末 +2 个" />
        <KpiCard title="活跃账户" value="112" unit="个" sub="较上月末 +1 个" />
        <KpiCard title="资金集中管理率" value="82.0" unit="%" sub="较上月 +1.2 pct" highlight />
        <KpiCard title="闲置资金" value="0.36" unit="亿元" sub="较上月 -0.04 亿元" />
        <KpiCard title="受限资金" value="0.80" unit="亿元" sub="保证金与冻结资金" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
          <h3 className="mb-3 text-sm font-bold text-[#0f172a]">银行资金分布（Top 8，亿元）</h3>
          <div className="space-y-2 text-xs">
            {BANK_DIST.map((b) => {
              const tot = b.avail + b.restricted;
              return (
                <div key={b.name} className="flex items-center gap-2">
                  <span className="w-8 font-medium text-[#334155]">{b.name}</span>
                  <div className="flex h-4 flex-1 overflow-hidden rounded bg-[#f1f5f9]">
                    <div style={{ width: `${(b.avail / 1.0) * 100}%`, background: "#1d63dc" }} />
                    <div style={{ width: `${(b.restricted / 1.0) * 100}%`, background: "#93c5fd" }} />
                  </div>
                  <span className="w-12 text-right font-semibold tabular-nums text-[#0f172a]">{tot.toFixed(2)}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
          <h3 className="mb-3 text-sm font-bold text-[#0f172a]">账户性质分布</h3>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <DonutChart items={ACCOUNT_TYPES.map((t) => ({ name: t.name, value: t.count, color: t.color }))} centerValue="126" centerLabel="账户总数" />
            <div className="w-full space-y-2 text-xs">
              {ACCOUNT_TYPES.map((t) => (
                <div key={t.name} className="flex items-center justify-between border-b border-[#f1f5f9] pb-1.5">
                  <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: t.color }} />{t.name}</span>
                  <span className="tabular-nums font-semibold">{t.count} 个（{t.pct}）</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0f172a]">银行账户明细（脱敏账号）</h3>
          <div className="flex flex-wrap gap-2">
            <select value={bankFilter} onChange={(e) => setBankFilter(e.target.value)} className="rounded-lg border border-[#cbd5e1] px-2.5 py-1.5 text-xs">
              <option value="全部">全部银行</option>
              {BANK_DIST.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
            </select>
            <input value={kw} onChange={(e) => setKw(e.target.value)} placeholder="搜索公司/银行/尾号" className="rounded-lg border border-[#cbd5e1] px-2.5 py-1.5 text-xs" />
            <button
              onClick={() => exportSafeCsv("银行账户明细.csv", ["公司","银行","脱敏账号","性质","余额(亿)","受限(亿)","入资金池","最近交易","状态"], filtered.map((r) => [r.entity,r.bank,r.masked,r.type,r.bal,r.restricted,r.pooled,r.lastDate,r.status]))}
              className="rounded-lg bg-[#1d63dc] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1e40af]"
            >
              导出 CSV
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-xs">
            <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
              <th className="py-2 text-left">公司</th><th className="py-2 text-left">银行</th><th className="py-2 text-left">脱敏账号</th><th className="py-2 text-left">性质</th><th className="py-2 text-right">余额</th><th className="py-2 text-right">受限</th><th className="py-2 text-right">可用</th><th className="py-2 text-center">入池</th><th className="py-2 text-center">状态</th>
            </tr></thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.masked} className="border-b border-[#f1f5f9]">
                  <td className="py-2 font-medium">{a.entity}</td><td className="py-2">{a.bank}</td><td className="py-2 font-mono text-[#475569]">{a.masked}</td><td className="py-2">{a.type}</td>
                  <td className="py-2 text-right tabular-nums">{a.bal.toFixed(2)}</td><td className="py-2 text-right tabular-nums">{a.restricted.toFixed(2)}</td><td className="py-2 text-right tabular-nums font-semibold text-[#1d4ed8]">{(a.bal - a.restricted).toFixed(2)}</td>
                  <td className="py-2 text-center">{a.pooled}</td><td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${levelBadge(a.status)}`}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function CashFlowAnalysisPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard title="经营活动现金净流量" value="0.58" unit="亿元" sub="较上月 +0.20 亿元  +52.6%" />
        <KpiCard title="投资活动现金净流量" value="-0.36" unit="亿元" sub="资本开支 0.30 亿元" />
        <KpiCard title="筹资活动现金净流量" value="0.08" unit="亿元" sub="较上月 +0.04 亿元" />
        <KpiCard title="现金净增加额" value="0.32" unit="亿元" sub="含汇率影响 +0.02 亿元" highlight />
        <KpiCard title="自由现金流" value="0.28" unit="亿元" sub="经营净额 - 资本开支" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 lg:col-span-2">
          <h3 className="mb-2 text-sm font-bold text-[#0f172a]">三大活动现金流趋势（亿元）</h3>
          <ComboBarLine labels={MONTHS_12} posBars={[0.42,0.35,0.48,0.51,0.40,0.63,0.57,0.60,0.52,0.49,0.38,0.58]} negBars={[-0.28,-0.20,-0.31,-0.29,-0.33,-0.41,-0.37,-0.39,-0.36,-0.34,-0.24,-0.36]} line={[0.19,0.17,0.27,0.28,0.18,0.30,0.31,0.30,0.23,0.24,0.18,0.30]} />
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 flex flex-col items-center justify-center">
          <h3 className="mb-3 self-start text-sm font-bold text-[#0f172a]">现金流入来源结构（亿元）</h3>
          <DonutChart
            items={[
              { name: "销售收现", value: 2.70, color: "#1d63dc" },
              { name: "取得借款", value: 0.45, color: "#0ea5a4" },
              { name: "收回投资", value: 0.18, color: "#16a34a" },
              { name: "其他流入", value: 0.27, color: "#94a3b8" },
            ]}
            centerValue="3.60"
            centerLabel="流入总额"
          />
        </div>
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">净利润至经营现金流调节桥（间接法，亿元）</h3>
        <WaterfallChart steps={[
          { label: "净利润", value: 0.50, isTotal: true },
          { label: "折旧摊销", value: 0.16 },
          { label: "非现金损益", value: 0.03 },
          { label: "应收变动", value: -0.10 },
          { label: "存货变动", value: -0.08 },
          { label: "应付变动", value: 0.12 },
          { label: "其他调整", value: -0.05 },
          { label: "经营净额", value: 0.58, isTotal: true },
        ]} />
      </div>
    </div>
  );
}

export function Forecast13WPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard title="期初可用资金" value="4.20" unit="亿元" sub="2026-11-30 基准" highlight />
        <KpiCard title="最低余额" value="0.50" unit="亿元" sub="出现在第12周 (02/15)" />
        <KpiCard title="最大安全储备缺口" value="0.70" unit="亿元" sub="安全储备线 1.20 亿元" />
        <KpiCard title="首次低于安全储备" value="第10周" sub="2027-02-01 ~ 02-07" />
        <KpiCard title="历史预测准确率" value="91.5" unit="%" sub="近3版加权偏差 1.56%" />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">现金余额预测走势（未来13周，亿元）</h3>
        <SimpleLineChart
          labels={CF_WEEKS_13.map((w) => `${w.w} ${w.d}`)}
          series={[{ name: "本期预测", values: CF_WEEKS_13.map((w) => w.end), color: "#0ea5a4", dashed: true }]}
          threshold={{ value: 1.2, label: "安全储备线 1.20 亿" }}
        />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">13周现金流预测矩阵（亿元）</h3>
        <table className="w-full min-w-[780px] text-xs">
          <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
            <th className="py-2 text-left">周次</th>{CF_WEEKS_13.map((w) => <th key={w.w} className="py-2 text-right">{w.w}</th>)}
          </tr></thead>
          <tbody>
            {[
              { name: "期初余额", fn: (w: (typeof CF_WEEKS_13)[number]) => w.open.toFixed(2) },
              { name: "经营净额", fn: (w: (typeof CF_WEEKS_13)[number]) => w.op.toFixed(2) },
              { name: "投资净额", fn: (w: (typeof CF_WEEKS_13)[number]) => w.inv.toFixed(2) },
              { name: "筹资净额", fn: (w: (typeof CF_WEEKS_13)[number]) => w.fin.toFixed(2) },
              { name: "期末余额", fn: (w: (typeof CF_WEEKS_13)[number]) => w.end.toFixed(2), bold: true },
              { name: "储备缺口", fn: (w: (typeof CF_WEEKS_13)[number]) => (w.gap > 0 ? w.gap.toFixed(2) : "—"), red: true },
            ].map((row) => (
              <tr key={row.name} className="border-b border-[#f1f5f9]">
                <td className={`py-2 ${row.bold ? "font-bold text-[#0f172a]" : "text-[#475569]"}`}>{row.name}</td>
                {CF_WEEKS_13.map((w) => (
                  <td key={w.w} className={`py-2 text-right tabular-nums ${row.bold ? "font-bold text-[#0f172a]" : ""} ${row.red && w.gap > 0 ? "bg-[#fee2e2] font-bold text-[#dc2626]" : ""}`}>
                    {row.fn(w)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Forecast12MPage() {
  const [salesPct, setSalesPct] = useState(0);
  const [costPct, setCostPct] = useState(0);
  const [capexDelay, setCapexDelay] = useState(0);

  const sim = useMemo(() => {
    let bal = 4.20;
    const baseLine: number[] = [];
    const stressLine: number[] = [];
    let balBase = 4.20;
    let balStress = 4.20;
    FORECAST_12M_LABELS.forEach((_, i) => {
      const mIn = FORECAST_12M_BASE_IN[i] * (1 + salesPct / 100);
      const mOut = FORECAST_12M_BASE_OUT[i] * (1 + costPct / 100) - (i < capexDelay ? 0.20 : 0);
      bal = Number((bal + mIn - mOut).toFixed(2));
      balBase = Number((balBase + FORECAST_12M_BASE_IN[i] - FORECAST_12M_BASE_OUT[i]).toFixed(2));
      balStress = Number((balStress + FORECAST_12M_BASE_IN[i] * 0.9 - FORECAST_12M_BASE_OUT[i] * 1.05).toFixed(2));
      baseLine.push(bal);
      stressLine.push(balStress);
    });
    const minVal = Math.min(...baseLine);
    const maxGap = minVal < 1.2 ? Number((1.2 - minVal).toFixed(2)) : 0;
    return { simLine: baseLine, stressLine, endVal: baseLine[11], minVal, maxGap };
  }, [salesPct, costPct, capexDelay]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard title="当前模拟最低余额" value={sim.minVal.toFixed(2)} unit="亿元" sub="动态实时重算" highlight />
        <KpiCard title="最大安全缺口" value={sim.maxGap.toFixed(2)} unit="亿元" sub="对比 1.20 亿安全线" />
        <KpiCard title="期末预计余额" value={sim.endVal.toFixed(2)} unit="亿元" sub="2027-11 月末" />
        <KpiCard title="压力情景最低点" value={Math.min(...sim.stressLine).toFixed(2)} unit="亿元" sub="收入-10% / 支出+5%" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 lg:col-span-2">
          <h3 className="mb-2 text-sm font-bold text-[#0f172a]">未来12个月期末资金余额预测（蓝=当前模拟 ｜ 橙=压力情景）</h3>
          <SimpleLineChart
            labels={FORECAST_12M_LABELS}
            series={[
              { name: "当前模拟", values: sim.simLine, color: "#1d63dc" },
              { name: "压力情景", values: sim.stressLine, color: "#f97316", dashed: true },
            ]}
            threshold={{ value: 1.2, label: "安全储备线 1.20" }}
          />
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0f172a]">情景参数控制台</h3>
            <button onClick={() => { setSalesPct(0); setCostPct(0); setCapexDelay(0); }} className="text-xs text-[#1d63dc] hover:underline">重置</button>
          </div>
          <label className="block text-xs">
            <div className="flex justify-between"><span>销售收入变动</span><b className="text-[#1d4ed8]">{salesPct > 0 ? `+${salesPct}` : salesPct}%</b></div>
            <input type="range" min={-20} max={20} value={salesPct} onChange={(e) => setSalesPct(Number(e.target.value))} className="mt-1.5 w-full accent-[#1d63dc]" />
          </label>
          <label className="block text-xs">
            <div className="flex justify-between"><span>采购与支出变动</span><b className="text-[#dc2626]">{costPct > 0 ? `+${costPct}` : costPct}%</b></div>
            <input type="range" min={-10} max={20} value={costPct} onChange={(e) => setCostPct(Number(e.target.value))} className="mt-1.5 w-full accent-[#dc2626]" />
          </label>
          <label className="block text-xs">
            <div className="flex justify-between"><span>资本支出延期</span><b className="text-[#15803d]">{capexDelay} 个月</b></div>
            <input type="range" min={0} max={6} value={capexDelay} onChange={(e) => setCapexDelay(Number(e.target.value))} className="mt-1.5 w-full accent-[#15803d]" />
          </label>
          <p className="rounded-lg bg-[#f8fafc] p-2.5 text-[11px] leading-5 text-[#64748b]">
            拖动滑块即时推演未来 12 个月资金曲线与最大缺口，演示用数据均为虚构示例。
          </p>
        </div>
      </div>
    </div>
  );
}

export function WorkingCapitalPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard title="经营性营运资金占用" value="4.30" unit="亿元" sub="较上月末 +0.20 亿" highlight />
        <KpiCard title="应收账款" value="3.00" unit="亿元" sub="DSO 75 天" />
        <KpiCard title="存货" value="3.60" unit="亿元" sub="DIO 90 天" />
        <KpiCard title="应付账款" value="2.40" unit="亿元" sub="DPO 60 天" />
        <KpiCard title="现金转换周期 (CCC)" value="105" unit="天" sub="目标 90 天 ｜ 较上月 -7天" />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
        <h3 className="mb-3 text-sm font-bold text-[#0f172a]">现金转换周期公式链</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-7 items-center text-center">
          <div className="rounded-lg border border-[#e2e8f0] p-3"><div className="text-xs text-[#64748b]">应收周转 (DSO)</div><div className="text-2xl font-extrabold text-[#0f172a]">75 天</div></div>
          <div className="text-xl font-bold text-[#94a3b8]">+</div>
          <div className="rounded-lg border border-[#e2e8f0] p-3"><div className="text-xs text-[#64748b]">存货周转 (DIO)</div><div className="text-2xl font-extrabold text-[#0f172a]">90 天</div></div>
          <div className="text-xl font-bold text-[#94a3b8]">−</div>
          <div className="rounded-lg border border-[#e2e8f0] p-3"><div className="text-xs text-[#64748b]">应付周转 (DPO)</div><div className="text-2xl font-extrabold text-[#0f172a]">60 天</div></div>
          <div className="text-xl font-bold text-[#94a3b8]">=</div>
          <div className="rounded-lg border-2 border-[#1d63dc] bg-[#eff6ff] p-3"><div className="text-xs text-[#1d4ed8]">CCC</div><div className="text-2xl font-extrabold text-[#1d4ed8]">105 天</div></div>
        </div>
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">营运资金改善清单（测算可释放 0.72 亿元）</h3>
        <table className="w-full min-w-[520px] text-xs">
          <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
            <th className="py-2 text-left">公司</th><th className="py-2 text-right">当前占用(亿)</th><th className="py-2 text-right">CCC(天)</th><th className="py-2 text-right">改善目标(亿)</th><th className="py-2 text-left">责任部门</th><th className="py-2 text-center">效率象限</th>
          </tr></thead>
          <tbody>
            {WORKING_CAP_COMPANIES.map((c) => (
              <tr key={c.name} className="border-b border-[#f1f5f9]">
                <td className="py-2 font-medium">{c.name}</td><td className="py-2 text-right tabular-nums">{c.wc.toFixed(2)}</td><td className="py-2 text-right tabular-nums">{c.ccc}</td>
                <td className="py-2 text-right tabular-nums font-bold text-[#15803d]">{c.target.toFixed(2)}</td><td className="py-2 text-[#475569]">{c.dept}</td>
                <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${c.risk.includes("低效率") ? "bg-[#fee2e2] text-[#dc2626]" : "bg-[#dcfce7] text-[#15803d]"}`}>{c.risk}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
