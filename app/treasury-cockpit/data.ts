export type EntityFilter = "ALL" | "HQ" | "EQUIP" | "PREC" | "TRADE" | "OTHER";

export const ENTITIES: { id: EntityFilter; name: string; cash: number; avail: number; restricted: number; opCf: number; gap: number; level: "正常" | "关注" | "预警" }[] = [
  { id: "HQ", name: "集团总部", cash: 1.58, avail: 1.40, restricted: 0.18, opCf: 0.35, gap: 0.0, level: "正常" },
  { id: "EQUIP", name: "装备制造", cash: 1.28, avail: 1.10, restricted: 0.18, opCf: 0.22, gap: 0.0, level: "正常" },
  { id: "PREC", name: "精密制造", cash: 0.96, avail: 0.80, restricted: 0.16, opCf: 0.08, gap: 0.20, level: "关注" },
  { id: "TRADE", name: "商贸公司", cash: 0.72, avail: 0.60, restricted: 0.12, opCf: -0.05, gap: 0.30, level: "预警" },
  { id: "OTHER", name: "其他法人", cash: 0.46, avail: 0.30, restricted: 0.16, opCf: -0.02, gap: 0.20, level: "预警" },
];

export const MONTHS_12 = ["25-12", "26-01", "26-02", "26-03", "26-04", "26-05", "26-06", "26-07", "26-08", "26-09", "26-10", "26-11"];
export const CASH_IN_12 = [2.80, 3.20, 3.15, 2.90, 3.10, 3.55, 3.80, 3.62, 3.75, 3.20, 3.28, 3.60];
export const CASH_OUT_12 = [-2.40, -3.08, -3.02, -3.27, -2.96, -3.27, -3.45, -3.57, -3.67, -3.50, -3.26, -3.30];
export const AVAIL_END_12 = [3.60, 3.72, 3.85, 3.48, 3.62, 3.90, 4.05, 4.10, 4.18, 3.88, 3.90, 4.20];

export const BANK_DIST = [
  { name: "工行", avail: 0.80, restricted: 0.15 },
  { name: "建行", avail: 0.72, restricted: 0.13 },
  { name: "农行", avail: 0.58, restricted: 0.12 },
  { name: "中行", avail: 0.55, restricted: 0.10 },
  { name: "招行", avail: 0.46, restricted: 0.09 },
  { name: "交行", avail: 0.42, restricted: 0.08 },
  { name: "兴业", avail: 0.38, restricted: 0.07 },
  { name: "浦发", avail: 0.29, restricted: 0.06 },
];

export const ACCOUNT_TYPES = [
  { name: "基本户", count: 32, pct: "25.4%", color: "#1d63dc" },
  { name: "一般户", count: 58, pct: "46.0%", color: "#0ea5a4" },
  { name: "专用户", count: 20, pct: "15.9%", color: "#16a34a" },
  { name: "保证金账户", count: 16, pct: "12.7%", color: "#7c3aed" },
];

export const BANK_ACCOUNTS = [
  { entity: "集团总部", bank: "工行", masked: "****7392", type: "基本户", ccy: "CNY", bal: 0.45, restricted: 0.05, pooled: "是", lastDate: "2026-11-29", status: "正常" },
  { entity: "装备制造", bank: "建行", masked: "****5821", type: "一般户", ccy: "CNY", bal: 0.38, restricted: 0.02, pooled: "是", lastDate: "2026-11-28", status: "正常" },
  { entity: "精密制造", bank: "农行", masked: "****4067", type: "专用户", ccy: "CNY", bal: 0.27, restricted: 0.06, pooled: "是", lastDate: "2026-11-29", status: "受限" },
  { entity: "商贸公司", bank: "中行", masked: "****9156", type: "一般户", ccy: "CNY", bal: 0.22, restricted: 0.03, pooled: "否", lastDate: "2026-11-27", status: "正常" },
  { entity: "集团总部", bank: "招行", masked: "****2041", type: "一般户", ccy: "CNY", bal: 0.31, restricted: 0.01, pooled: "是", lastDate: "2026-11-30", status: "正常" },
  { entity: "其他法人", bank: "交行", masked: "****8834", type: "保证金账户", ccy: "CNY", bal: 0.19, restricted: 0.12, pooled: "否", lastDate: "2026-11-25", status: "受限" },
  { entity: "装备制造", bank: "兴业", masked: "****6610", type: "基本户", ccy: "CNY", bal: 0.26, restricted: 0.02, pooled: "是", lastDate: "2026-11-30", status: "正常" },
  { entity: "商贸公司", bank: "浦发", masked: "****1198", type: "一般户", ccy: "CNY", bal: 0.14, restricted: 0.00, pooled: "是", lastDate: "2026-08-19", status: "闲置" },
];

export const CF_WEEKS_13 = [
  { w: "W1", d: "11-30", open: 4.20, op: 0.55, inv: -0.20, fin: -0.50, inSum: 2.60, outSum: -2.85 },
  { w: "W2", d: "12-07", open: 4.05, op: 0.52, inv: -0.18, fin: -0.59, inSum: 2.42, outSum: -2.67 },
  { w: "W3", d: "12-14", open: 3.80, op: 0.50, inv: -0.15, fin: -0.60, inSum: 2.35, outSum: -2.60 },
  { w: "W4", d: "12-21", open: 3.55, op: 0.46, inv: -0.16, fin: -0.55, inSum: 2.28, outSum: -2.53 },
  { w: "W5", d: "12-28", open: 3.30, op: 0.44, inv: -0.18, fin: -0.56, inSum: 2.10, outSum: -2.40 },
  { w: "W6", d: "01-04", open: 3.00, op: 0.40, inv: -0.20, fin: -0.55, inSum: 2.05, outSum: -2.40 },
  { w: "W7", d: "01-11", open: 2.65, op: 0.38, inv: -0.20, fin: -0.63, inSum: 1.95, outSum: -2.40 },
  { w: "W8", d: "01-18", open: 2.20, op: 0.36, inv: -0.18, fin: -0.58, inSum: 1.80, outSum: -2.20 },
  { w: "W9", d: "01-25", open: 1.80, op: 0.32, inv: -0.16, fin: -0.66, inSum: 1.65, outSum: -2.15 },
  { w: "W10", d: "02-01", open: 1.30, op: 0.30, inv: -0.26, fin: -0.34, inSum: 1.58, outSum: -2.20 },
  { w: "W11", d: "02-08", open: 1.00, op: 0.28, inv: -0.24, fin: -0.32, inSum: 1.50, outSum: -2.28 },
  { w: "W12", d: "02-15", open: 0.72, op: 0.26, inv: -0.40, fin: -0.08, inSum: 1.48, outSum: -2.70 },
  { w: "W13", d: "02-22", open: 0.50, op: 0.30, inv: -0.20, fin: 0.25, inSum: 1.60, outSum: -2.35 },
].map((x) => {
  const net = Number((x.op + x.inv + x.fin).toFixed(2));
  const end = Number((x.open + net).toFixed(2));
  const gap = end < 1.20 ? Number((1.20 - end).toFixed(2)) : 0;
  return { ...x, net, end, gap };
});

export const FORECAST_12M_LABELS = ["26-12", "27-01", "27-02", "27-03", "27-04", "27-05", "27-06", "27-07", "27-08", "27-09", "27-10", "27-11"];
export const FORECAST_12M_BASE_IN = [2.40, 2.50, 2.75, 2.85, 3.35, 3.40, 3.20, 3.25, 3.30, 3.35, 3.40, 3.50];
export const FORECAST_12M_BASE_OUT = [3.60, 4.20, 3.20, 3.20, 2.75, 3.10, 3.00, 3.05, 3.10, 3.25, 3.25, 3.35];

export const WORKING_CAP_COMPANIES = [
  { name: "总部", wc: 1.10, ccc: 112, target: -0.22, dept: "财务管理部", risk: "高占用·低效率" },
  { name: "装备制造", wc: 1.16, ccc: 86, target: -0.10, dept: "运营管理部", risk: "高占用·高效率" },
  { name: "精密制造", wc: 0.86, ccc: 88, target: -0.10, dept: "供应链管理部", risk: "高占用·高效率" },
  { name: "商贸公司", wc: 0.72, ccc: 126, target: -0.18, dept: "销售管理部", risk: "高占用·低效率" },
  { name: "其他法人", wc: 0.46, ccc: 78, target: -0.12, dept: "运营管理部", risk: "低占用·高效率" },
];

export const DEBT_CONTRACTS = [
  { entity: "精密制造", bank: "工商银行", type: "流动资金贷款", contract: 0.40, balance: 0.40, rate: "3.80%", start: "2025-12-20", end: "2027-03-20", guarantee: "信用", renew: "续贷待落实", risk: "中" },
  { entity: "装备制造", bank: "建设银行", type: "项目贷款", contract: 1.20, balance: 1.20, rate: "3.30%", start: "2024-06-18", end: "2027-06-18", guarantee: "项目抵押", renew: "续贷跟进中", risk: "低" },
  { entity: "商贸公司", bank: "农业银行", type: "流动资金贷款", contract: 0.80, balance: 0.80, rate: "3.90%", start: "2025-11-01", end: "2027-11-01", guarantee: "保证", renew: "续贷已落实", risk: "低" },
  { entity: "集团总部", bank: "中国银行", type: "银行承兑汇票", contract: 0.60, balance: 0.60, rate: "3.60%", start: "2026-03-10", end: "2027-12-30", guarantee: "信用", renew: "—", risk: "中" },
  { entity: "其他法人", bank: "交通银行", type: "融资租赁", contract: 0.40, balance: 0.40, rate: "4.60%", start: "2025-05-15", end: "2028-05-15", guarantee: "设备抵押", renew: "—", risk: "中高" },
];

export const DEBT_MATURITY_24M = [
  { m: "26-12", loan: 0.30, bill: 0.10, lease: 0.00 },
  { m: "27-01", loan: 0.35, bill: 0.10, lease: 0.00 },
  { m: "27-02", loan: 0.40, bill: 0.10, lease: 0.05 },
  { m: "27-03", loan: 0.12, bill: 0.05, lease: 0.02 },
  { m: "27-06", loan: 0.18, bill: 0.06, lease: 0.03 },
  { m: "27-09", loan: 0.30, bill: 0.07, lease: 0.03 },
  { m: "27-12", loan: 0.15, bill: 0.12, lease: 0.02 },
  { m: "28-03", loan: 0.14, bill: 0.05, lease: 0.04 },
  { m: "28-06", loan: 0.18, bill: 0.04, lease: 0.02 },
  { m: "28-09", loan: 0.22, bill: 0.06, lease: 0.04 },
  { m: "28-11", loan: 0.12, bill: 0.03, lease: 0.02 },
];

export const CAPEX_PROJECTS = [
  { name: "智能产线扩建", entity: "装备制造有限公司", owner: "张伟", budget: 3.20, signed: 2.70, paid: 1.80, pending: 0.90, estTotal: 3.40, progress: 68, dev: 12, overrunPct: 6.3, end: "2027-03-31", risk: "高风险" },
  { name: "仓储中心建设", entity: "物流服务有限公司", owner: "李娜", budget: 2.50, signed: 1.80, paid: 1.10, pending: 0.70, estTotal: 2.60, progress: 55, dev: 6, overrunPct: 4.0, end: "2027-02-28", risk: "中风险" },
  { name: "设备更新", entity: "制造科技有限公司", owner: "王强", budget: 1.80, signed: 1.80, paid: 1.20, pending: 0.60, estTotal: 1.80, progress: 72, dev: -4, overrunPct: 0.0, end: "2026-12-31", risk: "关注" },
  { name: "节能技改", entity: "能源发展有限公司", owner: "陈敏", budget: 1.50, signed: 1.30, paid: 1.00, pending: 0.30, estTotal: 1.50, progress: 66, dev: -10, overrunPct: 0.0, end: "2027-01-31", risk: "低风险" },
];

export const RISK_ITEMS = [
  { id: 1, level: "高", cat: "流动性风险", title: "续贷尚未落实", entity: "精密制造", amt: 0.40, date: "2026-12-20", reason: "到期融资 0.40 亿元，续贷审批进度滞后", owner: "资金部 / 李强", status: "待处理", urgency: 4.4, impact: 4.1 },
  { id: 2, level: "高", cat: "回款风险", title: "重点客户回款逾期", entity: "商贸公司", amt: 0.30, date: "2026-12-08", reason: "核心客户应收 0.30 亿元，已逾期 10 天", owner: "销售管理部 / 王敏", status: "待处理", urgency: 4.6, impact: 3.6 },
  { id: 3, level: "高", cat: "流动性风险", title: "设备到货款超计划", entity: "装备制造", amt: 0.20, date: "2026-12-10", reason: "设备集中到货，付款超预算 0.20 亿元", owner: "采购部 / 张伟", status: "处理中", urgency: 3.8, impact: 3.2 },
  { id: 4, level: "中", cat: "投资风险", title: "投资项目回收不及预期", entity: "投资公司", amt: 0.60, date: "2026-12-20", reason: "项目回收进度低于计划，存在延迟", owner: "投资管理部 / 刘洋", status: "处理中", urgency: 2.9, impact: 4.5 },
  { id: 5, level: "中", cat: "债务风险", title: "债务利率上浮风险", entity: "集团总部", amt: 0.50, date: "2026-12-25", reason: "部分存量债务到期，续作利率较上次上浮", owner: "资金部 / 陈舟", status: "待复核", urgency: 3.4, impact: 2.5 },
  { id: 6, level: "低", cat: "资金操作风险", title: "闲置一般户未归集", entity: "商贸公司", amt: 0.14, date: "2026-12-30", reason: "一般户超过 90 天无流水沉淀资金", owner: "出纳组 / 赵刚", status: "已关闭", urgency: 1.8, impact: 1.6 },
];

export const BUDGET_ITEMS = [
  { name: "销售回款", dir: "流入", year: 37.80, mBud: 3.15, mAct: 3.02, yBud: 34.55, yAct: 33.60, reason: "回款延期，部分客户账期延长" },
  { name: "采购付款", dir: "流出", year: 19.20, mBud: 1.60, mAct: 1.62, yBud: 17.46, yAct: 17.39, reason: "付款集中到期，应付节奏提前" },
  { name: "薪酬支出", dir: "流出", year: 3.48, mBud: 0.29, mAct: 0.28, yBud: 3.18, yAct: 3.14, reason: "人员结构优化，部分岗位空缺" },
  { name: "税费支出", dir: "流出", year: 2.28, mBud: 0.19, mAct: 0.18, yBud: 2.09, yAct: 2.01, reason: "税务口径调整，进项抵扣增加" },
  { name: "投资支出", dir: "流出", year: 6.96, mBud: 0.58, mAct: 0.48, yBud: 5.76, yAct: 5.10, reason: "部分项目延期，资金拨付滞后" },
  { name: "融资现金流", dir: "流入", year: 3.00, mBud: 0.25, mAct: 0.20, yBud: 2.40, yAct: 2.20, reason: "融资项目节奏略晚于预期" },
];

export const DATA_SOURCES = [
  { id: 1, name: "组织", count: "32", freq: "按需更新", status: "正常", time: "2026-11-30 08:30", note: "集团及子公司组织主数据" },
  { id: 2, name: "账户", count: "126", freq: "按需更新", status: "正常", time: "2026-11-30 08:30", note: "银行账户主数据（脱敏）" },
  { id: 3, name: "流水", count: "86,420", freq: "每日更新", status: "正常", time: "2026-11-30 08:30", note: "银行/电子收支流水" },
  { id: 4, name: "应收", count: "12,630", freq: "每日更新", status: "正常", time: "2026-11-30 08:26", note: "应收账款及明细" },
  { id: 5, name: "应付", count: "9,820", freq: "每日更新", status: "正常", time: "2026-11-30 08:26", note: "应付账款及明细" },
  { id: 6, name: "存货", count: "28,560", freq: "每周更新", status: "正常", time: "2026-11-30 07:50", note: "存货余额及明细" },
  { id: 7, name: "融资", count: "86", freq: "每周更新", status: "正常", time: "2026-11-30 08:25", note: "融资合同及余额" },
  { id: 8, name: "项目资金", count: "320", freq: "每日更新", status: "正常", time: "2026-11-30 08:20", note: "重点项目资金计划与执行" },
  { id: 9, name: "13周计划", count: "1,280", freq: "每周更新", status: "待更新", time: "2026-11-23 18:06", note: "未来13周现金流预测" },
  { id: 10, name: "预算", count: "2,460", freq: "每月更新", status: "正常", time: "2026-11-30 08:10", note: "年度资金预算数据" },
];

export function exportSafeCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const esc = (v: string | number) => {
    let s = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = "\uFEFF" + [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
