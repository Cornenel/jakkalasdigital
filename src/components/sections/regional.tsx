import Link from "next/link";
import { mpumalangaLocations, limpopoLocations } from "@/lib/seo/locations";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/animations/fade-in";

export function RegionalSection() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="container-narrow mx-auto">
        <SectionHeading
          label="Regional Focus"
          title="Dominating Mpumalanga & Limpopo"
          description="We build digital growth systems for service businesses across every major town in Mpumalanga and Limpopo."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <FadeIn direction="up">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Mpumalanga</h3>
              <div className="flex flex-wrap gap-2">
                {mpumalangaLocations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/${loc.slug}`}
                    className="glass-hover rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-nova-blue transition-colors"
                  >
                    {loc.displayName}
                  </Link>
                ))}
              </div>
              <Link
                href="/web-design-mpumalanga"
                className="inline-block mt-4 text-sm text-nova-blue hover:underline"
              >
                Web Design Mpumalanga →
              </Link>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Limpopo</h3>
              <div className="flex flex-wrap gap-2">
                {limpopoLocations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/${loc.slug}`}
                    className="glass-hover rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-nova-blue transition-colors"
                  >
                    {loc.displayName}
                  </Link>
                ))}
              </div>
              <Link
                href="/web-design-limpopo"
                className="inline-block mt-4 text-sm text-nova-blue hover:underline"
              >
                Web Design Limpopo →
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
