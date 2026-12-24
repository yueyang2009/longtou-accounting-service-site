import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { PricingSimulatorDashboard } from "./PricingSimulatorDashboard";

export const metadata: Metadata = {
  title: "企业定价与降价测算器｜数智化看板",
  description: "实时滑块模拟调价对毛利的影响，直观计算保住原利润所需的销量增幅。",
  alternates: { canonical: "/pricing-simulator" },
};

export default function PricingSimulatorPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <PricingSimulatorDashboard />
      <Footer />
    </div>
  );
}
