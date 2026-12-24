import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { RollingCashForecastDashboard } from "./RollingCashForecastDashboard";

export const metadata: Metadata = {
  title: "13周资金滚动预测｜数智化看板",
  description: "拖动回款延迟天数与刚性支出，直观定位未来 90 天现金断点与融资预警窗口。",
  alternates: { canonical: "/rolling-cash-forecast" },
};

export default function RollingCashForecastPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <RollingCashForecastDashboard />
      <Footer />
    </div>
  );
}
