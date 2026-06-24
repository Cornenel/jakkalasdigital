import type { LocationData } from "@/lib/seo/locations";
import {
  generateLocationFaqs,
  generateLocationSections,
} from "@/lib/seo/content-generators";
import { industries } from "@/lib/seo/industries";
import { pillars } from "@/lib/seo/pillars";
import { Breadcrumbs } from "./breadcrumbs";
import { FaqAccordion } from "./faq-accordion";
import { ConversionCTA } from "./conversion-cta";
import { InternalLinks } from "./internal-links";
import { StickyCTA } from "./sticky-cta";
import { getLocationPageSchema } from "@/lib/seo";

interface LocationPageTemplateProps {
  location: LocationData;
}

export function LocationPageTemplate({ location }: LocationPageTemplateProps) {
  const sections = generateLocationSections(location);
  const faqs = generateLocationFaqs(location);

  const nearbyLinks = location.nearby
    .map((name) => {
      const slug = `web-design-${name.toLowerCase().replace(/\s+/g, "-")}`;
      return { title: `Web Design ${name}`, href: `/${slug}`, description: `${location.province}` };
    })
    .filter((l) => l.href !== `/${location.slug}`);

  const industryLinks = industries.slice(0, 4).map((i) => ({
    title: i.pluralName,
    href: `/${i.slug}`,
    description: `Lead generation for ${i.name.toLowerCase()} businesses`,
  }));

  const pillarLinks = pillars.slice(0, 3).map((p) => ({
    title: p.title,
    href: `/${p.slug}`,
  }));

  const schemas = getLocationPageSchema(location, faqs);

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
              { name: location.province, href: `/web-design-${location.province.toLowerCase()}` },
              { name: location.displayName },
            ]}
          />

          <header className="mb-12">
            <p className="text-sm text-nova-blue mb-3 uppercase tracking-wider">
              {location.province} · Digital Growth Partner
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance mb-6">
              Web Design and Lead Generation for Service Businesses in{" "}
              <span className="gradient-text">{location.displayName}</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Jakkallas Digital helps {location.displayName} service businesses get more customers
              through high-converting websites, local SEO, Google Business optimisation, and
              digital lead generation systems. We don&apos;t just build websites — we build growth
              systems.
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

          <FaqAccordion items={faqs} title={`FAQs — ${location.displayName}`} />

          <InternalLinks title={`Nearby Areas in ${location.province}`} links={nearbyLinks} />
          <InternalLinks title="Industries We Serve" links={industryLinks} />
          <InternalLinks title="Learn More" links={pillarLinks} />

          <ConversionCTA
            title={`Get More Customers in ${location.displayName}`}
            description={`Book a free strategy call and discover how Jakkallas Digital can build a digital growth system for your ${location.displayName} service business.`}
          />
        </div>
      </article>
      <StickyCTA />
    </>
  );
}
