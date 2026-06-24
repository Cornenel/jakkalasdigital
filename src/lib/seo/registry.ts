import { legalDocuments } from "@/lib/legal/content";
import { locationBySlug, allLocations } from "./locations";
import { industryBySlug, industries } from "./industries";
import { pillarBySlug, pillars } from "./pillars";
import { blogBySlug, blogArticles } from "./blog-articles";

export type PageType = "legal" | "location" | "industry" | "pillar";

export interface PageRegistryEntry {
  slug: string;
  type: PageType;
}

export function getAllSeoSlugs(): PageRegistryEntry[] {
  const locationSlugs = allLocations.map((l) => ({
    slug: l.slug,
    type: "location" as const,
  }));
  const industrySlugs = industries.map((i) => ({
    slug: i.slug,
    type: "industry" as const,
  }));
  const pillarSlugs = pillars.map((p) => ({
    slug: p.slug,
    type: "pillar" as const,
  }));
  return [...locationSlugs, ...industrySlugs, ...pillarSlugs];
}

export function resolvePage(slug: string) {
  if (legalDocuments[slug]) {
    return { type: "legal" as const, data: legalDocuments[slug] };
  }
  if (locationBySlug[slug]) {
    return { type: "location" as const, data: locationBySlug[slug] };
  }
  if (industryBySlug[slug]) {
    return { type: "industry" as const, data: industryBySlug[slug] };
  }
  if (pillarBySlug[slug]) {
    return { type: "pillar" as const, data: pillarBySlug[slug] };
  }
  return null;
}

export function getAllStaticSlugs(): string[] {
  return [
    ...Object.keys(legalDocuments),
    ...allLocations.map((l) => l.slug),
    ...industries.map((i) => i.slug),
    ...pillars.map((p) => p.slug),
  ];
}

export { blogBySlug, blogArticles };
