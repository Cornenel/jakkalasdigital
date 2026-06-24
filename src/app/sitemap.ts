import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { legalPages } from "@/lib/legal-config";
import { allLocations } from "@/lib/seo/locations";
import { industries } from "@/lib/seo/industries";
import { pillars } from "@/lib/seo/pillars";
import { blogArticles } from "@/lib/seo/blog-articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const mainRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/trust", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/resources", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const locationRoutes = allLocations.map((l) => ({
    path: `/${l.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  const industryRoutes = industries.map((i) => ({
    path: `/${i.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  const pillarRoutes = pillars.map((p) => ({
    path: `/${p.slug}`,
    priority: 0.9,
    changeFrequency: "monthly" as const,
  }));

  const legalRoutes = legalPages.map((p) => ({
    path: p.href,
    priority: 0.4,
    changeFrequency: "yearly" as const,
  }));

  const blogRoutes = blogArticles.map((a) => ({
    path: `/blog/${a.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }));

  const allRoutes = [
    ...mainRoutes,
    ...locationRoutes,
    ...industryRoutes,
    ...pillarRoutes,
    ...legalRoutes,
    ...blogRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: new Date("2026-06-23"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
