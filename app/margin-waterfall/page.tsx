import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { MarginWaterfallDashboard } from "./MarginWaterfallDashboard";

export const metadata: Metadata = {
  title: "毛利率归因瀑布图｜数智化看板｜龙头会服",
  description: "通过连环替代法拆解售价、原料成本、产品结构与损耗对毛利率的影响，回答增收不增利原因并输出管理动作。",
  alternates: { canonical: "/margin-waterfall" },
};

export default function MarginWaterfallPage() {
  return (
    <div className="min-h-screen bg-[#0b120f] text-white">
      <HomeHeader />
      <MarginWaterfallDashboard />
      <Footer />
    </div>
  );
}
