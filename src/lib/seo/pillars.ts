export interface PillarSection {
  title: string;
  content: string[];
  list?: string[];
}

export interface PillarData {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  sections: PillarSection[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  cluster: string;
}

export const pillars: PillarData[] = [
  {
    slug: "digital-growth-systems",
    title: "Digital Growth Systems",
    h1: "Digital Growth Systems for South African Service Businesses",
    metaTitle: "Digital Growth Systems for Service Businesses | Jakkallas Digital",
    metaDescription:
      "Jakkallas Digital builds digital growth systems — websites, SEO, lead generation, automation, and CRM — that help service businesses in Mpumalanga and Limpopo get more customers.",
    primaryKeyword: "digital systems for service businesses",
    secondaryKeywords: [
      "digital growth agency Mpumalanga",
      "digital growth agency Limpopo",
      "service business marketing South Africa",
    ],
    intro:
      "Most agencies sell websites. Jakkallas Digital builds digital growth systems — integrated combinations of high-converting websites, local SEO, Google Business optimisation, lead capture, automation, CRM integration, and AI tools that work together to generate enquiries and grow revenue for service businesses.",
    cluster: "Service Business Growth Systems",
    sections: [
      {
        title: "What Is a Digital Growth System?",
        content: [
          "A digital growth system is not a single website or a one-off SEO project. It is an integrated ecosystem designed to attract visitors, convert them into leads, route those leads to your team, and track which channels produce booked jobs.",
          "For service businesses in Mpumalanga and Limpopo, this means building infrastructure that works 24/7 — even when your office is closed and your technicians are on site.",
        ],
        list: [
          "Conversion-optimised website with service-specific landing pages",
          "Local SEO and Google Business Profile optimisation",
          "Lead capture forms, WhatsApp CTAs, and click-to-call",
          "CRM integration for quotation and job card workflows",
          "Automation for follow-ups, reminders, and review requests",
          "AI chatbots for after-hours enquiry qualification",
          "Analytics and reporting on lead sources and conversion rates",
        ],
      },
      {
        title: "Why Service Businesses Need Systems, Not Just Websites",
        content: [
          "A beautiful website that nobody finds is worthless. A website that gets traffic but does not convert is expensive. A website that generates leads but loses them due to slow follow-up is frustrating.",
          "Jakkallas Digital understands service business operations — job cards, quotations, technician scheduling, service contracts, compliance workflows. We build systems that match how your business actually works.",
        ],
      },
      {
        title: "Regional Focus: Mpumalanga and Limpopo",
        content: [
          "We specialise in helping service businesses across Mpumalanga and Limpopo dominate local search. From Nelspruit and White River to Polokwane and Tzaneen, we build location-specific strategies that put your business in front of customers actively searching for your services.",
        ],
      },
      {
        title: "Industries We Serve",
        content: ["Our founder has real-world experience with:"],
        list: [
          "Fire protection and compliance businesses",
          "Air conditioning and HVAC companies",
          "Electrical contractors",
          "Plumbing businesses",
          "Security companies",
          "Solar installers",
          "Pest control operators",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between a website and a digital growth system?",
        answer:
          "A website is one component. A digital growth system includes the website, SEO, lead capture, CRM, automation, and analytics working together to generate and convert enquiries into booked jobs.",
      },
      {
        question: "How long before I see results?",
        answer:
          "Website conversions can improve immediately after launch. Local SEO and Google Business results typically build over 3-6 months with consistent optimisation.",
      },
      {
        question: "Do you only work in Mpumalanga and Limpopo?",
        answer:
          "Our primary focus is Mpumalanga and Limpopo, but we work with service businesses across South Africa.",
      },
    ],
    relatedSlugs: [
      "lead-generation-for-service-businesses",
      "local-seo-for-service-businesses",
      "web-design-mpumalanga",
      "seo-mpumalanga",
    ],
  },
  {
    slug: "lead-generation-for-service-businesses",
    title: "Lead Generation for Service Businesses",
    h1: "Lead Generation Systems for South African Service Businesses",
    metaTitle: "Lead Generation for Service Businesses | Jakkallas Digital",
    metaDescription:
      "Build lead generation systems that help service businesses in Mpumalanga and Limpopo get more enquiries, more booked jobs, and more revenue. Free strategy call.",
    primaryKeyword: "lead generation for service businesses",
    secondaryKeywords: [
      "lead generation Mpumalanga",
      "lead generation Limpopo",
      "service business leads South Africa",
    ],
    intro:
      "Lead generation for service businesses is not about vanity metrics. It is about filling your pipeline with qualified enquiries that convert into booked jobs and recurring contracts. Jakkallas Digital builds lead systems tailored for fire companies, electricians, plumbers, aircon companies, security businesses, and more.",
    cluster: "Lead Generation for Service Businesses",
    sections: [
      {
        title: "The Lead Generation Problem",
        content: [
          "Most service businesses rely on word-of-mouth and hope the phone rings. When they invest in marketing, they often get websites that look nice but do not generate enquiries, or ads that produce expensive clicks without booked jobs.",
          "The real problem is usually systemic: poor Google visibility, weak conversion, no lead tracking, slow follow-up, and no automation.",
        ],
      },
      {
        title: "Our Lead Generation Framework",
        content: ["Jakkallas Digital uses a five-stage lead generation framework:"],
        list: [
          "Attract — Local SEO, Google Business, and content that ranks for customer searches",
          "Convert — High-converting landing pages, forms, WhatsApp, and click-to-call",
          "Capture — CRM integration that records every enquiry with source tracking",
          "Follow up — Automation for quote reminders and nurture sequences",
          "Measure — Analytics showing which channels produce revenue, not just clicks",
        ],
      },
      {
        title: "Lead Magnets That Work for Service Businesses",
        content: ["We create lead magnets tailored to your industry:"],
        list: [
          "Free website audit for local businesses",
          "Local SEO checklist",
          "Google Business Profile optimisation guide",
          "Industry-specific compliance checklists",
          "AI automation opportunity assessment",
        ],
      },
    ],
    faqs: [
      {
        question: "How many leads can I expect?",
        answer:
          "Results depend on your market, competition, and current digital presence. We focus on qualified enquiries that match your services, not inflated traffic numbers.",
      },
      {
        question: "Do you guarantee leads?",
        answer:
          "We do not guarantee specific lead volumes because results depend on market factors. We guarantee professional systems built to maximise your lead generation potential.",
      },
    ],
    relatedSlugs: [
      "digital-growth-systems",
      "local-seo-for-service-businesses",
      "google-business-profile-optimisation",
    ],
  },
  {
    slug: "local-seo-for-service-businesses",
    title: "Local SEO for Service Businesses",
    h1: "Local SEO for Service Businesses in Mpumalanga and Limpopo",
    metaTitle: "Local SEO for Service Businesses | Jakkallas Digital",
    metaDescription:
      "Dominate local search in Mpumalanga and Limpopo. Jakkallas Digital helps service businesses rank on Google Maps and organic search for high-intent customer queries.",
    primaryKeyword: "local SEO for service businesses",
    secondaryKeywords: ["local SEO Mpumalanga", "local SEO Limpopo"],
    intro:
      "When a homeowner's geyser bursts or a factory manager needs fire compliance, they search Google. Local SEO ensures your business appears at the top of those searches — on Google Maps and in organic results.",
    cluster: "Local SEO for Service Businesses",
    sections: [
      {
        title: "Why Local SEO Matters for Service Businesses",
        content: [
          "Over 80% of South African service enquiries start with a Google search. If you are not visible in the map pack and top organic results, you are invisible to the majority of potential customers.",
        ],
        list: [
          "Google Maps rankings drive phone calls and direction requests",
          "Organic rankings capture research-phase customers comparing providers",
          "Reviews influence which business gets the call",
          "Location pages capture city-specific search demand",
        ],
      },
      {
        title: "Our Local SEO Process",
        content: ["Jakkallas Digital's local SEO process includes:"],
        list: [
          "Google Business Profile audit and optimisation",
          "Citation building across South African directories",
          "Location landing page creation for every service area",
          "Review acquisition strategy and response templates",
          "On-page SEO for service and location keywords",
          "Technical SEO and site speed optimisation",
          "Monthly reporting on rankings, calls, and enquiries",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does local SEO take?",
        answer:
          "Initial improvements can appear within 4-8 weeks. Competitive keywords may take 3-6 months of consistent optimisation.",
      },
    ],
    relatedSlugs: ["seo-mpumalanga", "seo-limpopo", "google-business-profile-optimisation"],
  },
  {
    slug: "google-business-profile-optimisation",
    title: "Google Business Profile Optimisation",
    h1: "Google Business Profile Optimisation for Service Businesses",
    metaTitle: "Google Business Profile Optimisation | Jakkallas Digital",
    metaDescription:
      "Rank higher on Google Maps. Jakkallas Digital optimises Google Business Profiles for service businesses in Mpumalanga and Limpopo.",
    primaryKeyword: "Google Business Profile optimisation South Africa",
    secondaryKeywords: [
      "Google Business Profile optimisation Mpumalanga",
      "Google Business Profile optimisation Limpopo",
    ],
    intro:
      "Your Google Business Profile is often the first thing potential customers see. A poorly optimised profile loses enquiries to competitors. Jakkallas Digital optimises every element — categories, description, services, photos, posts, reviews, and Q&A.",
    cluster: "Google Business Profile Optimisation",
    sections: [
      {
        title: "What We Optimise",
        content: ["Every Google Business Profile element is optimised for maximum visibility:"],
        list: [
          "Primary and secondary category selection",
          "Business description with target keywords",
          "Services and products with detailed descriptions",
          "Photo strategy — team, projects, vehicles, credentials",
          "Weekly Google posts for engagement",
          "Review acquisition and response strategy",
          "Q&A seeding with common customer questions",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you guarantee #1 on Google Maps?",
        answer:
          "No ethical agency can guarantee specific rankings. We implement proven optimisation strategies that significantly improve your visibility and enquiry volume.",
      },
    ],
    relatedSlugs: ["local-seo-for-service-businesses", "lead-generation-for-service-businesses"],
  },
  {
    slug: "seo-mpumalanga",
    title: "SEO Mpumalanga",
    h1: "SEO Services for Service Businesses in Mpumalanga",
    metaTitle: "SEO Mpumalanga | Local SEO for Service Businesses",
    metaDescription:
      "SEO services for Mpumalanga service businesses. Rank on Google in Nelspruit, White River, Middelburg, Witbank, and across the province.",
    primaryKeyword: "local SEO Mpumalanga",
    secondaryKeywords: ["SEO Nelspruit", "SEO Middelburg", "SEO Witbank"],
    intro:
      "Mpumalanga service businesses face unique SEO opportunities — from Lowveld tourism corridors to Highveld industrial centres. Jakkallas Digital builds provincial SEO strategies that capture demand across Nelspruit, Mbombela, White River, Middelburg, Witbank, Secunda, and every town in between.",
    cluster: "Local SEO for Service Businesses",
    sections: [
      {
        title: "Mpumalanga SEO Strategy",
        content: [
          "We build location clusters covering every major Mpumalanga town, industry-specific pages for fire, aircon, electrical, plumbing, and security businesses, and Google Business optimisation for map pack dominance.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which Mpumalanga cities do you target?",
        answer:
          "Nelspruit, Mbombela, White River, Hazyview, Barberton, Malelane, Lydenburg, Middelburg, Witbank, Secunda, Ermelo, and surrounding areas.",
      },
    ],
    relatedSlugs: ["web-design-mpumalanga", "seo-limpopo", "local-seo-for-service-businesses"],
  },
  {
    slug: "seo-limpopo",
    title: "SEO Limpopo",
    h1: "SEO Services for Service Businesses in Limpopo",
    metaTitle: "SEO Limpopo | Local SEO for Service Businesses",
    metaDescription:
      "SEO services for Limpopo service businesses. Rank on Google in Polokwane, Tzaneen, Mokopane, and across the province.",
    primaryKeyword: "local SEO Limpopo",
    secondaryKeywords: ["SEO Polokwane", "SEO Tzaneen", "digital growth agency Limpopo"],
    intro:
      "Limpopo's service economy spans Polokwane's commercial hub, Tzaneen's agricultural belt, Hoedspruit's tourism estates, and mining communities across the province. Jakkallas Digital builds SEO strategies that capture this diverse demand.",
    cluster: "Local SEO for Service Businesses",
    sections: [
      {
        title: "Limpopo SEO Strategy",
        content: [
          "Provincial SEO covering Polokwane, Tzaneen, Hoedspruit, Burgersfort, Mokopane, Phalaborwa, and Louis Trichardt with industry-specific authority pages and Google Business optimisation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which Limpopo cities do you target?",
        answer: "Polokwane, Tzaneen, Hoedspruit, Burgersfort, Mokopane, Phalaborwa, and Louis Trichardt.",
      },
    ],
    relatedSlugs: ["web-design-limpopo", "seo-mpumalanga"],
  },
  {
    slug: "web-design-mpumalanga",
    title: "Web Design Mpumalanga",
    h1: "Web Design and Lead Generation for Service Businesses in Mpumalanga",
    metaTitle: "Web Design Mpumalanga | Lead Generation for Service Businesses",
    metaDescription:
      "High-converting websites for Mpumalanga service businesses. Not just web design — complete digital growth systems that generate leads.",
    primaryKeyword: "website design Mpumalanga",
    secondaryKeywords: ["web design Nelspruit", "digital growth agency Mpumalanga"],
    intro:
      "Jakkallas Digital does not just build websites for Mpumalanga businesses. We build lead-generating digital systems — conversion-optimised websites integrated with SEO, Google Business, automation, and CRM.",
    cluster: "Service Business Growth Systems",
    sections: [
      {
        title: "More Than Web Design",
        content: [
          "Every Mpumalanga website we build includes SEO foundations, mobile-first design, lead capture forms, WhatsApp integration, and analytics. Optional CRM and automation integrations turn your website into a growth engine.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a website cost in Mpumalanga?",
        answer: "Packages start from R4,500. See our pricing page for full details.",
      },
    ],
    relatedSlugs: ["web-design-nelspruit", "seo-mpumalanga", "digital-growth-systems"],
  },
  {
    slug: "web-design-limpopo",
    title: "Web Design Limpopo",
    h1: "Web Design and Lead Generation for Service Businesses in Limpopo",
    metaTitle: "Web Design Limpopo | Lead Generation for Service Businesses",
    metaDescription:
      "High-converting websites for Limpopo service businesses. Digital growth systems that generate leads across Polokwane, Tzaneen, and the province.",
    primaryKeyword: "website design Limpopo",
    secondaryKeywords: ["web design Polokwane", "digital growth agency Limpopo"],
    intro:
      "Limpopo service businesses deserve websites that generate leads — not just look good. Jakkallas Digital builds conversion-focused digital systems for businesses across the province.",
    cluster: "Service Business Growth Systems",
    sections: [
      {
        title: "Limpopo-Focused Web Design",
        content: [
          "From Polokwane to Louis Trichardt, we build websites with local SEO, industry-specific content, and lead capture systems designed for Limpopo's service economy.",
        ],
      },
    ],
    faqs: [],
    relatedSlugs: ["web-design-polokwane", "seo-limpopo"],
  },
  {
    slug: "ai-for-service-businesses",
    title: "AI for Service Businesses",
    h1: "AI Automation for South African Service Businesses",
    metaTitle: "AI for Service Businesses | Chatbots & Automation",
    metaDescription:
      "AI chatbots, automation, and intelligent systems for service businesses in Mpumalanga and Limpopo. Qualify leads 24/7.",
    primaryKeyword: "AI automation service businesses",
    secondaryKeywords: ["AI chatbots service businesses", "business automation South Africa"],
    intro:
      "AI is not hype — it is a practical tool for service businesses. Chatbots qualify leads after hours, automation routes enquiries, and intelligent systems reduce manual admin so your team focuses on booked jobs.",
    cluster: "AI Automation for Service Businesses",
    sections: [
      {
        title: "AI Applications for Service Businesses",
        content: ["Practical AI implementations we deploy:"],
        list: [
          "24/7 AI chatbots that qualify leads and book consultations",
          "Automated quote request routing by service type and location",
          "AI-assisted content for SEO and service pages",
          "Automated review request sequences after job completion",
          "Intelligent follow-up for unconverted quotes",
        ],
      },
    ],
    faqs: [],
    relatedSlugs: ["crm-for-service-businesses", "lead-generation-for-service-businesses"],
  },
  {
    slug: "crm-for-service-businesses",
    title: "CRM for Service Businesses",
    h1: "CRM Integration for South African Service Businesses",
    metaTitle: "CRM for Service Businesses | Integration & Automation",
    metaDescription:
      "Connect your website to your CRM. Jakkallas Digital integrates lead capture with CRM workflows for quotations, job cards, and follow-ups.",
    primaryKeyword: "CRM integration service businesses",
    secondaryKeywords: ["CRM service businesses South Africa"],
    intro:
      "Leads that fall through the cracks cost money. CRM integration ensures every website enquiry, WhatsApp message, and form submission is captured, assigned, and followed up — with full visibility on your pipeline.",
    cluster: "CRM Systems for Service Businesses",
    sections: [
      {
        title: "Why Service Businesses Need CRM Integration",
        content: [
          "Service businesses juggle quotations, job cards, technician scheduling, service contracts, and follow-ups. Without CRM integration, website leads sit in an inbox while competitors respond faster.",
        ],
        list: [
          "Automatic lead creation from website forms",
          "Quote pipeline tracking and follow-up reminders",
          "Technician assignment based on location and skill",
          "Service contract renewal automation",
          "Reporting on lead sources and conversion rates",
        ],
      },
    ],
    faqs: [],
    relatedSlugs: ["ai-for-service-businesses", "digital-growth-systems"],
  },
];

export const pillarBySlug = Object.fromEntries(pillars.map((p) => [p.slug, p]));
