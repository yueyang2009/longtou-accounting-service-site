import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Tag,
} from "lucide-react";
import { remark } from "remark";
import html from "remark-html";
import { imageSize } from "image-size";
import type { Metadata } from "next";

import { HomeHeader } from "@/components/HomeHeader";
import { Footer } from "@/components/Footer";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { getAllManuals, getManualBySlug } from "@/lib/manuals";

const SITE = "https://longtou.audit-report-check.com";

export async function generateStaticParams() {
  const manuals = getAllManuals();
  return manuals.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const manual = getManualBySlug(slug);
  if (!manual) return {};

  const url = `/manuals/${manual.slug}/`;
  return {
    title: manual.title,
    description: manual.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "zh_CN",
      url,
      title: manual.title,
      description: manual.excerpt,
      publishedTime: manual.date || undefined,
      tags: manual.tags,
      siteName: "龙头会服·高端财税服务团队",
    },
    twitter: {
      card: "summary_large_image",
      title: manual.title,
      description: manual.excerpt,
    },
  };
}

const IMAGE_DIMS_CACHE = new Map<string, { width: number; height: number } | null>();

function getImageDims(srcPath: string): { width: number; height: number } | null {
  if (IMAGE_DIMS_CACHE.has(srcPath)) return IMAGE_DIMS_CACHE.get(srcPath) ?? null;
  let dims: { width: number; height: number } | null = null;
  try {
    const abs = path.join(process.cwd(), "public", decodeURIComponent(srcPath));
    const buf = fs.readFileSync(abs);
    const size = imageSize(buf);
    if (size && size.width && size.height) {
      dims = { width: size.width, height: size.height };
    }
  } catch {
    // 忽略读取异常
  }
  IMAGE_DIMS_CACHE.set(srcPath, dims);
  return dims;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** 将简单 GFM 管道表格转为 HTML table（零新增依赖） */
function convertPipeTables(md: string): string {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const next = lines[i + 1];
    if (
      line.trim().startsWith("|") &&
      line.trim().endsWith("|") &&
      next &&
      /^\|[\s:|-]+\|$/.test(next.trim())
    ) {
      const parseRow = (r: string) =>
        r
          .trim()
          .slice(1, -1)
          .split("|")
          .map((cell) => escapeHtml(cell.trim()));
      const headers = parseRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
        rows.push(parseRow(lines[i]));
        i += 1;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      out.push(`\n<div class="manual-table-wrap"><table class="manual-table">${thead}${tbody}</table></div>\n`);
      continue;
    }
    out.push(line);
    i += 1;
  }

  return out.join("\n");
}

async function markdownToHtml(md: string): Promise<string> {
  const withTables = convertPipeTables(md);
  const result = await remark().use(html, { sanitize: false }).process(withTables);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  let body = result
    .toString()
    .replace(/src="\/(images|manuals)\//g, `src="${basePath}/$1/`);

  // 注入图片宽高并加边框/圆角/懒加载
  body = body.replace(/<img ([^>]*?)src="([^"]+)"([^>]*)>/g, (m, pre, src, post) => {
    const rawPath = basePath && src.startsWith(basePath) ? src.slice(basePath.length) : src;
    const dims = getImageDims(rawPath);
    const attrs = pre.replace(/\s+$/, "");
    const dimAttr = dims ? ` width="${dims.width}" height="${dims.height}"` : "";
    return `<img${attrs ? " " + attrs : ""}${dimAttr} loading="lazy" decoding="async" src="${src}"${post}>`;
  });

  // 为每张截图包一层可点击查看大图（新窗口打开原图）与简洁图注
  body = body.replace(/<p>(<img [^>]+>)<\/p>/g, (_, imgTag: string) => {
    const srcMatch = imgTag.match(/src="([^"]+)"/);
    const altMatch = imgTag.match(/alt="([^"]*)"/);
    const src = srcMatch ? srcMatch[1] : "";
    const alt = altMatch ? altMatch[1] : "";
    if (!src) return `<p>${imgTag}</p>`;
    return `<figure class="my-6"><a href="${src}" target="_blank" rel="noopener noreferrer" class="block overflow-hidden rounded-card border border-brand-line bg-white shadow-card transition hover:border-brand-gold/60">${imgTag}</a>${
      alt
        ? `<figcaption class="mt-2 text-center text-xs text-brand-muted">${alt}（点击图片可放大查看）</figcaption>`
        : ""
    }</figure>`;
  });

  return body;
}

export default async function ManualDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const manual = getManualBySlug(slug);
  if (!manual) notFound();

  const htmlContent = await markdownToHtml(manual.content);
  const allManuals = getAllManuals();
  const others = allManuals.filter((m) => m.slug !== manual.slug).slice(0, 3);
  const manualUrl = `${SITE}/manuals/${manual.slug}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: manual.title,
    description: manual.excerpt,
    url: manualUrl,
    datePublished: manual.date || undefined,
    publisher: {
      "@type": "Organization",
      name: "河南龙头会计服务有限公司",
    },
  };

  return (
    <div className="min-h-screen bg-brand-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeHeader />

      <main>
        <section className="border-b border-brand-line">
          <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/manuals"
                className="inline-flex items-center gap-1.5 text-sm text-brand-muted transition hover:text-brand-ink"
              >
                <ArrowLeft className="h-4 w-4" />
                返回实操手册列表
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                {manual.officialUrl && (
                  <a
                    href={manual.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-3.5 py-1.5 text-xs font-medium text-brand-gold transition hover:bg-brand-gold/20"
                  >
                    官网直达
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <CopyLinkButton />
              </div>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-brand-muted">
              <span className="rounded-full border border-brand-gold/35 bg-brand-gold/10 px-3 py-0.5 text-xs font-medium text-brand-gold">
                {manual.category}
              </span>
              {manual.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {manual.date}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                约 {manual.readingTime} 分钟
              </span>
            </div>

            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-brand-ink md:text-5xl">
              {manual.title}
            </h1>

            {manual.excerpt && (
              <p className="mt-5 text-base leading-8 text-brand-muted md:text-lg">
                {manual.excerpt}
              </p>
            )}

            {manual.regionNotice && (
              <div className="mt-6 flex items-start gap-2.5 rounded-card border border-brand-gold/35 bg-brand-gold/5 px-4 py-3 text-sm leading-6 text-brand-ink">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                <span>{manual.regionNotice}</span>
              </div>
            )}

            {manual.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {manual.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full border border-brand-line bg-brand-soft px-3 py-1 text-xs text-brand-muted"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        <article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
          <div
            className="prose-caishui manual-prose"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
          <style>{`
            .manual-table-wrap {
              overflow-x: auto;
              margin: 1.5rem 0;
              border: 1px solid var(--brand-line, rgba(0,0,0,0.14));
              border-radius: 0.5rem;
              background: var(--brand-card, #ffffff);
            }
            .manual-table {
              width: 100%;
              border-collapse: collapse;
              font-size: 0.92rem;
              line-height: 1.6;
            }
            .manual-table th,
            .manual-table td {
              padding: 0.7rem 0.9rem;
              border-bottom: 1px solid var(--brand-line, rgba(0,0,0,0.1));
              text-align: left;
              vertical-align: top;
            }
            .manual-table th {
              font-weight: 600;
              color: var(--brand-ink, inherit);
              background: rgba(184, 150, 90, 0.08);
            }
            .manual-table tr:last-child td {
              border-bottom: none;
            }
            .manual-prose img {
              display: block;
              width: 100%;
              height: auto;
              margin: 0;
            }
          `}</style>
        </article>

        {others.length > 0 && (
          <section aria-label="其他实操手册" className="border-t border-brand-line">
            <div className="mx-auto max-w-7xl px-6 py-14">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-brand-ink">
                更多实操手册
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/manuals/${m.slug}/`}
                    className="group flex flex-col overflow-hidden rounded-card border border-brand-line bg-brand-card p-6 shadow-card transition hover:shadow-card-hover"
                  >
                    <span className="text-xs font-medium text-brand-gold">{m.category}</span>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-brand-ink transition group-hover:text-brand-gold">
                      {m.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
