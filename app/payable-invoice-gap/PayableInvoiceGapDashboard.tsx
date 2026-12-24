"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldAlert, AlertOctagon } from "lucide-react";

const SUPPLIERS = [
  { id: "S1", name: "供应商甲（劳务外包 · 示例）", paid: 128.0, invoiced: 62.0, taxRate: 0.06, lastPayDate: "2026-12-12", level: "高危", action: "暂停后续尾款，限 7 日内补齐合规发票" },
  { id: "S2", name: "供应商乙（钢材贸易 · 示例）", paid: 240.0, invoiced: 196.0, taxRate: 0.13, lastPayDate: "2026-12-18", level: "关注", action: "对账核实跨月在途票，月底前收齐" },
  { id: "S3", name: "供应商丙（物流运输 · 示例）", paid: 46.5, invoiced: 18.0, taxRate: 0.09, lastPayDate: "2026-12-05", level: "高危", action: "核查运输合同与运单证据链，催开 9% 专票" },
  { id: "S4", name: "供应商丁（包装辅料 · 示例）", paid: 75.0, invoiced: 75.0, taxRate: 0.13, lastPayDate: "2026-12-15", level: "正常", action: "票款一致，无需处理" },
  { id: "S5", name: "供应商戊（设备维保 · 示例）", paid: 32.0, invoiced: 20.0, taxRate: 0.13, lastPayDate: "2026-11-28", level: "关注", action: "随下期验收单补开 12 万进项票" },
];

const CIT_MODES = [
  { label: "通用企业 25%", rate: 0.25 },
  { label: "高新技术 15%", rate: 0.15 },
  { label: "小微企业 5%", rate: 0.05 },
] as const;

export function PayableInvoiceGapDashboard() {
  const [onlyGap, setOnlyGap] = useState(true);
  const [citRate, setCitRate] = useState<number>(0.25);

  const totalPaid = SUPPLIERS.reduce((s, x) => s + x.paid, 0);
  const totalInvoiced = SUPPLIERS.reduce((s, x) => s + x.invoiced, 0);
  const totalGap = SUPPLIERS.reduce((s, x) => s + Math.max(0, x.paid - x.invoiced), 0);
  const estCitRisk = totalGap * citRate;
  const estVatRisk = SUPPLIERS.reduce((s, x) => {
    const gap = Math.max(0, x.paid - x.invoiced);
    return s + (gap / (1 + x.taxRate)) * x.taxRate;
  }, 0);
  const totalTaxBleed = estCitRisk + estVatRisk;

  const rows = onlyGap ? SUPPLIERS.filter((s) => s.paid > s.invoiced) : SUPPLIERS;

  return (
    <main className="bg-[#070d0a] text-white">
      <section
        data-header-theme="dark"
        className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_20%,rgba(224,90,71,.24),transparent_34%),radial-gradient(circle_at_15%_80%,rgba(217,199,165,.12),transparent_35%),linear-gradient(135deg,#070d0a,#131d17_58%,#0a120d)]"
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
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e05a47]/45 bg-[#e05a47]/15 px-3.5 py-1 text-[11px] font-semibold tracking-[.18em] text-[#ff9b8d]">
                <AlertOctagon className="h-3 w-3" />
                08 · 税务止血预警 · 脱敏演示数据
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
                付款欠票
                <span className="bg-gradient-to-r from-[#ff9b8d] via-[#e05a47] to-[#d9c7a5] bg-clip-text text-transparent">
                  税损监测台
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
                钱已经付出去，发票还没回来？应付出现负余额不是软件算错，而是替老板提前截住最贵的「所得税调增 + 进项损失」双杀敞口。
              </p>

              {/* 现场企业身份税率切换 */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium text-white/45">测算口径切换：</span>
                {CIT_MODES.map((m) => (
                  <button
                    key={m.rate}
                    type="button"
                    onClick={() => setCitRate(m.rate)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition active:scale-[0.98] ${
                      citRate === m.rate
                        ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f] shadow-[0_0_24px_rgba(217,199,165,.3)]"
                        : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 税损红色警报主卡 */}
            <div className="relative rounded-2xl border border-[#e05a47]/45 bg-[#1b0f0d]/80 p-7 backdrop-blur-md shadow-[0_24px_80px_rgba(224,90,71,.18),inset_0_1px_0_rgba(255,155,141,.18)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[.16em] text-[#ff9b8d]">潜在多缴税额警报（演示）</span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#e05a47]" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight tabular-nums text-[#ff7a66] md:text-6xl">
                  {totalTaxBleed.toFixed(1)}
                </span>
                <span className="text-sm font-medium text-white/55">万元</span>
              </div>
              <p className="mt-2 text-xs text-white/55">
                按欠票 {totalGap.toFixed(1)} 万 × 当前选定所得税率 {(citRate * 100).toFixed(0)}% + 对应进项价税分离
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <div>
                  <div className="text-[11px] text-white/45">所得税扣除风险</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#f3e3c3]">{estCitRisk.toFixed(1)} 万</div>
                </div>
                <div>
                  <div className="text-[11px] text-white/45">增值税进项敞口</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#ff9b8d]">{estVatRisk.toFixed(1)} 万</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-14">
        {/* 票款对比总览条 */}
        <div className="rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <div className="text-xs text-white/45">累计已付款（公私流水）</div>
              <div className="mt-2 text-3xl font-bold tabular-nums text-white">{totalPaid.toFixed(1)} 万</div>
            </div>
            <div>
              <div className="text-xs text-white/45">已取得合规在手票</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold tabular-nums text-[#6ee0ab]">{totalInvoiced.toFixed(1)} 万</span>
                <span className="text-xs text-white/45">取票率 {((totalInvoiced / totalPaid) * 100).toFixed(1)}%</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-white/45">付款欠票缺口</div>
              <div className="mt-2 text-3xl font-bold tabular-nums text-[#ff7a66]">{totalGap.toFixed(1)} 万</div>
            </div>
          </div>
          <div className="mt-6 h-5 overflow-hidden rounded-full bg-white/[0.06] p-1">
            <div className="flex h-full w-full overflow-hidden rounded-full">
              <div
                className="h-full bg-gradient-to-r from-[#2f7d5b] to-[#57bd8f] transition-all duration-500"
                style={{ width: `${(totalInvoiced / totalPaid) * 100}%` }}
              />
              <div
                className="h-full bg-gradient-to-r from-[#d65242] to-[#ff7a66] transition-all duration-500"
                style={{ width: `${(totalGap / totalPaid) * 100}%` }}
              />
            </div>
          </div>
          <div className="mt-2.5 flex justify-between text-xs text-white/50">
            <span>安全区：已收票 {((totalInvoiced / totalPaid) * 100).toFixed(1)}%</span>
            <span className="text-[#ff9b8d]">风险区：已付未票 {((totalGap / totalPaid) * 100).toFixed(1)}%</span>
          </div>
        </div>

        {/* 供应商明细 */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">供应商票款匹配追缴清单</h2>
              <p className="mt-1 text-xs text-white/45">按缺口风险降序展示，红色区域即应优先暂停尾款并催票的供应商</p>
            </div>
            <button
              type="button"
              onClick={() => setOnlyGap((v) => !v)}
              className="rounded-md border border-[#d9c7a5]/35 bg-[#d9c7a5]/10 px-4 py-2 text-xs font-semibold text-[#f0dfbd] transition hover:bg-[#d9c7a5]/20"
            >
              {onlyGap ? "显示全部供应商" : "仅看欠票供应商"}
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {rows.map((s) => {
              const gap = Math.max(0, s.paid - s.invoiced);
              const ratio = Math.min(100, (s.invoiced / s.paid) * 100);
              const supplierTax = gap * citRate + (gap / (1 + s.taxRate)) * s.taxRate;
              return (
                <div
                  key={s.id}
                  className={`rounded-xl border p-5 transition hover:bg-white/[0.03] ${
                    gap > 40 ? "border-[#e05a47]/35 bg-[#160f0e]/60" : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-white">{s.name}</div>
                      <div className="mt-1 text-xs text-white/45">
                        最近付款：{s.lastPayDate} · 适用增值税率 {Math.round(s.taxRate * 100)}%
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="tabular-nums text-white/60">
                        已付 {s.paid.toFixed(1)} 万 / 在手票 {s.invoiced.toFixed(1)} 万
                      </span>
                      {gap > 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#e05a47]/45 bg-[#e05a47]/15 px-2.5 py-1 font-bold text-[#ff8b7b] tabular-nums">
                          <ShieldAlert className="h-3.5 w-3.5" /> 欠票 {gap.toFixed(1)} 万 · 税损≈{supplierTax.toFixed(1)}万
                        </span>
                      ) : (
                        <span className="rounded-md border border-[#4fb888]/35 bg-[#4fb888]/15 px-2.5 py-1 font-semibold text-[#6ee0ab]">
                          票款一致
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/[0.07]">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#2f7d5b] to-[#5cc496]" style={{ width: `${ratio}%` }} />
                  </div>
                  <div className="mt-3 text-xs text-[#d9c7a5]">建议动作：{s.action}</div>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-xs text-white/40">
            口径提示：此页为演示模型，税额按当前切换的企业所得税率与对应增值税率价税分离测算；实际落地须核实合同、跨期票据与企业资质。
          </p>
        </div>

        {/* 鎏金黑卡级 CTA */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-8 shadow-[0_24px_70px_rgba(0,0,0,.5)] md:flex md:items-center md:justify-between md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#e05a47]/15 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-[.2em] text-[#d9c7a5]">堵住每一分不该多缴的税</p>
            <p className="mt-2.5 text-2xl font-bold text-white">把你近一年的付款流水与进项票拉进来，当场出欠票体检单</p>
            <p className="mt-2 text-sm text-white/60">支持私有化部署，敏感供应商与金额数据不出企业内网。</p>
          </div>
          <Link
            href="/contact"
            className="relative mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] shadow-[0_0_32px_rgba(217,199,165,.28)] transition hover:brightness-110 active:scale-[0.98] md:mt-0"
          >
            预约欠票体检 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
