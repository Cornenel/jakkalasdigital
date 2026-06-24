"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupernovaBackground } from "@/components/animations/supernova-background";
import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <SupernovaBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-nova-black pointer-events-none" />

      <div className="relative z-10 container-narrow mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8 text-sm text-white/70">
            <Sparkles className="h-3.5 w-3.5 text-nova-blue" aria-hidden="true" />
            <span>Digital Growth Partner · Mpumalanga & Limpopo</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white text-balance max-w-5xl mx-auto"
        >
          We Help Service Businesses{" "}
          <span className="gradient-text">Get More Customers</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance"
        >
          Jakkallas Digital builds digital growth systems — websites, local SEO, Google Business
          optimisation, lead generation, automation, and CRM — for service businesses across
          Mpumalanga and Limpopo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" asChild>
            <Link href="/contact?type=audit">
              Get a Free Website Audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/contact">Book a Free Strategy Call</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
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
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 text-sm text-muted-foreground/60 max-w-lg mx-auto flex items-center justify-center gap-1.5"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          Serving Nelspruit, Polokwane, and service businesses across Mpumalanga & Limpopo
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-4 text-sm text-muted-foreground/50 max-w-lg mx-auto"
        >
          {siteConfig.coreMessage}
        </motion.p>
      </div>
    </section>
  );
}
