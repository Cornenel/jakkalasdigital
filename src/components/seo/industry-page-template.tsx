import type { IndustryData } from "@/lib/seo/industries";
import {
  generateIndustryFaqs,
  generateIndustrySections,
} from "@/lib/seo/content-generators";
import { allLocations } from "@/lib/seo/locations";
import { pillars } from "@/lib/seo/pillars";
import { Breadcrumbs } from "./breadcrumbs";
import { FaqAccordion } from "./faq-accordion";
import { ConversionCTA } from "./conversion-cta";
import { InternalLinks } from "./internal-links";
import { StickyCTA } from "./sticky-cta";
import { getIndustryPageSchema } from "@/lib/seo";

interface IndustryPageTemplateProps {
  industry: IndustryData;
}

export function IndustryPageTemplate({ industry }: IndustryPageTemplateProps) {
  const sections = generateIndustrySections(industry);
  const faqs = generateIndustryFaqs(industry);

  const locationLinks = allLocations
    .filter((_, i) => i % 2 === 0)
    .slice(0, 6)
    .map((l) => ({
      title: `${industry.name} — ${l.displayName}`,
      href: `/${l.slug}`,
      description: l.province,
    }));

  const relatedPillars = pillars
    .filter((p) =>
      ["lead-generation-for-service-businesses", "local-seo-for-service-businesses", "digital-growth-systems"].includes(p.slug)
    )
    .map((p) => ({ title: p.title, href: `/${p.slug}` }));

  const schemas = getIndustryPageSchema(industry, faqs);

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
              { name: "Industries", href: "/services" },
              { name: industry.pluralName },
            ]}
          />

          <header className="mb-12">
            <p className="text-sm text-nova-blue mb-3 uppercase tracking-wider">
              Industry Specialist · Mpumalanga & Limpopo
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance mb-6">
              {industry.heroTitle}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Jakkallas Digital builds digital growth systems for {industry.pluralName.toLowerCase()} in
              Mpumalanga and Limpopo. More leads. More enquiries. More booked jobs.
            </p>
          </header>

          <div className="space-y-12">
            {sections.map((section) => (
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

          <FaqAccordion items={faqs} title={`FAQs — ${industry.pluralName}`} />

          <InternalLinks title="Locations We Serve" links={locationLinks} />
          <InternalLinks title="Related Guides" links={relatedPillars} />

          <ConversionCTA
            title={`Get a Free ${industry.name} Website Audit`}
            description={`Discover how to generate more leads for your ${industry.name.toLowerCase()} business. Book a free audit with Jakkallas Digital.`}
            secondaryLabel="Book Strategy Call"
            secondaryHref="/contact"
            primaryLabel="Get Free Industry Audit"
            primaryHref={`/contact?type=audit&industry=${industry.slug}`}
          />
        </div>
      </article>
      <StickyCTA />
    </>
  );
}
