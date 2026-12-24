"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, CheckCircle2, Clock, Flame, TrendingUp, ArrowUpRight } from "lucide-react";

type Status = "pending" | "doing" | "done";
type Scenario = "base" | "stress" | "recover";

const AGING_BUCKETS = [
  { label: "未到期", amount: 186.4, color: "#2f7d5b", glow: "rgba(47,125,91,.35)" },
  { label: "1–30 天", amount: 64.2, color: "#5fa07e", glow: "rgba(95,160,126,.3)" },
  { label: "31–60 天", amount: 42.8, color: "#d4a44d", glow: "rgba(212,164,77,.35)" },
  { label: "61–90 天", amount: 28.5, color: "#d97a32", glow: "rgba(217,122,50,.35)" },
  { label: "91–180 天", amount: 31.0, color: "#d65242", glow: "rgba(214,82,66,.4)" },
  { label: "181 天以上", amount: 19.6, color: "#a82420", glow: "rgba(168,36,32,.45)" },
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
  pending: { label: "待处理", cls: "border-[#e05a47]/45 bg-[#e05a47]/15 text-[#ff8b7b]" },
  doing: { label: "催收中", cls: "border-[#d9c7a5]/45 bg-[#d9c7a5]/15 text-[#f0dfbd]" },
  done: { label: "已闭环", cls: "border-[#4fb888]/40 bg-[#4fb888]/15 text-[#7be0b1]" },
};

const SCENARIOS: Record<Scenario, { label: string; desc: string; factor: number; badDebtRate: number; tag: string }> = {
  base: { label: "当前基准", desc: "按当前逾期结构测算资金占用与减值准备", factor: 1, badDebtRate: 0.08, tag: "现状快照" },
  stress: { label: "恶化 +30%", desc: "若未来 60 天无强力催收，逾期滚存放大", factor: 1.3, badDebtRate: 0.14, tag: "红线警示" },
  recover: { label: "强催收挽回", desc: "锁定 60 天以上高危户，按 55% 回收模拟", factor: 0.45, badDebtRate: 0.04, tag: "行动目标" },
};

export function ReceivableAgingDashboard() {
  const [filter, setFilter] = useState<"all" | "overdue" | "critical">("all");
  const [scenario, setScenario] = useState<Scenario>("base");
  const [statuses, setStatuses] = useState<Record<string, Status>>(() =>
    Object.fromEntries(BATCHES.map((b) => [b.id, b.initStatus]))
  );

  const totalAr = AGING_BUCKETS.reduce((s, x) => s + x.amount, 0);
  const rawOverdue = totalAr - AGING_BUCKETS[0].amount;
  const sc = SCENARIOS[scenario];
  const simOverdue = rawOverdue * sc.factor;
  const estLoss = simOverdue * sc.badDebtRate;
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

  const doneRecovered = BATCHES.filter((b) => b.overdueDays > 0 && statuses[b.id] === "done").reduce(
    (s, b) => s + (b.receivable - b.collectedSameBatch),
    0
  );

  // 环形图参数（总长 2πr）
  const r = 58;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const donutSegments = AGING_BUCKETS.map((b) => {
    const segLen = (b.amount / totalAr) * c;
    const item = { ...b, segLen, dashOffset: -offset };
    offset += segLen;
    return item;
  });

  return (
    <main className="bg-[#070d0a] text-white">
      {/* 暗黑鎏金指挥舱 Hero */}
      <section
        data-header-theme="dark"
        className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_82%_15%,rgba(224,90,71,.22),transparent_32%),radial-gradient(circle_at_18%_85%,rgba(217,199,165,.14),transparent_35%),linear-gradient(135deg,#070d0a,#0f1c15_55%,#09120e)]"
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

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e05a47]/40 bg-[#e05a47]/12 px-3.5 py-1 text-[11px] font-semibold tracking-[.18em] text-[#ff9b8d]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e05a47]" />
                07 · 谈单驾驶舱 · 脱敏演示数据
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
                应收账款与
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#b89763] bg-clip-text text-transparent">
                  催收指挥舱
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
                老板看账最怕两件事：一是把预收混进回款算出假回收率，二是坏账像温水煮青蛙。本看板按截至日余额切片账龄，现场模拟逾期恶化与挽回现金。
              </p>

              {/* 现场情景切换器 */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium text-white/45">情景沙盘：</span>
                {(["base", "stress", "recover"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setScenario(k)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition active:scale-[0.98] ${
                      scenario === k
                        ? k === "stress"
                          ? "border-[#e05a47] bg-[#e05a47] text-white shadow-[0_0_24px_rgba(224,90,71,.4)]"
                          : k === "recover"
                            ? "border-[#4fb888] bg-[#4fb888] text-[#07150e] shadow-[0_0_24px_rgba(79,184,136,.35)]"
                            : "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f] shadow-[0_0_24px_rgba(217,199,165,.3)]"
                        : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {SCENARIOS[k].label}
                  </button>
                ))}
              </div>
            </div>

            {/* 右侧震撼痛点大字报主卡 */}
            <div className="relative rounded-2xl border border-[#d9c7a5]/30 bg-white/[0.04] p-7 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,.55),inset_0_1px_0_rgba(255,255,255,.1)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[.16em] text-[#d9c7a5]">
                  {sc.tag} · 逾期敞口模拟
                </span>
                <Flame
                  className={`h-4 w-4 ${scenario === "stress" ? "text-[#ff6b57]" : scenario === "recover" ? "text-[#4fb888]" : "text-[#d9c7a5]"}`}
                />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span
                  className={`text-5xl font-bold tracking-tight tabular-nums md:text-6xl ${
                    scenario === "stress" ? "text-[#ff7a66]" : scenario === "recover" ? "text-[#6ee0ab]" : "text-white"
                  }`}
                >
                  {simOverdue.toFixed(1)}
                </span>
                <span className="text-sm font-medium text-white/55">万元</span>
              </div>
              <p className="mt-2 text-xs text-white/55">{sc.desc}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <div>
                  <div className="text-[11px] text-white/45">预计潜在坏账侵蚀</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#ff9b8d]">−{estLoss.toFixed(1)} 万</div>
                </div>
                <div>
                  <div className="text-[11px] text-white/45">本轮演示已闭环</div>
                  <div className="mt-1 text-xl font-bold tabular-nums text-[#6ee0ab]">+{doneRecovered.toFixed(1)} 万</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 核心指标带 */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "应收账款总余额", v: totalAr.toFixed(1), unit: "万", sub: "截至日余额 · 无重复切片", tone: "gold" },
            { k: "逾期应收占比", v: ((rawOverdue / totalAr) * 100).toFixed(1), unit: "%", sub: `基准逾期 ${rawOverdue.toFixed(1)} 万元`, tone: "red" },
            { k: "同批次真实回收率", v: sameBatchRate, unit: "%", sub: "已剔除跨期预收 17.0 万", tone: "emerald" },
            { k: "≥60 天高危客户", v: `${BATCHES.filter((b) => b.overdueDays >= 60).length}`, unit: "户", sub: "需老板/总监级直接介入", tone: "red" },
          ].map((item) => (
            <div
              key={item.k}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0d1612] p-6 transition hover:-translate-y-0.5 hover:border-[#d9c7a5]/40"
            >
              <div
                className={`absolute inset-x-0 top-0 h-[2px] ${
                  item.tone === "red"
                    ? "bg-gradient-to-r from-transparent via-[#e05a47] to-transparent"
                    : item.tone === "emerald"
                      ? "bg-gradient-to-r from-transparent via-[#4fb888] to-transparent"
                      : "bg-gradient-to-r from-transparent via-[#d9c7a5] to-transparent"
                }`}
              />
              <p className="text-xs font-medium text-white/50">{item.k}</p>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span
                  className={`text-4xl font-bold tracking-tight tabular-nums ${
                    item.tone === "red" ? "text-[#ff8370]" : item.tone === "emerald" ? "text-[#6ee0ab]" : "text-[#f3e3c3]"
                  }`}
                >
                  {item.v}
                </span>
                <span className="text-xs text-white/45">{item.unit}</span>
              </div>
              <p className="mt-2.5 text-xs text-white/45">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* 图表双栏：环形结构 + 账龄热力条 */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:p-8">
            <h2 className="text-lg font-bold text-white">逾期结构环形透视</h2>
            <p className="mt-1 text-xs text-white/45">一眼看清资金压在安全区还是高危深水区</p>
            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
              <div className="relative h-44 w-44 shrink-0">
                <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                  <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="18" />
                  {donutSegments.map((seg) => (
                    <circle
                      key={seg.label}
                      cx="80"
                      cy="80"
                      r={r}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="18"
                      strokeDasharray={`${seg.segLen} ${c}`}
                      strokeDashoffset={seg.dashOffset}
                      className="transition-all duration-500"
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[11px] text-white/45">总余额</span>
                  <span className="text-2xl font-bold tabular-nums text-white">{totalAr.toFixed(0)}</span>
                  <span className="text-[10px] text-[#d9c7a5]">万元</span>
                </div>
              </div>
              <div className="grid w-full grid-cols-2 gap-3 text-xs">
                {AGING_BUCKETS.map((b) => (
                  <div key={b.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                    <div className="flex items-center gap-2 text-white/60">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: b.color }} />
                      {b.label}
                    </div>
                    <div className="mt-1 font-bold tabular-nums text-white">{b.amount.toFixed(1)} 万</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white">账龄风险梯队（万元）</h2>
                <p className="mt-1 text-xs text-white/45">越往下颜色越深红，坏账回收概率呈断崖式下跌</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#d9c7a5]/30 bg-[#d9c7a5]/10 px-3 py-1 text-[11px] font-medium text-[#d9c7a5]">
                <TrendingUp className="h-3 w-3" /> 互斥切片口径
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {AGING_BUCKETS.map((b) => {
                const pct = (b.amount / maxBucket) * 100;
                const share = ((b.amount / totalAr) * 100).toFixed(1);
                return (
                  <div key={b.label} className="grid grid-cols-[84px_1fr_98px] items-center gap-4 text-sm">
                    <span className="text-xs font-medium text-white/75">{b.label}</span>
                    <div className="h-7 overflow-hidden rounded-md bg-white/[0.05] p-0.5">
                      <div
                        className="h-full rounded transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: b.color,
                          boxShadow: `0 0 18px ${b.glow}`,
                        }}
                      />
                    </div>
                    <span className="text-right font-semibold tabular-nums text-white">
                      {b.amount.toFixed(1)} <span className="text-[11px] font-normal text-white/45">({share}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 批次催收指挥台账 */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0d1612] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">批次催收与行动闭环台账</h2>
              <p className="mt-1 text-xs text-white/45">现场演示：点击状态标签可推进闭环（待处理 → 催收中 → 已闭环），上方挽回金额实时跳变</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {([["all", "全部批次"], ["overdue", "仅看逾期"], ["critical", "高危 ≥60天"]] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold transition ${
                    filter === k
                      ? "border-[#d9c7a5] bg-[#d9c7a5] text-[#0b120f]"
                      : "border-white/15 bg-white/[0.03] text-white/65 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs text-white/45">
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
                    <tr key={b.id} className="border-b border-white/[0.06] transition hover:bg-white/[0.03] last:border-b-0">
                      <td className="py-4 pr-4">
                        <div className="font-semibold text-white">{b.client}</div>
                        <div className="mt-0.5 text-xs text-white/45">
                          {b.batch} · 到期 {b.dueDate}
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-right tabular-nums text-white/85">{b.receivable.toFixed(1)}</td>
                      <td className="py-4 pr-4 text-right tabular-nums text-white/85">{b.collectedSameBatch.toFixed(1)}</td>
                      <td className="py-4 pr-4 text-right font-bold tabular-nums text-[#f3e3c3]">{rate}%</td>
                      <td className="py-4 pr-4 text-right tabular-nums text-white/45">
                        {b.advanceSeparate > 0 ? b.advanceSeparate.toFixed(1) : "—"}
                      </td>
                      <td className="py-4 pr-4">
                        {b.overdueDays > 0 ? (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${
                              b.overdueDays >= 60 ? "text-[#ff7a66]" : "text-[#e5b869]"
                            }`}
                          >
                            <AlertTriangle className="h-3.5 w-3.5" /> {b.overdueDays} 天
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-[#6ee0ab]">
                            <CheckCircle2 className="h-3.5 w-3.5" /> 正常
                          </span>
                        )}
                      </td>
                      <td className="py-4 pr-4 text-xs text-white/70">
                        <div>{b.commitment}</div>
                        <div className="mt-0.5 text-white/40">责任人：{b.owner}</div>
                      </td>
                      <td className="py-4">
                        <button
                          type="button"
                          onClick={() => cycleStatus(b.id)}
                          className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition active:scale-[0.97] ${meta.cls}`}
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

        {/* 鎏金黑卡级 CTA */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-8 shadow-[0_24px_70px_rgba(0,0,0,.5)] md:flex md:items-center md:justify-between md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#d9c7a5]/15 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-[.2em] text-[#d9c7a5]">可私有化交付 · 老板专属驾驶舱</p>
            <p className="mt-2.5 text-2xl font-bold text-white">把这套应收催收指挥舱，直接接到你自己的流水与开票表</p>
            <p className="mt-2 text-sm text-white/60">支持云端独立域 / 企业内网服务器 / 会计电脑单机运行三种交付模式。</p>
          </div>
          <Link
            href="/contact"
            className="relative mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] shadow-[0_0_32px_rgba(217,199,165,.28)] transition hover:brightness-110 active:scale-[0.98] md:mt-0"
          >
            预约私有化部署 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
