"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";

const DIMENSIONS = [
  { name: "01 签约主体与资质", items: ["明确区分一般纳税人/小规模身份", "核验营业执照与经营范围匹配", "禁止个人/皮包公司代收代付", "确认授权签字人与公章一致"] },
  { name: "02 价税条款清晰度", items: ["明确金额为含税还是不含税", "注明适用增值税率（13%/9%/6%/3%）", "遇税率调整约定价税承担机制", "混合销售/兼营业务分别列价"] },
  { name: "03 发票合规条款", items: ["明确发票类型（专票/普票）与开票品名", "约定先票后款或违约扣留尾款比例", "写明虚开/失控发票损失追偿条款", "明确跨期补开与红字冲销配合义务"] },
  { name: "04 付款与三流合一", items: ["付款账户与签约主体名称完全一致", "约定分期回款节点与验收挂钩", "明确禁止随意现金或私户结算", "约定承兑汇票贴息与接收标准"] },
  { name: "05 交付验收证据链", items: ["明确送货单/验收单签字效力", "规定运单、出入库单据归档要求", "服务类合同约定成果物与确认单", "工程类合同明确进度确认与结算书"] },
  { name: "06 违约与赔偿涉税", items: ["区分违约金是否随货款并入价外费用", "明确质保金退还条件与期限", "约定逾期付款资金占用费口径", "明确税务损失转嫁与争议管辖地"] },
  { name: "07 返利折扣规范", items: ["商业折扣约定在同一张发票金额栏注明", "阶梯返利明确红票或服务票结算方式", "避免口头返利导致账外收入风险", "赠品/搭售明确视同销售税负归属"] },
  { name: "08 关联交易定价", items: ["关联方交易附公允定价参考依据", "避免无偿借贷或明显低价转让资产", "明确资金拆借利息与合规扣税", "大额关联服务保留真实交付留痕"] },
  { name: "09 劳务与用工边界", items: ["外包/劳务合同避免混同劳动关系", "明确供应商自行承担社保与个税", "杜绝向无资质个人大额支付白条费", "核查建筑/运输类分包合规资质"] },
  { name: "10 档案与保密合规", items: ["明确合同附件与技术协议同等效力", "约定电子签章与纸质归档期限", "明确税务检查时对方配合提供佐证", "含敏感报价与商业秘密保密条款"] },
];

export function ContractReviewCheckDashboard() {
  const total = DIMENSIONS.reduce((s, d) => s + d.items.length, 0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const toggle = (k: string) => setChecked((p) => ({ ...p, [k]: !p[k] }));
  const passCount = Object.values(checked).filter(Boolean).length;
  const score = Math.round((passCount / total) * 100);
  const level = score >= 85 ? { txt: "稳健可控", cls: "text-[#6ee0ab]" } : score >= 60 ? { txt: "存在隐患", cls: "text-[#f3e3c3]" } : { txt: "高危待改", cls: "text-[#ff7a66]" };

  return (
    <main className="overflow-x-hidden bg-[#070d0a] text-white">
      <section data-header-theme="dark" data-keep-dark="true" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_80%_15%,rgba(79,184,136,.18),transparent_32%),linear-gradient(135deg,#070d0a,#101d16_58%,#09120e)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(217,199,165,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(217,199,165,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:pb-20 md:pt-16">
          <Link href="/digital-dashboard" className="inline-flex items-center gap-2 text-xs font-medium tracking-[.14em] text-[#d9c7a5]/80 hover:text-[#f2e2c2]">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回数智化看板
          </Link>
          <div className="mt-6 grid items-end gap-7 md:mt-8 md:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4fb888]/40 bg-[#4fb888]/12 px-3 py-1 text-[11px] font-semibold tracking-[.14em] text-[#7be0b1]">
                <ShieldCheck className="h-3 w-3" /> 16 · 签前风控自查 · 10 维度 40 项
              </div>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.12] tracking-tight sm:text-4xl md:mt-5 md:text-6xl">
                合同财税审核
                <span className="bg-gradient-to-r from-[#f3e3c3] via-[#d9c7a5] to-[#6ee0ab] bg-clip-text text-transparent">40 项红线</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 md:mt-5 md:text-base md:leading-7">
                八成税务补税和坏账纠纷，早在签合同时就埋下了雷。逐项勾选贵司现行合同已落实条款，实时生成合同健康分。
              </p>
            </div>
            <div className="rounded-2xl border border-[#d9c7a5]/35 bg-white/[0.04] p-5 sm:p-7">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#d9c7a5] font-semibold">合同健康分（已勾选 {passCount} / {total}）</span>
                <span className={`font-bold ${level.cls}`}>{level.txt}</span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className={`text-5xl font-bold tabular-nums ${level.cls}`}>{score}</span>
                <span className="text-sm text-white/50">/ 100 分</span>
              </div>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full rounded-full bg-gradient-to-r from-[#e05a47] via-[#d9c7a5] to-[#6ee0ab] transition-all duration-300" style={{ width: `${score}%` }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14">
        <div className="mb-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              const all: Record<string, boolean> = {};
              DIMENSIONS.forEach((d, di) => d.items.forEach((_, ii) => { all[`${di}-${ii}`] = true; }));
              setChecked(all);
            }}
            className="rounded-md border border-[#d9c7a5]/40 bg-[#d9c7a5]/10 px-3.5 py-1.5 text-xs font-semibold text-[#f3e3c3]"
          >
            全部标记已落实
          </button>
          <button type="button" onClick={() => setChecked({})} className="rounded-md border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/70">
            清空重测
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {DIMENSIONS.map((d, di) => (
            <div key={d.name} className="rounded-2xl border border-white/10 bg-[#0d1612] p-5">
              <h2 className="text-sm font-bold text-[#f3e3c3] sm:text-base">{d.name}</h2>
              <div className="mt-3.5 space-y-2">
                {d.items.map((it, ii) => {
                  const key = `${di}-${ii}`;
                  const on = !!checked[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggle(key)}
                      className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition ${
                        on ? "border-[#4fb888]/45 bg-[#4fb888]/12 text-[#7be0b1]" : "border-white/[0.07] bg-white/[0.02] text-white/70 hover:border-white/25"
                      }`}
                    >
                      <span className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${on ? "border-[#4fb888] bg-[#4fb888] text-[#07150e]" : "border-white/30"}`}>{on ? "✓" : ""}</span>
                      <span>{it}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#d9c7a5]/45 bg-[linear-gradient(120deg,#151f19_0%,#0c1410_60%,#1c1912_100%)] p-6 md:mt-10 md:flex md:items-center md:justify-between md:p-10">
          <div className="relative">
            <p className="text-[11px] font-semibold tracking-[.18em] text-[#d9c7a5]">把审核清单嵌进企业审批流</p>
            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">上传贵司标准采购/销售合同模板，出具逐条修订红线版</p>
          </div>
          <Link href="/contact" className="relative mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f0dfbd] to-[#c9ab78] px-6 py-3.5 text-sm font-bold text-[#0b120f] md:mt-0 md:w-auto">
            预约合同体检服务 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
