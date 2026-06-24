"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-nova-gradient opacity-10" />
          <div className="absolute inset-0 bg-nova-black/60 backdrop-blur-xl" />
          <div className="absolute inset-0 border border-white/[0.1] rounded-2xl" />

          <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance">
              Ready to Get More Customers?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto text-balance">
              Jakkallas Digital builds digital growth systems for service businesses across
              Mpumalanga and Limpopo. Book a free strategy call or get a free website audit.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact?type=audit">
                  Get a Free Website Audit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact?type=strategy">Book a Free Strategy Call</Link>
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/lead-generation-for-service-businesses">Get More Leads</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/resources">Free Guides</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground/60">
              {siteConfig.coreMessage}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
