import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { PayableInvoiceGapDashboard } from "./PayableInvoiceGapDashboard";

export const metadata: Metadata = {
  title: "应付账款与付款欠票看板｜数智化看板｜龙头会服",
  description: "打通付款流水与在手进项发票，实时识别付款欠票敞口、潜在所得税与进项税损失，支持按供应商督办催票。",
  alternates: { canonical: "/payable-invoice-gap" },
};

export default function PayableInvoiceGapPage() {
  return (
    <div className="min-h-screen bg-[#0b120f] text-white">
      <HomeHeader />
      <PayableInvoiceGapDashboard />
      <Footer />
    </div>
  );
}
