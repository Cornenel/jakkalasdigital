import Link from "next/link";
import type { Metadata } from "next";
import {
  Shield,
  Lock,
  Eye,
  Cookie,
  FileCheck,
  MapPin,
  Accessibility,
  Scale,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/animations/fade-in";
import { legalConfig } from "@/lib/legal-config";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Trust Centre",
  description:
    "Jakkallas Digital Trust Centre. Learn how we approach POPIA-awareness, privacy, security, accessibility, and compliance for South African businesses.",
  alternates: {
    canonical: `${siteConfig.url}/trust`,
  },
};

const trustCards = [
  {
    icon: Shield,
    title: "POPIA-Aware",
    description:
      "We process personal information with POPIA considerations, including consent capture, privacy policies, and data subject rights processes.",
  },
  {
    icon: Lock,
    title: "SSL Secure",
    description:
      "Our website uses HTTPS encryption to protect data in transit between your browser and our servers.",
  },
  {
    icon: Eye,
    title: "Privacy First",
    description:
      "We do not sell personal information. Enquiry data is used only to respond and deliver requested services.",
  },
  {
    icon: Cookie,
    title: "Consent-Based Tracking",
    description:
      "Analytics and marketing scripts load only after you provide cookie consent. You can change preferences anytime.",
  },
  {
    icon: FileCheck,
    title: "Secure Forms",
    description:
      "Contact forms include validation, spam protection, honeypot fields, rate limiting, and required privacy consent.",
  },
  {
    icon: MapPin,
    title: "South African Business",
    description:
      "Jakkallas Co (Pty) Ltd trading as Jakkallas Digital serves South African service businesses with local market expertise.",
  },
  {
    icon: Accessibility,
    title: "Accessible Website",
    description:
      "We aim for WCAG 2.2 AA conformance with keyboard navigation, focus states, semantic HTML, and reduced motion support.",
  },
  {
    icon: Scale,
    title: "Transparent Terms",
    description:
      "Our legal policies are published openly, including privacy, POPIA, cookies, terms, and security documentation.",
  },
];

export default function TrustPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Trust Centre"
            title="Privacy, Security & Compliance"
            description="Jakkallas Digital takes privacy, security, and compliance seriously. This Trust Centre explains how we approach responsible data handling for South African businesses."
          />
        </div>
      </section>

      <section className="pb-16">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="glass rounded-2xl p-8 max-w-4xl mx-auto text-center">
              <p className="text-muted-foreground leading-relaxed">
                {legalConfig.entity.fullTradingDescription} is committed to
                POPIA-aware, privacy-focused practices. While no website can
                guarantee absolute legal compliance without professional review,
                we have implemented practical controls designed with South
                African compliance considerations in mind.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustCards.map((card, i) => (
              <FadeIn key={card.title} delay={i * 0.05} direction="up">
                <div className="glass-hover rounded-xl p-6 h-full">
                  <card.icon className="h-6 w-6 text-nova-blue mb-4" aria-hidden="true" />
                  <h2 className="text-base font-semibold text-white mb-2">
                    {card.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Policy Documents</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Review our full legal and compliance documentation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/popia-policy">POPIA Policy</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/cookie-policy">Cookie Policy</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/security-policy">Security Policy</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
