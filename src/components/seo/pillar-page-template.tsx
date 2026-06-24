import type { PillarData } from "@/lib/seo/pillars";
import { allLocations } from "@/lib/seo/locations";
import { industries } from "@/lib/seo/industries";
import { Breadcrumbs } from "./breadcrumbs";
import { FaqAccordion } from "./faq-accordion";
import { ConversionCTA } from "./conversion-cta";
import { InternalLinks } from "./internal-links";
import { StickyCTA } from "./sticky-cta";
import { getPillarPageSchema } from "@/lib/seo";
import { pillarBySlug } from "@/lib/seo/pillars";

interface PillarPageTemplateProps {
  pillar: PillarData;
}

export function PillarPageTemplate({ pillar }: PillarPageTemplateProps) {
  const relatedLinks = pillar.relatedSlugs
    .map((slug) => pillarBySlug[slug])
    .filter(Boolean)
    .map((p) => ({ title: p.title, href: `/${p.slug}`, description: p.primaryKeyword }));

  const locationLinks = allLocations.slice(0, 6).map((l) => ({
    title: l.displayName,
    href: `/${l.slug}`,
    description: l.province,
  }));

  const industryLinks = industries.slice(0, 4).map((i) => ({
    title: i.pluralName,
    href: `/${i.slug}`,
  }));

  const extendedSections = [
    ...pillar.sections,
    {
      title: "How Jakkallas Digital Delivers Results",
      content: [
        "We follow a proven five-stage process for every client engagement:",
      ],
      list: [
        "Discovery — Understand your business, market, competitors, and goals",
        "Strategy — Build a tailored digital growth plan for your service area and industry",
        "Build — Design and develop conversion-optimised websites and landing pages",
        "Launch — Deploy with SEO foundations, analytics, and tracking in place",
        "Grow — Ongoing optimisation, SEO, content, and conversion improvements",
      ],
    },
    {
      title: "Why Mpumalanga and Limpopo Service Businesses Choose Jakkallas Digital",
      content: [
        "Our founder has real-world experience with fire protection, air conditioning, security, electrical, and compliance-based businesses. We understand job cards, quotations, technician management, service contracts, and CRM workflows.",
        "Most agencies understand marketing. Jakkallas Digital understands how service businesses actually operate — and we build digital systems that match your real-world workflows.",
      ],
    },
    {
      title: "Measuring Success",
      content: [
        "We track metrics that matter to service business owners — not vanity numbers:",
      ],
      list: [
        "Enquiry volume from website, Google, and WhatsApp",
        "Cost per lead by channel",
        "Quote-to-job conversion rate",
        "Google Maps ranking positions for target keywords",
        "Website conversion rate (visitors to enquiries)",
        "Revenue attributed to digital channels",
      ],
    },
  ];

  const schemas = getPillarPageSchema(pillar);

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <article className="section-padding pt-32 lg:pt-40 pb-24 lg:pb-8">
        <div className="container-narrow mx-auto max-w-4xl">
          <Breadcrumbs
            items={[
              { name: "Resources", href: "/blog" },
              { name: pillar.title },
            ]}
          />

          <header className="mb-12">
            <p className="text-sm text-nova-blue mb-3 uppercase tracking-wider">
              {pillar.cluster}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance mb-6">
              {pillar.h1}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{pillar.intro}</p>
          </header>

          <div className="space-y-12">
            {[...pillar.sections, ...extendedSections].map((section) => (
              <section key={section.title} className="glass rounded-xl p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">
                  {section.title}
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {section.content.map((p) => (
                    <p key={p.slice(0, 50)}>{p}</p>
                  ))}
                  {section.list && (
                    <ul className="list-disc pl-6 space-y-2">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 50)}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          {pillar.faqs.length > 0 && <FaqAccordion items={pillar.faqs} />}

          {relatedLinks.length > 0 && (
            <InternalLinks title="Related Guides" links={relatedLinks} />
          )}
          <InternalLinks title="Locations" links={locationLinks} />
          <InternalLinks title="Industries" links={industryLinks} />

          <ConversionCTA />
        </div>
      </article>
      <StickyCTA />
    </>
  );
}
