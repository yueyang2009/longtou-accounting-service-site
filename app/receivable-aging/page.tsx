import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { ReceivableAgingDashboard } from "./ReceivableAgingDashboard";

export const metadata: Metadata = {
  title: "应收账款与催收看板｜数智化看板｜龙头会服",
  description: "按截至日余额展示八段账龄、逾期排行与同一到期批次回收率，剔除预收混入误算，并内置跨月催收行动复盘台账。",
  alternates: { canonical: "/receivable-aging" },
};

export default function ReceivableAgingPage() {
  return (
    <div className="min-h-screen bg-[#0b120f] text-white">
      <HomeHeader />
      <ReceivableAgingDashboard />
      <Footer />
    </div>
  );
}
