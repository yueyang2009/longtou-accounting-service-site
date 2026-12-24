import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { InventoryAgingDashboard } from "./InventoryAgingDashboard";

export const metadata: Metadata = {
  title: "库存积压与库龄优化｜数智化看板",
  description: "按库龄分层透视呆滞库存占资，模拟折价出清可盘活现金流。",
  alternates: { canonical: "/inventory-aging" },
};

export default function InventoryAgingPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <InventoryAgingDashboard />
      <Footer />
    </div>
  );
}
