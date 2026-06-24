import type { Metadata } from "next";
import { getPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { ServicesSection } from "@/components/sections/services";
import { IndustriesSection } from "@/components/sections/industries";
import { RegionalSection } from "@/components/sections/regional";
import { FounderExpertiseSection } from "@/components/sections/founder-expertise";
import { ProcessSection } from "@/components/sections/process";
import { WhyNovaSection } from "@/components/sections/why-nova";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CaseStudiesSection } from "@/components/sections/case-studies";
import { PricingSection } from "@/components/sections/pricing";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = getPageMetadata({
  title: "Digital Growth Partner for Service Businesses — Mpumalanga & Limpopo",
  description:
    "Jakkallas Digital builds digital growth systems for service businesses in Mpumalanga and Limpopo. Lead generation, local SEO, websites, Google Business optimisation, automation, and CRM.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <IndustriesSection />
      <RegionalSection />
      <FounderExpertiseSection />
      <ProcessSection />
      <WhyNovaSection />
      <TestimonialsSection />
      <CaseStudiesSection />
      <PricingSection />
      <CTASection />
    </>
  );
}
