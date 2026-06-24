export const leadMagnets = [
  {
    slug: "local-seo-checklist",
    title: "Local SEO Checklist for Service Businesses",
    description:
      "A step-by-step checklist to improve your Google rankings in Mpumalanga and Limpopo.",
    formType: "lead-magnet-local-seo",
  },
  {
    slug: "google-business-checklist",
    title: "Google Business Profile Checklist",
    description:
      "Optimise every element of your Google Business Profile to dominate the Maps pack.",
    formType: "lead-magnet-gbp",
  },
  {
    slug: "service-business-marketing-guide",
    title: "Service Business Marketing Guide",
    description:
      "The complete guide to marketing your trade or service business online in South Africa.",
    formType: "lead-magnet-marketing-guide",
  },
  {
    slug: "lead-generation-blueprint",
    title: "Lead Generation Blueprint",
    description:
      "Build a lead generation system that fills your pipeline with qualified enquiries.",
    formType: "lead-magnet-leads",
  },
  {
    slug: "website-audit-checklist",
    title: "Website Audit Checklist",
    description:
      "Audit your website for conversion, SEO, mobile, and lead capture issues.",
    formType: "lead-magnet-audit",
  },
  {
    slug: "ai-automation-checklist",
    title: "AI Automation Checklist for Service Businesses",
    description:
      "Discover where AI chatbots and automation can save time and capture more leads.",
    formType: "lead-magnet-ai",
  },
] as const;

export const formTypes = {
  contact: {
    title: "Send Us a Message",
    submitLabel: "Send Message",
    messagePlaceholder: "Tell us about your business and goals...",
  },
  audit: {
    title: "Get a Free Website Audit",
    submitLabel: "Request Free Audit",
    messagePlaceholder: "What is your biggest challenge getting customers online?",
  },
  strategy: {
    title: "Book a Free Strategy Call",
    submitLabel: "Book Strategy Call",
    messagePlaceholder: "What would you like to achieve with your digital presence?",
  },
  "lead-magnet": {
    title: "Download Your Free Guide",
    submitLabel: "Send Me the Guide",
    messagePlaceholder: "Any specific questions or challenges? (optional)",
  },
} as const;

export type FormVariant = keyof typeof formTypes | "lead-magnet";

export const industries = [
  "Fire Protection",
  "Air Conditioning / HVAC",
  "Electrical Contractors",
  "Plumbing",
  "Security",
  "Solar Installation",
  "Pest Control",
  "Other Service Business",
] as const;

export const locations = [
  "Nelspruit / Mbombela",
  "White River",
  "Hazyview",
  "Middelburg",
  "Witbank / eMalahleni",
  "Secunda",
  "Ermelo",
  "Polokwane",
  "Tzaneen",
  "Hoedspruit",
  "Mokopane",
  "Other Mpumalanga",
  "Other Limpopo",
] as const;
