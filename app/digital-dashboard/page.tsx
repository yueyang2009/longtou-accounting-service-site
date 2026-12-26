import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, ChartNoAxesCombined, CircleDollarSign, Gauge, Network, ShieldAlert } from "lucide-react";

import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { LedgerMenuGrid } from "./LedgerMenuGrid";

export const metadata: Metadata = {
  title: "数智化看板｜经营账可视化点餐菜单",
  description: "汇集 6 大核心决策看板与 12 个可交付经营账交互演示模板，覆盖资金、应收、欠票、毛利、库存、定价、项目、个税、合同与内控。",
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
            <p className="text-sm font-semibold tracking-[.2em] text-[#d9c7a5]">数智化看板 · 18 套可视化模板</p>
            <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight sm:mt-6 sm:text-4xl md:text-6xl">
              让经营问题
              <br />
              以看得见的方式出现
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:mt-7 sm:text-base sm:leading-8 md:text-lg">
              把抽象的财税管理做成一张可直观体验的「可视化菜单」——管钱、控税、保毛利、清库存、盯项目、审合同，老板按痛点点菜，选中即可按企业私有化交付。
            </p>
          </div>
        </section>

        <section className="section-surface bg-[#f6f2e9] text-[#172019]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-24">
            <div className="mb-12 grid gap-4 lg:grid-cols-2">
              <Link
                href="/cfo-cockpit"
                style={{
                  background: "linear-gradient(90deg, #071D52 0%, #0D2C6E 52%, #1559D0 100%)",
                  color: "#FFFFFF",
                }}
                className="group flex flex-col justify-between gap-4 rounded-xl p-6 text-white shadow-lg ring-1 ring-[#0B2C6B]/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:p-7"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FF8124] px-3 py-0.5 text-[11px] font-bold text-white">
                    旗舰复刻 · 18页 + 数据管理中心
                  </div>
                  <h2 className="mt-3 text-xl font-extrabold tracking-tight text-white sm:text-2xl">集团 CFO 财务总监驾驶舱</h2>
                  <p className="mt-2 text-sm leading-6 text-white/85">
                    涵盖三表联动、滚动预测、授信应收联动、债务契约、税务跨境、投资评审、关账合并与风险内控闭环。
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#071D52] transition group-hover:bg-[#FF8124] group-hover:text-white">
                  立即体验驾驶舱 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/treasury-cockpit"
                style={{
                  background: "linear-gradient(120deg, #0B1F3A 0%, #0F3D66 55%, #0EA5A4 100%)",
                  color: "#FFFFFF",
                }}
                className="group flex flex-col justify-between gap-4 rounded-xl p-6 text-white shadow-lg ring-1 ring-[#0B1F3A]/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:p-7"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-3 py-0.5 text-[11px] font-bold text-white">
                    新增上线 · 12页资金司库工作台
                  </div>
                  <h2 className="mt-3 text-xl font-extrabold tracking-tight text-white sm:text-2xl">集团资金与现金流管理工作台</h2>
                  <p className="mt-2 text-sm leading-6 text-white/85">
                    覆盖资金驾驶舱、账户集中管理、13周/12个月动态情景预测、营运资金 CCC、融资到期墙、资金池调度与预算偏差桥。
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#0B1F3A] transition group-hover:bg-[#16A34A] group-hover:text-white">
                  进入资金工作台 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>

            <div className="mb-6">
              <p className="text-xs font-semibold tracking-[.18em] text-[#6f5d3a]">基础决策展示</p>
              <h2 className="mt-1.5 text-2xl font-bold text-[#172019] md:text-3xl">6 大战略与财务核心视图</h2>
            </div>
            <div className="grid gap-px border border-[#27352c]/18 bg-[#27352c]/18 md:grid-cols-2 lg:grid-cols-3">
              {coreShowcases.map(({ title, desc, href, Icon, no }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex min-h-0 flex-col bg-[#f6f2e9] p-6 text-[#172019] transition duration-200 hover:bg-[#172019] hover:text-white sm:min-h-64 sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-sm font-semibold text-[#6f5d3a] transition group-hover:text-[#d9c7a5]">{no}</span>
                    <Icon className="h-6 w-6 text-[#355843] transition group-hover:text-[#d9c7a5]" />
                  </div>
                  <h3 className="mt-8 text-xl font-bold sm:mt-14 sm:text-2xl">{title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-[#536158] transition group-hover:text-white/65 sm:mt-4 sm:leading-7">{desc}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#355843] transition group-hover:text-[#d9c7a5] sm:pt-8">
                    进入展示 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>

            <LedgerMenuGrid />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
