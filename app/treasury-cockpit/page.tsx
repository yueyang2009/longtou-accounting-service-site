import type { Metadata } from "next";
import { TreasuryCockpitApp } from "./TreasuryCockpitApp";

export const metadata: Metadata = {
  title: "集团资金与现金流管理工作台｜12页资金驾驶舱演示",
  description:
    "12 页集团资金与现金流管理交互原型：涵盖资金驾驶舱、银行账户管理、现金流量分析、13周与12个月资金预测（含情景模拟滑块）、营运资金CCC、融资债务、项目资金、内部资金调度、风险预警、预算执行与数据管理中心。",
  alternates: { canonical: "/treasury-cockpit" },
};

export default function TreasuryCockpitPage() {
  return <TreasuryCockpitApp />;
}
