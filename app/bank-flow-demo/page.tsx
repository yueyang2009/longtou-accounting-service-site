import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { BankFlowDemoDashboard } from "./BankFlowDemoDashboard";

export const metadata: Metadata = {
  title: "公私流水经营快报演示｜数智化看板｜龙头会服",
  description: "演示如何将公户与私户银行流水自动分类、剔除内部互转与股东往来，一键生成老板看得懂的资金、利润与欠票快报。",
  alternates: { canonical: "/bank-flow-demo" },
};

export default function BankFlowDemoPage() {
  return (
    <div className="min-h-screen bg-[#0b120f] text-white">
      <HomeHeader />
      <BankFlowDemoDashboard />
      <Footer />
    </div>
  );
}
