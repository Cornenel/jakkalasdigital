import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Users, Zap, Heart } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { legalConfig } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jakkallas Digital is a digital growth partner helping South African service businesses generate leads through technology-driven websites, SEO, and automation.",
};

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "Every decision is measured against one metric: does it generate more leads and grow your business?",
  },
  {
    icon: Zap,
    title: "Technology-First",
    description:
      "We leverage cutting-edge tools, AI, and automation to give your business a competitive edge online.",
  },
  {
    icon: Users,
    title: "Long-Term Partnerships",
    description:
      "We're not a one-and-done agency. We grow with your business, continuously optimising and improving.",
  },
  {
    icon: Heart,
    title: "Service Business Experts",
    description:
      "We understand the unique challenges of fire protection, electrical, plumbing, HVAC, and security businesses.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="About Us"
            title="Your Digital Growth Partner"
            description="Jakkallas Digital exists to help South African service businesses win online. We build digital systems — not just websites — that generate leads and drive revenue."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="glass rounded-2xl p-8 sm:p-12 max-w-4xl mx-auto">
              <p className="text-lg text-white/90 leading-relaxed mb-6">
                {siteConfig.coreMessage}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Founded as {legalConfig.entity.fullTradingDescription}, Jakkallas Digital
                was born from firsthand experience in the service industry. We saw
                how many excellent businesses were losing customers to competitors
                with better online presence — and we decided to fix that.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we combine premium web design, technical SEO, Google
                Business optimisation, AI-powered automation, and CRM integration
                into cohesive digital growth systems. Our clients don&apos;t just get
                a website — they get a machine that works 24/7 to bring them
                customers.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Our Values"
            title="What Drives Us"
            description="The principles that guide every project, every strategy, and every line of code."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.1} direction="up">
                <div className="glass-hover rounded-xl p-6 h-full">
                  <value.icon className="h-6 w-6 text-nova-blue mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto text-center">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Partner with Us?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Let&apos;s discuss how Jakkallas Digital can help your service business
              dominate online.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
