import Link from "next/link";
import { legalConfig, legalPages } from "@/lib/legal-config";
import type { LegalDocument } from "@/lib/legal/content";
import { getRelatedLegalPages } from "@/lib/legal/content";

interface LegalPageProps {
  document: LegalDocument;
}

export function LegalPage({ document }: LegalPageProps) {
  const related = getRelatedLegalPages(document.slug);

  return (
    <article className="section-padding pt-32 lg:pt-40">
      <div className="container-narrow mx-auto max-w-4xl">
        <header className="mb-12">
          <p className="text-sm text-nova-blue mb-3 uppercase tracking-wider">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {document.title}
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            {document.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground/80">
            <span>Last Updated: {legalConfig.lastUpdated}</span>
            <span aria-hidden="true">·</span>
            <span>{legalConfig.entity.fullTradingDescription}</span>
          </div>
        </header>

        <div className="glass rounded-2xl p-8 sm:p-10 space-y-10">
          {document.sections.map((section) => (
            <section key={section.title} id={section.id || section.title}>
              <h2 className="text-xl font-semibold text-white mb-4">
                {section.title}
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {section.content.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="list-disc pl-6 space-y-2">
                    {section.list.map((item) => (
                      <li key={item.slice(0, 40)}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-12 glass rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            Related Policies
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {related.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="text-sm text-nova-blue hover:text-white transition-colors"
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted-foreground/70">
            {legalConfig.disclaimers.compliance}
          </p>
        </aside>
      </div>
    </article>
  );
}
