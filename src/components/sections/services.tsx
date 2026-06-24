"use client";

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
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

export function ServicesSection() {
  return (
    <section className="section-padding relative" id="services">
      <div className="absolute inset-0 bg-nova-gradient-subtle opacity-30 pointer-events-none" />
      <div className="container-narrow mx-auto relative">
        <SectionHeading
          label="What We Do"
          title="Digital Systems That Generate Leads"
          description="We don't just build websites. We engineer complete digital growth systems tailored for South African service businesses."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Layout;
            return (
              <StaggerItem key={service.id}>
                <div
                  className={cn(
                    "group glass-hover rounded-xl p-6 h-full flex flex-col",
                    "transition-all duration-500 hover:-translate-y-1"
                  )}
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-nova-gradient-subtle border border-white/[0.08] group-hover:shadow-glow transition-shadow duration-500">
                    <Icon className="h-5 w-5 text-nova-blue group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-4 inline-flex items-center gap-1 text-sm text-nova-blue hover:text-white transition-colors group/link"
                  >
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Button variant="outline" asChild>
            <Link href="/services">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
