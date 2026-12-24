import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { ProductionCostDashboard } from "./ProductionCostDashboard";

export const metadata: Metadata = {
  title: "生产成本与产销研联动｜数智化看板",
  description: "拆解料工费标准与实际偏差，模拟良率提升带来的年度降本空间。",
  alternates: { canonical: "/production-cost-demo" },
};

export default function ProductionCostPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <ProductionCostDashboard />
      <Footer />
    </div>
  );
}
