export const legalConfig = {
  lastUpdated: "23 June 2026",
  lastUpdatedISO: "2026-06-23",
  entity: {
    legalName: "Jakkallas Co (Pty) Ltd",
    tradingName: "Jakkallas Digital",
    fullTradingDescription: "Jakkallas Co (Pty) Ltd trading as Jakkallas Digital",
    registrationNumber: "[Insert Registration Number]",
    vatNumber: "[Insert VAT Number if applicable]",
    physicalAddress: "92 Halsnoer Cresent, Sonheuwel, Mbombela 1207",
    country: "South Africa",
    website: "https://www.jakkallasdigital.co.za",
    email: "info@jakkallasdigital.co.za",
    phone: "+27 66 270 0293",
    privacyEmail: "info@jakkallasdigital.co.za",
    informationOfficer: "Jacques Nel",
  },
  footer: {
    copyright: "© 2026 Jakkallas Digital.",
    tradingLine: "Jakkallas Co (Pty) Ltd trading as Jakkallas Digital.",
    rightsReserved: "All Rights Reserved.",
  },
  consent: {
    required:
      "I consent to Jakkallas Co (Pty) Ltd trading as Jakkallas Digital processing my personal information in accordance with the Privacy Policy and POPIA Policy.",
    marketing:
      "I agree to receive marketing communication from Jakkallas Digital. I understand that I can unsubscribe at any time.",
    notice:
      "Your information will only be used to respond to your enquiry and provide requested services. We do not sell your personal information.",
  },
  disclaimers: {
    compliance:
      "This website is designed with South African compliance considerations including POPIA-awareness and privacy-focused practices. It does not constitute legal certification or guaranteed regulatory compliance.",
  },
} as const;

export const legalPages = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "POPIA Policy", href: "/popia-policy" },
  { title: "Cookie Policy", href: "/cookie-policy" },
  { title: "Terms of Service", href: "/terms-of-service" },
  { title: "Website Terms", href: "/website-terms" },
  { title: "Disclaimer", href: "/disclaimer" },
  { title: "Data Processing Notice", href: "/data-processing-notice" },
  { title: "Accessibility Statement", href: "/accessibility-statement" },
  { title: "Acceptable Use Policy", href: "/acceptable-use-policy" },
  { title: "Marketing Consent Policy", href: "/marketing-consent-policy" },
  { title: "AI Usage Disclosure", href: "/ai-usage-disclosure" },
  { title: "Security Policy", href: "/security-policy" },
] as const;

export const footerLegalLinks = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "POPIA Policy", href: "/popia-policy" },
  { title: "Cookie Policy", href: "/cookie-policy" },
  { title: "Terms of Service", href: "/terms-of-service" },
  { title: "Website Terms", href: "/website-terms" },
  { title: "Disclaimer", href: "/disclaimer" },
  { title: "Accessibility Statement", href: "/accessibility-statement" },
  { title: "Security Policy", href: "/security-policy" },
  { title: "Contact", href: "/contact" },
] as const;

export type LegalPageSlug =
  | "privacy-policy"
  | "popia-policy"
  | "cookie-policy"
  | "terms-of-service"
  | "website-terms"
  | "disclaimer"
  | "data-processing-notice"
  | "accessibility-statement"
  | "acceptable-use-policy"
  | "marketing-consent-policy"
  | "ai-usage-disclosure"
  | "security-policy";
