import { legalConfig } from "./legal-config";

export const siteConfig = {
  name: "Jakkallas Digital",
  tagline: "Websites That Bring You Customers",
  description:
    "Jakkallas Digital helps South African service businesses generate more leads through high-converting websites, SEO, Google Business optimisation, hosting, automation, CRM integration, and AI-powered systems.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.jakkallasdigital.co.za").replace(
    /\/$/,
    ""
  ),
  ogImage: "/og-image.png",
  coreMessage:
    "We don't just build websites. We build digital systems that generate leads and grow businesses.",
  legal: legalConfig.entity.fullTradingDescription,
  entity: legalConfig.entity,
  contact: {
    email: legalConfig.entity.email,
    phone: legalConfig.entity.phone,
    whatsapp: legalConfig.entity.phone,
    privacyEmail: legalConfig.entity.privacyEmail,
  },
  social: {
    facebook: "https://facebook.com/jakkallasdigital",
    instagram: "https://instagram.com/jakkallasdigital",
    linkedin: "https://linkedin.com/company/jakkallasdigital",
  },
  nav: [
    { title: "Home", href: "/" },
    { title: "Services", href: "/services" },
    { title: "Locations", href: "/web-design-mpumalanga" },
    { title: "Industries", href: "/websites-for-fire-companies" },
    { title: "Blog", href: "/blog" },
    { title: "Pricing", href: "/pricing" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
  ],
  services: [
    "Lead Generation Systems",
    "Website Design",
    "Local SEO",
    "Google Business Profile Optimisation",
    "Hosting & Maintenance",
    "AI Chatbots",
    "CRM Integration",
    "Business Automation",
    "Conversion Optimisation",
    "Digital Growth Systems",
  ],
  regions: ["Mpumalanga", "Limpopo"],
} as const;
