"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Database,
  LayoutDashboard,
  Menu,
  Presentation,
  Search,
  UserCheck,
  X,
} from "lucide-react";
import {
  ALL_PAGE_ITEMS,
  type CfoSnapshot,
  INITIAL_SNAPSHOT,
  NAV_GROUPS,
} from "./data";
import {
  Page01,
  Page02,
  Page03,
  Page04,
  Page05,
  Page06,
  type PageCtx,
} from "./pages-core";
import { Page07, Page08, Page09, Page10, Page11, Page12 } from "./pages-ops";
import {
  DataCenterPage,
  Page13,
  Page14,
  Page15,
  Page16,
  Page17,
  Page18,
} from "./pages-fin";

const STORAGE_KEY = "cfo_cockpit_snapshot_v2";

type ModalState = {
  title: string;
  subtitle: string;
  items: { k: string; v: string; cls?: string }[];
  tip?: string;
  goPage?: string;
} | null;

const PAGE_DESCRIPTIONS: Record<string, string> = {
  p01: "优先处理法人资金缺口、超额授信和关账阻塞，跟踪决策后的经营效果。",
  p02: "按利润表—现金流—资产负债表严格勾稽，一处改数三表联动。",
  p03: "1–10月实际 + 11–12月预测；滑动调参仅影响模拟结果，不改历史实际。",
  p04: "预算利润到实际利润归因瀑布，定位价、量、成本与期间费用差异。",
  p05: "按总额法/净额法核查验收与货权转移节点，区分在手合同与收入确认。",
  p06: "新单报价贡献与客户授信占用联动核查，超额风险同步至第 11 页。",
  p07: "同产量标准成本差异拆解，对比瓶颈急单自制与外协的现金和交期。",
  p08: "单笔贸易完整贡献测算、货权凭证核验与外币应收应付敞口。",
  p09: "三单匹配审核、异常重复付款拦截与关键供应商付款排程。",
  p10: "原材料/在制品/产成品/贸易商品库龄分层，量化资金占用与 CCC。",
  p11: "与第 06 页共享客户信用数据，集中监控逾期应收与催收责任。",
  p12: "集团与各法人可用头寸快照，叠合未来 13 周基准/审慎现金预测。",
  p13: "90天内到期债务续作准备、银行契约红线缓冲与对外担保单列。",
  p14: "未来30天预计税款分层、出口退税进度与跨境收付资料状态。",
  p15: "立项预算、已支付、已签约与未承诺资金池，支持项目分期方案对比。",
  p16: "6大关账阶段依赖与阻塞预警，待复核调整与待核差异独立列示。",
  p17: "合并前后收入抵消桥与法人报送状态，内部往来差异按绝对值汇总。",
  p18: "五阶段整改看板与独立复核校验：未填复核人或证据时阻断关闭。",
  data: "查看全部逻辑表记录数、导入/导出 JSON 备份、防公式注入 CSV 及重置示例。",
};

function cloneSeed(): CfoSnapshot {
  return JSON.parse(JSON.stringify(INITIAL_SNAPSHOT));
}

export function CfoCockpitApp() {
  const [snap, setSnapState] = useState<CfoSnapshot>(cloneSeed);
  const [hydrated, setHydrated] = useState(false);
  const [storageErr, setStorageErr] = useState<string>("");
  const [activeId, setActiveId] = useState<string>("p01");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("CG-01");
  const [viewMode, setViewMode] = useState<"work" | "report">("work");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [modal, setModal] = useState<ModalState>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  // 读取本地缓存（安全降级，绝不静默清空损坏数据）
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<CfoSnapshot>;
        if (parsed && parsed.meta && parsed.financials && Array.isArray(parsed.risks) && Array.isArray(parsed.entities)) {
          setSnapState(parsed as CfoSnapshot);
        } else {
          setStorageErr("检测到旧版本或结构不完整的本地缓存，已保留原缓存并加载示例快照。");
        }
      }
    } catch {
      setStorageErr("读取本地存储失败（可能被浏览器隐私模式限制），当前运行于临时会话。");
    } finally {
      setHydrated(true);
    }
  }, []);

  // 写入本地缓存
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
    } catch {
      setStorageErr("本地存储写入失败（空间不足或权限受限），请前往数据管理中心导出 JSON 备份。");
    }
  }, [snap, hydrated]);

  // Esc 关闭弹窗 / 抽屉
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(null);
        setMobileMenuOpen(false);
        setSearchFocused(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // 点击外部收起搜索结果
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const go = (id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    setSearchFocused(false);
    setQuery("");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const setSnap = (fn: (prev: CfoSnapshot) => CfoSnapshot) => {
    setSnapState((prev) => fn(prev));
  };

  const resetSnap = () => {
    const fresh = cloneSeed();
    setSnapState(fresh);
    setSelectedCustomerId(fresh.credits[0].id);
    setStorageErr("");
  };

  const openModal: PageCtx["openModal"] = (title, subtitle, items, tip, goPage) => {
    setModal({ title, subtitle, items, tip, goPage });
  };

  const currentMeta = useMemo(
    () => ALL_PAGE_ITEMS.find((p) => p.id === activeId) ?? ALL_PAGE_ITEMS[0],
    [activeId]
  );

  // 全局搜索（页面 / 法人 / 客户 / 合同 / 风险 / 债务）
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: { tag: string; title: string; sub: string; pageId: string; customerId?: string }[] = [];
    for (const p of ALL_PAGE_ITEMS) {
      if (`${p.no} ${p.label} ${p.group}`.toLowerCase().includes(q)) {
        hits.push({ tag: p.no, title: p.label, sub: p.group, pageId: p.id });
      }
    }
    for (const c of snap.contracts) {
      if (`${c.id} ${c.customer} ${c.bu}`.toLowerCase().includes(q)) {
        hits.push({ tag: "合同", title: `${c.id} · ${c.customer}`, sub: `${c.amount.toFixed(2)}亿 ｜ ${c.status}`, pageId: "p05" });
      }
    }
    for (const cr of snap.credits) {
      if (`${cr.id} ${cr.name} ${cr.quoteId ?? ""}`.toLowerCase().includes(q)) {
        hits.push({ tag: "客户", title: `${cr.name}（${cr.id}）`, sub: `额度 ${cr.limit.toFixed(2)}亿 ｜ 应收 ${cr.ar.toFixed(2)}亿`, pageId: "p06", customerId: cr.id });
      }
    }
    for (const r of snap.risks) {
      if (`${r.id} ${r.title} ${r.owner} ${r.dept}`.toLowerCase().includes(q)) {
        hits.push({ tag: "风险", title: `${r.id} · ${r.title}`, sub: `${r.amount} ｜ ${r.stage}`, pageId: "p18" });
      }
    }
    for (const e of snap.entities) {
      if (`${e.id} ${e.name} ${e.bu}`.toLowerCase().includes(q)) {
        hits.push({ tag: "法人", title: e.name, sub: `可用 ${e.avail.toFixed(2)}亿 ｜ 收入 ${e.rev.toFixed(2)}亿`, pageId: "p17" });
      }
    }
    return hits.slice(0, 10);
  }, [query, snap]);

  const ctx: PageCtx = {
    snap,
    setSnap,
    go,
    openModal,
    selectedCustomerId,
    setSelectedCustomerId,
  };

  const renderPage = () => {
    switch (activeId) {
      case "p01": return <Page01 {...ctx} />;
      case "p02": return <Page02 {...ctx} />;
      case "p03": return <Page03 {...ctx} />;
      case "p04": return <Page04 {...ctx} />;
      case "p05": return <Page05 {...ctx} />;
      case "p06": return <Page06 {...ctx} />;
      case "p07": return <Page07 {...ctx} />;
      case "p08": return <Page08 {...ctx} />;
      case "p09": return <Page09 {...ctx} />;
      case "p10": return <Page10 {...ctx} />;
      case "p11": return <Page11 {...ctx} />;
      case "p12": return <Page12 {...ctx} />;
      case "p13": return <Page13 {...ctx} />;
      case "p14": return <Page14 {...ctx} />;
      case "p15": return <Page15 {...ctx} />;
      case "p16": return <Page16 {...ctx} />;
      case "p17": return <Page17 {...ctx} />;
      case "p18": return <Page18 {...ctx} />;
      case "data": return <DataCenterPage {...ctx} resetSnap={resetSnap} />;
      default: return <Page01 {...ctx} />;
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#071D52] via-[#092461] to-[#0C255E] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
        <div className="min-w-0">
          <div className="truncate text-base font-extrabold tracking-wide text-white">{snap.meta.groupName}</div>
          <div className="mt-0.5 text-[11px] text-[#93C5FD]">财务总监驾驶舱</div>
        </div>
        <button
          type="button"
          aria-label="关闭菜单"
          onClick={() => setMobileMenuOpen(false)}
          className="rounded-md p-1.5 text-white/75 hover:bg-white/10 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        {NAV_GROUPS.map((g) => {
          const isCollapsed = !!collapsedGroups[g.name];
          const groupHasActive = g.items.some((it) => it.id === activeId);
          return (
            <div key={g.name} className="mb-1.5">
              <button
                type="button"
                onClick={() => setCollapsedGroups((prev) => ({ ...prev, [g.name]: !prev[g.name] }))}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-semibold transition ${
                  groupHasActive ? "text-white" : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="truncate">{g.name}</span>
                {isCollapsed ? <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" /> : <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />}
              </button>
              {!isCollapsed && (
                <div className="mt-0.5 space-y-0.5">
                  {g.items.map((it) => {
                    const active = it.id === activeId;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => go(it.id)}
                        className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[12px] transition ${
                          active
                            ? "bg-[#FF8124] font-bold text-white shadow-sm"
                            : "text-white/75 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className={`shrink-0 font-mono text-[11px] tabular-nums ${active ? "text-white" : "text-[#6D9FE8]"}`}>{it.no}</span>
                        <span className="truncate">{it.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <div className="mt-3 border-t border-white/10 pt-3">
          <button
            type="button"
            onClick={() => go("data")}
            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[12px] font-semibold transition ${
              activeId === "data" ? "bg-[#1559D0] text-white" : "text-[#93C5FD] hover:bg-white/10 hover:text-white"
            }`}
          >
            <Database className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">数据管理中心</span>
          </button>
        </div>
      </nav>

      <div className="border-t border-white/10 px-4 py-3 text-[11px]">
        <Link href="/digital-dashboard" className="mb-2 inline-flex items-center gap-1.5 text-[#93C5FD] hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
        </Link>
        <div className="text-[10.5px] font-semibold text-white/60">龙头会服定制｜财务总监驾驶舱</div>
      </div>
    </div>
  );

  const pageNumLabel = activeId === "data" ? "DC" : `${currentMeta.no} / 18`;

  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-[#F4F8FD] text-[#1E293B]">
      {/* 桌面端固定左侧深海军蓝导航 */}
      <aside className="hidden w-[228px] shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* 手机端抽屉导航 */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#071D52]/60 backdrop-blur-[1px]" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative z-10 h-full w-[260px] max-w-[82vw] shadow-2xl">{sidebarContent}</aside>
        </div>
      )}

      {/* 右侧主内容区 */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* 顶部栏（用 role="banner" 隔离主站 theme-slate.css 对 header/button 的全局覆写） */}
        <div role="banner" className="sticky top-0 z-30 border-b border-[#DCE6F4] bg-white/95 px-3 py-2.5 backdrop-blur sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                aria-label="打开菜单"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#DCE6F4] text-[#071D52] hover:bg-[#F4F8FD] lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="flex min-w-0 items-center gap-1.5 text-xs text-[#64748B]">
                <span className="hidden sm:inline">首页</span>
                <span className="hidden sm:inline">/</span>
                <span className="hidden truncate sm:inline">{currentMeta.group}</span>
                <span className="hidden sm:inline">/</span>
                <span className="truncate font-bold text-[#071D52]">
                  {activeId === "data" ? "数据管理中心" : `${currentMeta.no} ${currentMeta.label}`}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* 全局搜索 */}
              <div ref={searchBoxRef} className="relative hidden md:block">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="搜索页面、法人、客户、合同、风险…"
                  className="w-60 rounded-full border border-[#DCE6F4] bg-[#F4F8FD] py-1.5 pl-8 pr-3 text-xs text-[#071D52] placeholder:text-[#94A3B8] focus:border-[#1559D0] focus:bg-white focus:outline-none"
                />
                {searchFocused && query.trim() && (
                  <div className="absolute right-0 mt-1.5 max-h-80 w-80 overflow-y-auto rounded-xl border border-[#DCE6F4] bg-white p-1.5 shadow-xl">
                    {searchResults.length > 0 ? (
                      searchResults.map((h, i) => (
                        <button
                          key={`${h.pageId}-${h.title}-${i}`}
                          type="button"
                          onClick={() => {
                            if (h.customerId) setSelectedCustomerId(h.customerId);
                            go(h.pageId);
                          }}
                          className="flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-[#F4F8FD]"
                        >
                          <span className="shrink-0 rounded bg-[#EBF2FF] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#1559D0]">{h.tag}</span>
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-[#071D52]">{h.title}</div>
                            <div className="truncate text-[10.5px] text-[#64748B]">{h.sub}</div>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="px-3 py-4 text-center text-xs text-[#64748B]">未找到匹配记录</div>
                    )}
                  </div>
                )}
              </div>

              {/* 视图切换 */}
              <div className="inline-flex rounded-md border border-[#DCE6F4] bg-[#F4F8FD] p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setViewMode("work")}
                  className={`inline-flex items-center gap-1 rounded px-2 py-1 ${viewMode === "work" ? "bg-[#0B2C6B] text-white" : "text-[#475569]"}`}
                >
                  <LayoutDashboard className="h-3 w-3" /> 工作
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("report")}
                  className={`inline-flex items-center gap-1 rounded px-2 py-1 ${viewMode === "report" ? "bg-[#0B2C6B] text-white" : "text-[#475569]"}`}
                >
                  <Presentation className="h-3 w-3" /> 汇报
                </button>
              </div>

              <span className="hidden items-center gap-1 rounded-full border border-[#DCE6F4] bg-[#F8FBFF] px-2.5 py-1 text-[11px] font-semibold text-[#071D52] sm:inline-flex">
                <UserCheck className="h-3.5 w-3.5 text-[#1559D0]" /> 财务总监
              </span>
              <span className="rounded-md border border-[#FDBA74] bg-[#FFF7ED] px-2 py-1 text-[10.5px] font-bold text-[#C2410C]">示例数据</span>
            </div>
          </div>
        </div>

        {/* 主内容区域 */}
        <main className={`mx-auto w-full flex-1 px-3 py-4 sm:px-5 ${viewMode === "report" ? "max-w-[1440px]" : "max-w-[1600px]"}`}>
          {/* 页头标题区 */}
          <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block h-6 w-1 rounded-full bg-[#1559D0]" />
                <h1 className="text-xl font-extrabold tracking-tight text-[#071D52] sm:text-2xl">
                  {activeId === "data" ? "数据管理中心" : currentMeta.label}
                </h1>
                {viewMode === "report" && (
                  <span className="rounded bg-[#071D52] px-2 py-0.5 text-[10.5px] font-semibold text-white">汇报视图</span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#64748B]">{PAGE_DESCRIPTIONS[activeId] ?? ""}</p>
            </div>
            <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#1D4ED8]">
              {snap.meta.status}
            </div>
          </div>

          {/* 公共口径信息条 */}
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-[#DCE6F4] bg-white px-3.5 py-2.5 text-[11.5px] text-[#475569] shadow-[0_1px_4px_rgba(7,29,82,0.03)]">
            <span>财务期间：<strong className="text-[#071D52]">{snap.meta.period}</strong></span>
            <span>余额日：<strong className="text-[#071D52] tabular-nums">{snap.meta.balanceDate}</strong></span>
            <span>工作截至：<strong className="rounded bg-[#FFF1E6] px-1.5 py-0.5 text-[#C2410C] tabular-nums">{snap.meta.workCutoff}</strong></span>
            <span>币种单位：<strong className="text-[#071D52]">{snap.meta.currency}</strong></span>
          </div>

          {/* 本地存储异常提示 */}
          {storageErr && (
            <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-[#FDBA74] bg-[#FFF7ED] px-3.5 py-2 text-xs text-[#9A3412]">
              <span className="inline-flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5 shrink-0" /> {storageErr}</span>
              <button type="button" onClick={() => setStorageErr("")} className="shrink-0 text-[11px] font-semibold underline">收起</button>
            </div>
          )}

          {/* 页面内容 */}
          {renderPage()}
        </main>

        {/* 页脚（用 role="contentinfo" 隔离主站 theme-slate.css 对 footer 的全局覆写） */}
        <div role="contentinfo" className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE6F4] bg-white px-4 py-2.5 text-[11px] text-[#64748B] sm:px-5">
          <span>示例数据（华衡集团·虚构）｜ 仅本地浏览器保存 · 未接真实 ERP / 银行 ｜ {snap.meta.version}</span>
          <span className="font-mono font-bold text-[#071D52] tabular-nums">{pageNumLabel}</span>
        </div>
      </div>

      {/* 下钻详情弹窗 */}
      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D52]/55 p-4 backdrop-blur-[1px]"
          onClick={() => setModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#DCE6F4] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-[#071D52]">{modal.title}</h2>
                <p className="mt-0.5 text-xs text-[#64748B]">{modal.subtitle}</p>
              </div>
              <button
                type="button"
                aria-label="关闭弹窗"
                onClick={() => setModal(null)}
                className="rounded-md p-1 text-[#64748B] hover:bg-[#F4F8FD]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 divide-y divide-[#EEF2F7] rounded-xl border border-[#DCE6F4] bg-[#F8FBFF]">
              {modal.items.map((it) => (
                <div key={it.k} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                  <span className="text-[#475569]">{it.k}</span>
                  <span className={`font-bold tabular-nums ${it.cls ?? "text-[#071D52]"}`}>{it.v}</span>
                </div>
              ))}
            </div>
            {modal.tip && <p className="mt-3 rounded-lg bg-[#FFF7ED] px-3 py-2 text-[11px] text-[#9A3412]">{modal.tip}</p>}
            <div className="mt-4 flex justify-end gap-2">
              {modal.goPage && (
                <button
                  type="button"
                  onClick={() => {
                    const target = modal.goPage!;
                    setModal(null);
                    go(target);
                  }}
                  className="rounded-md bg-[#1559D0] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0D47A1]"
                >
                  跳转关联页 →
                </button>
              )}
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-md border border-[#CBD5E1] px-3.5 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#F4F8FD]"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
