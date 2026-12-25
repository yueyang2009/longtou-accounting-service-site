"use client";

import { useState } from "react";
import { type PageCtx, KpiCard } from "./pages-core";
import { DualLineChart, NavyWaterfallChart } from "./charts";
import { calcFinancialSummary } from "./data";

export function Page07({ snap }: PageCtx) {
  const [ordId, setOrdId] = useState(snap.mfgOrders[0].id);
  const ord = snap.mfgOrders.find((o) => o.id === ordId) || snap.mfgOrders[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="制造已销成本" value={snap.financials.mfgCost.toFixed(2)} sub="制造业口径（集团合计 66.53 亿）" tone="navy" />
        <KpiCard label="同产量标准成本差异" value="+1.20" sub="不利差异：材料 + 转换 + 质量" tone="orange" />
        <KpiCard label="可调整产能" value="6.00" unit="万标准工时" sub="基于产线瓶颈评估" tone="blue" />
        <KpiCard label="质量损失" value="0.16" sub="报废、返工及相关损失" tone="orange" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-2 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">同产量成本差异桥（亿元）</h3>
          <NavyWaterfallChart
            height={240}
            steps={[
              { label: "标准成本", value: 39.93, kind: "start" },
              { label: "材料价格", value: 0.48, kind: "neg" },
              { label: "材料耗用", value: 0.32, kind: "neg" },
              { label: "转换成本", value: 0.44, kind: "neg" },
              { label: "质量损失", value: 0.16, kind: "neg" },
              { label: "效率改善", value: -0.2, kind: "pos" },
              { label: "实际已销", value: 41.13, kind: "end" },
            ]}
          />
        </div>
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">瓶颈订单方案比较</h3>
            <select value={ordId} onChange={(e) => setOrdId(e.target.value)} className="rounded border border-[#CBD5E1] px-2 py-1 text-xs text-[#071D52]">
              {snap.mfgOrders.map((o) => (
                <option key={o.id} value={o.id}>{o.id}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-[#FDBA74] bg-[#FFF9F4] p-3">
              <div className="font-bold text-[#C2410C]">自制方案</div>
              <div className="mt-2 text-[#475569]">增量现金成本</div>
              <div className="text-lg font-extrabold text-[#071D52] tabular-nums">{ord.inHouseCash.toFixed(2)} 亿</div>
              <div className="mt-1 font-semibold text-[#D95D00]">交期：{ord.inHouseDelay}</div>
            </div>
            <div className="rounded-lg border border-[#BFDBFE] bg-[#F4F8FD] p-3">
              <div className="font-bold text-[#1559D0]">外协方案</div>
              <div className="mt-2 text-[#475569]">外协 + 质量保障</div>
              <div className="text-lg font-extrabold text-[#071D52] tabular-nums">{(ord.outCost + ord.outQuality).toFixed(2)} 亿</div>
              <div className="mt-1 font-semibold text-[#059669]">交期：满足</div>
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-[#EFF6FF] p-3 text-xs text-[#1E3A8A]">{ord.saveNote}</div>
        </div>
      </div>
    </div>
  );
}

export function Page08({ snap }: PageCtx) {
  const [tid, setTid] = useState(snap.trades[0].id);
  const tr = snap.trades.find((x) => x.id === tid) || snap.trades[0];
  const contrib = +(tr.rev - tr.buy - tr.logistics - tr.finance - tr.other).toFixed(2);
  const netFx = tr.fxAr - tr.fxAp - tr.fxHedge;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="贸易对外收入" value="33.80" sub="国内 20.60 ｜ 国际 13.20" tone="blue" />
        <KpiCard label="分摊及抵消后营业利润" value="3.50" sub="已销贸易成本 25.40 亿" tone="green" />
        <KpiCard label="交易资金占用" value="4.20" sub="期末管理口径" tone="navy" />
        <KpiCard label="待核实货权异常" value="3" unit="项" sub="提单/仓单/锁汇需复核" tone="orange" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">单笔交易完整贡献（切换交易联动）</h3>
            <select value={tid} onChange={(e) => setTid(e.target.value)} className="rounded border border-[#CBD5E1] px-2 py-1 text-xs">
              {snap.trades.map((x) => <option key={x.id} value={x.id}>{x.id}</option>)}
            </select>
          </div>
          <NavyWaterfallChart
            height={230}
            steps={[
              { label: "未税收入", value: tr.rev, kind: "start" },
              { label: "采购成本", value: -tr.buy, kind: "neg" },
              { label: "运保仓储", value: -tr.logistics, kind: "neg" },
              { label: "融资成本", value: -tr.finance, kind: "neg" },
              { label: "其他费用", value: -tr.other, kind: "neg" },
              { label: "交易贡献", value: contrib, kind: "end" },
            ]}
          />
        </div>
        <div className="space-y-3 rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5 text-xs">
          <h3 className="border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">货权证据与外汇敞口（分币种）</h3>
          <div className="rounded-lg bg-[#F4F8FD] p-3">
            <div className="font-bold text-[#071D52]">货权证据</div>
            <div className="mt-1 text-[#475569]">{tr.titleDoc}</div>
          </div>
          <div className="rounded-lg border border-[#FED7AA] bg-[#FFF9F4] p-3">
            <div className="font-bold text-[#C2410C]">同币种到期桶敞口（{tr.fxCur} 万，不折算人民币亿元）</div>
            <div className="mt-1 text-[#334155]">
              应收 {tr.fxAr} 万 − 应付 {tr.fxAp} 万 − 已锁汇 {tr.fxHedge} 万 = <b>{netFx >= 0 ? `净多头 ${netFx}` : `净空头 ${Math.abs(netFx)}`} 万 {tr.fxCur}</b>
            </div>
          </div>
          <div className="rounded-lg bg-[#ECFDF5] p-3 text-[#047857]">异常提醒：{tr.issue}（待确认返利 {tr.rebate.toFixed(2)} 亿未计入利润）</div>
        </div>
      </div>
    </div>
  );
}

export function Page09({ snap }: PageCtx) {
  const [filter, setFilter] = useState<"全部" | "可支付" | "待核实">("全部");
  const totalReq = snap.payments.reduce((s, p) => s + p.amount, 0);
  const approved = snap.payments.filter((p) => p.status === "已批准" && p.threeWayOk).reduce((s, p) => s + p.amount, 0);
  const pending = snap.payments.filter((p) => p.status !== "已批准" || !p.threeWayOk).reduce((s, p) => s + p.amount, 0);
  const rows = filter === "全部" ? snap.payments : filter === "可支付" ? snap.payments.filter((p) => p.status === "已批准" && p.threeWayOk) : snap.payments.filter((p) => !p.threeWayOk || p.status !== "已批准");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="应付账款余额" value="12.40" sub="截至日账面余额" tone="navy" />
        <KpiCard label="未来7日付款申请" value={totalReq.toFixed(2)} sub="与第12页共享同一付款池" tone="blue" />
        <KpiCard label="条件齐全已审批" value={approved.toFixed(2)} sub="三单匹配通过" tone="green" />
        <KpiCard label="待核实 / 暂缓" value={pending.toFixed(2)} sub="缺票/疑似重复不放行" tone="orange" />
      </div>

      <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">CFO 重点付款清单（本地状态登记，不连真实银行）</h3>
          <div className="flex gap-1.5">
            {(["全部", "可支付", "待核实"] as const).map((k) => (
              <button key={k} type="button" onClick={() => setFilter(k)} className={`rounded-full px-3 py-1 text-xs font-semibold ${filter === k ? "bg-[#1559D0] text-white" : "bg-[#F1F5F9] text-[#475569]"}`}>{k}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-3 py-2.5">法人 / 供应商</th>
                <th className="px-3 py-2.5 text-right">金额</th>
                <th className="px-3 py-2.5">到期日</th>
                <th className="px-3 py-2.5">三单匹配</th>
                <th className="px-3 py-2.5">条件与风险</th>
                <th className="px-3 py-2.5">审批状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FBFF]">
                  <td className="px-3 py-2.5"><div className="font-bold text-[#071D52]">{p.entity}</div><div className="text-[11px] text-[#64748B]">{p.supplier}</div></td>
                  <td className="px-3 py-2.5 text-right font-bold tabular-nums">{p.amount.toFixed(2)} 亿</td>
                  <td className="px-3 py-2.5">{p.due}</td>
                  <td className="px-3 py-2.5">{p.threeWayOk ? <span className="font-semibold text-[#059669]">✓ 齐全</span> : <span className="font-semibold text-[#D95D00]">⚠ 待补</span>}</td>
                  <td className="px-3 py-2.5 text-[#475569]">{p.risk}</td>
                  <td className="px-3 py-2.5"><span className={`rounded-full px-2 py-0.5 font-semibold ${p.status === "已批准" ? "bg-[#ECFDF5] text-[#047857]" : "bg-[#FFF1E6] text-[#C2410C]"}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Page10({ snap }: PageCtx) {
  const [dsoCut, setDsoCut] = useState(3);
  const [dioCut, setDioCut] = useState(5);
  const [dpoAdd, setDpoAdd] = useState(2);
  const ccc = 68 + 83 - 56 - dsoCut - dioCut - dpoAdd;
  const estRelease = +((dsoCut * 0.31) + (dioCut * 0.22) + (dpoAdd * 0.22)).toFixed(2);
  const totalInv = snap.inventory.reduce((s, r) => s + r.d30 + r.d90 + r.d180 + r.dOver, 0);
  const over180 = snap.inventory.reduce((s, r) => s + r.dOver, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="期末存货账面净额" value={totalInv.toFixed(2)} sub="截至 2026-10-31" tone="blue" />
        <KpiCard label="180天以上存货净额" value={over180.toFixed(2)} sub={`占存货 ${((over180 / totalInv) * 100).toFixed(2)}%`} tone="navy" />
        <KpiCard label="待核实新增减值影响" value="0.18" sub="待核实（非已入账损失）" tone="orange" />
        <KpiCard label="情景现金转换周期 CCC" value={String(ccc)} unit="天" sub={`理论释放现金 ≈ ${estRelease.toFixed(2)} 亿（情景）`} tone="green" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">库存结构与库龄堆叠分布（亿元）</h3>
          <div className="space-y-3.5 text-xs">
            {snap.inventory.map((r) => {
              const sum = r.d30 + r.d90 + r.d180 + r.dOver;
              return (
                <div key={r.cat}>
                  <div className="mb-1 flex justify-between"><span className="font-bold text-[#071D52]">{r.cat}</span><span className="font-bold tabular-nums">{sum.toFixed(2)} 亿</span></div>
                  <div className="flex h-6 overflow-hidden rounded-md bg-[#F1F5F9]">
                    <div className="flex items-center justify-center bg-[#1559D0] text-[10px] font-bold text-white" style={{ width: `${(r.d30 / 6.2) * 100}%` }}>{r.d30.toFixed(1)}</div>
                    <div className="flex items-center justify-center bg-[#6D9FE8] text-[10px] font-bold text-white" style={{ width: `${(r.d90 / 6.2) * 100}%` }}>{r.d90.toFixed(1)}</div>
                    <div className="flex items-center justify-center bg-[#93C5FD] text-[10px] font-bold text-[#071D52]" style={{ width: `${(r.d180 / 6.2) * 100}%` }}>{r.d180.toFixed(1)}</div>
                    <div className="flex items-center justify-center bg-[#A78BFA] text-[10px] font-bold text-white" style={{ width: `${(r.dOver / 6.2) * 100}%` }}>{r.dOver.toFixed(1)}</div>
                  </div>
                </div>
              );
            })}
            <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-[#64748B]">
              <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-[#1559D0]" />0–30天</span>
              <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-[#6D9FE8]" />31–90天</span>
              <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-[#93C5FD]" />91–180天</span>
              <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-[#A78BFA]" />180天+</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5 text-xs space-y-3">
          <h3 className="border-l-4 border-[#10B981] pl-2.5 text-sm font-bold text-[#071D52]">营运资金改善路径试算</h3>
          <div><div className="flex justify-between"><span>应收缩短（DSO）</span><b>−{dsoCut} 天</b></div><input type="range" min={0} max={15} value={dsoCut} onChange={(e) => setDsoCut(Number(e.target.value))} className="mt-1 w-full accent-[#1559D0]" /></div>
          <div><div className="flex justify-between"><span>库存缩短（DIO）</span><b>−{dioCut} 天</b></div><input type="range" min={0} max={20} value={dioCut} onChange={(e) => setDioCut(Number(e.target.value))} className="mt-1 w-full accent-[#1559D0]" /></div>
          <div><div className="flex justify-between"><span>应付延长（DPO）</span><b>+{dpoAdd} 天</b></div><input type="range" min={0} max={15} value={dpoAdd} onChange={(e) => setDpoAdd(Number(e.target.value))} className="mt-1 w-full accent-[#10B981]" /></div>
          <div className="rounded-lg bg-[#ECFDF5] p-3 text-[#047857]">
            <b>情景结果：</b>CCC 从 95 天压至 <b>{ccc} 天</b>，理论释放营运资金约 <b>{estRelease.toFixed(2)} 亿元</b>（不自动计入实际现金余额）。
          </div>
        </div>
      </div>
    </div>
  );
}

export function Page11({ snap, selectedCustomerId, setSelectedCustomerId, go }: PageCtx) {
  const c = snap.credits.find((x) => x.id === selectedCustomerId) || snap.credits[0];
  const curUsed = +(c.ar + c.contractAsset + c.orderReserve).toFixed(2);
  const afterUsed = +(curUsed + c.newApply).toFixed(2);
  const over = Math.max(0, +(afterUsed - c.limit).toFixed(2));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="应收账款总额" value="20.60" sub="含未逾期 17.51 ｜ 逾期 3.09" tone="blue" />
        <KpiCard label="逾期应收" value="3.09" sub="占应收 15.00%（不重复相加）" tone="orange" />
        <KpiCard label="应收周转天数 DSO" value="68" unit="天" sub="与第10页 CCC 严格一致" tone="navy" />
        <KpiCard label="同到期批次回收率" value="91.50" unit="%" sub="本批应收 10.00 亿，已收 9.15 亿" tone="green" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">客户集团应收与逾期（点击同步第06页信用）</h3>
          <div className="space-y-3 text-xs">
            {snap.credits.map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setSelectedCustomerId(x.id)}
                className={`block w-full rounded-lg border p-3 text-left transition ${x.id === c.id ? "border-[#1559D0] bg-[#EFF6FF]" : "border-[#E2E8F0] hover:bg-[#F8FBFF]"}`}
              >
                <div className="mb-1.5 flex justify-between">
                  <span className="font-bold text-[#071D52]">{x.name}</span>
                  <span className="tabular-nums text-[#334155]">应收 {x.ar.toFixed(2)} ｜ 逾期 <b className="text-[#D95D00]">{x.arOverdue.toFixed(2)}</b> 亿</span>
                </div>
                <div className="flex h-4 overflow-hidden rounded bg-[#E2E8F0]">
                  <div className="bg-[#1559D0]" style={{ width: `${((x.ar - x.arOverdue) / 4) * 100}%` }} />
                  <div className="bg-[#FF8124]" style={{ width: `${(x.arOverdue / 4) * 100}%` }} />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5 text-xs">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="border-l-4 border-[#FF8124] pl-2.5 text-sm font-bold text-[#071D52]">信用档案 — {c.name}</h3>
            <button type="button" onClick={() => go("p06")} className="font-semibold text-[#1559D0] hover:underline">联查报价授信 →</button>
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-lg bg-[#F4F8FD] p-3">
            <div><span className="text-[#64748B]">核定额度</span><div className="mt-1 text-xl font-extrabold text-[#071D52] tabular-nums">{c.limit.toFixed(2)} 亿</div></div>
            <div><span className="text-[#64748B]">当前占用</span><div className="mt-1 text-xl font-extrabold text-[#D95D00] tabular-nums">{curUsed.toFixed(2)} 亿</div></div>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="flex justify-between"><span>新增申请占用</span><b className="tabular-nums">{c.newApply.toFixed(2)} 亿</b></div>
            <div className="flex justify-between"><span>批准后总占用</span><b className="tabular-nums">{afterUsed.toFixed(2)} 亿</b></div>
            <div className="flex justify-between"><span>超额度风险</span><b className={over > 0 ? "text-[#D95D00]" : "text-[#059669]"}>{over.toFixed(2)} 亿</b></div>
            <div className="mt-2 rounded bg-[#FFF9F4] p-2.5 text-[#334155]">下一步动作：{c.action}（{c.salesOwner} / {c.finOwner}）</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Page12({ snap, go }: PageCtx) {
  const f = calcFinancialSummary(snap.financials);
  const minPrudent = Math.min(...snap.week13.map((w) => w.prudent));
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="当前可用现金" value={f.availCash.toFixed(2)} sub={`账面 ${f.endCash.toFixed(2)} − 受限 ${snap.financials.restricted.toFixed(2)}`} tone="blue" />
        <KpiCard label="未来7天法人支付缺口" value="0.35" sub="国际贸易法人（不得被控股随意抵销）" tone="orange" />
        <KpiCard label="13周审慎最低余额" value={minPrudent.toFixed(2)} sub="安全线 6.00 亿 · 余量 0.20 亿" tone="navy" />
        <KpiCard label="已批未付（第09页联动）" value="1.80" sub="同一付款池 ID 去重校验" tone="green" onClick={() => go("p09")} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-2 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">13 周现金余额预测（基准 vs 审慎，亿元）</h3>
          <DualLineChart
            labels={snap.week13.map((w) => w.wk)}
            s1={snap.week13.map((w) => w.base)}
            s2={snap.week13.map((w) => w.prudent)}
            s1Name="基准预测"
            s2Name="审慎预测"
            safeLine={6.0}
          />
        </div>

        <div className="rounded-xl border border-[#DCE6F4] bg-white p-4 shadow-[0_2px_10px_rgba(7,29,82,0.04)] sm:p-5">
          <h3 className="mb-3 border-l-4 border-[#1559D0] pl-2.5 text-sm font-bold text-[#071D52]">法人可用资金与受限约束</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#DCE6F4] bg-[#F4F8FD] text-[#475569]">
                <th className="px-2 py-2 text-left">法人主体</th>
                <th className="px-2 py-2 text-right">账面</th>
                <th className="px-2 py-2 text-right">受限</th>
                <th className="px-2 py-2 text-right">可用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F6]">
              {snap.entities.map((e) => (
                <tr key={e.id}>
                  <td className="px-2 py-2 font-medium text-[#071D52]">{e.name}</td>
                  <td className="px-2 py-2 text-right tabular-nums">{e.cash.toFixed(2)}</td>
                  <td className="px-2 py-2 text-right tabular-nums text-[#64748B]">{e.restricted.toFixed(2)}</td>
                  <td className={`px-2 py-2 text-right font-bold tabular-nums ${e.avail < 0 ? "text-[#D95D00]" : "text-[#1559D0]"}`}>{e.avail.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
