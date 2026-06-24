import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConversionCTAProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function ConversionCTA({
  title = "Ready to Get More Customers?",
  description = "Book a free strategy call and discover how Jakkallas Digital can build a digital growth system for your service business.",
  primaryLabel = "Book a Free Strategy Call",
  primaryHref = "/contact",
  secondaryLabel = "Get a Free Website Audit",
  secondaryHref = "/contact?type=audit",
}: ConversionCTAProps) {
  return (
    <section className="py-16" aria-labelledby="cta-heading">
      <div className="glass rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-nova-gradient opacity-5" aria-hidden="true" />
        <div className="relative">
          <h2 id="cta-heading" className="text-2xl sm:text-3xl font-bold text-white mb-4 text-balance">
            {title}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href={primaryHref}>
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
