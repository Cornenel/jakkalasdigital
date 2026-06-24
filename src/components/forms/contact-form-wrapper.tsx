"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/forms/contact-form";
import { leadMagnets } from "@/lib/seo/lead-magnets";

export function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const magnetSlug = searchParams.get("magnet");

  const magnet = magnetSlug
    ? leadMagnets.find((m) => m.slug === magnetSlug)
    : undefined;

  if (type === "audit") {
    return <ContactForm variant="audit" formType="website-audit" />;
  }

  if (type === "strategy") {
    return <ContactForm variant="strategy" formType="strategy-call" />;
  }

  if (magnet) {
    return (
      <ContactForm
        variant="lead-magnet"
        formType={magnet.formType}
        leadMagnetTitle={magnet.title}
      />
    );
  }

  return <ContactForm variant="contact" />;
}
