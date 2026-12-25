import type { Metadata } from "next";

import { HomeHeader } from "@/components/HomeHeader";
import { Footer } from "@/components/Footer";
import { ManualsClient } from "@/components/ManualsClient";
import { getAllManuals, getManualCategories } from "@/lib/manuals";

export const metadata: Metadata = {
  title: "实操手册｜财税与工商图文操作指引",
  description:
    "把高频工商、税务、开票、社保操作沉淀成带截图、分步骤的实操手册，按分类查找、一键复制链接发给财务人员照着做。",
  openGraph: {
    title: "实操手册｜财税与工商图文操作指引",
    description:
      "把高频工商、税务、开票、社保操作沉淀成带截图、分步骤的实操手册，按分类查找、一键复制链接。",
    url: "/manuals",
    images: [
      {
        url: "https://longtou.audit-report-check.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "龙头会服·高端财税服务团队",
      },
    ],
  },
  alternates: { canonical: "/manuals" },
};

export default function ManualsPage() {
  const manuals = getAllManuals();
  const categories = getManualCategories(manuals);
  const latest = manuals[0]?.date ?? "";

  return (
    <div className="min-h-screen bg-brand-paper">
      <HomeHeader />

      <main>
        <section className="border-b border-brand-line">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-gold">
              工具库 · 图文指引
            </p>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-brand-ink md:text-6xl">
                  实操手册
                </h1>
                <p className="mt-6 text-base leading-8 text-brand-muted md:text-lg">
                  把企业日常用得到的高频工商、税务、开票、社保操作沉淀在这里。每篇都是分步文字配截图，遇到哪一步不会做，打开就能照着点；也能直接把链接转发给公司财务或相关同事。
                </p>
              </div>
              <dl className="flex flex-wrap gap-x-10 gap-y-6 lg:shrink-0">
                <Stat label="已收录" value={String(manuals.length)} suffix="篇" />
                <Stat label="覆盖分类" value={String(categories.length)} suffix="类" />
                <Stat label="最近更新" value={latest || "—"} />
              </dl>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
            {manuals.length === 0 ? (
              <p className="text-center text-brand-muted">暂无实操手册，持续整理中。</p>
            ) : (
              <ManualsClient manuals={manuals} categories={categories} />
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Stat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.1em] text-brand-muted">{label}</dt>
      <dd className="mt-2 font-display text-2xl font-semibold text-brand-ink md:text-3xl">
        {value}
        {suffix && <span className="ml-1 text-sm font-normal text-brand-muted">{suffix}</span>}
      </dd>
    </div>
  );
}
