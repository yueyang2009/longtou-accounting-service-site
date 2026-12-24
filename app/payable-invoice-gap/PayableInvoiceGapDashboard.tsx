"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

const SUPPLIERS = [
  { id: "S1", name: "供应商甲（劳务外包 · 示例）", paid: 128.0, invoiced: 62.0, taxRate: 0.06, lastPayDate: "2026-12-12", level: "高危", action: "暂停后续尾款，限 7 日内补齐合规发票" },
  { id: "S2", name: "供应商乙（钢材贸易 · 示例）", paid: 240.0, invoiced: 196.0, taxRate: 0.13, lastPayDate: "2026-12-18", level: "关注", action: "对账核实跨月在途票，月底前收齐" },
  { id: "S3", name: "供应商丙（物流运输 · 示例）", paid: 46.5, invoiced: 18.0, taxRate: 0.09, lastPayDate: "2026-12-05", level: "高危", action: "核查运输合同与运单证据链，催开 9% 专票" },
  { id: "S4", name: "供应商丁（包装辅料 · 示例）", paid: 75.0, invoiced: 75.0, taxRate: 0.13, lastPayDate: "2026-12-15", level: "正常", action: "票款一致，无需处理" },
  { id: "S5", name: "供应商戊（设备维保 · 示例）", paid: 32.0, invoiced: 20.0, taxRate: 0.13, lastPayDate: "2026-11-28", level: "关注", action: "随下期验收单补开 12 万进项票" },
];

export function PayableInvoiceGapDashboard() {
  const [onlyGap, setOnlyGap] = useState(true);

  const totalPaid = SUPPLIERS.reduce((s, x) => s + x.paid, 0);
  const totalInvoiced = SUPPLIERS.reduce((s, x) => s + x.invoiced, 0);
  const totalGap = SUPPLIERS.reduce((s, x) => s + Math.max(0, x.paid - x.invoiced), 0);
  const estCitRisk = totalGap * 0.25;
  const estVatRisk = SUPPLIERS.reduce((s, x) => {
    const gap = Math.max(0, x.paid - x.invoiced);
    return s + (gap / (1 + x.taxRate)) * x.taxRate;
  }, 0);

  const rows = onlyGap ? SUPPLIERS.filter((s) => s.paid > s.invoiced) : SUPPLIERS;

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
          <p className="mt-6 text-xs font-semibold tracking-[.2em] text-[#d9c7a5]">08 · 可交付模板 · 演示数据</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">应付账款与「付款欠票」看板</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
            钱已经付出去，发票还没回来？应付出现负余额不是软件算错，而是替老板提前暴露最贵的税务扣除与进项损失敞口。
          </p>
        </div>
      </section>

      <section className="section-surface bg-[#f6f2e9] text-[#172019]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "累计已付款（万元）", v: totalPaid.toFixed(1), sub: "公私银行付款流水口径" },
              { k: "已取得在手票（万元）", v: totalInvoiced.toFixed(1), sub: `取票率 ${((totalInvoiced / totalPaid) * 100).toFixed(1)}%` },
              { k: "付款欠票敞口（万元）", v: totalGap.toFixed(1), sub: `${SUPPLIERS.filter((x) => x.paid > x.invoiced).length} 家供应商欠票`, warn: true },
              { k: "潜在多缴税额测算（万）", v: `${(estCitRisk + estVatRisk).toFixed(1)}`, sub: `所得税 ${estCitRisk.toFixed(1)} + 进项 ${estVatRisk.toFixed(1)}（演示）`, warn: true },
            ].map((item) => (
              <div key={item.k} className="rounded-lg border border-[#27352c]/15 bg-white p-6">
                <p className="text-xs font-medium text-[#536158]">{item.k}</p>
                <p className={`mt-3 text-3xl font-bold tabular-nums ${item.warn ? "text-[#9a3426]" : "text-[#172019]"}`}>{item.v}</p>
                <p className="mt-2 text-xs text-[#6f7b73]">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-[#27352c]/15 bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold">供应商票款匹配对比</h2>
                <p className="mt-1 text-xs text-[#6f7b73]">深色为已付款，绿色为已收票；右侧缺口即「付款欠票」金额</p>
              </div>
              <button
                type="button"
                onClick={() => setOnlyGap((v) => !v)}
                className="rounded-md border border-[#27352c]/20 bg-[#f6f2e9] px-3.5 py-1.5 text-xs font-semibold text-[#27352c] hover:border-[#27352c]/50"
              >
                {onlyGap ? "显示全部供应商" : "仅看欠票供应商"}
              </button>
            </div>

            <div className="mt-6 space-y-5">
              {rows.map((s) => {
                const gap = Math.max(0, s.paid - s.invoiced);
                const ratio = Math.min(100, (s.invoiced / s.paid) * 100);
                return (
                  <div key={s.id} className="rounded-lg border border-[#27352c]/10 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-semibold text-[#172019]">{s.name}</div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="tabular-nums text-[#536158]">已付 {s.paid.toFixed(1)} 万 / 在手票 {s.invoiced.toFixed(1)} 万</span>
                        {gap > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded border border-[#9a3426]/25 bg-[#9a3426]/10 px-2 py-0.5 font-semibold text-[#9a3426] tabular-nums">
                            <ShieldAlert className="h-3 w-3" /> 欠票 {gap.toFixed(1)} 万
                          </span>
                        ) : (
                          <span className="rounded border border-[#355843]/25 bg-[#355843]/10 px-2 py-0.5 font-semibold text-[#355843]">票款一致</span>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 h-3 overflow-hidden rounded bg-[#efe8da]">
                      <div className="h-full rounded bg-[#355843]" style={{ width: `${ratio}%` }} />
                    </div>
                    <div className="mt-2.5 flex flex-wrap justify-between gap-2 text-xs text-[#6f7b73]">
                      <span>最近付款：{s.lastPayDate} · 适用税率 {Math.round(s.taxRate * 100)}%</span>
                      <span className="font-medium text-[#27352c]">建议动作：{s.action}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 text-xs text-[#6f7b73]">
              口径提示：演示测算按企业所得税 25% 通用口径及对应增值税率价税分离估算，实际应按企业资质（如小微 5% / 高企 15%）与跨期情况核实。
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
