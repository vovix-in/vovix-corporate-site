import type { MetadataRoute } from "next";
import { approvedCases } from "@/lib/case-studies";
import { SERVICES } from "@/lib/services";
const SITE = "https://www.vovix.in";
// Bump this whenever page content changes, so search engines know to re-crawl.
// 2026-11-08: VOVIX Lens replaced by VOVIX Payroll across every page.
// 2026-11-27: payroll-first homepage and the new /payroll page.
// 2026-11-29: v7 home page (router, WhatsApp CTA); /platform added; sections moved to services, contact, about; /connect pillar page.
// 2026-11-30: customer story template; /customers and each story enter the sitemap only once approved (lib/case-studies.ts).
// 2026-12-15: v11 corporate site (Figma Porcelain / Violet); seven /services/<slug> pages added.
// 2026-12-15: document intelligence removed (no longer offered); six service pages.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-11-08");
  const v11 = new Date("2026-12-15");
  const stories = approvedCases();
  const storyUrls: MetadataRoute.Sitemap = stories.length === 0 ? [] : [
    { url: `${SITE}/customers`, lastModified: new Date(stories.map((c) => c.approvedOn!).sort().at(-1)!), changeFrequency: "monthly", priority: 0.8 },
    ...stories.map((c) => ({ url: `${SITE}/customers/${c.slug}`, lastModified: new Date(c.approvedOn!), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
  return [
    { url: `${SITE}/`,               lastModified: v11,  changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE}/payroll`,        lastModified: v11,  changeFrequency: "weekly",  priority: 0.95 },
    { url: `${SITE}/payroll/pricing`, lastModified: v11, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE}/connect`,        lastModified: v11,  changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE}/platform`,       lastModified: v11,  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/services`,       lastModified: v11, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE}/products`,       lastModified: v11, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE}/about`,          lastModified: v11, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/contact`,        lastModified: v11, changeFrequency: "monthly", priority: 0.7 },
    ...SERVICES.map((x) => ({ url: `${SITE}/services/${x.slug}`, lastModified: v11, changeFrequency: "monthly" as const, priority: 0.85 })),
    ...storyUrls,
    { url: `${SITE}/legal/privacy`,  lastModified: now, changeFrequency: "yearly",  priority: 0.4 },
    { url: `${SITE}/legal/terms`,    lastModified: now, changeFrequency: "yearly",  priority: 0.4 },
  ];
}
