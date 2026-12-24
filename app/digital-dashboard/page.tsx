import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ChartNoAxesCombined,
  CircleDollarSign,
  Clock,
  FileSpreadsheet,
  FileWarning,
  Gauge,
  Network,
  ShieldAlert,
  TrendingDown,
} from "lucide-react";

import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";

export const metadata: Metadata = {
  title: "数智化看板｜经营决策展示中心",
  description: "汇集股权设计、风险热力图、盈亏平衡点、经营看板、经营决策驾驶舱、预算管理、应收催收、付款欠票、毛利率归因瀑布图与公私流水经营快报等数智化经营决策展示。",
  alternates: { canonical: "/digital-dashboard" },
};

const coreShowcases = [
  { title: "股权设计", desc: "穿透控制关系、治理边界与资本规划，让复杂架构一眼可见。", href: "/equity-structure", Icon: Network, no: "01" },
  { title: "风险热力图", desc: "将财税风险按影响程度与发生可能性可视化，明确处置优先级。", href: "/risk-heatmap", Icon: ShieldAlert, no: "02" },
  { title: "盈亏平衡点", desc: "通过量本利模型定位保本线、安全边际和目标利润路径。", href: "/break-even", Icon: ChartNoAxesCombined, no: "03" },
  { title: "经营看板示例", desc: "围绕项目、回款、成本与利润，建立管理层共同使用的经营语言。", href: "/dashboard-demo", Icon: BarChart3, no: "04" },
  { title: "经营决策驾驶舱", desc: "以三表勾稽为基础，把指标、预警、预算与行动闭环放在同一个经营决策界面。", href: "/executive-dashboard", Icon: Gauge, no: "05" },
  { title: "预算管理", desc: "把年度目标、月度预算、执行差异与现金安排纳入同一套管理节奏。", href: "/budget-management", Icon: CircleDollarSign, no: "06" },
];

const ledgerShowcases = [
  { title: "应收账款与催收看板", desc: "按账龄分层拆解应收余额、逾期敞口与重点客户跟进优先级，把回款压力变成催收动作。", href: "/receivable-aging", Icon: Clock, no: "07" },
  { title: "应付账款与付款欠票", desc: "对齐采购付款与进项发票回笼进度，及时识别已付未票风险并跟进补票节奏。", href: "/payable-invoice-gap", Icon: FileWarning, no: "08" },
  { title: "毛利率归因瀑布图", desc: "拆解售价、原料、人工、运费与折扣等因素对毛利率变动的拉动或拖累。", href: "/margin-waterfall", Icon: TrendingDown, no: "09" },
  { title: "公私流水经营快报", desc: "演示公户与私户流水导入清洗后生成一页纸经营快报，支持汇报版与核对版切换。", href: "/bank-flow-demo", Icon: FileSpreadsheet, no: "10" },
];

function ShowcaseCard({
  title,
  desc,
  href,
  Icon,
  no,
  badge,
}: {
  title: string;
  desc: string;
  href: string;
  Icon: typeof Network;
  no: string;
  badge?: string;
}) {
  const cardClass =
    "group flex min-h-0 flex-col bg-[#f6f2e9] p-6 text-[#172019] transition duration-200 hover:bg-[#172019] hover:text-white sm:min-h-64 sm:p-8";

  const inner = (
    <>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-[#6f5d3a] transition group-hover:text-[#d9c7a5]">{no}</span>
          {badge ? (
            <span className="rounded-full border border-[#8d7448]/35 bg-[#e9e0cc]/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-[.12em] text-[#6f5d3a] transition group-hover:border-[#d9c7a5]/45 group-hover:bg-[#d9c7a5]/15 group-hover:text-[#f3e3c3]">
              {badge}
            </span>
          ) : null}
        </div>
        <Icon className="h-6 w-6 text-[#355843] transition group-hover:text-[#d9c7a5]" />
      </div>
      <h3 className="mt-8 text-xl font-bold sm:mt-14 sm:text-2xl">{title}</h3>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#536158] transition group-hover:text-white/65 sm:mt-4 sm:leading-7">{desc}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#355843] transition group-hover:text-[#d9c7a5] sm:pt-8">
        进入展示 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </>
  );

  return href.endsWith(".html") ? (
    <a href={href} className={cardClass}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cardClass}>
      {inner}
    </Link>
  );
}

export default function DigitalDashboardPage() {
  return (
    <div className="min-h-screen bg-[#0b120f] text-white">
      <HomeHeader />
      <main>
        <section
          data-header-theme="dark"
          className="border-b border-white/10 bg-[radial-gradient(circle_at_76%_18%,rgba(217,199,165,.18),transparent_28%),linear-gradient(135deg,#0b120f,#132219_58%,#0c1712)]"
        >
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32">
            <p className="text-sm font-semibold tracking-[.2em] text-[#d9c7a5]">数智化看板</p>
            <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight sm:mt-6 sm:text-4xl md:text-6xl">
              让经营问题
              <br />
              以看得见的方式出现
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:mt-7 sm:text-base sm:leading-8 md:text-lg">
              这里不是通用软件功能的罗列，而是将股权、风险、利润、项目和预算转化为管理层可共同讨论的决策界面。
            </p>
          </div>
        </section>

        <section className="section-surface bg-[#f6f2e9] text-[#172019]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-24">
            {/* 第一组：01-06（3x2 齐平） */}
            <div className="grid gap-px border border-[#27352c]/18 bg-[#27352c]/18 md:grid-cols-2 lg:grid-cols-3">
              {coreShowcases.map((item) => (
                <ShowcaseCard key={item.href} {...item} />
              ))}
            </div>

            {/* 第二组：07-10（2x2 齐平，配色完全统一） */}
            <div className="mt-14 md:mt-20">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[.18em] text-[#6f5d3a]">经营账 · 谈单驾驶舱</p>
                  <h2 className="mt-1.5 text-2xl font-bold text-[#172019] md:text-3xl">可交付经营账交互演示模板</h2>
                </div>
                <p className="text-xs text-[#536158] sm:text-sm">支持云端独立域、企业内网与单机本地三种私有化部署</p>
              </div>
              <div className="grid gap-px border border-[#27352c]/18 bg-[#27352c]/18 md:grid-cols-2">
                {ledgerShowcases.map((item) => (
                  <ShowcaseCard key={item.href} {...item} badge="交互演示" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
