"use client";

import {
  Wrench,
  Globe,
  TrendingUp,
  Smartphone,
  Gauge,
  Magnet,
  Headphones,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { whyNova } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Globe,
  TrendingUp,
  Smartphone,
  Gauge,
  Magnet,
  Headphones,
  Sparkles,
};

export function WhyNovaSection() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="container-narrow mx-auto">
        <SectionHeading
          label="Why Jakkallas Digital"
          title="Your Growth Partner, Not Just a Web Agency"
          description="We combine technology, strategy, and local market expertise to deliver measurable business growth."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyNova.map((item) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <StaggerItem key={item.title}>
                <div className="glass-hover rounded-xl p-6 h-full group transition-all duration-500">
                  <Icon className="h-5 w-5 text-nova-blue mb-4 group-hover:text-nova-magenta transition-colors duration-500" />
                  <h3 className="text-base font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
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
