"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowLeftRight, BarChart3, Building2, CalendarClock,
  ChevronLeft, Database, FolderKanban, Landmark, LayoutDashboard,
  Menu, ShieldAlert, TrendingUp, Wallet, X,
} from "lucide-react";
import { type EntityFilter } from "./data";
import {
  AccountsPage, CashFlowAnalysisPage, DashboardPage, Forecast12MPage,
  Forecast13WPage, WorkingCapitalPage,
} from "./pages-a";
import {
  BudgetExecPage, CapexProjectsPage, CashPoolPage, DataCenterPage,
  DebtPage, RisksPage,
} from "./pages-b";

const NAV_GROUPS = [
  { label: "决策总览", items: [{ id: "dashboard", name: "集团资金驾驶舱", Icon: LayoutDashboard }] },
  {
    label: "资金监控",
    items: [
      { id: "accounts", name: "银行账户管理", Icon: Landmark },
      { id: "cashflow", name: "现金流量分析", Icon: BarChart3 },
    ],
  },
  {
    label: "资金预测",
    items: [
      { id: "forecast13w", name: "13周现金流预测", Icon: CalendarClock },
      { id: "forecast12m", name: "12个月资金预测", Icon: TrendingUp },
    ],
  },
  { label: "经营分析", items: [{ id: "wc", name: "营运资金分析", Icon: Activity }] },
  {
    label: "资金运营",
    items: [
      { id: "debt", name: "融资债务管理", Icon: Building2 },
      { id: "capex", name: "项目资金管理", Icon: FolderKanban },
      { id: "pool", name: "内部资金调度", Icon: ArrowLeftRight },
    ],
  },
  {
    label: "风险管控",
    items: [
      { id: "risks", name: "资金风险预警", Icon: ShieldAlert, badge: "12" },
      { id: "budget", name: "预算执行分析", Icon: Wallet },
    ],
  },
  { label: "系统管理", items: [{ id: "datacenter", name: "数据管理中心", Icon: Database }] },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((g) => g.items.map((it) => ({ ...it, group: g.label })));

export function TreasuryCockpitApp() {
  const [active, setActive] = useState("dashboard");
  const [entity, setEntity] = useState<EntityFilter>("ALL");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cur = ALL_ITEMS.find((x) => x.id === active) ?? ALL_ITEMS[0];

  const renderPage = () => {
    switch (active) {
      case "accounts": return <AccountsPage />;
      case "cashflow": return <CashFlowAnalysisPage />;
      case "forecast13w": return <Forecast13WPage />;
      case "forecast12m": return <Forecast12MPage />;
      case "wc": return <WorkingCapitalPage />;
      case "debt": return <DebtPage />;
      case "capex": return <CapexProjectsPage />;
      case "pool": return <CashPoolPage />;
      case "risks": return <RisksPage />;
      case "budget": return <BudgetExecPage />;
      case "datacenter": return <DataCenterPage />;
      default: return <DashboardPage entity={entity} onNav={setActive} />;
    }
  };

  const SidebarInner = ({ onPick }: { onPick?: () => void }) => (
    <div className="flex h-full flex-col bg-[#0b1f3a] text-white">
      <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1d63dc] text-sm font-black">金</div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="truncate text-sm font-bold leading-tight">集团资金与现金流</div>
            <div className="text-[10px] tracking-wider text-white/55">TREASURY WORKSPACE</div>
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-3">
        {NAV_GROUPS.map((g) => (
          <div key={g.label}>
            {!collapsed && <div className="mb-1 px-2 text-[10px] font-semibold tracking-wider text-white/40">{g.label}</div>}
            <div className="space-y-0.5">
              {g.items.map(({ id, name, Icon, badge }) => {
                const on = active === id;
                return (
                  <button
                    key={id}
                    onClick={() => { setActive(id); onPick?.(); }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                      on ? "bg-[#1d63dc] text-white shadow-sm" : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="flex-1 truncate">{name}</span>}
                    {!collapsed && badge && (
                      <span className="rounded-full bg-[#ef4444] px-1.5 py-0.5 text-[10px] font-bold text-white">{badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 p-3 flex flex-col gap-2">
        <Link href="/digital-dashboard" className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-2 text-xs font-medium text-white/85 hover:bg-white/20">
          <ChevronLeft className="h-3.5 w-3.5" />
          {!collapsed && "返回看板菜单"}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f1f5f9] text-[#0f172a]">
      {/* Desktop Sidebar */}
      <aside className={`hidden shrink-0 transition-all duration-200 lg:block ${collapsed ? "w-[68px]" : "w-[228px]"}`}>
        <div className="sticky top-0 h-screen"><SidebarInner /></div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-[240px] h-full shadow-2xl"><SidebarInner onPick={() => setMobileOpen(false)} /></div>
          <button className="flex-1 bg-black/50" aria-label="关闭菜单" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div role="banner" className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] bg-white px-4 py-2.5 shadow-sm">
          <div className="flex items-center gap-2 min-w-0">
            <button onClick={() => setMobileOpen(true)} className="rounded-lg p-1.5 text-[#334155] hover:bg-[#f1f5f9] lg:hidden" aria-label="打开菜单">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <button onClick={() => setCollapsed((v) => !v)} className="hidden rounded-lg p-1.5 text-[#334155] hover:bg-[#f1f5f9] lg:inline-flex" aria-label="折叠侧栏">
              <Menu className="h-4 w-4" />
            </button>
            <div className="truncate text-xs text-[#64748b]">
              集团资金与现金流 <span className="mx-1">/</span> {cur.group} <span className="mx-1">/</span> <b className="text-[#0f172a]">{cur.name}</b>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-md bg-[#f1f5f9] px-2.5 py-1 text-[11px] font-medium text-[#475569] sm:inline">2026-11-30</span>
            <select
              value={entity}
              onChange={(e) => setEntity(e.target.value as EntityFilter)}
              className="rounded-lg border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs font-medium text-[#0f172a]"
            >
              <option value="ALL">集团合并</option>
              <option value="HQ">集团总部</option>
              <option value="EQUIP">装备制造</option>
              <option value="PREC">精密制造</option>
              <option value="TRADE">商贸公司</option>
              <option value="OTHER">其他法人</option>
            </select>
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#0f172a] sm:text-2xl">{cur.name}</h1>
              <p className="mt-0.5 text-xs text-[#64748b]">2026-11-30 08:30 · 华衡控股集团（纯虚构演示数据）· 口径：CNY 亿元</p>
            </div>
          </div>
          {renderPage()}
        </main>

        <div role="contentinfo" className="border-t border-[#e2e8f0] bg-white px-4 py-3 text-center text-[11px] text-[#64748b]">
          本页面为河南龙头会服「经营账 / 资金管理驾驶舱」交互原型展示，全部数据均为虚构脱敏示例；支持按企业实际口径私有化定制交付。
        </div>
      </div>
    </div>
  );
}
