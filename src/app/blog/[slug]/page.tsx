import { notFound } from "next/navigation";
import Link from "next/link";
import { blogBySlug, blogArticles } from "@/lib/seo/blog-articles";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ConversionCTA } from "@/components/seo/conversion-cta";
import { InternalLinks } from "@/components/seo/internal-links";
import { StickyCTA } from "@/components/seo/sticky-cta";
import { getPageMetadata, getBlogPostSchema } from "@/lib/seo";

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogBySlug[slug];
  if (!article) return {};
  return getPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogBySlug[slug];
  if (!article) notFound();

  const schema = getBlogPostSchema(article);

  const relatedLinks = article.internalLinks.map((href) => ({
    title: href.replace("/", "").replace(/-/g, " "),
    href,
  }));

  const contentSections = [
    {
      title: "Overview",
      content: article.excerpt,
    },
    {
      title: "Why This Matters for Service Businesses",
      content: `For service businesses in Mpumalanga and Limpopo, mastering ${article.primaryKeyword} is essential to winning more customers. Most of your competitors still rely on word-of-mouth and outdated websites. A focused strategy around ${article.primaryKeyword} puts you ahead.`,
    },
    {
      title: "Key Strategies",
      content: `Here are the core strategies Jakkallas Digital recommends for ${article.category.toLowerCase()} success:`,
      list: [
        `Optimise your website and Google Business Profile for ${article.primaryKeyword}`,
        "Build location-specific landing pages for every town you serve",
        "Implement lead capture forms, WhatsApp CTAs, and click-to-call buttons",
        "Integrate CRM workflows for quotation and follow-up automation",
        "Track which channels produce booked jobs, not just website visits",
        "Publish industry-specific content that answers customer search queries",
      ],
    },
    {
      title: "Regional Focus: Mpumalanga & Limpopo",
      content: `This guide is specifically relevant for service businesses operating in Mpumalanga and Limpopo. From Nelspruit and White River to Polokwane and Tzaneen, local search behaviour and competition vary by town. Jakkallas Digital builds strategies tailored to your specific service area and industry.`,
    },
    {
      title: "Next Steps",
      content: `Ready to implement ${article.primaryKeyword} for your business? Jakkallas Digital offers free strategy calls and website audits for service businesses across Mpumalanga and Limpopo. We don't just build websites — we build digital growth systems that generate leads.`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="section-padding pt-32 lg:pt-40 pb-24 lg:pb-8">
        <div className="container-narrow mx-auto max-w-4xl">
          <Breadcrumbs
            items={[
              { name: "Blog", href: "/blog" },
              { name: article.title },
            ]}
          />

          <header className="mb-12">
            <span className="text-sm text-nova-blue uppercase tracking-wider">
              {article.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4 text-balance">
              {article.title}
            </h1>
            <p className="text-muted-foreground leading-relaxed">{article.excerpt}</p>
            <div className="flex flex-wrap gap-3 mt-4 text-xs text-muted-foreground/70">
              <span>Primary: {article.primaryKeyword}</span>
              <span>·</span>
              <span>{article.wordCount}+ words</span>
              <span>·</span>
              <span>{article.searchIntent} intent</span>
            </div>
          </header>

          <div className="space-y-8">
            {contentSections.map((section) => (
              <section key={section.title} className="glass rounded-xl p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-white mb-4">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{section.content}</p>
                {section.list && (
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    {section.list.map((item) => (
                      <li key={item.slice(0, 40)}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {article.secondaryKeywords.map((kw) => (
              <span key={kw} className="glass rounded-full px-3 py-1 text-xs text-muted-foreground">
                {kw}
              </span>
            ))}
          </div>

          {relatedLinks.length > 0 && (
            <InternalLinks title="Related Pages" links={relatedLinks} />
          )}

          <ConversionCTA title={article.cta} />
        </div>
      </article>
      <StickyCTA />
    </>
  );
}
