import type { Metadata } from "next";
import Link from "next/link";
import {
  Layout,
  Search,
  MapPin,
  Server,
  Target,
  Bot,
  Workflow,
  Database,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/animations/fade-in";
import { CTASection } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "High-converting websites, SEO, Google Business optimisation, lead generation, AI chatbots, automation, and CRM integration for South African service businesses.",
};

const iconMap: Record<string, LucideIcon> = {
  Layout,
  Search,
  MapPin,
  Server,
  Target,
  Bot,
  Workflow,
  Database,
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Services"
            title="Digital Growth Systems"
            description="Every service is designed to work together as a complete lead generation ecosystem for your business."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Layout;
            return (
              <FadeIn key={service.id} delay={0.1} direction="up">
                <div
                  id={service.id}
                  className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                >
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-nova-gradient-subtle border border-white/[0.08] mb-6">
                      <Icon className="h-6 w-6 text-nova-blue" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                      {service.description}
                    </p>
                    <Button asChild>
                      <Link href="/contact">
                        Get Started
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <div
                    className={`relative ${i % 2 === 1 ? "lg:order-1" : ""}`}
                  >
                    <div className="aspect-[4/3] rounded-2xl glass overflow-hidden relative">
                      <div className="absolute inset-0 bg-nova-gradient opacity-10" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="h-24 w-24 text-white/10" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-nova-gradient opacity-50" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}
