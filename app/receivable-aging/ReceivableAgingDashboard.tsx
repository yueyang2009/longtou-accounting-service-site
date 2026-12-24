"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, CheckCircle2, Clock } from "lucide-react";

type Status = "pending" | "doing" | "done";

const AGING_BUCKETS = [
  { label: "未到期", amount: 186.4, color: "#355843" },
  { label: "1-30 天", amount: 64.2, color: "#527a61" },
  { label: "31-60 天", amount: 42.8, color: "#c29245" },
  { label: "61-90 天", amount: 28.5, color: "#c97a2b" },
  { label: "91-180 天", amount: 31.0, color: "#b94a3c" },
  { label: "181 天以上", amount: 19.6, color: "#8b2d24" },
];

const BATCHES = [
  {
    id: "AR-2609",
    client: "客户 A（华东装备 · 示例）",
    batch: "2026-09 批次",
    dueDate: "2026-10-31",
    receivable: 80.0,
    collectedSameBatch: 48.0,
    advanceSeparate: 12.0,
    overdueDays: 54,
    owner: "王经理",
    commitment: "约定 12-28 回款 20 万",
    initStatus: "doing" as Status,
  },
  {
    id: "AR-2608",
    client: "客户 B（市政工程 · 示例）",
    batch: "2026-08 批次",
    dueDate: "2026-09-30",
    receivable: 65.0,
    collectedSameBatch: 15.0,
    advanceSeparate: 0,
    overdueDays: 85,
    owner: "张总监",
    commitment: "已发对账函，待签字确认",
    initStatus: "pending" as Status,
  },
  {
    id: "AR-2606",
    client: "客户 C（包装印刷 · 示例）",
    batch: "2026-06 批次",
    dueDate: "2026-07-31",
    receivable: 32.6,
    collectedSameBatch: 13.0,
    advanceSeparate: 0,
    overdueDays: 146,
    owner: "李主管",
    commitment: "拟转法务发律师函",
    initStatus: "pending" as Status,
  },
  {
    id: "AR-2611",
    client: "客户 D（新能源配件 · 示例）",
    batch: "2026-11 批次",
    dueDate: "2026-12-31",
    receivable: 112.0,
    collectedSameBatch: 100.8,
    advanceSeparate: 5.0,
    overdueDays: 0,
    owner: "陈专员",
    commitment: "正常履约，尾款 11.2 万待结",
    initStatus: "done" as Status,
  },
];

const STATUS_META: Record<Status, { label: string; cls: string }> = {
  pending: { label: "待处理", cls: "bg-[#8b2d24]/12 text-[#8b2d24] border-[#8b2d24]/25" },
  doing: { label: "处理中", cls: "bg-[#c29245]/15 text-[#7a5418] border-[#c29245]/35" },
  done: { label: "已完成", cls: "bg-[#355843]/12 text-[#23412f] border-[#355843]/25" },
};

export function ReceivableAgingDashboard() {
  const [filter, setFilter] = useState<"all" | "overdue" | "critical">("all");
  const [statuses, setStatuses] = useState<Record<string, Status>>(() =>
    Object.fromEntries(BATCHES.map((b) => [b.id, b.initStatus]))
  );

  const totalAr = AGING_BUCKETS.reduce((s, x) => s + x.amount, 0);
  const totalOverdue = totalAr - AGING_BUCKETS[0].amount;
  const maxBucket = Math.max(...AGING_BUCKETS.map((x) => x.amount));

  const filtered = BATCHES.filter((b) => {
    if (filter === "overdue") return b.overdueDays > 0;
    if (filter === "critical") return b.overdueDays >= 60;
    return true;
  });

  const cycleStatus = (id: string) => {
    setStatuses((prev) => {
      const cur = prev[id] || "pending";
      const next: Status = cur === "pending" ? "doing" : cur === "doing" ? "done" : "pending";
      return { ...prev, [id]: next };
    });
  };

  const totalBatchAr = BATCHES.reduce((s, b) => s + b.receivable, 0);
  const totalBatchCol = BATCHES.reduce((s, b) => s + b.collectedSameBatch, 0);
  const sameBatchRate = ((totalBatchCol / totalBatchAr) * 100).toFixed(1);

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
          <p className="mt-6 text-xs font-semibold tracking-[.2em] text-[#d9c7a5]">07 · 可交付模板 · 演示数据</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">应收账款与催收看板</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
            按截至日余额看真实账龄，严格区分「同批次回收」与「预收/溢收」，避免把跨期预收混入算出 150% 的假回收率。
          </p>
        </div>
      </section>

      <section className="section-surface bg-[#f6f2e9] text-[#172019]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "应收账款余额（万元）", v: totalAr.toFixed(1), sub: "截至日余额口径" },
              { k: "逾期应收总额（万元）", v: totalOverdue.toFixed(1), sub: `占应收 ${(totalOverdue / totalAr * 100).toFixed(1)}%`, warn: true },
              { k: "同一到期批次回收率", v: `${sameBatchRate}%`, sub: "已剔除预收 17.0 万" },
              { k: "高危逾期（≥60天）", v: `${BATCHES.filter((b) => b.overdueDays >= 60).length} 户`, sub: "需管理层直接介入", warn: true },
            ].map((item) => (
              <div key={item.k} className="rounded-lg border border-[#27352c]/15 bg-white p-6">
                <p className="text-xs font-medium text-[#536158]">{item.k}</p>
                <p className={`mt-3 text-3xl font-bold tabular-nums ${item.warn ? "text-[#9a3426]" : "text-[#172019]"}`}>{item.v}</p>
                <p className="mt-2 text-xs text-[#6f7b73]">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-[#27352c]/15 bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">账龄结构分布（万元）</h2>
                <p className="mt-1 text-xs text-[#6f7b73]">边界互斥无重叠，含未到期与 5 段逾期区间</p>
              </div>
              <span className="rounded-full border border-[#d9c7a5] bg-[#f6f2e9] px-3 py-1 text-xs font-medium text-[#6f5d3a]">
                演示数据 · 可接客户账套/银行流水
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {AGING_BUCKETS.map((b) => {
                const pct = (b.amount / maxBucket) * 100;
                const share = ((b.amount / totalAr) * 100).toFixed(1);
                return (
                  <div key={b.label} className="grid grid-cols-[90px_1fr_92px] items-center gap-4 text-sm">
                    <span className="font-medium text-[#27352c]">{b.label}</span>
                    <div className="h-6 overflow-hidden rounded bg-[#f1ede3]">
                      <div className="h-full rounded transition-all" style={{ width: `${pct}%`, backgroundColor: b.color }} />
                    </div>
                    <span className="text-right font-semibold tabular-nums text-[#172019]">
                      {b.amount.toFixed(1)} <span className="text-xs font-normal text-[#6f7b73]">({share}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-[#27352c]/15 bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold">批次催收与行动复盘台账</h2>
                <p className="mt-1 text-xs text-[#6f7b73]">点击状态标签可模拟推进闭环（待处理 → 处理中 → 已完成）</p>
              </div>
              <div className="flex gap-2">
                {([["all", "全部批次"], ["overdue", "仅看逾期"], ["critical", "高危 ≥60天"]] as const).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setFilter(k)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                      filter === k ? "border-[#172019] bg-[#172019] text-[#d9c7a5]" : "border-[#27352c]/20 bg-white text-[#536158] hover:border-[#27352c]/50"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#27352c]/15 text-xs text-[#6f7b73]">
                    <th className="py-3 pr-4 font-medium">客户 / 批次</th>
                    <th className="py-3 pr-4 text-right font-medium">批次应收(万)</th>
                    <th className="py-3 pr-4 text-right font-medium">同批已回(万)</th>
                    <th className="py-3 pr-4 text-right font-medium">同批回收率</th>
                    <th className="py-3 pr-4 text-right font-medium">另列预收(万)</th>
                    <th className="py-3 pr-4 font-medium">逾期</th>
                    <th className="py-3 pr-4 font-medium">承诺与责任人</th>
                    <th className="py-3 font-medium">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b) => {
                    const rate = ((b.collectedSameBatch / b.receivable) * 100).toFixed(1);
                    const st = statuses[b.id] || "pending";
                    const meta = STATUS_META[st];
                    return (
                      <tr key={b.id} className="border-b border-[#27352c]/10 last:border-b-0">
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-[#172019]">{b.client}</div>
                          <div className="text-xs text-[#6f7b73]">{b.batch} · 到期 {b.dueDate}</div>
                        </td>
                        <td className="py-3.5 pr-4 text-right tabular-nums">{b.receivable.toFixed(1)}</td>
                        <td className="py-3.5 pr-4 text-right tabular-nums">{b.collectedSameBatch.toFixed(1)}</td>
                        <td className="py-3.5 pr-4 text-right font-semibold tabular-nums">{rate}%</td>
                        <td className="py-3.5 pr-4 text-right tabular-nums text-[#6f7b73]">{b.advanceSeparate > 0 ? b.advanceSeparate.toFixed(1) : "—"}</td>
                        <td className="py-3.5 pr-4">
                          {b.overdueDays > 0 ? (
                            <span className={`inline-flex items-center gap-1 text-xs font-semibold ${b.overdueDays >= 60 ? "text-[#9a3426]" : "text-[#9a6318]"}`}>
                              <AlertTriangle className="h-3.5 w-3.5" /> {b.overdueDays} 天
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-[#355843]">
                              <CheckCircle2 className="h-3.5 w-3.5" /> 正常
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-[#425047]">
                          <div>{b.commitment}</div>
                          <div className="mt-0.5 text-[#6f7b73]">责任人：{b.owner}</div>
                        </td>
                        <td className="py-3.5">
                          <button
                            type="button"
                            onClick={() => cycleStatus(b.id)}
                            className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium ${meta.cls}`}
                          >
                            <Clock className="h-3 w-3" /> {meta.label}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-[#d9c7a5]/70 bg-[#172019] p-6 text-white md:flex md:items-center md:justify-between md:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[.16em] text-[#d9c7a5]">可私有化交付</p>
              <p className="mt-2 text-lg font-bold">把这套应收催收看板接入你自己的真实流水与开票表</p>
              <p className="mt-1 text-xs text-white/65">支持云端独立域、企业内网服务器、单机本地运行三种部署模式。</p>
            </div>
            <Link href="/contact" className="mt-4 inline-flex items-center rounded-md bg-[#d9c7a5] px-5 py-2.5 text-sm font-semibold text-[#172019] transition hover:bg-[#e7d7b8] md:mt-0">
              预约方案沟通
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
