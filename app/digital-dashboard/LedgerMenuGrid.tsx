"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Calculator,
  Clock,
  Compass,
  Factory,
  FileSpreadsheet,
  FileWarning,
  FolderKanban,
  Package,
  ShieldCheck,
  SlidersHorizontal,
  TrendingDown,
} from "lucide-react";

type CatKey = "all" | "cash" | "profit" | "ops" | "compliance";

const TABS: { key: CatKey; label: string }[] = [
  { key: "all", label: "全部 12 道菜" },
  { key: "cash", label: "管钱与风控" },
  { key: "profit", label: "保利润与定价" },
  { key: "ops", label: "库存与项目" },
  { key: "compliance", label: "合规与决策" },
];

const ITEMS = [
  { no: "07", title: "应收账款与催收看板", desc: "按账龄分层拆解应收余额、逾期敞口与催收优先级，支持情景沙盘模拟。", href: "/receivable-aging", Icon: Clock, cat: "cash" as CatKey, badge: "管钱 · 催收" },
  { no: "08", title: "应付账款与付款欠票", desc: "对齐付款与进项票回笼，切换税率口径当场测算潜在多缴税额敞口。", href: "/payable-invoice-gap", Icon: FileWarning, cat: "cash" as CatKey, badge: "风控 · 止血" },
  { no: "09", title: "毛利率归因瀑布图", desc: "拆解定价、原料、结构与损耗，一眼锁死「增收不增利」的头号真凶。", href: "/margin-waterfall", Icon: TrendingDown, cat: "profit" as CatKey, badge: "利润 · 归因" },
  { no: "10", title: "公私流水经营快报", desc: "公私流水清洗剔除互转与拆借，支持「老板汇报 / 会计核对」双视图。", href: "/bank-flow-demo", Icon: FileSpreadsheet, cat: "cash" as CatKey, badge: "快报 · 清洗" },
  { no: "11", title: "13周资金滚动预测", desc: "拖动回款延迟周数与刚性支出，提前 90 天标出哪一周出现现金断点。", href: "/rolling-cash-forecast", Icon: Activity, cat: "cash" as CatKey, badge: "现金 · 预警" },
  { no: "12", title: "库存积压与库龄优化", desc: "锁定 90 天以上呆滞占资，模拟折价出清可立刻盘活多少真金白银。", href: "/inventory-aging", Icon: Package, cat: "ops" as CatKey, badge: "库存 · 盘活" },
  { no: "13", title: "降价与提价测算器", desc: "滑块秒算「降价 5% 要多卖多少量才能保住原毛利」，谈单现场镇场神器。", href: "/pricing-simulator", Icon: SlidersHorizontal, cat: "profit" as CatKey, badge: "定价 · 沙盘" },
  { no: "14", title: "项目利润与回款追踪", desc: "对比账面毛利与真实回款净现金，揪出表面赚钱、其实垫资吞金的项目。", href: "/project-margin", Icon: FolderKanban, cat: "ops" as CatKey, badge: "项目 · 垫资" },
  { no: "15", title: "年终奖个税测算优化", desc: "自动对比单独计税与并入综合所得，直观预警 6 大经典跳档盲区。", href: "/bonus-tax-optimizer", Icon: Calculator, cat: "compliance" as CatKey, badge: "个税 · 对比" },
  { no: "16", title: "合同审核 40 项红线", desc: "覆盖 10 大维度 40 条财税法务检查项，现场勾选实时出合同健康分。", href: "/contract-review-check", Icon: ShieldCheck, cat: "compliance" as CatKey, badge: "合同 · 自查" },
  { no: "17", title: "生产成本与良率降本", desc: "按料工费拆解标准与实际偏差，模拟良率提升 1% 的年度利润弹性。", href: "/production-cost-demo", Icon: Factory, cat: "profit" as CatKey, badge: "制造 · 降本" },
  { no: "18", title: "投资测算与内控自查", desc: "新产线/扩产静态回收期与净现值 NPV 测算，附 6 大内控循环健康度。", href: "/investment-roi-demo", Icon: Compass, cat: "compliance" as CatKey, badge: "决策 · 内控" },
];

export function LedgerMenuGrid() {
  const [cat, setCat] = useState<CatKey>("all");
  const visible = cat === "all" ? ITEMS : ITEMS.filter((x) => x.cat === cat);

  return (
    <div className="mt-14 md:mt-20">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[.18em] text-[#6f5d3a]">经营账 · 谈单驾驶舱菜单</p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#172019] md:text-3xl">12 个可交付交互演示模板</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setCat(t.key)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                cat === t.key
                  ? "border-[#172019] bg-[#172019] text-[#d9c7a5]"
                  : "border-[#27352c]/20 bg-[#efeadd] text-[#3a493f] hover:border-[#27352c]/50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-px border border-[#27352c]/18 bg-[#27352c]/18 md:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ no, title, desc, href, Icon, badge }) => (
          <Link
            key={href}
            href={href}
            className="group flex min-h-0 flex-col bg-[#f6f2e9] p-6 text-[#172019] transition duration-200 hover:bg-[#172019] hover:text-white sm:min-h-64 sm:p-8"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-semibold text-[#6f5d3a] transition group-hover:text-[#d9c7a5]">{no}</span>
                <span className="rounded-full border border-[#8d7448]/35 bg-[#e9e0cc]/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-[.08em] text-[#6f5d3a] transition group-hover:border-[#d9c7a5]/45 group-hover:bg-[#d9c7a5]/15 group-hover:text-[#f3e3c3]">
                  {badge}
                </span>
              </div>
              <Icon className="h-6 w-6 text-[#355843] transition group-hover:text-[#d9c7a5]" />
            </div>
            <h3 className="mt-8 text-xl font-bold sm:mt-12 sm:text-2xl">{title}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#536158] transition group-hover:text-white/65 sm:mt-4 sm:leading-7">{desc}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#355843] transition group-hover:text-[#d9c7a5] sm:pt-8">
              进入交互演示 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
