"use client";

import React, { useState } from "react";
import { ComboBarLine, DonutChart, WaterfallChart } from "./charts";
import {
  BUDGET_ITEMS, CAPEX_PROJECTS, DATA_SOURCES, DEBT_CONTRACTS, DEBT_MATURITY_24M,
  exportSafeCsv, RISK_ITEMS,
} from "./data";

function MiniKpi({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: string }) {
  return (
    <div className="rounded-xl border border-[#e2e8f0] bg-white p-3.5">
      <div className="text-xs text-[#64748b]">{label}</div>
      <div className={`mt-1 text-2xl font-extrabold tabular-nums ${accent ?? "text-[#0f172a]"}`}>{value}</div>
      <div className="mt-1 text-[11px] text-[#64748b]">{sub}</div>
    </div>
  );
}

const badge = (s: string) =>
  s === "正常" || s === "低" || s === "低风险" || s === "已关闭" || s === "已审批" || s === "续贷已落实"
    ? "bg-[#dcfce7] text-[#15803d]"
    : s === "高" || s === "高风险" || s === "待处理" || s === "续贷待落实"
    ? "bg-[#fee2e2] text-[#dc2626]"
    : "bg-[#fef3c7] text-[#b45309]";

export function DebtPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <MiniKpi label="有息负债" value="6.80 亿" sub="较上月末 -0.20 亿" accent="text-[#1d4ed8]" />
        <MiniKpi label="短期有息负债" value="2.60 亿" sub="占总负债 38.2%" />
        <MiniKpi label="加权综合融资成本" value="3.72%" sub="较上月 -0.08 pct" accent="text-[#15803d]" />
        <MiniKpi label="可用授信" value="2.00 亿" sub="总额 8.00 亿（75%已用）" />
        <MiniKpi label="未来90天到期" value="1.40 亿" sub="首次到期 2026-12-20" accent="text-[#dc2626]" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 lg:col-span-2">
          <h3 className="mb-2 text-sm font-bold text-[#0f172a]">债务到期墙（未来24个月，亿元）</h3>
          <ComboBarLine
            labels={DEBT_MATURITY_24M.map((d) => d.m)}
            posBars={DEBT_MATURITY_24M.map((d) => d.loan + d.bill + d.lease)}
            line={DEBT_MATURITY_24M.map((d) => d.loan + d.bill + d.lease)}
            height={190}
          />
        </div>
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 flex flex-col items-center justify-center">
          <h3 className="mb-3 self-start text-sm font-bold text-[#0f172a]">融资结构（亿元）</h3>
          <DonutChart
            items={[
              { name: "短期借款", value: 2.60, color: "#1d63dc" },
              { name: "长期借款", value: 3.20, color: "#0ea5a4" },
              { name: "票据融资", value: 0.60, color: "#16a34a" },
              { name: "融资租赁", value: 0.40, color: "#7c3aed" },
            ]}
            centerValue="6.80"
            centerLabel="亿元"
          />
        </div>
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">融资合同明细及续贷状态</h3>
        <table className="w-full min-w-[680px] text-xs">
          <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
            <th className="py-2 text-left">融资主体</th><th className="py-2 text-left">合作机构</th><th className="py-2 text-left">融资类型</th><th className="py-2 text-right">余额(亿)</th><th className="py-2 text-right">综合成本</th><th className="py-2 text-left">到期日</th><th className="py-2 text-center">续贷状态</th><th className="py-2 text-center">风险</th>
          </tr></thead>
          <tbody>
            {DEBT_CONTRACTS.map((c) => (
              <tr key={c.entity + c.bank} className="border-b border-[#f1f5f9]">
                <td className="py-2 font-medium">{c.entity}</td><td className="py-2">{c.bank}</td><td className="py-2">{c.type}</td>
                <td className="py-2 text-right tabular-nums font-semibold">{c.balance.toFixed(2)}</td><td className="py-2 text-right tabular-nums">{c.rate}</td>
                <td className="py-2">{c.end}</td>
                <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge(c.renew)}`}>{c.renew}</span></td>
                <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge(c.risk)}`}>{c.risk}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CapexProjectsPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <MiniKpi label="批准投资" value="9.00 亿" sub="重点项目 4 个" />
        <MiniKpi label="累计支付" value="5.10 亿" sub="占批准投资 56.7%" accent="text-[#1d4ed8]" />
        <MiniKpi label="已签合同待付款" value="2.50 亿" sub="合同额（不含已付）" />
        <MiniKpi label="预计剩余投资" value="4.20 亿" sub="较批准投资 46.7%" />
        <MiniKpi label="预计超预算金额" value="0.30 亿" sub="总投资 9.30 亿 (+3.3%)" accent="text-[#dc2626]" />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 space-y-3">
        <h3 className="text-sm font-bold text-[#0f172a]">投资执行进度（亿元）</h3>
        {CAPEX_PROJECTS.map((p) => (
          <div key={p.name} className="space-y-1 text-xs">
            <div className="flex justify-between"><span className="font-semibold text-[#0f172a]">{p.name}（{p.entity}）</span><span className="tabular-nums text-[#475569]">已付 {p.paid.toFixed(2)} / 批准 {p.budget.toFixed(2)} / 预计总投 {p.estTotal.toFixed(2)}</span></div>
            <div className="flex h-5 overflow-hidden rounded bg-[#f1f5f9]">
              <div className="flex items-center justify-center bg-[#1d63dc] text-[10px] text-white font-semibold" style={{ width: `${(p.paid / 3.6) * 100}%` }}>{p.paid.toFixed(2)}</div>
              <div className="flex items-center justify-center bg-[#60a5fa] text-[10px] text-white font-semibold" style={{ width: `${(p.pending / 3.6) * 100}%` }}>{p.pending.toFixed(2)}</div>
              <div className="flex items-center justify-center bg-[#cbd5e1] text-[10px] text-[#334155]" style={{ width: `${Math.max(0, (p.estTotal - p.paid - p.pending) / 3.6) * 100}%` }}>{(p.estTotal - p.paid - p.pending).toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">项目明细与风险评估</h3>
        <table className="w-full min-w-[680px] text-xs">
          <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
            <th className="py-2 text-left">项目名称</th><th className="py-2 text-left">负责人</th><th className="py-2 text-right">批准预算</th><th className="py-2 text-right">累计付款</th><th className="py-2 text-right">待付款</th><th className="py-2 text-center">完工进度</th><th className="py-2 text-left">预计投产</th><th className="py-2 text-center">风险</th>
          </tr></thead>
          <tbody>
            {CAPEX_PROJECTS.map((p) => (
              <tr key={p.name} className="border-b border-[#f1f5f9]">
                <td className="py-2 font-medium">{p.name}</td><td className="py-2">{p.owner}</td>
                <td className="py-2 text-right tabular-nums">{p.budget.toFixed(2)}</td><td className="py-2 text-right tabular-nums font-semibold">{p.paid.toFixed(2)}</td><td className="py-2 text-right tabular-nums">{p.pending.toFixed(2)}</td>
                <td className="py-2 text-center tabular-nums font-semibold">{p.progress}%</td><td className="py-2">{p.end}</td>
                <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge(p.risk)}`}>{p.risk}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CashPoolPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <MiniKpi label="可归集资金" value="1.10 亿" sub="富余单位闲置沉淀" accent="text-[#15803d]" />
        <MiniKpi label="合规可调拨资金" value="0.80 亿" sub="较上月 +0.18 亿" />
        <MiniKpi label="资金紧缺金额" value="0.70 亿" sub="精密制造 + 商贸公司" accent="text-[#dc2626]" />
        <MiniKpi label="已安排调拨金额" value="0.45 亿" sub="占紧缺金额 64.3%" accent="text-[#1d4ed8]" />
        <MiniKpi label="预计融资成本节约" value="135 万元" sub="按年化 3.0% 利差测算" accent="text-[#15803d]" />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
        <h3 className="mb-3 text-sm font-bold text-[#0f172a]">集团内部资金流向示意（亿元）</h3>
        <div className="grid gap-4 md:grid-cols-3 items-center text-xs">
          <div className="space-y-2">
            <div className="rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] p-3 flex justify-between"><b>集团总部</b><span className="font-bold text-[#15803d]">+0.30 亿</span></div>
            <div className="rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] p-3 flex justify-between"><b>装备制造</b><span className="font-bold text-[#15803d]">+0.15 亿</span></div>
          </div>
          <div className="rounded-xl bg-[#1d63dc] p-5 text-center text-white shadow-md">
            <div className="text-xs opacity-85">集团资金池</div>
            <div className="mt-1 text-3xl font-extrabold tabular-nums">0.95 亿</div>
            <div className="mt-1 text-[11px] opacity-80">调拨后预计池内余额 0.50 亿</div>
          </div>
          <div className="space-y-2">
            <div className="rounded-lg border border-[#bfdbfe] bg-[#eff6ff] p-3 flex justify-between"><b>精密制造</b><span className="font-bold text-[#1d4ed8]">← 0.25 亿</span></div>
            <div className="rounded-lg border border-[#bfdbfe] bg-[#eff6ff] p-3 flex justify-between"><b>商贸公司</b><span className="font-bold text-[#1d4ed8]">← 0.20 亿</span></div>
            <div className="rounded-lg border border-[#fed7aa] bg-[#fff7ed] p-3 flex justify-between"><b>剩余缺口</b><span className="font-bold text-[#ea580c]">0.25 亿</span></div>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">内部资金调度方案及审批状态</h3>
        <table className="w-full min-w-[600px] text-xs">
          <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
            <th className="py-2 text-left">方案名称</th><th className="py-2 text-left">调出单位</th><th className="py-2 text-left">调入单位</th><th className="py-2 text-right">金额(亿)</th><th className="py-2 text-right">内部利率</th><th className="py-2 text-center">审批状态</th><th className="py-2 text-left">年化节约</th>
          </tr></thead>
          <tbody>
            <tr className="border-b border-[#f1f5f9]"><td className="py-2 font-medium">方案202611-01</td><td>集团总部</td><td>精密制造</td><td className="text-right tabular-nums font-semibold">0.25</td><td className="text-right">3.00%</td><td className="text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge("已审批")}`}>已执行</span></td><td>75 万元</td></tr>
            <tr className="border-b border-[#f1f5f9]"><td className="py-2 font-medium">方案202611-02</td><td>装备制造</td><td>商贸公司</td><td className="text-right tabular-nums font-semibold">0.20</td><td className="text-right">3.00%</td><td className="text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge("已审批")}`}>待执行</span></td><td>60 万元</td></tr>
            <tr className="border-b border-[#f1f5f9]"><td className="py-2 font-medium">方案202611-03</td><td>其他法人</td><td>精密制造</td><td className="text-right tabular-nums font-semibold">0.10</td><td className="text-right">3.00%</td><td className="text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge("关注")}`}>审批中</span></td><td>30 万元</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RisksPage() {
  const [st, setSt] = useState("全部");
  const list = RISK_ITEMS.filter((r) => st === "全部" || r.status === st);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <MiniKpi label="未关闭风险数" value="12 项" sub="较上月 -3 项" />
        <MiniKpi label="高风险" value="3 项" sub="需优先处置" accent="text-[#dc2626]" />
        <MiniKpi label="中风险" value="6 项" sub="跟踪关注" accent="text-[#b45309]" />
        <MiniKpi label="逾期未处理" value="2 项" sub="已触发升级提醒" accent="text-[#dc2626]" />
        <MiniKpi label="风险关闭率" value="80.0%" sub="近90日 48/60 项" accent="text-[#15803d]" />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0f172a]">风险事项处理中心</h3>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {["全部", "待处理", "处理中", "待复核", "已关闭"].map((s) => (
              <button key={s} onClick={() => setSt(s)} className={`rounded-full px-3 py-1 font-medium ${st === s ? "bg-[#1d63dc] text-white" : "bg-[#f1f5f9] text-[#475569]"}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-xs">
            <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
              <th className="py-2 text-center">等级</th><th className="py-2 text-left">风险事项</th><th className="py-2 text-left">涉及公司</th><th className="py-2 text-right">金额(亿)</th><th className="py-2 text-left">预计发生日</th><th className="py-2 text-left">责任人</th><th className="py-2 text-center">状态</th>
            </tr></thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id} className="border-b border-[#f1f5f9]">
                  <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge(r.level)}`}>{r.level}</span></td>
                  <td className="py-2 font-medium text-[#0f172a]">{r.title}<div className="text-[11px] font-normal text-[#64748b]">{r.reason}</div></td>
                  <td className="py-2">{r.entity}</td><td className="py-2 text-right tabular-nums font-semibold">{r.amt.toFixed(2)}</td>
                  <td className="py-2">{r.date}</td><td className="py-2 text-[#475569]">{r.owner}</td>
                  <td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge(r.status)}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function BudgetExecPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MiniKpi label="流入完成率" value="96.0%" sub="实际 3.60 / 预算 3.75 亿" accent="text-[#1d4ed8]" />
        <MiniKpi label="流出执行率" value="99.7%" sub="实际 3.30 / 预算 3.31 亿" />
        <MiniKpi label="经营现金净额偏差" value="-0.08 亿" sub="实际 0.58 / 预算 0.66 亿" accent="text-[#dc2626]" />
        <MiniKpi label="期末余额偏差" value="-0.14 亿" sub="实际 4.20 / 预算 4.34 亿" accent="text-[#dc2626]" />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">业务现金流量预算差异桥（亿元）</h3>
        <WaterfallChart steps={[
          { label: "预算净额", value: 0.44, isTotal: true },
          { label: "销售回款", value: -0.14 },
          { label: "采购付款", value: 0.05 },
          { label: "薪酬税费", value: 0.01 },
          { label: "投资支出", value: -0.10 },
          { label: "融资筹资", value: 0.04 },
          { label: "实际净额", value: 0.30, isTotal: true },
        ]} />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
        <h3 className="mb-2 text-sm font-bold text-[#0f172a]">预算执行明细与偏差归因（亿元）</h3>
        <table className="w-full min-w-[680px] text-xs">
          <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
            <th className="py-2 text-left">预算项目</th><th className="py-2 text-center">方向</th><th className="py-2 text-right">年度预算</th><th className="py-2 text-right">本月预算</th><th className="py-2 text-right">本月实际</th><th className="py-2 text-right">偏差</th><th className="py-2 text-left">原因分析</th>
          </tr></thead>
          <tbody>
            {BUDGET_ITEMS.map((b) => {
              const diff = b.mAct - b.mBud;
              return (
                <tr key={b.name} className="border-b border-[#f1f5f9]">
                  <td className="py-2 font-medium">{b.name}</td><td className="py-2 text-center">{b.dir}</td>
                  <td className="py-2 text-right tabular-nums">{b.year.toFixed(2)}</td><td className="py-2 text-right tabular-nums">{b.mBud.toFixed(2)}</td>
                  <td className="py-2 text-right tabular-nums font-semibold">{b.mAct.toFixed(2)}</td>
                  <td className={`py-2 text-right tabular-nums font-bold ${diff >= 0 ? "text-[#15803d]" : "text-[#dc2626]"}`}>{diff >= 0 ? "+" : ""}{diff.toFixed(2)}</td>
                  <td className="py-2 text-[#475569]">{b.reason}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DataCenterPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <MiniKpi label="已接入表数" value="10 张" sub="主数据 + 业务 + 计划" />
        <MiniKpi label="有效记录数" value="141,698" sub="较上次 +1,236 条" accent="text-[#15803d]" />
        <MiniKpi label="必填字段完整率" value="99.8%" sub="较上次 +0.1 pct" accent="text-[#1d4ed8]" />
        <MiniKpi label="异常记录数" value="36 条" sub="待核查修正" accent="text-[#dc2626]" />
        <MiniKpi label="最近更新时间" value="11-30" sub="08:30 已同步" />
      </div>
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 overflow-x-auto">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0f172a]">数据源矩阵（10 张核心表）</h3>
          <button
            onClick={() => exportSafeCsv("数据源清单.csv", ["编号","数据类型","记录数","更新频率","状态","最近更新","说明"], DATA_SOURCES.map((d) => [d.id,d.name,d.count,d.freq,d.status,d.time,d.note]))}
            className="rounded-lg bg-[#1d63dc] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1e40af]"
          >
            导出清单 CSV
          </button>
        </div>
        <table className="w-full min-w-[640px] text-xs">
          <thead><tr className="border-b border-[#e2e8f0] text-[#64748b]">
            <th className="py-2 text-left">数据类型</th><th className="py-2 text-right">记录数</th><th className="py-2 text-left">更新频率</th><th className="py-2 text-center">状态</th><th className="py-2 text-left">最近更新</th><th className="py-2 text-left">说明</th>
          </tr></thead>
          <tbody>
            {DATA_SOURCES.map((d) => (
              <tr key={d.id} className="border-b border-[#f1f5f9]">
                <td className="py-2 font-semibold text-[#0f172a]">{d.name}</td><td className="py-2 text-right tabular-nums">{d.count}</td>
                <td className="py-2">{d.freq}</td><td className="py-2 text-center"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge(d.status)}`}>{d.status}</span></td>
                <td className="py-2 text-[#64748b]">{d.time}</td><td className="py-2 text-[#475569]">{d.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
