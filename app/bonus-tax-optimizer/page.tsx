import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { BonusTaxOptimizerDashboard } from "./BonusTaxOptimizerDashboard";

export const metadata: Metadata = {
  title: "年终奖个税测算与优化｜数智化看板",
  description: "自动对比单独计税与并入综合所得两种方式，直观避开 6 大跳档盲区。",
  alternates: { canonical: "/bonus-tax-optimizer" },
};

export default function BonusTaxOptimizerPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <BonusTaxOptimizerDashboard />
      <Footer />
    </div>
  );
}
