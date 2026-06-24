import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { BlogIndexClient } from "@/components/seo/blog-index";
import { ConversionCTA } from "@/components/seo/conversion-cta";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata({
  title: "Blog — Service Business Growth Insights",
  description:
    "SEO, lead generation, local marketing, and digital growth insights for service businesses in Mpumalanga and Limpopo. Expert advice from Jakkallas Digital.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Blog"
            title="Service Business Growth Insights"
            description="Expert guides on SEO, lead generation, Google Business optimisation, and digital growth for Mpumalanga and Limpopo service businesses."
          />
          <BlogIndexClient />
        </div>
      </section>
      <section className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <ConversionCTA />
      </section>
    </>
  );
}
