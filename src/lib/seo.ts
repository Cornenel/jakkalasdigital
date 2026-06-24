import { siteConfig } from "./site-config";
import { legalConfig } from "./legal-config";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    legalName: legalConfig.entity.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    image: `${siteConfig.url}/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: legalConfig.entity.physicalAddress,
      addressCountry: "ZA",
    },
    areaServed: [
      { "@type": "State", name: "Mpumalanga", containedInPlace: { "@type": "Country", name: "South Africa" } },
      { "@type": "State", name: "Limpopo", containedInPlace: { "@type": "Country", name: "South Africa" } },
      { "@type": "Country", name: "South Africa" },
    ],
    knowsAbout: [
      "Lead Generation",
      "Local SEO",
      "Google Business Profile Optimisation",
      "Website Design",
      "Service Business Marketing",
      "Digital Growth Systems",
    ],
    priceRange: "R$$",
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
    ],
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: legalConfig.entity.legalName,
    alternateName: legalConfig.entity.tradingName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.contact.email,
    foundingLocation: {
      "@type": "Country",
      name: "South Africa",
    },
    parentOrganization: {
      "@type": "Organization",
      name: legalConfig.entity.legalName,
    },
  };
}

export function getServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Digital Marketing and Web Development",
    provider: {
      "@type": "Organization",
      name: legalConfig.entity.fullTradingDescription,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "Country",
      name: "South Africa",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Jakkallas Digital Services",
      itemListElement: siteConfig.services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
  };
}

export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What services does Jakkallas Digital offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Jakkallas Digital offers website design, SEO, Google Business Profile optimisation, hosting, maintenance, lead generation, AI chatbots, business automation, CRM integration, and digital marketing for South African service businesses.",
        },
      },
      {
        "@type": "Question",
        name: "Who does Jakkallas Digital work with?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We specialise in South African service businesses including fire protection, electricians, plumbers, HVAC, security, solar, and pest control companies.",
        },
      },
      {
        "@type": "Question",
        name: "Is Jakkallas Digital POPIA compliant?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Jakkallas Digital is POPIA-aware and privacy-focused, with consent capture, published privacy policies, and data subject rights processes. Professional legal review is recommended for formal compliance certification.",
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFaqSchemaForItems(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getLocationPageSchema(
  location: { name: string; displayName: string; province: string; slug: string; primaryKeyword: string },
  faqs: { question: string; answer: string }[]
) {
  return [
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.url },
      { name: location.province, url: `${siteConfig.url}/web-design-${location.province.toLowerCase()}` },
      { name: location.displayName, url: `${siteConfig.url}/${location.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Digital Growth Systems in ${location.displayName}`,
      description: `Web design, local SEO, and lead generation for service businesses in ${location.displayName}, ${location.province}.`,
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: location.displayName },
      serviceType: location.primaryKeyword,
    },
    getFaqSchemaForItems(faqs),
  ];
}

export function getIndustryPageSchema(
  industry: { name: string; pluralName: string; slug: string; primaryKeyword: string; heroTitle: string },
  faqs: { question: string; answer: string }[]
) {
  return [
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.url },
      { name: industry.pluralName, url: `${siteConfig.url}/${industry.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: industry.heroTitle,
      description: `Digital growth systems and lead generation for ${industry.pluralName.toLowerCase()} in Mpumalanga and Limpopo.`,
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      serviceType: industry.primaryKeyword,
    },
    getFaqSchemaForItems(faqs),
  ];
}

export function getPillarPageSchema(pillar: {
  title: string;
  slug: string;
  metaDescription: string;
  primaryKeyword: string;
  faqs: { question: string; answer: string }[];
}) {
  const schemas: Record<string, unknown>[] = [
    getBreadcrumbSchema([
      { name: "Home", url: siteConfig.url },
      { name: pillar.title, url: `${siteConfig.url}/${pillar.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: pillar.title,
      description: pillar.metaDescription,
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` } },
      keywords: pillar.primaryKeyword,
    },
  ];
  if (pillar.faqs.length > 0) {
    schemas.push(getFaqSchemaForItems(pillar.faqs));
  }
  return schemas;
}

export function getBlogPostSchema(article: {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}`,
    articleSection: article.category,
  };
}

export function getPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}${path}`,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}${path}`,
    },
  };
}
