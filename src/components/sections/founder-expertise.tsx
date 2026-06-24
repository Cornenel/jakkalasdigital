import { FadeIn } from "@/components/animations/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";

export function FounderExpertiseSection() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="container-narrow mx-auto">
        <SectionHeading
          label="Our Unfair Advantage"
          title="We Understand How Service Businesses Operate"
          description="Most agencies understand marketing. Jakkallas Digital understands your business."
        />

        <FadeIn direction="up">
          <div className="glass rounded-2xl p-8 sm:p-12 max-w-4xl mx-auto">
            <p className="text-lg text-white/90 leading-relaxed mb-6">
              Our founder has real-world experience running and supporting service businesses —
              not just building websites for them. That operational understanding is built into
              every digital system we create.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
              {[
                "Fire protection & compliance businesses",
                "Air conditioning & HVAC companies",
                "Security & access control companies",
                "Electrical contractors",
                "Plumbing businesses",
                "Job cards & quotation workflows",
                "CRM & service contract management",
                "Technician scheduling & dispatch",
                "Field service operations",
                "Compliance-based business models",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-nova-blue mt-1">→</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-muted-foreground leading-relaxed">
              When you work with Jakkallas Digital, you get a growth partner who speaks your language —
              not a web designer who has never handled a service contract or chased a quotation follow-up.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
