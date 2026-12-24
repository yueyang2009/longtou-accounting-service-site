import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HomeHeader } from "@/components/HomeHeader";
import { ProjectMarginDashboard } from "./ProjectMarginDashboard";

export const metadata: Metadata = {
  title: "项目利润与回款追踪｜数智化看板",
  description: "穿透对比每个项目的账面毛利与真实回款现金流，识别隐形垫资亏损项目。",
  alternates: { canonical: "/project-margin" },
};

export default function ProjectMarginPage() {
  return (
    <div className="min-h-screen bg-[#070d0a] text-white">
      <HomeHeader />
      <ProjectMarginDashboard />
      <Footer />
    </div>
  );
}
