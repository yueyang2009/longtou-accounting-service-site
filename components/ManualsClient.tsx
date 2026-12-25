"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, Clock, Search, X } from "lucide-react";
import type { ManualMeta } from "@/lib/manuals";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function Cover({ manual, className }: { manual: ManualMeta; className?: string }) {
  const src = manual.cover ? `${BASE}${manual.cover}` : "";
  if (src) {
    return (
      <div className={`relative overflow-hidden border-b border-brand-line bg-white ${className ?? ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={manual.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden border-b border-brand-line bg-[#ece7dc] ${className ?? ""}`}
    >
      <BookOpen className="h-10 w-10 text-brand-gold/70" />
    </div>
  );
}

export function ManualsClient({
  manuals,
  categories,
}: {
  manuals: ManualMeta[];
  categories: { name: string; count: number }[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = manuals;
    if (active) list = list.filter((m) => (m.category || "综合指引") === active);
    if (q) {
      list = list.filter(
        (m) =>
          m.title?.toLowerCase().includes(q) ||
          m.excerpt?.toLowerCase().includes(q) ||
          m.tags?.some((t) => t.toLowerCase().includes(q)) ||
          m.category?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [query, active, manuals]);

  return (
    <div>
      {/* ── 工具栏：分类筛选 + 搜索 ── */}
      <div className="sticky top-[72px] z-30 -mx-6 mb-10 border-b border-brand-line bg-brand-paper/92 px-6 py-4 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <Chip
              label="全部手册"
              count={manuals.length}
              active={!active}
              onClick={() => setActive(null)}
            />
            {categories.map((c) => (
              <Chip
                key={c.name}
                label={c.name}
                count={c.count}
                active={active === c.name}
                onClick={() => setActive((prev) => (prev === c.name ? null : c.name))}
              />
            ))}
          </div>

          <div className="relative w-full lg:w-72 lg:shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索操作手册（如：实缴、公示）…"
              className="w-full rounded-full border border-brand-line bg-brand-card py-2 pl-10 pr-10 text-sm text-brand-ink outline-none placeholder:text-brand-muted transition focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted transition hover:text-brand-ink"
                aria-label="清除搜索"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-brand-muted">
          没有找到匹配的操作手册，试试换个关键词？
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((manual) => (
            <Link
              key={manual.slug}
              href={`/manuals/${manual.slug}/`}
              className="group flex flex-col overflow-hidden rounded-card border border-brand-line bg-brand-card shadow-card transition hover:shadow-card-hover"
            >
              <Cover manual={manual} className="aspect-[16/10]" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-brand-muted">
                  <span className="rounded-full border border-brand-gold/35 bg-brand-gold/10 px-2.5 py-0.5 font-medium text-brand-gold">
                    {manual.category}
                  </span>
                  {manual.date && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {manual.date}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 line-clamp-2 font-display text-lg font-semibold leading-snug tracking-tight text-brand-ink transition group-hover:text-brand-gold">
                  {manual.title}
                </h2>
                {manual.excerpt && (
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-7 text-brand-muted">
                    {manual.excerpt}
                  </p>
                )}
                <div className="mt-5 flex items-center justify-between text-xs text-brand-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    约 {manual.readingTime} 分钟
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-brand-gold">
                    查看步骤
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
        active
          ? "border-brand-gold bg-brand-gold text-[#0f1513] font-semibold"
          : "border-brand-line text-brand-muted hover:border-brand-gold/50 hover:text-brand-ink"
      }`}
    >
      {label}
      <span className={`text-xs ${active ? "text-[#0f1513]/70" : "text-brand-muted/70"}`}>
        {count}
      </span>
    </button>
  );
}
