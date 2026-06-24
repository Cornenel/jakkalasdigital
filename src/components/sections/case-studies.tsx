"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { Button } from "@/components/ui/button";

export function CaseStudiesSection() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="container-narrow mx-auto">
        <SectionHeading
          label="Case Studies"
          title="Proven Results"
          description="See how we've helped service businesses transform their online presence and multiply their leads."
        />

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <StaggerItem key={study.client}>
              <div className="glass-hover rounded-xl overflow-hidden h-full flex flex-col transition-all duration-500 hover:-translate-y-1">
                <div className="p-6 border-b border-white/[0.06]">
                  <span className="text-xs font-medium text-nova-blue uppercase tracking-wider">
                    {study.industry}
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-1">
                    {study.client}
                  </h3>
                </div>

                <div className="p-6 flex-grow space-y-4">
                  <div>
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                      Challenge
                    </h4>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                      Solution
                    </h4>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-white/[0.02] border-t border-white/[0.06]">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                    Results
                  </h4>
                  <div className="space-y-3">
                    {study.results.map((result) => (
                      <div
                        key={result.label}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-muted-foreground">
                          {result.label}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-white/40 line-through text-xs">
                            {result.before}
                          </span>
                          <ArrowRight className="h-3 w-3 text-nova-blue" />
                          <span className="font-semibold text-nova-blue">
                            {result.after}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Button variant="outline" asChild>
            <Link href="/case-studies">
              View All Case Studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
