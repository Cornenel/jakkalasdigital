"use client";

import { processSteps } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/animations/fade-in";
import { cn } from "@/lib/utils";

export function ProcessSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-nova-blue/[0.02] to-transparent pointer-events-none" />
      <div className="container-narrow mx-auto relative">
        <SectionHeading
          label="Our Process"
          title="From Strategy to Growth"
          description="A proven five-step process that transforms your online presence into a lead-generating machine."
        />

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-nova-blue/50 via-nova-purple/50 to-nova-magenta/50 lg:-translate-x-px" />

          {processSteps.map((step, i) => (
            <FadeIn key={step.step} delay={i * 0.15} direction="up">
              <div
                className={cn(
                  "relative flex items-start gap-6 mb-12 last:mb-0",
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                <div className="hidden lg:block lg:w-1/2" />

                <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nova-black border-2 border-nova-blue/50 shadow-glow">
                    <span className="text-sm font-bold gradient-text">
                      {step.step}
                    </span>
                  </div>
                </div>

                <div
                  className={cn(
                    "ml-16 lg:ml-0 lg:w-1/2",
                    i % 2 === 0 ? "lg:pl-12" : "lg:pr-12 lg:text-right"
                  )}
                >
                  <div className="glass-hover rounded-xl p-6 transition-all duration-500 hover:-translate-y-0.5">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
