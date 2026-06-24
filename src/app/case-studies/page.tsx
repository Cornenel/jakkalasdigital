import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/animations/fade-in";
import { ConversionCTA } from "@/components/seo/conversion-cta";
import { getPageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = getPageMetadata({
  title: "Case Studies — Service Business Growth Results",
  description:
    "Real results from Jakkallas Digital clients. See how fire protection, aircon, electrical, and security businesses grew leads and revenue.",
  path: "/case-studies",
});

const caseStudies = [
  {
    slug: "fire-protection-lead-growth",
    industry: "Fire Protection",
    client: "SafeGuard Fire Solutions",
    location: "Johannesburg → Mpumalanga expansion",
    problem:
      "Outdated website, zero Google visibility, and only 3 enquiries per month from word-of-mouth referrals.",
    solution:
      "Complete website rebuild with local SEO, Google Business optimisation, compliance-focused landing pages, and CRM-integrated quote forms.",
    services: ["Website Design", "Local SEO", "Google Business Profile", "Lead Generation"],
    results: [
      { metric: "Monthly Enquiries", before: "3", after: "22" },
      { metric: "Google Ranking", before: "Page 4", after: "Top 3" },
      { metric: "Quote Conversion", before: "15%", after: "38%" },
    ],
  },
  {
    slug: "aircon-local-seo-growth",
    industry: "Air Conditioning",
    client: "CoolAir HVAC",
    location: "Nelspruit, Mpumalanga",
    problem:
      "Seasonal lead fluctuations, no SEO strategy, and losing summer demand to competitors with better Google presence.",
    solution:
      "SEO-optimised website with seasonal landing pages, Google Business optimisation, online booking, and automated follow-up sequences.",
    services: ["Local SEO", "Website Design", "Google Business Profile", "Automation"],
    results: [
      { metric: "Summer Enquiries", before: "40", after: "156" },
      { metric: "Organic Traffic", before: "200/mo", after: "1,800/mo" },
      { metric: "Booking Rate", before: "12%", after: "34%" },
    ],
  },
  {
    slug: "electrician-conversion-improvement",
    industry: "Electrical Contractors",
    client: "Volt Electrical Services",
    location: "Pretoria → Polokwane expansion",
    problem:
      "Relied on word-of-mouth, no digital presence, losing jobs to competitors with better websites and Google rankings.",
    solution:
      "Conversion-optimised website with emergency CTAs, location landing pages, Google Ads integration, and conversion tracking.",
    services: ["Website Design", "Local SEO", "Lead Generation", "CRM Integration"],
    results: [
      { metric: "Monthly Leads", before: "5", after: "35" },
      { metric: "Organic Traffic", before: "120/mo", after: "1,400/mo" },
      { metric: "Revenue Growth", before: "—", after: "+180%" },
    ],
  },
  {
    slug: "security-gbp-optimisation",
    industry: "Security",
    client: "SecureHome SA",
    location: "Polokwane, Limpopo",
    problem:
      "Weak Google Business Profile, few reviews, and no after-hours lead capture losing estate and commercial contracts.",
    solution:
      "Google Business Profile overhaul, review acquisition strategy, AI chatbot for after-hours enquiries, and trust-focused website redesign.",
    services: ["Google Business Profile", "AI Chatbots", "Website Design", "Lead Generation"],
    results: [
      { metric: "Google Maps Position", before: "#8", after: "#2" },
      { metric: "After-Hours Leads", before: "0/mo", after: "15/mo" },
      { metric: "New Installations", before: "8/qtr", after: "23/qtr" },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Case Studies"
            title="Proven Results for Service Businesses"
            description="Real growth outcomes from Jakkallas Digital clients across fire protection, air conditioning, electrical, and security industries."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {caseStudies.map((study, i) => (
            <FadeIn key={study.slug} delay={i * 0.1} direction="up">
              <article className="glass-hover rounded-2xl overflow-hidden">
                <div className="p-8 border-b border-white/[0.06]">
                  <span className="text-xs text-nova-blue uppercase tracking-wider">
                    {study.industry} · {study.location}
                  </span>
                  <h2 className="text-2xl font-bold text-white mt-2">{study.client}</h2>
                </div>
                <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Challenge</h3>
                      <p className="text-white/80 leading-relaxed">{study.problem}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Solution</h3>
                      <p className="text-white/80 leading-relaxed">{study.solution}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {study.services.map((s) => (
                        <span key={s} className="glass rounded-full px-3 py-1 text-xs text-muted-foreground">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glass rounded-xl p-6">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Results</h3>
                    <div className="space-y-4">
                      {study.results.map((r) => (
                        <div key={r.metric} className="flex items-center justify-between">
                          <span className="text-muted-foreground text-sm">{r.metric}</span>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-white/40 line-through">{r.before}</span>
                            <ArrowRight className="h-3 w-3 text-nova-blue" aria-hidden="true" />
                            <span className="font-semibold text-nova-blue">{r.after}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <ConversionCTA title="Want Results Like These?" />
      </section>
    </>
  );
}
