import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { leadMagnets } from "@/lib/seo/lead-magnets";
import { ConversionCTA } from "@/components/seo/conversion-cta";
import { getPageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = getPageMetadata({
  title: "Free Guides & Checklists for Service Businesses",
  description:
    "Download free SEO checklists, Google Business guides, lead generation blueprints, and marketing resources for Mpumalanga and Limpopo service businesses.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Free Resources"
            title="Guides & Checklists for Service Businesses"
            description="Practical resources to help you generate more leads, rank on Google, and grow your service business in Mpumalanga and Limpopo."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadMagnets.map((magnet) => (
              <div key={magnet.slug} className="glass-hover rounded-xl p-6 flex flex-col h-full">
                <Download className="h-6 w-6 text-nova-blue mb-4" aria-hidden="true" />
                <h2 className="text-lg font-semibold text-white mb-2">{magnet.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed flex-grow mb-6">
                  {magnet.description}
                </p>
                <Button asChild className="w-full">
                  <Link href={`/contact?magnet=${magnet.slug}`}>Download Free</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <ConversionCTA />
      </section>
    </>
  );
}
