"use client";

import { stats } from "@/lib/data";
import { AnimatedCounter, FadeIn } from "@/components/animations/fade-in";

export function StatsSection() {
  return (
    <section className="relative border-y border-white/[0.06] bg-white/[0.01]">
      <div className="container-narrow mx-auto section-padding !py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1} direction="up">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
