import fs from "fs";
import path from "path";
import matter from "gray-matter";

const MANUALS_DIR = path.join(process.cwd(), "manuals");

export const MANUAL_CATEGORY_ORDER = [
  "工商公示",
  "税务实操",
  "发票与开票",
  "社保公积金",
  "财务系统",
  "综合指引",
];

function normalizeDate(d: unknown): string {
  if (d == null) return "";
  if (d instanceof Date) {
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  return String(d);
}

export type ManualMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  category: string;
  cover: string;
  officialUrl?: string;
  regionNotice?: string;
  readingTime: number;
};

export type Manual = ManualMeta & {
  content: string;
};

function extractCover(md: string, data: Record<string, unknown>): string {
  if (typeof data.cover === "string" && data.cover.trim()) return data.cover.trim();
  const m = md.match(/!\[[^\]]*\]\((\/(?:manuals|images)\/[^)\s]+)/);
  return m ? m[1] : "";
}

function readingMinutes(md: string): number {
  const text = md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_`|~\-\]]/g, " ");
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (text.match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

export function getAllManuals(): ManualMeta[] {
  if (!fs.existsSync(MANUALS_DIR)) return [];
  const files = fs.readdirSync(MANUALS_DIR).filter((f) => f.endsWith(".md"));

  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(MANUALS_DIR, file), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: String(data.title || slug),
        date: normalizeDate(data.date),
        excerpt: String(data.excerpt || ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        category: String(data.category || "综合指引"),
        cover: extractCover(content, data),
        officialUrl: data.officialUrl ? String(data.officialUrl) : undefined,
        regionNotice: data.regionNotice ? String(data.regionNotice) : undefined,
        readingTime: readingMinutes(content),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getManualBySlug(slug: string): Manual | null {
  const filePath = path.join(MANUALS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title || slug),
    date: normalizeDate(data.date),
    excerpt: String(data.excerpt || ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    category: String(data.category || "综合指引"),
    cover: extractCover(content, data),
    officialUrl: data.officialUrl ? String(data.officialUrl) : undefined,
    regionNotice: data.regionNotice ? String(data.regionNotice) : undefined,
    readingTime: readingMinutes(content),
    content,
  };
}

export function getManualCategories(
  manuals: ManualMeta[]
): { name: string; count: number }[] {
  const counter = new Map<string, number>();
  for (const m of manuals) {
    const cat = m.category || "综合指引";
    counter.set(cat, (counter.get(cat) || 0) + 1);
  }
  const ordered = MANUAL_CATEGORY_ORDER.filter((c) => (counter.get(c) || 0) > 0).map(
    (c) => ({
      name: c,
      count: counter.get(c) || 0,
    })
  );
  const rest = Array.from(counter.keys())
    .filter((c) => !MANUAL_CATEGORY_ORDER.includes(c))
    .map((c) => ({ name: c, count: counter.get(c)! }));
  return [...ordered, ...rest];
}
