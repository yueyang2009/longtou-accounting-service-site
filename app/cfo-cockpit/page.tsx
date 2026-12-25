import type { Metadata } from "next";
import { CfoCockpitApp } from "./CfoCockpitApp";

export const metadata: Metadata = {
  title: "财务总监驾驶舱｜18页集团CFO决策演示",
  description:
    "1:1 复刻集团级财务总监驾驶舱，覆盖三表联动、预算预测、成本与贸易、营运资金、13周现金流、融资债务、税务跨境、投资评审、月末关账、合并报表及风控整改闭环，附带本地数据管理中心。",
  alternates: { canonical: "/cfo-cockpit" },
};

export default function CfoCockpitPage() {
  return <CfoCockpitApp />;
}
