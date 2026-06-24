import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Mail, Phone, MessageCircle, Calendar, ClipboardCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactFormWrapper } from "@/components/forms/contact-form-wrapper";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { getPageMetadata } from "@/lib/seo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = getPageMetadata({
  title: "Contact — Book a Free Strategy Call",
  description:
    "Contact Jakkallas Digital. Book a free strategy call, request a free website audit, or get in touch via WhatsApp. Serving service businesses in Mpumalanga and Limpopo.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="section-padding pt-32 lg:pt-40">
        <div className="container-narrow mx-auto">
          <SectionHeading
            label="Contact"
            title="Let's Build Your Growth System"
            description="Book a free strategy call, request a free website audit, or send us a message. We serve service businesses across Mpumalanga and Limpopo."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <div className="glass rounded-2xl p-8">
                <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
                  <ContactFormWrapper />
                </Suspense>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="glass rounded-xl p-6">
                <ClipboardCheck className="h-6 w-6 text-nova-blue mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white mb-2">Free Website Audit</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get a free audit of your website&apos;s SEO, conversion, and lead capture performance.
                </p>
                <Button className="w-full" asChild>
                  <Link href="/contact?type=audit">Request Free Audit</Link>
                </Button>
              </div>

              <div className="glass rounded-xl p-6">
                <Calendar className="h-6 w-6 text-nova-purple mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white mb-2">Book a Strategy Call</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Free 30-minute call to discuss your growth goals and digital strategy.
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/contact?type=strategy">Book Strategy Call</Link>
                </Button>
              </div>

              <div className="glass rounded-xl p-6">
                <MessageCircle className="h-6 w-6 text-green-400 mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white mb-2">WhatsApp Us</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Chat with us directly on WhatsApp.
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              <div className="glass rounded-xl p-6">
                <Mail className="h-6 w-6 text-nova-magenta mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                <Button variant="outline" className="w-full" asChild>
                  <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
                </Button>
              </div>

              <div className="glass rounded-xl p-6">
                <Phone className="h-6 w-6 text-nova-blue mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white mb-2">Call Us</h3>
                <Button variant="outline" className="w-full" asChild>
                  <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
