import { notFound } from "next/navigation";
import { legalDocuments, getLegalMetadata } from "@/lib/legal/content";
import { LegalPage } from "@/components/legal/legal-page";
import { resolvePage, getAllStaticSlugs } from "@/lib/seo/registry";
import { LocationPageTemplate } from "@/components/seo/location-page-template";
import { IndustryPageTemplate } from "@/components/seo/industry-page-template";
import { PillarPageTemplate } from "@/components/seo/pillar-page-template";
import { getPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = resolvePage(slug);
  if (!page) return {};

  if (page.type === "legal") {
    return getLegalMetadata(page.data);
  }

  if (page.type === "location") {
    const loc = page.data;
    return getPageMetadata({
      title: `Web Design & Lead Generation ${loc.displayName} | Service Businesses`,
      description: `Jakkallas Digital helps ${loc.displayName} service businesses get more customers through websites, local SEO, Google Business optimisation, and lead generation systems. ${loc.province}.`,
      path: `/${loc.slug}`,
    });
  }

  if (page.type === "industry") {
    const ind = page.data;
    return getPageMetadata({
      title: ind.heroTitle,
      description: `Lead generation websites and digital growth systems for ${ind.pluralName.toLowerCase()} in Mpumalanga and Limpopo. More enquiries. More booked jobs.`,
      path: `/${ind.slug}`,
    });
  }

  if (page.type === "pillar") {
    const p = page.data;
    return getPageMetadata({
      title: p.metaTitle,
      description: p.metaDescription,
      path: `/${p.slug}`,
    });
  }

  return {};
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = resolvePage(slug);
  if (!page) notFound();

  switch (page.type) {
    case "legal":
      return <LegalPage document={page.data} />;
    case "location":
      return <LocationPageTemplate location={page.data} />;
    case "industry":
      return <IndustryPageTemplate industry={page.data} />;
    case "pillar":
      return <PillarPageTemplate pillar={page.data} />;
    default:
      notFound();
  }
}
