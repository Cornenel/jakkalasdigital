import type { Metadata } from "next";
import { PricingSection } from "@/components/sections/pricing";
import { CTASection } from "@/components/sections/cta";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for high-converting websites, SEO packages, and monthly care plans. Starter websites from R4,500. Growth packages from R14,500.",
};

export default function PricingPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Pricing"
            title="Transparent Investment in Growth"
            description="No hidden fees. No surprises. Choose the package that matches your ambitions and scale as you grow."
          />
        </div>
      </section>

      <PricingSection showAll />
      <CTASection />
    </>
  );
}
