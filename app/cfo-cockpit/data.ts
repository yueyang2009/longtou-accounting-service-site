// 华衡集团 · 财务总监驾驶舱 V2 统一数据源与计算内核
// 注：全部为虚构演示数据，跨 18 页严格勾稽，品牌已适配龙头会服。

export type NavGroup = {
  name: string;
  items: { id: string; no: string; label: string }[];
};

export const NAV_GROUPS: NavGroup[] = [
  {
    name: "总览与计划",
    items: [
      { id: "p01", no: "01", label: "财务总监工作台" },
      { id: "p02", no: "02", label: "集团财务全景与三表联动" },
      { id: "p03", no: "03", label: "预算执行与滚动预测" },
    ],
  },
  {
    name: "业务与盈利",
    items: [
      { id: "p04", no: "04", label: "利润驱动与费用效率" },
      { id: "p05", no: "05", label: "合同履约与收入质量" },
      { id: "p06", no: "06", label: "合同报价与客户授信" },
      { id: "p07", no: "07", label: "制造成本与产能效益" },
      { id: "p08", no: "08", label: "贸易利润与交易风险" },
    ],
  },
  {
    name: "营运资金",
    items: [
      { id: "p09", no: "09", label: "采购应付与付款决策" },
      { id: "p10", no: "10", label: "存货资产与营运资金" },
      { id: "p11", no: "11", label: "应收回款与信用暴露" },
    ],
  },
  {
    name: "资金与资本",
    items: [
      { id: "p12", no: "12", label: "资金头寸与现金预测" },
      { id: "p13", no: "13", label: "融资债务与担保管理" },
      { id: "p14", no: "14", label: "税务与跨境收付管理" },
      { id: "p15", no: "15", label: "投资评审与资本配置" },
    ],
  },
  {
    name: "关账与合并",
    items: [
      { id: "p16", no: "16", label: "月末关账与会计质量" },
      { id: "p17", no: "17", label: "集团合并与法人绩效" },
    ],
  },
  {
    name: "风险与行动",
    items: [
      { id: "p18", no: "18", label: "风险内控与整改闭环" },
    ],
  },
];

export const ALL_PAGE_ITEMS = [
  ...NAV_GROUPS.flatMap((g) => g.items.map((it) => ({ ...it, group: g.name }))),
  { id: "data", no: "DC", label: "数据管理中心", group: "系统" },
];

export type RiskStage = "待确认" | "已分派" | "处理中" | "待复核" | "已关闭";

export type RiskItem = {
  id: string;
  title: string;
  amount: string;
  level: "高风险" | "中风险" | "关注";
  stage: RiskStage;
  owner: string;
  reviewer: string;
  dept: string;
  due: string;
  sourcePage: string;
  reason: string;
  evidence: string;
  conclusion: string;
  repeat?: boolean;
};

export type CustomerCredit = {
  id: string;
  name: string;
  limit: number;
  ar: number;
  arOverdue: number;
  contractAsset: number;
  orderReserve: number;
  newApply: number;
  guarantee: number;
  quoteId?: string;
  quoteRev?: number;
  quoteCost?: number;
  quoteFulfill?: number;
  quoteFinance?: number;
  salesOwner: string;
  finOwner: string;
  action: string;
  due: string;
  reviewState: "待核实" | "已核实" | "待审批";
};

export type CfoSnapshot = {
  meta: {
    groupName: string;
    period: string;
    balanceDate: string;
    workCutoff: string;
    currency: string;
    status: string;
    version: string;
  };
  entities: { id: string; name: string; cash: number; restricted: number; avail: number; bu: string; rev: number; profit: number; report: "已报送" | "部分待复核"; recon: "已对账" | "部分核对" | "未对平" }[];
  financials: {
    revenue: number;
    revBudget: number;
    cost: number;
    mfgCost: number;
    tradeCost: number;
    opex: number;
    opexBudget: number;
    otherOp: number;
    nonOp: number;
    tax: number;
    cashBegin: number;
    cashOp: number;
    cashInv: number;
    cashFin: number;
    restricted: number;
    curAssets: number;
    nonCurAssets: number;
    curLiab: number;
    nonCurLiab: number;
    equity: number;
    opexBreakdown: { name: string; actual: number; budget: number }[];
    cashBridge: { label: string; value: number; kind: "start" | "pos" | "neg" | "end" }[];
    profitBridge: { label: string; value: number; kind: "start" | "pos" | "neg" | "end" }[];
  };
  forecast: {
    monthlyActualRev: number[];
    monthlyForecastRev: number[];
    remainRevAdj: number;
    remainCostAdj: number;
    otherAdj: number;
    scenarios: { name: string; rev: number; opProfit: number; endCash: number; key: string; action: string; owner: string; due: string }[];
  };
  contracts: { id: string; customer: string; bu: string; type: string; amount: number; stage: string; issue: string; owner: string; due: string; status: "待复核" | "待核实" | "已确认" }[];
  credits: CustomerCredit[];
  mfgOrders: { id: string; name: string; inHouseCash: number; inHouseDelay: string; outCost: number; outQuality: number; saveNote: string }[];
  trades: { id: string; rev: number; buy: number; logistics: number; finance: number; other: number; rebate: number; fxCur: string; fxAr: number; fxAp: number; fxHedge: number; titleDoc: string; issue: string }[];
  payments: { id: string; entity: string; supplier: string; amount: number; due: string; status: "已批准" | "待核实" | "待审批"; threeWayOk: boolean; risk: string; owner: string; day: string }[];
  inventory: { cat: string; d30: number; d90: number; d180: number; dOver: number }[];
  week13: { wk: string; base: number; prudent: number }[];
  debts: { id: string; entity: string; amount: number; window: string; method: string; owner: string; due: string; status: string }[];
  covenants: { entity: string; code: string; metric: string; current: string; limit: string; buffer: string; state: "已核实" | "接近红线" | "待补资料" }[];
  taxes: { id: string; entity: string; type: string; amount: number; confirmed: boolean; status: "已核实" | "待核实" | "待补充"; due: string; owner: string; window: string }[];
  projects: { id: string; name: string; budget: number; paid: number; committed: number; status: "已投产" | "建设中" | "试制中"; irrNote: string; action: string; owner: string; due: string; wk13Impact: number }[];
  closeStages: { step: string; done: number; total: number; team: string; state: "已完成" | "阻塞" | "进行中" }[];
  closeAdj: { id: string; matter: string; entity: string; voucher: string; amount: number; status: "待复核" | "已入账" | "已否决"; owner: string }[];
  closeRecon: { id: string; item: string; voucher: string; diff: number; status: "待核实" | "已核对"; owner: string }[];
  icPairs: { pair: string; ar: number; ap: number; diff: number }[];
  risks: RiskItem[];
  lastDecisions: { matter: string; owner: string; state: "措施已完成" | "执行中"; metric: string; result: "效果达成" | "效果持续跟踪" | "效果待复核" | "基本达成" }[];
};

export const INITIAL_SNAPSHOT: CfoSnapshot = {
  meta: {
    groupName: "华衡集团",
    period: "2026年1–10月（快报）",
    balanceDate: "2026-10-31",
    workCutoff: "2026-11-06 09:00",
    currency: "人民币（亿元）",
    status: "财务快报·待关账（示例）",
    version: "V2.0 · CFO场景版",
  },
  entities: [
    { id: "HH-01", name: "华衡控股", cash: 5.0, restricted: 0.2, avail: 4.8, bu: "集团总部", rev: 0, profit: -0.46, report: "已报送", recon: "已对账" },
    { id: "HH-02", name: "装备制造公司", cash: 3.5, restricted: 0.3, avail: 3.2, bu: "装备制造", rev: 31.2, profit: 5.1, report: "已报送", recon: "已对账" },
    { id: "HH-03", name: "精密部件公司", cash: 1.65, restricted: 0.25, avail: 1.4, bu: "精密部件", rev: 15.9, profit: 2.6, report: "已报送", recon: "部分核对" },
    { id: "HH-04", name: "新材料公司", cash: 1.0, restricted: 0.05, avail: 0.95, bu: "新材料", rev: 11.5, profit: 1.74, report: "部分待复核", recon: "未对平" },
    { id: "HH-05", name: "国内贸易公司", cash: 0.95, restricted: 0.3, avail: 0.65, bu: "国内贸易", rev: 20.6, profit: 1.8, report: "已报送", recon: "已对账" },
    { id: "HH-06", name: "国际贸易法人", cash: 0.5, restricted: 0.7, avail: -0.2, bu: "国际贸易", rev: 13.2, profit: 1.7, report: "部分待复核", recon: "部分核对" },
  ],
  financials: {
    revenue: 92.4,
    revBudget: 96.0,
    cost: 66.53,
    mfgCost: 41.13,
    tradeCost: 25.4,
    opex: 11.63,
    opexBudget: 11.2,
    otherOp: -1.3,
    nonOp: -0.14,
    tax: 3.2,
    cashBegin: 7.4,
    cashOp: 9.8,
    cashInv: -3.7,
    cashFin: -0.9,
    restricted: 1.8,
    curAssets: 58.8,
    nonCurAssets: 24.7,
    curLiab: 31.5,
    nonCurLiab: 17.0,
    equity: 35.0,
    opexBreakdown: [
      { name: "销售费用", actual: 4.35, budget: 4.2 },
      { name: "管理费用", actual: 3.05, budget: 3.0 },
      { name: "研发费用(费用化)", actual: 2.78, budget: 2.6 },
      { name: "财务费用", actual: 1.45, budget: 1.4 },
    ],
    cashBridge: [
      { label: "净利润", value: 9.6, kind: "start" },
      { label: "折旧摊销", value: 2.1, kind: "pos" },
      { label: "减值等非现", value: 0.6, kind: "pos" },
      { label: "应收增加", value: -1.4, kind: "neg" },
      { label: "库存增加", value: -1.3, kind: "neg" },
      { label: "应付增加", value: 0.8, kind: "pos" },
      { label: "其他占用", value: -0.6, kind: "neg" },
      { label: "经营净额", value: 9.8, kind: "end" },
    ],
    profitBridge: [
      { label: "利润预算", value: 13.6, kind: "start" },
      { label: "价格", value: -0.25, kind: "neg" },
      { label: "销量", value: 0.18, kind: "pos" },
      { label: "结构", value: 0.12, kind: "pos" },
      { label: "采购成本", value: -0.22, kind: "neg" },
      { label: "制造效率", value: -0.16, kind: "neg" },
      { label: "期间费用", value: -0.43, kind: "neg" },
      { label: "其他", value: 0.1, kind: "pos" },
      { label: "实际利润", value: 12.94, kind: "end" },
    ],
  },
  forecast: {
    monthlyActualRev: [7.2, 7.8, 8.3, 8.8, 9.1, 9.3, 9.7, 10.0, 10.8, 11.4],
    monthlyForecastRev: [11.6, 12.0],
    remainRevAdj: 0,
    remainCostAdj: 0,
    otherAdj: 0,
    scenarios: [
      { name: "基准情景", rev: 116.0, opProfit: 16.2, endCash: 11.0, key: "销量按计划，价格基本稳定，DSO约68天", action: "按计划交付与回款，保障11-12月现金", owner: "制造中心/财务中心", due: "2026-11-10" },
      { name: "乐观情景", rev: 119.0, opProfit: 17.1, endCash: 12.4, key: "重点客户增量落地，高毛利产品占比提升", action: "优化产能结构，争取新增优质订单", owner: "销售中心/采购中心", due: "2026-11-12" },
      { name: "审慎情景", rev: 113.0, opProfit: 15.2, endCash: 9.0, key: "个别订单顺延，价格承压，成本降幅有限", action: "严控非刚性支出，强化高危应收催收", owner: "财务中心/运营中心", due: "2026-11-12" },
    ],
  },
  contracts: [
    { id: "HT-2026-1026", customer: "华东装备有限公司", bu: "装备制造", type: "总额法", amount: 0.45, stage: "验收", issue: "性能测试报告、最终验收单待补", owner: "张明", due: "2026-11-10", status: "待复核" },
    { id: "HT-2026-0875", customer: "海外贸易集团", bu: "国际贸易", type: "总额法", amount: 0.3, stage: "签收", issue: "货权转移条款与客户接收证明待核", owner: "李娟", due: "2026-11-08", status: "待核实" },
    { id: "HT-2026-0912", customer: "长江机电有限公司", bu: "装备制造", type: "总额法", amount: 0.2, stage: "回款", issue: "已预收款项，最终验收尚待完成", owner: "王磊", due: "2026-11-15", status: "待核实" },
    { id: "HT-2026-0830", customer: "中南商贸有限公司", bu: "国内贸易", type: "净额法", amount: 0.12, stage: "结算开票", issue: "年度阶梯返利底稿与客户确认函待补", owner: "陈慧", due: "2026-11-12", status: "待核实" },
  ],
  credits: [
    {
      id: "CG-01", name: "华远集团", limit: 6.0, ar: 3.2, arOverdue: 0.45, contractAsset: 0.6, orderReserve: 1.6, newApply: 1.5, guarantee: 0.8,
      quoteId: "CR-2026-1106 (V1)", quoteRev: 1.8, quoteCost: 1.44, quoteFulfill: 0.06, quoteFinance: 0.03,
      salesOwner: "张伟", finOwner: "李敏", action: "内部复核争议金额，明确处理方案并催回 0.25 亿", due: "2026-11-09", reviewState: "待审批",
    },
    {
      id: "CG-02", name: "启明集团", limit: 4.5, ar: 2.4, arOverdue: 0.38, contractAsset: 0.3, orderReserve: 0.8, newApply: 0.5, guarantee: 0,
      quoteId: "CR-2026-1098 (V1)", quoteRev: 1.1, quoteCost: 0.86, quoteFulfill: 0.05, quoteFinance: 0.02,
      salesOwner: "刘洋", finOwner: "周婷", action: "补齐验收资料并确认 0.38 亿回款承诺", due: "2026-11-11", reviewState: "待核实",
    },
    {
      id: "CG-03", name: "北辰商贸", limit: 3.0, ar: 1.8, arOverdue: 0.58, contractAsset: 0.15, orderReserve: 0.4, newApply: 0, guarantee: 0.2,
      salesOwner: "王强", finOwner: "陈静", action: "已取得分期计划，执行回款追踪", due: "2026-11-10", reviewState: "已核实",
    },
    {
      id: "CG-04", name: "海川材料", limit: 2.8, ar: 1.5, arOverdue: 0.22, contractAsset: 0.1, orderReserve: 0.25, newApply: 0, guarantee: 0,
      salesOwner: "赵勇", finOwner: "孙浩", action: "跟踪客户回款承诺与资金安排", due: "2026-11-12", reviewState: "已核实",
    },
  ],
  mfgOrders: [
    { id: "M-261108", name: "高精度壳体急单", inHouseCash: 0.46, inHouseDelay: "延迟 7 天", outCost: 0.52, outQuality: 0.02, saveNote: "外协多付 0.08 亿，但可按期交付避免违约" },
    { id: "M-261115", name: "核心齿轮组批次", inHouseCash: 0.31, inHouseDelay: "延迟 2 天", outCost: 0.38, outQuality: 0.03, saveNote: "自制成本低 0.10 亿，建议加班内部消化" },
  ],
  trades: [
    { id: "T-261018", rev: 1.2, buy: 0.96, logistics: 0.06, finance: 0.03, other: 0.02, rebate: 0.02, fxCur: "USD", fxAr: 800, fxAp: 300, fxHedge: 100, titleDoc: "提单已核验，仓单待补", issue: "融资费用明细与合同口径待核对" },
    { id: "T-261021", rev: 0.85, buy: 0.71, logistics: 0.04, finance: 0.02, other: 0.01, rebate: 0, fxCur: "USD", fxAr: 200, fxAp: 450, fxHedge: 50, titleDoc: "仓单及质押登记齐全", issue: "货权文件齐全，待核汇率锁定期" },
  ],
  payments: [
    { id: "PAY-101", entity: "国际贸易公司", supplier: "海外资源供应商", amount: 0.7, due: "11月9日", status: "已批准", threeWayOk: true, risk: "已批未付，法人存在 0.35 亿资金缺口", owner: "张伟", day: "11月9日" },
    { id: "PAY-102", entity: "制造公司", supplier: "关键原材料厂", amount: 0.6, due: "11月6日", status: "已批准", threeWayOk: true, risk: "影响产线连续生产，建议优先放行", owner: "李娜", day: "11月6日" },
    { id: "PAY-103", entity: "制造公司", supplier: "设备预付款项", amount: 0.5, due: "11月10日", status: "待核实", threeWayOk: false, risk: "履约保障与进项发票待补齐", owner: "王强", day: "11月10日" },
    { id: "PAY-104", entity: "贸易公司", supplier: "贸易发票结算", amount: 0.3, due: "11月12日", status: "待审批", threeWayOk: false, risk: "疑似重复登记，待核合同与收货记录", owner: "陈敏", day: "11月12日" },
    { id: "PAY-105", entity: "精密部件公司", supplier: "辅料常备采购", amount: 0.5, due: "11月12日", status: "已批准", threeWayOk: true, risk: "三单匹配完成，可正常安排", owner: "赵磊", day: "11月12日" },
  ],
  inventory: [
    { cat: "原材料", d30: 2.05, d90: 1.05, d180: 0.6, dOver: 0.5 },
    { cat: "在制品", d30: 1.43, d90: 0.88, d180: 0.45, dOver: 0.34 },
    { cat: "产成品", d30: 2.25, d90: 1.5, d180: 1.15, dOver: 0.7 },
    { cat: "贸易商品", d30: 2.0, d90: 1.75, d180: 0.95, dOver: 0.7 },
  ],
  week13: [
    { wk: "W1", base: 10.8, prudent: 10.4 },
    { wk: "W2", base: 10.5, prudent: 9.7 },
    { wk: "W3", base: 9.9, prudent: 8.8 },
    { wk: "W4", base: 9.4, prudent: 8.0 },
    { wk: "W5", base: 9.0, prudent: 7.4 },
    { wk: "W6", base: 8.6, prudent: 6.7 },
    { wk: "W7", base: 8.2, prudent: 6.2 },
    { wk: "W8", base: 8.9, prudent: 6.9 },
    { wk: "W9", base: 9.6, prudent: 7.6 },
    { wk: "W10", base: 10.4, prudent: 8.2 },
    { wk: "W11", base: 11.4, prudent: 8.9 },
    { wk: "W12", base: 10.9, prudent: 8.5 },
    { wk: "W13", base: 11.0, prudent: 9.1 },
  ],
  debts: [
    { id: "D-01", entity: "装备制造公司", amount: 0.55, window: "0–30天", method: "续贷 / 内部调拨", owner: "李斌", due: "11-20", status: "待审批" },
    { id: "D-02", entity: "国际贸易公司", amount: 2.3, window: "31–60天", method: "置换 / 到期偿还", owner: "王敏", due: "11-28", status: "待补材料" },
    { id: "D-03", entity: "新材料公司", amount: 1.2, window: "61–90天", method: "集团担保续作", owner: "张宇", due: "12-15", status: "待复核" },
    { id: "D-04", entity: "华衡控股", amount: 1.35, window: "61–90天", method: "释放抵押置换", owner: "刘琳", due: "12-22", status: "处理中" },
  ],
  covenants: [
    { entity: "装备制造公司", code: "L-01", metric: "债务/EBITDA", current: "3.10 倍", limit: "≤ 3.50 倍", buffer: "0.40 倍", state: "已核实" },
    { entity: "国际贸易公司", code: "L-02", metric: "偿债覆盖比", current: "1.22 倍", limit: "≥ 1.20 倍", buffer: "0.02 倍", state: "接近红线" },
    { entity: "新材料公司", code: "L-03", metric: "资产负债率", current: "待补资料", limit: "待核合同", buffer: "—", state: "待补资料" },
  ],
  taxes: [
    { id: "TX-01", entity: "装备制造公司", type: "增值税及附加", amount: 0.28, confirmed: true, status: "已核实", due: "11-10", owner: "张敏", window: "1–7天" },
    { id: "TX-02", entity: "国际贸易公司", type: "出口退税（待退）", amount: 0.12, confirmed: false, status: "待核实", due: "11-12", owner: "李强", window: "8–14天" },
    { id: "TX-03", entity: "国际贸易公司", type: "跨境收款结汇", amount: 0.34, confirmed: true, status: "待核实", due: "11-13", owner: "王丽", window: "8–14天" },
    { id: "TX-04", entity: "国内贸易公司", type: "跨境采购付汇", amount: 0.2, confirmed: false, status: "待补充", due: "11-16", owner: "陈伟", window: "15–21天" },
  ],
  projects: [
    { id: "PRJ-01", name: "智能技改", budget: 3.2, paid: 1.8, committed: 0.9, status: "已投产", irrNote: "收益达成良好", action: "支付尾款 0.30 亿元", owner: "张明", due: "11-15", wk13Impact: -0.3 },
    { id: "PRJ-02", name: "仓配升级", budget: 2.8, paid: 1.2, committed: 1.0, status: "已投产", irrNote: "运行效率提升", action: "追加申请 0.20 亿（未批）", owner: "李华", due: "11-20", wk13Impact: -0.2 },
    { id: "PRJ-03", name: "新材料扩产", budget: 2.4, paid: 0.6, committed: 0.8, status: "建设中", irrNote: "建议对比分期方案", action: "资金安排调整为分期推进", owner: "王强", due: "11-20", wk13Impact: 0.6 },
    { id: "PRJ-04", name: "研发试制", budget: 1.6, paid: 0.4, committed: 0.5, status: "试制中", irrNote: "阶段性验证中", action: "启动下一阶段投入 0.15 亿", owner: "赵敏", due: "11-26", wk13Impact: -0.15 },
  ],
  closeStages: [
    { step: "① 单据截止", done: 4, total: 4, team: "核算管理组", state: "已完成" },
    { step: "② 成本结转", done: 4, total: 5, team: "成本管理组", state: "阻塞" },
    { step: "③ 收入确认", done: 3, total: 4, team: "收入核算组", state: "阻塞" },
    { step: "④ 税费计提", done: 3, total: 3, team: "税务管理组", state: "已完成" },
    { step: "⑤ 账项对账", done: 2, total: 3, team: "总账核对组", state: "进行中" },
    { step: "⑥ 财务复核", done: 2, total: 3, team: "财务管理部", state: "进行中" },
  ],
  closeAdj: [
    { id: "ADJ-1", matter: "采购暂估补提", entity: "装备制造", voucher: "RV-202610-078", amount: -0.07, status: "待复核", owner: "张工" },
    { id: "ADJ-2", matter: "收入截止调整", entity: "国际贸易", voucher: "RV-202610-021", amount: -0.05, status: "待复核", owner: "李工" },
  ],
  closeRecon: [
    { id: "RC-1", item: "银行对账", voucher: "BK-202610-016", diff: 0.01, status: "待核实", owner: "王工" },
    { id: "RC-2", item: "应付明细与总账", voucher: "AP-202610-033", diff: 0.03, status: "待核实", owner: "李工" },
    { id: "RC-3", item: "应收明细与总账", voucher: "AR-202610-027", diff: 0.02, status: "待核实", owner: "孙工" },
  ],
  icPairs: [
    { pair: "装备制造 ↔ 国内贸易", ar: 2.8, ap: 2.77, diff: 0.03 },
    { pair: "精密部件 ↔ 国际贸易", ar: 1.24, ap: 1.23, diff: 0.01 },
  ],
  risks: [
    { id: "RK-01", title: "国际贸易法人 7 天现金缺口", amount: "0.35 亿元", level: "高风险", stage: "待确认", owner: "李明", reviewer: "", dept: "资金部", due: "11-05", sourcePage: "p12", reason: "资金回款滞后，需确认收支安排或集团调拨。", evidence: "资金头寸快照", conclusion: "" },
    { id: "RK-02", title: "华远集团新增授信超额度", amount: "0.90 亿元", level: "高风险", stage: "已分派", owner: "王强", reviewer: "", dept: "风控部", due: "11-08", sourcePage: "p06", reason: "新增申请 1.50 亿后占用 6.90 亿，超核定 6.00 亿。", evidence: "授信申请单 CR-2026-1106", conclusion: "", repeat: true },
    { id: "RK-03", title: "供应商重复付款疑点", amount: "0.04 亿元", level: "高风险", stage: "处理中", owner: "陈敏", reviewer: "", dept: "应付会计", due: "11-09", sourcePage: "p09", reason: "10月存在金额接近的同一供应商付款记录。", evidence: "付款清单 PMT202610200318/030427", conclusion: "", repeat: true },
    { id: "RK-04", title: "关联调整信息待复核", amount: "0.12 亿元", level: "中风险", stage: "待复核", owner: "周磊", reviewer: "", dept: "财务部", due: "11-06", sourcePage: "p16", reason: "私账调整尚未入账，等待独立复核。", evidence: "调整分录 RV-202610-021", conclusion: "" },
    { id: "RK-05", title: "银行对账差异已核对关闭", amount: "0.01 亿元", level: "关注", stage: "已关闭", owner: "刘婷", reviewer: "吴总监", dept: "资金部", due: "11-03", sourcePage: "p16", reason: "账务差异已查明并留存证据。", evidence: "银行调节表#202610", conclusion: "确认系在途支票跨期，无资金损失。" },
    { id: "RK-06", title: "滞销库存减值初审", amount: "0.18 亿元", level: "中风险", stage: "待复核", owner: "李华", reviewer: "", dept: "供应链", due: "11-10", sourcePage: "p10", reason: "180 天+库龄需评估减值准备。", evidence: "库龄盘点底稿", conclusion: "" },
  ],
  lastDecisions: [
    { matter: "重点客户催收", owner: "张明（应收管理部）", state: "措施已完成", metric: "回款 1.28 亿元 / 计划 1.20 亿元", result: "效果达成" },
    { matter: "呆滞库存处置", owner: "李华（供应链管理部）", state: "执行中", metric: "处置金额 0.36 亿元 / 计划 0.50 亿元", result: "效果持续跟踪" },
    { matter: "费用压降", owner: "王强（财务管理部）", state: "措施已完成", metric: "期间费用 11.63 亿 / 预算 11.20 亿（差 +0.43 亿）", result: "效果待复核" },
    { matter: "关键物料协调", owner: "陈亮（制造运营部）", state: "执行中", metric: "关键物料到货率 96.00% / 目标 ≥95.00%", result: "基本达成" },
  ],
};

// 通用精准计算 helper（禁止用 || 吞掉 0）
export function calcFinancialSummary(f: CfoSnapshot["financials"]) {
  const gross = +(f.revenue - f.cost).toFixed(2);
  const grossRate = f.revenue > 0 ? +((gross / f.revenue) * 100).toFixed(2) : null;
  const opProfit = +(gross - f.opex + f.otherOp).toFixed(2);
  const netProfit = +(opProfit + f.nonOp - f.tax).toFixed(2);
  const endCash = +(f.cashBegin + f.cashOp + f.cashInv + f.cashFin).toFixed(2);
  const availCash = +(endCash - f.restricted).toFixed(2);
  const assets = +(f.curAssets + f.nonCurAssets).toFixed(2);
  const liab = +(f.curLiab + f.nonCurLiab).toFixed(2);
  const bsBalanced = Math.abs(assets - (liab + f.equity)) < 0.01;
  return { gross, grossRate, opProfit, netProfit, endCash, availCash, assets, liab, bsBalanced };
}
