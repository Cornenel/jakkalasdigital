export type BlogCategory =
  | "SEO"
  | "Web Design"
  | "Google Business Profile"
  | "AI Automation"
  | "Lead Generation"
  | "CRM Systems"
  | "Fire Industry Marketing"
  | "Aircon Industry Marketing"
  | "Electrical Contractor Marketing"
  | "Security Company Marketing"
  | "Local Business Marketing"
  | "Service Business Growth";

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: BlogCategory;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: "informational" | "commercial" | "transactional";
  wordCount: number;
  internalLinks: string[];
  cta: string;
  excerpt: string;
  publishedAt: string;
  cluster: string;
}

const locations = [
  "Nelspruit", "Mbombela", "White River", "Hazyview", "Barberton", "Malelane",
  "Lydenburg", "Middelburg", "Witbank", "Secunda", "Ermelo",
  "Polokwane", "Tzaneen", "Hoedspruit", "Burgersfort", "Mokopane", "Phalaborwa", "Louis Trichardt",
];

const provinces = ["Mpumalanga", "Limpopo"];

function createArticle(
  slug: string,
  title: string,
  category: BlogCategory,
  primaryKeyword: string,
  secondaryKeywords: string[],
  searchIntent: BlogArticle["searchIntent"],
  internalLinks: string[],
  cluster: string,
  excerpt: string
): BlogArticle {
  return {
    slug,
    title,
    metaTitle: `${title} | Jakkallas Digital`,
    metaDescription: `${excerpt} Expert advice for service businesses in Mpumalanga and Limpopo.`,
    category,
    primaryKeyword,
    secondaryKeywords,
    searchIntent,
    wordCount: 1200,
    internalLinks,
    cta: "Book a Free Strategy Call",
    excerpt,
    publishedAt: "2026-06-23",
    cluster,
  };
}

const seoArticles: BlogArticle[] = [
  createArticle("how-local-seo-works-service-businesses", "How Local SEO Works for Service Businesses", "SEO", "local SEO service businesses", ["local SEO Mpumalanga", "Google Maps ranking"], "informational", ["/local-seo-for-service-businesses", "/seo-mpumalanga"], "Local SEO for Service Businesses", "A practical guide to ranking on Google Maps and organic search for trade and service companies."),
  createArticle("google-maps-ranking-factors-2026", "Google Maps Ranking Factors for 2026", "SEO", "Google Maps ranking factors", ["local SEO South Africa"], "informational", ["/google-business-profile-optimisation"], "Google Business Profile Optimisation", "The key factors that influence your position in the Google Maps pack."),
  createArticle("seo-vs-google-ads-service-businesses", "SEO vs Google Ads for Service Businesses", "SEO", "SEO vs Google Ads", ["service business marketing"], "informational", ["/lead-generation-for-service-businesses"], "Lead Generation for Service Businesses", "When to invest in organic SEO versus paid advertising for service companies."),
  ...locations.map((loc) =>
    createArticle(
      `seo-guide-${loc.toLowerCase().replace(/\s+/g, "-")}`,
      `SEO Guide for Service Businesses in ${loc}`,
      "SEO",
      `SEO ${loc}`,
      [`local SEO ${loc}`, `digital marketing ${loc}`],
      "informational",
      [`/web-design-${loc.toLowerCase().replace(/\s+/g, "-")}`, "/local-seo-for-service-businesses"],
      "Local SEO for Service Businesses",
      `How service businesses in ${loc} can improve Google rankings and generate more local enquiries.`
    )
  ),
];

const gbpArticles: BlogArticle[] = [
  createArticle("google-business-profile-complete-guide", "The Complete Google Business Profile Guide", "Google Business Profile", "Google Business Profile guide", ["GBP optimisation"], "informational", ["/google-business-profile-optimisation"], "Google Business Profile Optimisation", "Everything service businesses need to know about optimising their Google Business Profile."),
  createArticle("how-to-get-more-google-reviews", "How to Get More Google Reviews for Your Business", "Google Business Profile", "get more Google reviews", ["review strategy"], "informational", ["/google-business-profile-optimisation"], "Google Business Profile Optimisation", "Proven strategies to increase Google reviews without violating policies."),
  createArticle("google-business-categories-service-companies", "Best Google Business Categories for Service Companies", "Google Business Profile", "Google Business categories", ["GBP categories"], "informational", ["/google-business-profile-optimisation"], "Google Business Profile Optimisation", "Choosing the right primary and secondary categories for maximum visibility."),
];

const leadGenArticles: BlogArticle[] = [
  createArticle("lead-generation-strategies-service-businesses", "7 Lead Generation Strategies for Service Businesses", "Lead Generation", "lead generation service businesses", ["lead generation South Africa"], "informational", ["/lead-generation-for-service-businesses"], "Lead Generation for Service Businesses", "Practical lead generation strategies that work for South African trade and service companies."),
  createArticle("whatsapp-lead-generation-service-businesses", "WhatsApp Lead Generation for Service Businesses", "Lead Generation", "WhatsApp lead generation", ["WhatsApp business South Africa"], "commercial", ["/lead-generation-for-service-businesses", "/contact"], "Lead Generation for Service Businesses", "How to use WhatsApp as a primary lead capture channel for service businesses."),
  createArticle("landing-pages-that-convert-service-businesses", "Landing Pages That Convert for Service Businesses", "Lead Generation", "landing pages service businesses", ["conversion optimisation"], "informational", ["/digital-growth-systems"], "Lead Generation for Service Businesses", "Design landing pages that turn visitors into qualified enquiries."),
];

const webDesignArticles: BlogArticle[] = [
  createArticle("what-makes-high-converting-service-website", "What Makes a High-Converting Service Business Website", "Web Design", "high converting website", ["service business website"], "informational", ["/digital-growth-systems"], "Service Business Growth Systems", "The essential elements every service business website needs to generate leads."),
  createArticle("mobile-first-web-design-service-businesses", "Why Mobile-First Design Matters for Service Businesses", "Web Design", "mobile first web design", ["mobile website South Africa"], "informational", ["/web-design-mpumalanga"], "Service Business Growth Systems", "Over 80% of service enquiries start on mobile. Here is why your website must be mobile-first."),
  ...provinces.map((prov) =>
    createArticle(
      `web-design-trends-${prov.toLowerCase()}-2026`,
      `Web Design Trends for ${prov} Service Businesses in 2026`,
      "Web Design",
      `web design ${prov}`,
      [`website design ${prov}`],
      "informational",
      [`/web-design-${prov.toLowerCase()}`, "/digital-growth-systems"],
      "Service Business Growth Systems",
      `The latest web design and conversion trends for service businesses in ${prov}.`
    )
  ),
];

const industryArticles: BlogArticle[] = [
  createArticle("fire-company-marketing-guide", "The Complete Marketing Guide for Fire Protection Companies", "Fire Industry Marketing", "marketing for fire companies", ["fire protection SEO"], "informational", ["/websites-for-fire-companies"], "Fire Industry Marketing", "How fire protection companies can generate more compliance and installation enquiries online."),
  createArticle("aircon-company-seo-strategy", "SEO Strategy for Air Conditioning Companies", "Aircon Industry Marketing", "SEO aircon companies", ["HVAC marketing"], "informational", ["/websites-for-aircon-companies"], "Aircon Industry Marketing", "Rank higher for aircon installation, repair, and maintenance searches."),
  createArticle("electrician-google-maps-strategy", "Google Maps Strategy for Electricians", "Electrical Contractor Marketing", "SEO electricians", ["electrician marketing"], "informational", ["/websites-for-electricians"], "Electrical Contractor Marketing", "How electricians can dominate local Google Maps results."),
  createArticle("security-company-website-must-haves", "Website Must-Haves for Security Companies", "Security Company Marketing", "security company website", ["security marketing"], "informational", ["/websites-for-security-companies"], "Security Company Marketing", "Trust-building website elements every security company needs."),
  createArticle("plumber-emergency-lead-capture", "Emergency Lead Capture for Plumbers", "Local Business Marketing", "plumber lead generation", ["emergency plumber marketing"], "commercial", ["/websites-for-plumbers"], "Lead Generation for Service Businesses", "Capture emergency plumbing enquiries 24/7 with the right digital systems."),
  createArticle("solar-installer-lead-magnets", "Lead Magnets That Work for Solar Installers", "Local Business Marketing", "solar lead generation", ["solar marketing South Africa"], "commercial", ["/websites-for-solar-installers"], "Lead Generation for Service Businesses", "ROI calculators and lead magnets that convert solar enquiries."),
  createArticle("pest-control-local-seo", "Local SEO for Pest Control Companies", "Local Business Marketing", "pest control SEO", ["pest control marketing"], "informational", ["/websites-for-pest-control-companies"], "Local SEO for Service Businesses", "Rank for pest-specific searches in your service area."),
];

const aiArticles: BlogArticle[] = [
  createArticle("ai-chatbots-service-businesses", "AI Chatbots for Service Businesses: A Practical Guide", "AI Automation", "AI chatbots service businesses", ["chatbot South Africa"], "informational", ["/ai-for-service-businesses"], "AI Automation for Service Businesses", "How AI chatbots qualify leads and book appointments 24/7."),
  createArticle("business-automation-service-companies", "Business Automation for Service Companies", "AI Automation", "business automation service businesses", ["workflow automation"], "informational", ["/ai-for-service-businesses", "/crm-for-service-businesses"], "AI Automation for Service Businesses", "Automate quotations, follow-ups, and review requests."),
];

const crmArticles: BlogArticle[] = [
  createArticle("crm-integration-website-leads", "How to Connect Your Website to Your CRM", "CRM Systems", "CRM website integration", ["CRM service businesses"], "informational", ["/crm-for-service-businesses"], "CRM Systems for Service Businesses", "Stop losing website leads. Integrate your CRM with your website forms."),
  createArticle("quotation-workflow-automation", "Quotation Workflow Automation for Service Businesses", "CRM Systems", "quotation automation", ["quote management CRM"], "informational", ["/crm-for-service-businesses"], "CRM Systems for Service Businesses", "Speed up quotations and improve conversion with automated workflows."),
];

const growthArticles: BlogArticle[] = [
  createArticle("service-business-growth-systems-explained", "Service Business Growth Systems Explained", "Service Business Growth", "service business growth", ["digital growth systems"], "informational", ["/digital-growth-systems"], "Service Business Growth Systems", "What digital growth systems are and why they outperform standalone websites."),
  createArticle("why-service-businesses-lose-leads-online", "Why Service Businesses Lose Leads Online", "Service Business Growth", "losing leads online", ["lead generation problems"], "informational", ["/lead-generation-for-service-businesses"], "Lead Generation for Service Businesses", "The five most common reasons service businesses lose online enquiries."),
  createArticle("digital-marketing-roi-service-businesses", "Measuring Digital Marketing ROI for Service Businesses", "Service Business Growth", "digital marketing ROI", ["marketing ROI service business"], "informational", ["/digital-growth-systems"], "Service Business Growth Systems", "Track which digital channels produce booked jobs and revenue."),
];

// Generate additional location + topic combinations
const topicTemplates = [
  { topic: "local-seo", label: "Local SEO", category: "SEO" as BlogCategory, cluster: "Local SEO for Service Businesses", link: "/local-seo-for-service-businesses" },
  { topic: "google-business", label: "Google Business Profile", category: "Google Business Profile" as BlogCategory, cluster: "Google Business Profile Optimisation", link: "/google-business-profile-optimisation" },
  { topic: "lead-generation", label: "Lead Generation", category: "Lead Generation" as BlogCategory, cluster: "Lead Generation for Service Businesses", link: "/lead-generation-for-service-businesses" },
  { topic: "website-tips", label: "Website Tips", category: "Web Design" as BlogCategory, cluster: "Service Business Growth Systems", link: "/digital-growth-systems" },
];

const programmaticArticles: BlogArticle[] = locations.flatMap((loc) =>
  topicTemplates.map((t) =>
    createArticle(
      `${t.topic}-${loc.toLowerCase().replace(/\s+/g, "-")}`,
      `${t.label} for Service Businesses in ${loc}`,
      t.category,
      `${t.label.toLowerCase()} ${loc}`,
      [`${t.topic} ${loc}`, `service business ${loc}`],
      "informational",
      [`/web-design-${loc.toLowerCase().replace(/\s+/g, "-")}`, t.link],
      t.cluster,
      `${t.label} strategies specifically for service businesses operating in ${loc}.`
    )
  )
);

export const blogArticles: BlogArticle[] = [
  ...seoArticles,
  ...gbpArticles,
  ...leadGenArticles,
  ...webDesignArticles,
  ...industryArticles,
  ...aiArticles,
  ...crmArticles,
  ...growthArticles,
  ...programmaticArticles,
];

export const blogBySlug = Object.fromEntries(blogArticles.map((a) => [a.slug, a]));

export const blogCategories: BlogCategory[] = [
  "SEO",
  "Web Design",
  "Google Business Profile",
  "AI Automation",
  "Lead Generation",
  "CRM Systems",
  "Fire Industry Marketing",
  "Aircon Industry Marketing",
  "Electrical Contractor Marketing",
  "Security Company Marketing",
  "Local Business Marketing",
  "Service Business Growth",
];

export const articlesByCategory = blogCategories.reduce(
  (acc, cat) => {
    acc[cat] = blogArticles.filter((a) => a.category === cat);
    return acc;
  },
  {} as Record<BlogCategory, BlogArticle[]>
);
