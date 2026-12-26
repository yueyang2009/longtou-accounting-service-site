import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { getAllManuals } from "@/lib/manuals";

const SITE = "https://longtou.audit-report-check.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // 静态页不输出 lastmod：避免每次构建都把全部 URL 标成"刚更新"，降低抓取噪音；
  // 博文仍使用真实发布日期
  const staticRoutes = ["", "/why-annual-advisor", "/services", "/digital-dashboard", "/cfo-cockpit", "/treasury-cockpit", "/equity-structure", "/break-even", "/risk-heatmap", "/budget-management", "/dashboard-demo", "/executive-dashboard", "/cash-flow-forecast", "/receivable-aging", "/payable-invoice-gap", "/margin-waterfall", "/bank-flow-demo", "/rolling-cash-forecast", "/inventory-aging", "/pricing-simulator", "/project-margin", "/bonus-tax-optimizer", "/contract-review-check", "/production-cost-demo", "/investment-roi-demo", "/cases", "/faq", "/about", "/team", "/manuals", "/blog", "/contact", "/privacy", "/terms"].map(
    (route) => ({
      url: `${SITE}${route}/`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const manuals = getAllManuals();
  const manualRoutes = manuals.map((manual) => ({
    url: `${SITE}/manuals/${manual.slug}/`,
    lastModified: manual.date ? new Date(`${manual.date}T00:00:00+08:00`) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const posts = getAllPosts();
  const postRoutes = posts.map((post) => ({
    url: `${SITE}/blog/${post.slug}/`,
    lastModified: post.date ? new Date(`${post.date}T00:00:00+08:00`) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...manualRoutes, ...postRoutes];
}
