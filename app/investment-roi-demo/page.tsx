import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { InvestmentRoiDashboard } from "./InvestmentRoiDashboard";

export const metadata: Metadata = {
  title: "扩产投资测算与内控自查｜数智化看板",
  description: "实时测算新项目投资回收期与净现值，配套 6 大内控循环健康度自查。",
  alternates: { canonical: "/investment-roi-demo" },
};

export default function InvestmentRoiPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <InvestmentRoiDashboard />
      <Footer />
    </div>
  );
}
