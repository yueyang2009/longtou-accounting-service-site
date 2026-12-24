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

const showcases = [
  { title: "股权设计", desc: "穿透控制关系、治理边界与资本规划，让复杂架构一眼可见。", href: "/equity-structure", Icon: Network, no: "01" },
  { title: "风险热力图", desc: "将财税风险按影响程度与发生可能性可视化，明确处置优先级。", href: "/risk-heatmap", Icon: ShieldAlert, no: "02" },
  { title: "盈亏平衡点", desc: "通过量本利模型定位保本线、安全边际和目标利润路径。", href: "/break-even", Icon: ChartNoAxesCombined, no: "03" },
  { title: "经营看板示例", desc: "围绕项目、回款、成本与利润，建立管理层共同使用的经营语言。", href: "/dashboard-demo", Icon: BarChart3, no: "04" },
  { title: "经营决策驾驶舱", desc: "以三表勾稽为基础，把指标、预警、预算与行动闭环放在同一个经营决策界面。", href: "/executive-dashboard", Icon: Gauge, no: "05" },
  { title: "预算管理", desc: "把年度目标、月度预算、执行差异与现金安排纳入同一套管理节奏。", href: "/budget-management", Icon: CircleDollarSign, no: "06" },
  { title: "应收账款与催收看板", desc: "按账龄分层拆解应收余额、逾期敞口与重点客户跟进优先级，把回款压力变成催收动作。", href: "/receivable-aging", Icon: Clock, no: "07" },
  { title: "应付账款与付款欠票", desc: "对齐采购付款与进项发票回笼进度，及时识别已付未票风险并跟进补票节奏。", href: "/payable-invoice-gap", Icon: FileWarning, no: "08" },
  { title: "毛利率归因瀑布图", desc: "拆解售价、原料、人工、运费与折扣等因素对毛利率变动的拉动或拖累。", href: "/margin-waterfall", Icon: TrendingDown, no: "09" },
  { title: "公私流水经营快报", desc: "演示公户与私户流水导入清洗后生成一页纸经营快报，支持汇报版与核对版切换。", href: "/bank-flow-demo", Icon: FileSpreadsheet, no: "10" },
];

export default function DigitalDashboardPage() {
  return (
    <div className="min-h-screen bg-[#0b120f] text-white">
      <HomeHeader />
      <main>
        <section data-header-theme="dark" className="border-b border-white/10 bg-[radial-gradient(circle_at_76%_18%,rgba(217,199,165,.18),transparent_28%),linear-gradient(135deg,#0b120f,#132219_58%,#0c1712)]">
          <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
            <p className="text-sm font-semibold tracking-[.2em] text-[#d9c7a5]">数智化看板</p>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">让经营问题<br />以看得见的方式出现</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">这里不是通用软件功能的罗列，而是将股权、风险、利润、项目和预算转化为管理层可共同讨论的决策界面。</p>
          </div>
        </section>

        <section className="section-surface bg-[#f6f2e9] text-[#172019]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
            <div className="grid border border-[#27352c]/18 md:grid-cols-2 lg:grid-cols-3">
              {showcases.map(({ title, desc, href, Icon, no }) => {
                const isFlagship = Number(no) >= 7;
                const cardClass = isFlagship
                  ? "group relative min-h-0 border-b border-r border-[#d9c7a5]/25 bg-[#0e1914] p-6 text-white transition hover:bg-[#16261e] sm:min-h-64 sm:p-8 md:nth-[2n]:border-r-0 lg:nth-[2n]:border-r lg:nth-[3n]:border-r-0 last:border-b-0"
                  : "group min-h-0 border-b border-r border-[#27352c]/18 p-6 transition hover:bg-[#172019] hover:text-white sm:min-h-64 sm:p-8 md:nth-[2n]:border-r-0 lg:nth-[2n]:border-r lg:nth-[3n]:border-r-0 last:border-b-0";
                const inner = (
                  <>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-semibold ${isFlagship ? "text-[#d9c7a5]" : "text-[#6f5d3a] group-hover:text-[#d9c7a5]"}`}>{no}</span>
                        {isFlagship ? (
                          <span className="rounded-full border border-[#d9c7a5]/45 bg-[#d9c7a5]/15 px-2 py-0.5 text-[10px] font-semibold tracking-[.12em] text-[#f3e3c3]">
                            谈单驾驶舱
                          </span>
                        ) : null}
                      </div>
                      <Icon className={`h-6 w-6 ${isFlagship ? "text-[#d9c7a5]" : "text-[#355843] group-hover:text-[#d9c7a5]"}`} />
                    </div>
                    <h2 className="mt-8 text-xl font-bold sm:mt-14 sm:text-2xl">{title}</h2>
                    <p className={`mt-3 max-w-sm text-sm leading-6 sm:mt-4 sm:leading-7 ${isFlagship ? "text-white/70" : "text-[#536158] group-hover:text-white/65"}`}>{desc}</p>
                    <span className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold sm:mt-8 ${isFlagship ? "text-[#f0dfbd]" : "text-[#355843] group-hover:text-[#d9c7a5]"}`}>
                      进入展示 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </>
                );
                return href.endsWith(".html") ? (
                  <a key={href} href={href} className={cardClass}>
                    {inner}
                  </a>
                ) : (
                  <Link key={href} href={href} className={cardClass}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
