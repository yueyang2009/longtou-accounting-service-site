"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  Info,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from "lucide-react";
import {
  type CfoSnapshot,
  INITIAL_SNAPSHOT,
  type RiskItem,
  type RiskStage,
  calcFinancialSummary,
} from "./data";
import { NavyWaterfallChart } from "./charts";
import { KpiCard, type PageCtx } from "./pages-core";

function Badge({
  children,
  tone = "slate",
}: {
  children: React.ReactNode;
  tone?: "blue" | "orange" | "green" | "slate" | "navy";
}) {
  const cls =
    tone === "orange"
      ? "border-[#FDBA74] bg-[#FFF7ED] text-[#C2410C]"
      : tone === "green"
        ? "border-[#6EE7B7] bg-[#ECFDF5] text-[#047857]"
        : tone === "blue"
          ? "border-[#93C5FD] bg-[#EFF6FF] text-[#1D4ED8]"
          : tone === "navy"
            ? "border-[#0B2C6B]/30 bg-[#071D52] text-white"
            : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]";
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${cls}`}>{children}</span>;
}

// ---------- Page 13: 融资债务与担保管理 ----------
export function Page13({ snap, openModal }: PageCtx) {
  const [bucketMode, setBucketMode] = useState<"entity" | "bank">("entity");
  const d90 = snap.debts.reduce((s, d) => s + d.amount, 0);
  const buckets = [
    { label: "0–30天", value: 0.55, urgent: true },
    { label: "31–60天", value: 2.3, urgent: true },
    { label: "61–90天", value: 2.55, urgent: true },
    { label: "91–365天", value: 4.6, urgent: false },
    { label: "365天以上", value: 12.0, urgent: false },
  ];
  const totalDebt = +buckets.reduce((s, b) => s + b.value, 0).toFixed(2);
  const maxB = 12.5;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="有息债务" value={totalDebt.toFixed(2)} sub={`其中：90天内 ${d90.toFixed(2)} ｜ 90天后 ${(totalDebt - d90).toFixed(2)}`} tone="navy" />
        <KpiCard label="90天内到期" value={d90.toFixed(2)} sub={`占有息债务 ${((d90 / totalDebt) * 100).toFixed(2)}% ｜ 债务笔数 ${snap.debts.length} 笔`} tone="orange" />
        <KpiCard label="未使用授信" value="8.00" sub="不计入可用现金；按授信合同约定条件提款" tone="blue" />
        <KpiCard label="对外及关联担保责任" value="4.20" sub="单列风险，不与债务本金相加" tone="green" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">债务到期与续作准备</h3>
            <div className="inline-flex rounded-md border border-[#DCE6F4] bg-[#F4F8FD] p-0.5 text-[11px] font-semibold">
              <button type="button" onClick={() => setBucketMode("entity")} className={`rounded px-2.5 py-1 ${bucketMode === "entity" ? "bg-[#1559D0] text-white" : "text-[#475569]"}`}>按法人</button>
              <button type="button" onClick={() => setBucketMode("bank")} className={`rounded px-2.5 py-1 ${bucketMode === "bank" ? "bg-[#1559D0] text-white" : "text-[#475569]"}`}>按银行</button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
            <div className="overflow-x-auto">
              <div className="flex min-w-[340px] items-end gap-3 pt-6 pb-2" style={{ height: 210 }}>
                {buckets.map((b) => {
                  const pct = Math.max(8, (b.value / maxB) * 100);
                  return (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() =>
                        openModal(
                          `到期窗口：${b.label}`,
                          `口径：${bucketMode === "entity" ? "按法人合并" : "按授信银行汇总"}`,
                          [
                            { k: "到期本金", v: `${b.value.toFixed(2)} 亿元`, cls: b.urgent ? "text-[#C2410C]" : "text-[#071D52]" },
                            { k: "占比", v: `${((b.value / totalDebt) * 100).toFixed(2)}%` },
                            { k: "风险提示", v: b.urgent ? "需纳入未来 90 天续作与偿还排程" : "长期限债务，跟踪利率与契约" },
                          ],
                          "续作授信需满足银行审批与契约红线条件，未批前不计入可用资金。"
                        )
                      }
                      className="flex flex-1 flex-col items-center gap-1.5"
                    >
                      <span className="text-[11px] font-bold text-[#071D52] tabular-nums">{b.value.toFixed(2)}</span>
                      <div className="flex h-36 w-full items-end">
                        <div
                          className={`w-full rounded-t-md transition hover:opacity-85 ${b.urgent ? "bg-[#FF8124]" : "bg-[#1559D0]"}`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[10.5px] text-[#475569] whitespace-nowrap">{b.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-1 text-[11px] text-[#64748B]">
                当前视图：{bucketMode === "entity" ? "按法人统计（装备/国贸/新材料/控股）" : "按银行维度演示汇总（待接合同级银行明细）"}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] p-3.5 text-xs">
              <div>
                <div className="text-[#64748B]">合计有息债务</div>
                <div className="mt-1 text-2xl font-extrabold text-[#071D52] tabular-nums">{totalDebt.toFixed(2)} 亿元</div>
                <div className="mt-3 space-y-1.5 text-[#334155]">
                  <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#FF8124]" />90天内到期</span><strong className="tabular-nums">{d90.toFixed(2)} 亿</strong></div>
                  <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#1559D0]" />91–365天</span><strong className="tabular-nums">4.60 亿</strong></div>
                  <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#0B2C6B]" />365天以上</span><strong className="tabular-nums">12.00 亿</strong></div>
                </div>
              </div>
              <div className="mt-4 rounded bg-[#FFF7ED] px-2.5 py-2 text-[11px] font-semibold text-[#C2410C]">
                90天内 5.40 亿须落实续作审批或现金备付
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              { step: "材料准备", amt: "2.30 亿元", cnt: "3 笔", cls: "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]" },
              { step: "银行评审", amt: "2.20 亿元", cnt: "2 笔", cls: "border-[#FDBA74] bg-[#FFF7ED] text-[#C2410C]" },
              { step: "已获批待提款", amt: "0.90 亿元", cnt: "1 笔", cls: "border-[#6EE7B7] bg-[#ECFDF5] text-[#047857]" },
            ].map((p) => (
              <div key={p.step} className={`rounded-lg border px-3 py-2.5 ${p.cls}`}>
                <div className="text-[11px] font-semibold">{p.step}</div>
                <div className="mt-0.5 text-sm font-extrabold tabular-nums">{p.amt} <span className="text-[11px] font-medium opacity-80">({p.cnt})</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">合同约束与担保链</h3>
            <Badge tone="orange">1项接近红线</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569] whitespace-nowrap">
                  <th className="px-2.5 py-2">借款主体</th>
                  <th className="px-2 py-2">合同</th>
                  <th className="px-2 py-2">指标</th>
                  <th className="px-2 py-2">当前值</th>
                  <th className="px-2 py-2">约定</th>
                  <th className="px-2 py-2">余量</th>
                  <th className="px-2 py-2">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7] whitespace-nowrap">
                {snap.covenants.map((c) => (
                  <tr key={c.code} className="hover:bg-[#F8FBFF]">
                    <td className="px-2.5 py-2.5 font-semibold text-[#071D52]">{c.entity}</td>
                    <td className="px-2 py-2.5 tabular-nums text-[#64748B]">{c.code}</td>
                    <td className="px-2 py-2.5">{c.metric}</td>
                    <td className="px-2 py-2.5 font-semibold tabular-nums">{c.current}</td>
                    <td className="px-2 py-2.5 tabular-nums text-[#475569]">{c.limit}</td>
                    <td className={`px-2 py-2.5 font-semibold tabular-nums ${c.state === "接近红线" ? "text-[#C2410C]" : c.state === "已核实" ? "text-[#047857]" : "text-[#64748B]"}`}>{c.buffer}</td>
                    <td className="px-2 py-2.5">
                      <Badge tone={c.state === "已核实" ? "green" : c.state === "接近红线" ? "orange" : "slate"}>{c.state}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-start gap-2 rounded-lg bg-[#F4F8FD] p-3 text-[11px] text-[#475569]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1559D0]" />
            <span>合同阈值为演示数据；正式运行应按借款主体与具体授信合同逐条核对触发条件与交叉违约条款。</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <h3 className="mb-3 border-l-4 border-[#0B2C6B] pl-2.5 text-sm font-bold text-[#071D52]">融资决策清单（本周重点）</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2">编号</th>
                <th className="px-3 py-2">主体</th>
                <th className="px-3 py-2 text-right">金额（亿）</th>
                <th className="px-3 py-2">到期窗口</th>
                <th className="px-3 py-2">可比较方案</th>
                <th className="px-3 py-2">责任人</th>
                <th className="px-3 py-2">截止日</th>
                <th className="px-3 py-2">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F7]">
              {snap.debts.map((d) => (
                <tr key={d.id} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5 font-semibold text-[#1559D0] tabular-nums">{d.id}</td>
                  <td className="px-3 py-2.5 font-semibold text-[#071D52]">{d.entity}</td>
                  <td className="px-3 py-2.5 text-right font-bold tabular-nums">{d.amount.toFixed(2)}</td>
                  <td className="px-3 py-2.5">{d.window}</td>
                  <td className="px-3 py-2.5 text-[#334155]">{d.method}</td>
                  <td className="px-3 py-2.5">{d.owner}</td>
                  <td className="px-3 py-2.5 tabular-nums">{d.due}</td>
                  <td className="px-3 py-2.5"><Badge tone={d.status === "处理中" ? "blue" : "orange"}>{d.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------- Page 14: 税务与跨境收付管理 ----------
export function Page14({ snap }: PageCtx) {
  const [viewDim, setViewDim] = useState<"tax" | "entity">("tax");
  const windows = [
    { wk: "1–7天", confirmed: 0.2, pending: 0 },
    { wk: "8–14天", confirmed: 0.18, pending: 0.1 },
    { wk: "15–21天", confirmed: 0.14, pending: 0.08 },
    { wk: "22–30天", confirmed: 0.1, pending: 0.06 },
  ];
  const totalConfirmed = +windows.reduce((s, w) => s + w.confirmed, 0).toFixed(2);
  const totalPending = +windows.reduce((s, w) => s + w.pending, 0).toFixed(2);
  const totalTax = +(totalConfirmed + totalPending).toFixed(2);
  const maxW = 0.35;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="未来30天预计缴税" value={totalTax.toFixed(2)} sub="已纳入现金流滚动预测跟踪" tone="orange" />
        <KpiCard label="其中：已确认待缴" value={totalConfirmed.toFixed(2)} sub={`占预计税款 ${((totalConfirmed / totalTax) * 100).toFixed(2)}%`} tone="blue" />
        <KpiCard label="已申报未退税" value="0.38" sub="审核进度分层跟踪中" tone="navy" />
        <KpiCard label="待办跨境收付" value="0.54" sub="预计收款 0.34 ｜ 待安排付款 0.20" tone="green" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">税款计划与资金准备（未来30天）</h3>
              <Badge tone="green">纳入资金预测</Badge>
            </div>
            <div className="inline-flex rounded-md border border-[#DCE6F4] bg-[#F4F8FD] p-0.5 text-[11px] font-semibold">
              <button type="button" onClick={() => setViewDim("tax")} className={`rounded px-2.5 py-1 ${viewDim === "tax" ? "bg-[#1559D0] text-white" : "text-[#475569]"}`}>税种明细</button>
              <button type="button" onClick={() => setViewDim("entity")} className={`rounded px-2.5 py-1 ${viewDim === "entity" ? "bg-[#1559D0] text-white" : "text-[#475569]"}`}>法人明细</button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
            <div className="flex items-end gap-4 pt-6 pb-2" style={{ height: 215 }}>
              {windows.map((w) => {
                const tot = +(w.confirmed + w.pending).toFixed(2);
                const hc = (w.confirmed / maxW) * 140;
                const hp = (w.pending / maxW) * 140;
                return (
                  <div key={w.wk} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[11px] font-bold text-[#071D52] tabular-nums">{tot.toFixed(2)}</span>
                    <div className="flex w-full max-w-[68px] flex-col-reverse overflow-hidden rounded-t-md">
                      <div className="flex items-center justify-center bg-[#1559D0] text-[10px] font-bold text-white tabular-nums" style={{ height: Math.max(18, hc) }}>
                        {w.confirmed.toFixed(2)}
                      </div>
                      {w.pending > 0 && (
                        <div className="flex items-center justify-center bg-[#93C5FD] text-[10px] font-bold text-[#071D52] tabular-nums" style={{ height: Math.max(18, hp) }}>
                          {w.pending.toFixed(2)}
                        </div>
                      )}
                    </div>
                    <span className="text-[10.5px] text-[#475569]">{w.wk}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-col justify-center space-y-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] p-3.5 text-xs">
              <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#1559D0]" />已确认待缴</span><strong className="tabular-nums">{totalConfirmed.toFixed(2)} 亿</strong></div>
              <div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#93C5FD]" />待复核预计</span><strong className="tabular-nums">{totalPending.toFixed(2)} 亿</strong></div>
              <div className="border-t border-[#DCE6F4] pt-2 text-sm font-extrabold text-[#C2410C] tabular-nums">合计税款：{totalTax.toFixed(2)} 亿元</div>
              <div className="text-[11px] text-[#64748B]">口径：{viewDim === "tax" ? "按税种汇总（增值税/附加/预缴等）" : "按法人纳税主体汇总"}；法定征期以申报日历为准。</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
            <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">退税进度（已申报未退 0.38 亿元）</h3>
            <div className="flex h-8 w-full overflow-hidden rounded-md text-[11px] font-bold text-white">
              <div className="flex items-center justify-center bg-[#0B2C6B]" style={{ width: "47.37%" }}>0.18亿</div>
              <div className="flex items-center justify-center bg-[#1559D0]" style={{ width: "31.58%" }}>0.12亿</div>
              <div className="flex items-center justify-center bg-[#6D9FE8]" style={{ width: "21.05%" }}>0.08亿</div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px] text-[#475569]">
              <div><strong className="text-[#071D52]">已审核待退</strong><div>47.37%</div></div>
              <div><strong className="text-[#1559D0]">审核中</strong><div>31.58%</div></div>
              <div><strong className="text-[#475569]">补充资料</strong><div>21.05%</div></div>
            </div>
          </div>

          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
            <h3 className="mb-3 border-l-4 border-[#10B981] pl-2.5 text-sm font-bold text-[#071D52]">跨境收付待办（合计 0.54 亿元）</h3>
            <div className="space-y-2.5 text-xs">
              <div className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#047857]">预计收款（结汇）</span>
                  <span className="text-sm font-extrabold text-[#071D52] tabular-nums">0.34 亿元</span>
                </div>
                <div className="mt-1 text-[11px] text-[#475569]">法人：国际贸易公司 ｜ 币种：USD ｜ 资料状态：银行审核中（预计 11-13）</div>
              </div>
              <div className="rounded-lg border border-[#FDBA74] bg-[#FFF7ED] p-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#C2410C]">待安排付款（付汇）</span>
                  <span className="text-sm font-extrabold text-[#071D52] tabular-nums">0.20 亿元</span>
                </div>
                <div className="mt-1 text-[11px] text-[#475569]">法人：国内贸易公司 ｜ 币种：USD ｜ 资料状态：合同与付汇资料待确认（预计 11-16）</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <h3 className="mb-3 border-l-4 border-[#0B2C6B] pl-2.5 text-sm font-bold text-[#071D52]">协同事项（申报、退税与跨境资料跟踪）</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2">编号</th>
                <th className="px-3 py-2">法人主体</th>
                <th className="px-3 py-2">事项类型</th>
                <th className="px-3 py-2 text-right">金额（亿）</th>
                <th className="px-3 py-2">时间窗口</th>
                <th className="px-3 py-2">责任人</th>
                <th className="px-3 py-2">计划日</th>
                <th className="px-3 py-2">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F7]">
              {snap.taxes.map((t) => (
                <tr key={t.id} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5 font-semibold text-[#1559D0] tabular-nums">{t.id}</td>
                  <td className="px-3 py-2.5 font-semibold text-[#071D52]">{t.entity}</td>
                  <td className="px-3 py-2.5">{t.type}</td>
                  <td className="px-3 py-2.5 text-right font-bold tabular-nums">{t.amount.toFixed(2)}</td>
                  <td className="px-3 py-2.5">{t.window}</td>
                  <td className="px-3 py-2.5">{t.owner}</td>
                  <td className="px-3 py-2.5 tabular-nums">{t.due}</td>
                  <td className="px-3 py-2.5"><Badge tone={t.status === "已核实" ? "green" : t.status === "待核实" ? "orange" : "slate"}>{t.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------- Page 15: 投资评审与资本配置 ----------
export function Page15({ snap }: PageCtx) {
  const [selectedId, setSelectedId] = useState(snap.projects[2]?.id ?? snap.projects[0]?.id ?? "");
  const totalBudget = +snap.projects.reduce((s, p) => s + p.budget, 0).toFixed(2);
  const totalPaid = +snap.projects.reduce((s, p) => s + p.paid, 0).toFixed(2);
  const totalCommitted = +snap.projects.reduce((s, p) => s + p.committed, 0).toFixed(2);
  const uncommitted = +(totalBudget - totalPaid - totalCommitted).toFixed(2);
  const sel = snap.projects.find((p) => p.id === selectedId) ?? snap.projects[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="项目批准现金预算" value={totalBudget.toFixed(2)} sub="从立项累计批准的现金预算总额" tone="navy" />
        <KpiCard label="从立项累计已支付" value={totalPaid.toFixed(2)} sub="含预付款，按项目追踪执行" tone="blue" />
        <KpiCard label="已签约未支付" value={totalCommitted.toFixed(2)} sub={`尚未承诺预算 ${uncommitted.toFixed(2)} 亿元`} tone="blue" />
        <KpiCard label="已投产项目效益兑现率" value="92.0" unit="%" sub="仅适用于已投产项目：0.46 / 0.50 亿" tone="orange" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">项目资金状态（点击项目联动右侧方案对比）</h3>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#475569]">
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-[#1559D0]" />已支付</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-[#93C5FD]" />已签约未付</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-[#CBD5E1]" />尚未承诺</span>
            </div>
          </div>

          <div className="space-y-3">
            {snap.projects.map((p) => {
              const rem = Math.max(0, +(p.budget - p.paid - p.committed).toFixed(2));
              const isSel = p.id === sel?.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`block w-full rounded-lg border p-3 text-left transition ${isSel ? "border-[#1559D0] bg-[#F4F8FD]" : "border-[#E2E8F0] hover:border-[#93C5FD]"}`}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#071D52]">{p.name} <span className="font-normal text-[#64748B]">（预算 {p.budget.toFixed(2)} 亿）</span></span>
                    <Badge tone={p.status === "已投产" ? "green" : p.status === "建设中" ? "blue" : "slate"}>{p.status}</Badge>
                  </div>
                  <div className="flex h-6 w-full overflow-hidden rounded text-[10px] font-bold">
                    <div className="flex items-center justify-center bg-[#1559D0] text-white tabular-nums" style={{ width: `${(p.paid / p.budget) * 100}%` }}>{p.paid.toFixed(2)}</div>
                    <div className="flex items-center justify-center bg-[#93C5FD] text-[#071D52] tabular-nums" style={{ width: `${(p.committed / p.budget) * 100}%` }}>{p.committed.toFixed(2)}</div>
                    <div className="flex items-center justify-center bg-[#E2E8F0] text-[#475569] tabular-nums" style={{ width: `${(rem / p.budget) * 100}%` }}>{rem.toFixed(2)}</div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
            <span>已支付 <strong className="text-[#071D52] tabular-nums">{totalPaid.toFixed(2)}</strong></span>
            <span>已签约未付 <strong className="text-[#071D52] tabular-nums">{totalCommitted.toFixed(2)}</strong></span>
            <span>尚未承诺 <strong className="text-[#071D52] tabular-nums">{uncommitted.toFixed(2)}</strong></span>
            <span>合计预算 <strong className="text-[#1559D0] tabular-nums">{totalBudget.toFixed(2)} 亿元</strong></span>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">方案比较 — {sel?.name}</h3>
            <Badge tone="blue">{sel?.id}</Badge>
          </div>
          {sel && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] p-3">
                  <div className="text-[#64748B]">剩余预算空间</div>
                  <div className="mt-1 text-lg font-extrabold text-[#071D52] tabular-nums">{(sel.budget - sel.paid).toFixed(2)} 亿元</div>
                </div>
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] p-3">
                  <div className="text-[#64748B]">13周现金影响</div>
                  <div className={`mt-1 text-lg font-extrabold tabular-nums ${sel.wk13Impact >= 0 ? "text-[#047857]" : "text-[#C2410C]"}`}>
                    {sel.wk13Impact >= 0 ? "+" : ""}{sel.wk13Impact.toFixed(2)} 亿元
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                      <th className="px-2.5 py-2">对比项</th>
                      <th className="px-2.5 py-2">按原计划</th>
                      <th className="px-2.5 py-2">分期推进</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF2F7]">
                    <tr><td className="px-2.5 py-2">基准现金低点</td><td className="px-2.5 py-2 tabular-nums">7.60 亿元</td><td className="px-2.5 py-2 font-semibold text-[#047857] tabular-nums">8.20 亿元</td></tr>
                    <tr><td className="px-2.5 py-2">审慎现金低点</td><td className="px-2.5 py-2 tabular-nums">6.20 亿元</td><td className="px-2.5 py-2 font-semibold text-[#1559D0] tabular-nums">{(6.2 + Math.max(0, sel.wk13Impact)).toFixed(2)} 亿元</td></tr>
                    <tr><td className="px-2.5 py-2">建议动作</td><td className="px-2.5 py-2 text-[#475569]" colSpan={2}>{sel.action}</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="rounded-lg bg-[#FFF7ED] p-3 text-[11px] text-[#9A3412]">
                提示：{sel.irrNote}。收益比较基于现金流预测与假设，未获正式批复的追加申请不计入已批准预算。
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <h3 className="mb-3 border-l-4 border-[#0B2C6B] pl-2.5 text-sm font-bold text-[#071D52]">资本决策清单（本期需决策的新增投入、追加申请与分期安排）</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2">编号</th>
                <th className="px-3 py-2">项目</th>
                <th className="px-3 py-2">请求事项</th>
                <th className="px-3 py-2 text-right">13周影响</th>
                <th className="px-3 py-2">责任人</th>
                <th className="px-3 py-2">截止日</th>
                <th className="px-3 py-2">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F7]">
              {snap.projects.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5 font-semibold text-[#1559D0] tabular-nums">{p.id}</td>
                  <td className="px-3 py-2.5 font-semibold text-[#071D52]">{p.name}</td>
                  <td className="px-3 py-2.5">{p.action}</td>
                  <td className={`px-3 py-2.5 text-right font-bold tabular-nums ${p.wk13Impact >= 0 ? "text-[#047857]" : "text-[#C2410C]"}`}>
                    {p.wk13Impact >= 0 ? "+" : ""}{p.wk13Impact.toFixed(2)} 亿
                  </td>
                  <td className="px-3 py-2.5">{p.owner}</td>
                  <td className="px-3 py-2.5 tabular-nums">{p.due}</td>
                  <td className="px-3 py-2.5"><Badge tone={p.status === "已投产" ? "green" : "blue"}>{p.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------- Page 16: 月末关账与会计质量 ----------
export function Page16({ snap, setSnap }: PageCtx) {
  const f = calcFinancialSummary(snap.financials);
  const doneCount = snap.closeStages.reduce((s, c) => s + c.done, 0);
  const totalCount = snap.closeStages.reduce((s, c) => s + c.total, 0);
  const rate = totalCount > 0 ? (doneCount / totalCount) * 100 : 0;
  const blockers = snap.closeStages.filter((c) => c.state === "阻塞");
  // 仅统计"待复核"的未入账分录，避免重复计算"已入账"
  const pendingAdjSum = +snap.closeAdj.filter((a) => a.status === "待复核").reduce((s, a) => s + a.amount, 0).toFixed(2);
  const reconAbsSum = +snap.closeRecon.filter((r) => r.status === "待核实").reduce((s, r) => s + Math.abs(r.diff), 0).toFixed(2);

  const cycleAdjStatus = (id: string) => {
    setSnap((prev) => ({
      ...prev,
      closeAdj: prev.closeAdj.map((a) => {
        if (a.id !== id) return a;
        const next: "待复核" | "已入账" | "已否决" = a.status === "待复核" ? "已入账" : a.status === "已入账" ? "已否决" : "待复核";
        return { ...a, status: next };
      }),
    }));
  };

  const toggleRecon = (id: string) => {
    setSnap((prev) => ({
      ...prev,
      closeRecon: prev.closeRecon.map((r) => (r.id === id ? { ...r, status: r.status === "待核实" ? "已核对" : "待核实" } : r)),
    }));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="关账完成率" value={rate.toFixed(1)} unit="%" sub={`${doneCount} / ${totalCount} 项关键关账任务已完成`} tone="blue" />
        <KpiCard label="关键路径阻塞" value={String(blockers.length)} unit="项" sub={`阻塞环节：${blockers.map((b) => b.step).join("、") || "无"}`} tone="orange" />
        <KpiCard label="待复核调整利润净影响" value={pendingAdjSum.toFixed(2)} sub={`模拟复核后营业利润：${(f.opProfit + pendingAdjSum).toFixed(2)} 亿元`} tone="orange" />
        <KpiCard label="账实或明细待核差异" value={reconAbsSum.toFixed(2)} sub="未对平项目绝对值合计（不抵消）" tone="navy" />
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">关账依赖与阻塞（6 大阶段，合计 {doneCount}/{totalCount}）</h3>
          <span className="text-[11px] text-[#64748B]">依赖规则：成本结转与收入确认完成后，方可最终财务复核</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {snap.closeStages.map((st) => {
            const cls =
              st.state === "阻塞"
                ? "border-[#FF8124] bg-[#FFF7ED]"
                : st.state === "已完成"
                  ? "border-[#10B981]/60 bg-[#ECFDF5]"
                  : "border-[#93C5FD] bg-[#F4F8FD]";
            return (
              <div key={st.step} className={`rounded-xl border p-3 text-center ${cls}`}>
                <div className="text-xs font-bold text-[#071D52]">{st.step}</div>
                <div className="mt-2 text-lg font-extrabold text-[#071D52] tabular-nums">{st.done}/{st.total}</div>
                <div className="mt-1 text-[11px] text-[#64748B]">{st.team}</div>
                <div className="mt-2">
                  <Badge tone={st.state === "已完成" ? "green" : st.state === "阻塞" ? "orange" : "blue"}>{st.state}</Badge>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">拟调整利润（点击状态切换；已入账不重复扣减）</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                  <th className="px-2.5 py-2">调整事项</th>
                  <th className="px-2.5 py-2">法人</th>
                  <th className="px-2.5 py-2">凭证号</th>
                  <th className="px-2.5 py-2 text-right">金额（亿）</th>
                  <th className="px-2.5 py-2">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {snap.closeAdj.map((a) => (
                  <tr key={a.id} className="hover:bg-[#F8FBFF]">
                    <td className="px-2.5 py-2.5 font-semibold text-[#071D52]">{a.matter}</td>
                    <td className="px-2.5 py-2.5">{a.entity}</td>
                    <td className="px-2.5 py-2.5 text-[#64748B] tabular-nums">{a.voucher}</td>
                    <td className="px-2.5 py-2.5 text-right font-bold text-[#C2410C] tabular-nums">{a.amount.toFixed(2)}</td>
                    <td className="px-2.5 py-2.5">
                      <button type="button" onClick={() => cycleAdjStatus(a.id)} className="cursor-pointer">
                        <Badge tone={a.status === "已入账" ? "green" : a.status === "待复核" ? "orange" : "slate"}>{a.status} ↻</Badge>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 text-xs text-[#475569]">
            待复核净影响合计：<strong className="text-[#C2410C] tabular-nums">{pendingAdjSum.toFixed(2)} 亿元</strong> ｜ 快报营业利润 {f.opProfit.toFixed(2)} → 模拟复核后 <strong className="text-[#071D52] tabular-nums">{(f.opProfit + pendingAdjSum).toFixed(2)} 亿元</strong>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#0B2C6B] pl-2.5 text-sm font-bold text-[#071D52]">待核对账差异（绝对值合计，不抵消）</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                  <th className="px-2.5 py-2">对账项目</th>
                  <th className="px-2.5 py-2">凭证号</th>
                  <th className="px-2.5 py-2">经办人</th>
                  <th className="px-2.5 py-2 text-right">差异（亿）</th>
                  <th className="px-2.5 py-2">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {snap.closeRecon.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F8FBFF]">
                    <td className="px-2.5 py-2.5 font-semibold text-[#071D52]">{r.item}</td>
                    <td className="px-2.5 py-2.5 text-[#64748B] tabular-nums">{r.voucher}</td>
                    <td className="px-2.5 py-2.5">{r.owner}</td>
                    <td className="px-2.5 py-2.5 text-right font-bold text-[#C2410C] tabular-nums">{r.diff.toFixed(2)}</td>
                    <td className="px-2.5 py-2.5">
                      <button type="button" onClick={() => toggleRecon(r.id)} className="cursor-pointer">
                        <Badge tone={r.status === "已核对" ? "green" : "orange"}>{r.status} ↻</Badge>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 text-[11px] text-[#64748B]">
            待核差异合计：<strong className="text-[#071D52] tabular-nums">{reconAbsSum.toFixed(2)} 亿元</strong>。对账差异不等同于已确认损失，完成核对与证据确认后再判定处理。
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Page 17: 集团合并与法人绩效 ----------
export function Page17({ snap, go }: PageCtx) {
  const f = calcFinancialSummary(snap.financials);
  const icAbsDiff = +snap.icPairs.reduce((s, p) => s + Math.abs(p.diff), 0).toFixed(2);
  const formalReported = snap.entities.filter((e) => e.report === "已报送").length;
  // 法人维度合并收入演示：合并前 97.20 - 抵消 4.80 = 92.40
  const preElim = +(snap.financials.revenue + 4.8).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="正式报送完成" value={`${formalReported} / ${snap.entities.length}`} unit="家" sub="未正式报送法人暂按快报口径纳入" tone="navy" />
        <KpiCard label="内部往来待核差异" value={icAbsDiff.toFixed(2)} sub="绝对值合计（不含内部收入抵消 4.80 亿）" tone="orange" />
        <KpiCard label="合并营业收入" value={snap.financials.revenue.toFixed(2)} sub={`合并前 ${preElim.toFixed(2)} − 内部抵消 4.80`} tone="blue" />
        <KpiCard label="合并营业利润" value={f.opProfit.toFixed(2)} sub="管理口径，含总部费用分摊" tone="green" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">法人管理绩效与报送质量</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                  <th className="px-2.5 py-2">法人 / 事业部</th>
                  <th className="px-2.5 py-2 text-right">对外收入（亿）</th>
                  <th className="px-2.5 py-2 text-right">管理利润（亿）</th>
                  <th className="px-2.5 py-2">报送状态</th>
                  <th className="px-2.5 py-2">对账状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {snap.entities.map((e) => (
                  <tr key={e.id} className="hover:bg-[#F8FBFF]">
                    <td className="px-2.5 py-2.5 font-semibold text-[#071D52]">{e.name}</td>
                    <td className="px-2.5 py-2.5 text-right tabular-nums">{e.rev.toFixed(2)}</td>
                    <td className={`px-2.5 py-2.5 text-right font-semibold tabular-nums ${e.profit < 0 ? "text-[#C2410C]" : "text-[#071D52]"}`}>{e.profit.toFixed(2)}</td>
                    <td className="px-2.5 py-2.5"><Badge tone={e.report === "已报送" ? "green" : "orange"}>{e.report}</Badge></td>
                    <td className="px-2.5 py-2.5"><Badge tone={e.recon === "已对账" ? "green" : e.recon === "部分核对" ? "blue" : "orange"}>{e.recon}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-[#64748B]">
            <span>收入合计：<strong className="text-[#071D52] tabular-nums">{snap.entities.reduce((s, e) => s + e.rev, 0).toFixed(2)} 亿元</strong></span>
            <button type="button" onClick={() => go("p16")} className="inline-flex items-center gap-1 font-semibold text-[#1559D0] hover:underline">
              返回关账核查 <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
            <h3 className="mb-2 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">合并桥（亿元）</h3>
            <NavyWaterfallChart
              height={210}
              steps={[
                { label: "合并前收入", value: preElim, kind: "start" },
                { label: "内部收入抵消", value: -4.8, kind: "neg" },
                { label: "合并收入", value: snap.financials.revenue, kind: "end" },
              ]}
            />
          </div>

          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
            <h3 className="mb-2 border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">内部往来核对（绝对差不抵消）</h3>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                  <th className="px-2 py-2">交易对</th>
                  <th className="px-2 py-2 text-right">应收方</th>
                  <th className="px-2 py-2 text-right">应付方</th>
                  <th className="px-2 py-2 text-right">差异</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {snap.icPairs.map((p) => (
                  <tr key={p.pair}>
                    <td className="px-2 py-2 font-medium text-[#071D52]">{p.pair}</td>
                    <td className="px-2 py-2 text-right tabular-nums">{p.ar.toFixed(2)}</td>
                    <td className="px-2 py-2 text-right tabular-nums">{p.ap.toFixed(2)}</td>
                    <td className="px-2 py-2 text-right font-bold text-[#C2410C] tabular-nums">{Math.abs(p.diff).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-2 text-right text-xs font-bold text-[#C2410C] tabular-nums">绝对差合计：{icAbsDiff.toFixed(2)} 亿元</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Page 18: 风险内控与整改闭环 ----------
const STAGES: RiskStage[] = ["待确认", "已分派", "处理中", "待复核", "已关闭"];

export function Page18({ snap, setSnap, go }: PageCtx) {
  const [selectedId, setSelectedId] = useState(snap.risks[0]?.id ?? "");
  const [errMsg, setErrMsg] = useState<string>("");
  const [okMsg, setOkMsg] = useState<string>("");

  const sel = snap.risks.find((r) => r.id === selectedId) ?? snap.risks[0];
  const highCount = snap.risks.filter((r) => r.level === "高风险" && r.stage !== "已关闭").length;
  const pendingReviewCount = snap.risks.filter((r) => r.stage === "待复核").length;
  const repeatCount = snap.risks.filter((r) => r.repeat).length;
  const closedCount = snap.risks.filter((r) => r.stage === "已关闭").length;

  const updateField = (id: string, patch: Partial<RiskItem>) => {
    setErrMsg("");
    setOkMsg("");
    setSnap((prev) => ({
      ...prev,
      risks: prev.risks.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  };

  const moveStage = (item: RiskItem, target: RiskStage) => {
    setErrMsg("");
    setOkMsg("");
    if (target === "已关闭") {
      if (!item.owner.trim()) {
        setErrMsg("阻断关闭：责任人不能为空。");
        return;
      }
      if (!item.reviewer.trim()) {
        setErrMsg("阻断关闭：独立复核人不能为空（禁止无复核关闭）。");
        return;
      }
      if (item.reviewer.trim() === item.owner.trim()) {
        setErrMsg("阻断关闭：独立复核人不能与经办责任人相同，请填写其他复核人。");
        return;
      }
      if (!item.evidence.trim()) {
        setErrMsg("阻断关闭：必须填写证据附件/底稿名称。");
        return;
      }
      if (!item.conclusion.trim()) {
        setErrMsg("阻断关闭：必须填写独立复核结论。");
        return;
      }
    }
    updateField(item.id, { stage: target });
    setOkMsg(`已将「${item.title}」流转至「${target}」并保存至本地。`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="高风险（未关闭）" value={String(highCount)} unit="项" sub="优先重点处置" tone="orange" />
        <KpiCard label="待独立复核" value={String(pendingReviewCount)} unit="项" sub="未经复核不得关闭" tone="blue" />
        <KpiCard label="重复发生问题" value={String(repeatCount)} unit="项" sub="需完善制度与控制" tone="orange" />
        <KpiCard label="已闭环关闭" value={String(closedCount)} unit="项" sub="已留存证据与复核结论" tone="green" />
        <KpiCard label="全部风险事项" value={String(snap.risks.length)} unit="项" sub="本地流程字段校验" tone="navy" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">整改状态看板（共 {snap.risks.length} 项）</h3>
            <span className="text-[11px] text-[#64748B]">发现问题 → 分派整改 → 落实措施 → 独立复核 → 有效关闭</span>
          </div>
          <div className="overflow-x-auto pb-2">
            <div className="grid min-w-[780px] grid-cols-5 gap-2.5">
              {STAGES.map((st) => {
                const items = snap.risks.filter((r) => r.stage === st);
                const headCls =
                  st === "处理中"
                    ? "bg-[#FFF7ED] text-[#C2410C] border-[#FDBA74]"
                    : st === "已关闭"
                      ? "bg-[#ECFDF5] text-[#047857] border-[#6EE7B7]"
                      : "bg-[#F4F8FD] text-[#071D52] border-[#DCE6F4]";
                return (
                  <div key={st} className="flex min-h-[260px] flex-col rounded-lg border border-[#E2E8F0] bg-[#F8FBFF]">
                    <div className={`rounded-t-lg border-b px-2.5 py-2 text-xs font-bold ${headCls}`}>
                      {st}（{items.length}）
                    </div>
                    <div className="flex-1 space-y-2 p-2">
                      {items.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            setSelectedId(r.id);
                            setErrMsg("");
                            setOkMsg("");
                          }}
                          className={`block w-full rounded-lg border bg-white p-2.5 text-left transition ${
                            r.id === sel?.id ? "border-[#1559D0] ring-2 ring-[#1559D0]/20" : "border-[#DCE6F4] hover:border-[#6D9FE8]"
                          }`}
                        >
                          <div className="text-[11.5px] font-bold leading-snug text-[#071D52]">{r.title}</div>
                          <div className="mt-1 text-[11px] font-extrabold text-[#C2410C] tabular-nums">{r.amount}</div>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1">
                            <Badge tone={r.level === "高风险" ? "orange" : r.level === "中风险" ? "blue" : "slate"}>{r.level}</Badge>
                            {r.repeat && <Badge tone="navy">重复</Badge>}
                          </div>
                          <div className="mt-1.5 text-[10.5px] text-[#64748B]">{r.owner} ｜ 截止 {r.due}</div>
                        </button>
                      ))}
                      {items.length === 0 && <div className="py-6 text-center text-[11px] text-[#94A3B8]">暂无事项</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">选中事项详情与独立复核</h3>
            {sel && <Badge tone={sel.level === "高风险" ? "orange" : "blue"}>{sel.id}</Badge>}
          </div>

          {sel ? (
            <div className="space-y-3 text-xs">
              <div className="rounded-lg bg-[#F4F8FD] p-3">
                <div className="font-bold text-[#071D52]">{sel.title}</div>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-[#C2410C] tabular-nums">{sel.amount}</span>
                  <Badge tone={sel.stage === "已关闭" ? "green" : "orange"}>{sel.stage}</Badge>
                  <button type="button" onClick={() => go(sel.sourcePage)} className="text-[11px] font-semibold text-[#1559D0] hover:underline">
                    回到来源页 ({sel.sourcePage.toUpperCase()}) →
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] leading-5 text-[#475569]">{sel.reason}</p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="block">
                  <span className="mb-1 block text-[11px] font-semibold text-[#475569]">经办责任人</span>
                  <input
                    value={sel.owner}
                    onChange={(e) => updateField(sel.id, { owner: e.target.value })}
                    className="w-full rounded-md border border-[#CBD5E1] px-2.5 py-1.5 text-xs focus:border-[#1559D0] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[11px] font-semibold text-[#475569]">独立复核人（不可同责任人）</span>
                  <input
                    value={sel.reviewer}
                    placeholder="填写复核人姓名"
                    onChange={(e) => updateField(sel.id, { reviewer: e.target.value })}
                    className="w-full rounded-md border border-[#CBD5E1] px-2.5 py-1.5 text-xs focus:border-[#1559D0] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-[#475569]">证据附件 / 底稿编号</span>
                <input
                  value={sel.evidence}
                  placeholder="如：银行调节表#202610 / 付款回单"
                  onChange={(e) => updateField(sel.id, { evidence: e.target.value })}
                  className="w-full rounded-md border border-[#CBD5E1] px-2.5 py-1.5 text-xs focus:border-[#1559D0] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold text-[#475569]">复核结论</span>
                <textarea
                  rows={2}
                  value={sel.conclusion}
                  placeholder="填写核实结果、金额影响与防重发措施"
                  onChange={(e) => updateField(sel.id, { conclusion: e.target.value })}
                  className="w-full rounded-md border border-[#CBD5E1] px-2.5 py-1.5 text-xs focus:border-[#1559D0] focus:outline-none"
                />
              </label>

              {errMsg && (
                <div role="alert" className="flex items-start gap-2 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] p-2.5 text-[11px] font-semibold text-[#B91C1C]">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{errMsg}</span>
                </div>
              )}
              {okMsg && (
                <div className="flex items-start gap-2 rounded-lg border border-[#6EE7B7] bg-[#ECFDF5] p-2.5 text-[11px] font-semibold text-[#047857]">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{okMsg}</span>
                </div>
              )}

              <div>
                <div className="mb-1.5 text-[11px] font-semibold text-[#475569]">流转状态（关闭将执行独立复核校验）</div>
                <div className="flex flex-wrap gap-1.5">
                  {STAGES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => moveStage(sel, st)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition ${
                        sel.stage === st
                          ? "border-[#1559D0] bg-[#1559D0] text-white"
                          : st === "已关闭"
                            ? "border-[#10B981] bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]"
                            : "border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F4F8FD]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-[10.5px] text-[#64748B]">注：当前为本地字段校验演示，不替代真实企业账号鉴权与审计留痕系统。</div>
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-[#64748B]">请选择左侧风险事项</div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <h3 className="mb-3 border-l-4 border-[#0B2C6B] pl-2.5 text-sm font-bold text-[#071D52]">需 CFO 协调的行动清单</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2">编号</th>
                <th className="px-3 py-2">事项</th>
                <th className="px-3 py-2">影响金额</th>
                <th className="px-3 py-2">责任人</th>
                <th className="px-3 py-2">独立复核人</th>
                <th className="px-3 py-2">截止日</th>
                <th className="px-3 py-2">状态</th>
                <th className="px-3 py-2">来源页</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F7]">
              {snap.risks.map((r) => (
                <tr key={r.id} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5 font-semibold text-[#1559D0] tabular-nums">{r.id}</td>
                  <td className="px-3 py-2.5 font-semibold text-[#071D52]">{r.title}</td>
                  <td className="px-3 py-2.5 font-bold text-[#C2410C] tabular-nums">{r.amount}</td>
                  <td className="px-3 py-2.5">{r.owner}</td>
                  <td className="px-3 py-2.5 text-[#475569]">{r.reviewer || "未指派"}</td>
                  <td className="px-3 py-2.5 tabular-nums">{r.due}</td>
                  <td className="px-3 py-2.5"><Badge tone={r.stage === "已关闭" ? "green" : r.stage === "待复核" ? "blue" : "orange"}>{r.stage}</Badge></td>
                  <td className="px-3 py-2.5">
                    <button type="button" onClick={() => go(r.sourcePage)} className="font-semibold text-[#1559D0] hover:underline">
                      查看 {r.sourcePage.toUpperCase()} →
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

// ---------- 数据管理中心 ----------
function csvCell(val: unknown): string {
  let s = String(val ?? "");
  // 防 CSV 公式注入（= + - @ 制表符 回车）
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  if (/[",\r\n]/.test(s)) {
    s = `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function DataCenterPage({
  snap,
  setSnap,
  resetSnap,
}: PageCtx & { resetSnap: () => void }) {
  const [importText, setImportText] = useState("");
  const [preview, setPreview] = useState<{ data: CfoSnapshot; summary: string[] } | null>(null);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const tables = [
    { key: "entities", name: "法人主体与现金台账", count: snap.entities.length, pages: "01 / 02 / 12 / 17" },
    { key: "contracts", name: "合同履约与收入核验", count: snap.contracts.length, pages: "05" },
    { key: "credits", name: "客户授信与报价关联", count: snap.credits.length, pages: "06 / 11" },
    { key: "mfgOrders", name: "制造瓶颈订单对比", count: snap.mfgOrders.length, pages: "07" },
    { key: "trades", name: "贸易交易与外币敞口", count: snap.trades.length, pages: "08" },
    { key: "payments", name: "采购应付付款池", count: snap.payments.length, pages: "09 / 12" },
    { key: "inventory", name: "存货库龄结构", count: snap.inventory.length, pages: "10" },
    { key: "week13", name: "未来13周现金预测", count: snap.week13.length, pages: "01 / 12" },
    { key: "debts", name: "融资到期债务明细", count: snap.debts.length, pages: "13" },
    { key: "covenants", name: "银行契约红线清单", count: snap.covenants.length, pages: "13" },
    { key: "taxes", name: "税务与跨境收付事项", count: snap.taxes.length, pages: "14" },
    { key: "projects", name: "资本项目预算台账", count: snap.projects.length, pages: "15" },
    { key: "closeStages", name: "月末关账六阶段任务", count: snap.closeStages.length, pages: "16" },
    { key: "risks", name: "风险内控整改闭环", count: snap.risks.length, pages: "01 / 18" },
  ];

  const handleExportJson = () => {
    const payload = {
      schemaVersion: "cfo-cockpit-v2",
      exportedAt: new Date().toISOString(),
      source: "龙头会服 · 财务总监驾驶舱（本地示例快照）",
      snapshot: snap,
    };
    downloadBlob(JSON.stringify(payload, null, 2), `cfo-cockpit-backup-${snap.meta.balanceDate}.json`, "application/json;charset=utf-8");
    setMsg({ type: "ok", text: "已导出完整 JSON 备份文件。" });
  };

  const handleExportRisksCsv = () => {
    const headers = ["ID", "事项", "影响金额", "等级", "阶段", "责任人", "独立复核人", "部门", "截止日", "来源页", "证据", "结论"];
    const rows = snap.risks.map((r) => [r.id, r.title, r.amount, r.level, r.stage, r.owner, r.reviewer, r.dept, r.due, r.sourcePage, r.evidence, r.conclusion]);
    const csv = "\uFEFF" + [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    downloadBlob(csv, `cfo-risks-${snap.meta.balanceDate}.csv`, "text/csv;charset=utf-8");
    setMsg({ type: "ok", text: `已导出风险闭环 CSV（共 ${snap.risks.length} 条，已开启防公式注入）。` });
  };

  const handleExportCreditsCsv = () => {
    const headers = ["ID", "客户", "核定额度(亿)", "应收(亿)", "逾期(亿)", "合同资产", "订单占用", "新申请", "销售责任", "财务责任", "状态"];
    const rows = snap.credits.map((c) => [c.id, c.name, c.limit, c.ar, c.arOverdue, c.contractAsset, c.orderReserve, c.newApply, c.salesOwner, c.finOwner, c.reviewState]);
    const csv = "\uFEFF" + [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    downloadBlob(csv, `cfo-credits-${snap.meta.balanceDate}.csv`, "text/csv;charset=utf-8");
    setMsg({ type: "ok", text: `已导出客户授信 CSV（共 ${snap.credits.length} 条，已开启防公式注入）。` });
  };

  const validateImport = (raw: string) => {
    setMsg(null);
    setPreview(null);
    try {
      const parsed = JSON.parse(raw);
      const candidate: unknown = parsed?.snapshot ?? parsed;
      if (!candidate || typeof candidate !== "object") {
        throw new Error("JSON 结构无效：缺少 snapshot 对象。");
      }
      const c = candidate as Partial<CfoSnapshot>;
      const requiredArrays: (keyof CfoSnapshot)[] = ["entities", "credits", "payments", "risks", "week13", "debts", "projects"];
      for (const k of requiredArrays) {
        if (!Array.isArray(c[k])) {
          throw new Error(`字段校验失败：缺失或非法数组 "${String(k)}"。`);
        }
      }
      if (!c.meta || typeof c.meta.groupName !== "string" || !c.financials || typeof c.financials.revenue !== "number" || !Number.isFinite(c.financials.revenue)) {
        throw new Error("元信息或 financials.revenue 非法（必须为有限数字）。");
      }
      const seenRisk = new Set<string>();
      for (const r of c.risks as RiskItem[]) {
        if (!r?.id || seenRisk.has(r.id)) {
          throw new Error(`风险表存在空主键或重复主键：${String(r?.id)}`);
        }
        seenRisk.add(r.id);
      }
      setPreview({
        data: c as CfoSnapshot,
        summary: [
          `集团：${c.meta.groupName} ｜ 期间：${c.meta.period}`,
          `营业收入：${c.financials.revenue.toFixed(2)} 亿元`,
          `法人数：${c.entities!.length} ｜ 客户授信：${c.credits!.length} ｜ 风险事项：${c.risks!.length}`,
        ],
      });
    } catch (e) {
      setMsg({ type: "err", text: `校验未通过（原数据未修改）：${e instanceof Error ? e.message : "格式错误"}` });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const txt = String(reader.result ?? "");
      setImportText(txt);
      validateImport(txt);
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-4 text-xs text-[#9A3412]">
        <div className="flex items-start gap-2">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <strong>存储与能力边界说明：</strong>
            本页面数据仅保存在您当前浏览器的 <code className="rounded bg-white/80 px-1">localStorage</code> 中，用于 18 页交互演示与本地备份恢复。
            尚未接入企业服务端数据库、账号权限体系、审批流引擎及真实 ERP/银行流水接口。
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex items-center gap-2">
            <Database className="h-4 w-4 text-[#1559D0]" />
            <h3 className="text-sm font-bold text-[#071D52]">统一数据表目录（跨页单源驱动）</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                  <th className="px-2.5 py-2">逻辑表</th>
                  <th className="px-2.5 py-2">中文名称</th>
                  <th className="px-2.5 py-2 text-right">记录数</th>
                  <th className="px-2.5 py-2">关联页面</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {tables.map((t) => (
                  <tr key={t.key} className="hover:bg-[#F8FBFF]">
                    <td className="px-2.5 py-2 font-mono text-[11px] text-[#1559D0]">{t.key}</td>
                    <td className="px-2.5 py-2 font-medium text-[#071D52]">{t.name}</td>
                    <td className="px-2.5 py-2 text-right font-bold tabular-nums">{t.count}</td>
                    <td className="px-2.5 py-2 text-[#64748B]">{t.pages}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
            <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">备份导出与恢复</h3>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={handleExportJson} className="inline-flex items-center gap-1.5 rounded-md bg-[#1559D0] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0D47A1]">
                <Download className="h-3.5 w-3.5" /> 导出完整 JSON 备份
              </button>
              <button type="button" onClick={handleExportRisksCsv} className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#071D52] hover:bg-[#F4F8FD]">
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#059669]" /> 导出风险闭环 CSV
              </button>
              <button type="button" onClick={handleExportCreditsCsv} className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#071D52] hover:bg-[#F4F8FD]">
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#059669]" /> 导出客户授信 CSV
              </button>
              <button
                type="button"
                onClick={() => {
                  resetSnap();
                  setPreview(null);
                  setMsg({ type: "ok", text: "已重置为初始示例快照（华衡集团）。" });
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#FDBA74] bg-[#FFF7ED] px-3 py-2 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> 重置示例数据
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
            <h3 className="mb-2 border-l-4 border-[#0B2C6B] pl-2.5 text-sm font-bold text-[#071D52]">JSON 导入（先校验预览，失败不改原数据）</h3>
            <div className="mb-2 flex items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#93C5FD] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE]">
                <Upload className="h-3.5 w-3.5" /> 选择 JSON 文件
                <input type="file" accept=".json,application/json" onChange={handleFileChange} className="sr-only" />
              </label>
              <span className="text-[11px] text-[#64748B]">或在下方粘贴备份 JSON</span>
            </div>
            <textarea
              rows={5}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder='粘贴导出的 {"schemaVersion": "cfo-cockpit-v2", "snapshot": ...}'
              className="w-full rounded-md border border-[#CBD5E1] p-2 font-mono text-[11px] focus:border-[#1559D0] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => validateImport(importText)}
                disabled={!importText.trim()}
                className="rounded-md bg-[#0B2C6B] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
              >
                校验并预览
              </button>
              <button
                type="button"
                onClick={() => {
                  setImportText("");
                  setPreview(null);
                  setMsg(null);
                }}
                className="rounded-md border border-[#CBD5E1] px-3 py-1.5 text-xs text-[#475569]"
              >
                清空
              </button>
            </div>

            {preview && (
              <div className="mt-3 rounded-lg border border-[#6EE7B7] bg-[#ECFDF5] p-3 text-xs text-[#065F46]">
                <div className="font-bold">校验通过，预览待应用：</div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px]">
                  {preview.summary.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="mt-2.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSnap(() => preview.data);
                      setPreview(null);
                      setImportText("");
                      setMsg({ type: "ok", text: "已成功导入新快照并刷新全部 18 页。" });
                    }}
                    className="rounded bg-[#059669] px-3 py-1 text-[11px] font-semibold text-white"
                  >
                    确认覆盖并应用
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreview(null);
                      setMsg({ type: "ok", text: "已取消导入，当前数据保持不变。" });
                    }}
                    className="rounded border border-[#6EE7B7] bg-white px-3 py-1 text-[11px] font-semibold text-[#047857]"
                  >
                    取消
                  </button>
                </div>
              </div>
            )}

            {msg && (
              <div className={`mt-3 flex items-start gap-2 rounded-lg p-2.5 text-[11px] font-semibold ${msg.type === "ok" ? "bg-[#ECFDF5] text-[#047857]" : "bg-[#FEF2F2] text-[#B91C1C]"}`}>
                {msg.type === "ok" ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
                <span>{msg.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 text-[11px] text-[#475569]">
        示例快照锚点核对：收入 {INITIAL_SNAPSHOT.financials.revenue.toFixed(2)} 亿 ｜ 预算 {INITIAL_SNAPSHOT.financials.revBudget.toFixed(2)} 亿 ｜ 利润 {calcFinancialSummary(INITIAL_SNAPSHOT.financials).opProfit.toFixed(2)} 亿 ｜ 可用现金 {calcFinancialSummary(INITIAL_SNAPSHOT.financials).availCash.toFixed(2)} 亿。
      </div>
    </div>
  );
}
