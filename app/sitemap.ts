import type { MetadataRoute } from "next";
const SITE = "https://www.vovix.in";
// Bump this whenever page content changes, so search engines know to re-crawl.
// 2026-11-08: VOVIX Lens replaced by VOVIX Payroll across every page.
// 2026-11-27: payroll-first homepage and the new /payroll page.
// 2026-11-29: v7 home page (router, WhatsApp CTA); /platform added; sections moved to services, contact, about; /connect pillar page.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-11-08");
  const v6 = new Date("2026-11-27");
  const v7 = new Date("2026-11-29");
  return [
    { url: `${SITE}/`,               lastModified: v7,  changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE}/payroll`,        lastModified: v6,  changeFrequency: "weekly",  priority: 0.95 },
    { url: `${SITE}/payroll/pricing`, lastModified: v6, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE}/connect`,        lastModified: v7,  changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE}/platform`,       lastModified: v7,  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/services`,       lastModified: v7, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE}/products`,       lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE}/about`,          lastModified: v7, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/contact`,        lastModified: v7, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/legal/privacy`,  lastModified: now, changeFrequency: "yearly",  priority: 0.4 },
    { url: `${SITE}/legal/terms`,    lastModified: now, changeFrequency: "yearly",  priority: 0.4 },
  ];
}
