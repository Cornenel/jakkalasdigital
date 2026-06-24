"use client";

import {
  Flame,
  Zap,
  Droplets,
  Wind,
  Shield,
  Sun,
  Bug,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { industries } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

const iconMap: Record<string, LucideIcon> = {
  Flame,
  Zap,
  Droplets,
  Wind,
  Shield,
  Sun,
  Bug,
  Building2,
};

export function IndustriesSection() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="container-narrow mx-auto">
        <SectionHeading
          label="Industries"
          title="Built for Service Businesses"
          description="We specialise in industries where local search, trust, and fast response times determine who wins the customer."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry) => {
            const Icon = iconMap[industry.icon] || Building2;
            return (
              <StaggerItem key={industry.title}>
                <div className="group glass-hover rounded-xl p-5 h-full transition-all duration-500 hover:-translate-y-0.5">
                  <Icon className="h-5 w-5 text-nova-purple mb-3 group-hover:text-nova-blue transition-colors" />
                  <h3 className="text-base font-semibold text-white mb-1.5">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
