"use client";

import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

export function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-nova-gradient-subtle opacity-20 pointer-events-none" />
      <div className="container-narrow mx-auto relative">
        <SectionHeading
          label="Testimonials"
          title="Trusted by Service Businesses"
          description="Real results from South African businesses that chose Jakkallas Digital as their growth partner."
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.author}>
              <div className="glass-hover rounded-xl p-8 h-full flex flex-col transition-all duration-500">
                <Quote className="h-8 w-8 text-nova-blue/30 mb-4" />
                <p className="text-white/90 leading-relaxed flex-grow mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-nova-blue text-nova-blue"
                    />
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                  <p className="text-xs text-nova-blue/70 mt-1">
                    {testimonial.industry}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
