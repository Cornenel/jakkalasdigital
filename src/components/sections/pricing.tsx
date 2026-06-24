"use client";

import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { pricingPlans } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PricingSectionProps {
  showAll?: boolean;
}

export function PricingSection({ showAll = false }: PricingSectionProps) {
  const plans = showAll
    ? pricingPlans
    : pricingPlans.filter((p) => p.id !== "care");

  return (
    <section className="section-padding relative" id="pricing">
      <div className="absolute inset-0 bg-gradient-to-b from-nova-purple/[0.03] via-transparent to-nova-blue/[0.03] pointer-events-none" />
      <div className="container-narrow mx-auto relative">
        <SectionHeading
          label="Pricing"
          title="Invest in Growth"
          description="Transparent pricing with no hidden fees. Every package is designed to deliver measurable ROI for your business."
        />

        <StaggerContainer
          className={cn(
            "grid gap-6",
            showAll
              ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
              : "grid-cols-1 md:grid-cols-3 max-w-5xl mx-auto"
          )}
        >
          {plans.map((plan) => (
            <StaggerItem key={plan.id}>
              <div
                className={cn(
                  "relative rounded-xl p-8 h-full flex flex-col transition-all duration-500",
                  plan.highlighted
                    ? "gradient-border bg-nova-black shadow-glow-lg scale-[1.02]"
                    : "glass-hover"
                )}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-nova-gradient text-white text-xs font-medium px-4 py-1 rounded-full">
                      Recommended
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <span className="text-sm text-muted-foreground">
                    {plan.priceNote}{" "}
                  </span>
                  <span className="text-3xl font-bold text-white">
                    {plan.price}
                  </span>
                  {"period" in plan && plan.period && (
                    <span className="text-sm text-muted-foreground">
                      {plan.period}
                    </span>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-white/80"
                    >
                      <Check className="h-4 w-4 text-nova-blue shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  className="w-full"
                  asChild
                >
                  <Link href="/contact">{plan.cta}</Link>
                </Button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {!showAll && (
          <div className="mt-12 text-center">
            <Button variant="ghost" asChild>
              <Link href="/pricing">
                View All Packages Including Care Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
