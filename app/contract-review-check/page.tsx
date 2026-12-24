import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { ContractReviewCheckDashboard } from "./ContractReviewCheckDashboard";

export const metadata: Metadata = {
  title: "合同财税审核 40 项红线自查｜数智化看板",
  description: "按 10 大财税法务维度逐项勾选，实时输出合同健康分与整改提示。",
  alternates: { canonical: "/contract-review-check" },
};

export default function ContractReviewCheckPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <ContractReviewCheckDashboard />
      <Footer />
    </div>
  );
}
