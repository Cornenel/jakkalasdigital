import type { LocationData } from "./locations";
import type { IndustryData } from "./industries";

export function generateLocationFaqs(location: LocationData) {
  return [
    {
      question: `How can service businesses in ${location.displayName} get more leads online?`,
      answer: `Service businesses in ${location.displayName} can generate more leads by combining a conversion-optimised website, local SEO, Google Business Profile optimisation, and lead capture systems. Jakkallas Digital builds integrated digital growth systems — not just websites — for ${location.province} service companies.`,
    },
    {
      question: `How much does web design cost in ${location.displayName}?`,
      answer: `Jakkallas Digital website packages start from R4,500 for starter websites and R8,500 for business websites with SEO foundations. Growth packages with comprehensive SEO start from R14,500. Contact us for a quote tailored to your ${location.displayName} business.`,
    },
    {
      question: `Do you offer SEO services in ${location.displayName}?`,
      answer: `Yes. We provide local SEO, Google Business Profile optimisation, and content strategies specifically for service businesses in ${location.displayName} and across ${location.province}.`,
    },
    {
      question: `Which industries do you serve in ${location.displayName}?`,
      answer: `We specialise in fire protection, air conditioning, electrical, plumbing, security, solar, pest control, and general field service businesses in ${location.displayName}.`,
    },
    {
      question: `How long before I see SEO results in ${location.displayName}?`,
      answer: `Website conversion improvements can be immediate. Local SEO and Google Maps rankings typically improve over 3-6 months with consistent optimisation.`,
    },
    {
      question: `Can you help with Google Business Profile optimisation in ${location.displayName}?`,
      answer: `Absolutely. Google Business Profile optimisation is a core part of our local SEO strategy for ${location.displayName} businesses.`,
    },
    {
      question: `Do you understand how service businesses operate?`,
      answer: `Yes. Jakkallas Digital's founder has real-world experience with fire protection, air conditioning, security, electrical, and compliance-based businesses — including job cards, quotations, CRM workflows, and service contracts.`,
    },
    {
      question: `What areas near ${location.displayName} do you cover?`,
      answer: `We serve ${location.displayName} and surrounding areas including ${location.nearby.slice(0, 4).join(", ")}. Our digital strategies target your full service catchment area.`,
    },
  ];
}

export function generateLocationSections(location: LocationData) {
  return [
    {
      title: `Why ${location.displayName} Service Businesses Need Digital Growth Systems`,
      content: [
        `${location.economy}`,
        `${location.businessLandscape}`,
        `Jakkallas Digital helps ${location.displayName} service businesses move beyond outdated websites and weak Google presence. We build digital systems that generate enquiries, track leads, and convert visitors into booked jobs.`,
        siteCoreMessage,
      ],
    },
    {
      title: `Digital Challenges Facing ${location.displayName} Businesses`,
      content: [
        `Service businesses in ${location.displayName} face specific digital challenges that cost them customers every day:`,
      ],
      list: location.digitalChallenges,
    },
    {
      title: `Growth Opportunities in ${location.displayName}`,
      content: [
        `With the right digital strategy, ${location.displayName} service businesses can capture significant market share:`,
      ],
      list: location.opportunities,
    },
    {
      title: `Industries We Serve in ${location.displayName}`,
      content: [
        `Jakkallas Digital has deep experience helping these service industries in ${location.displayName} and ${location.province}:`,
      ],
      list: location.localExamples,
    },
    {
      title: `Our Services for ${location.displayName} Businesses`,
      content: [
        `Every service we offer is designed to generate leads and grow your ${location.displayName} business:`,
      ],
      list: [
        "Website Design — Conversion-optimised, mobile-first websites that turn visitors into enquiries",
        "Local SEO — Rank on Google for high-intent searches in your service area",
        "Google Business Profile Optimisation — Dominate the Google Maps pack",
        "Lead Generation Systems — Forms, WhatsApp, click-to-call, and lead magnets",
        "Hosting & Maintenance — Fast, secure, always-online websites",
        "AI Chatbots — 24/7 lead qualification and appointment booking",
        "CRM Integration — Connect your website to your quotation and job card workflows",
        "Business Automation — Follow-ups, reminders, and review requests on autopilot",
      ],
    },
    {
      title: `Why Choose Jakkallas Digital in ${location.displayName}?`,
      content: [
        `Most agencies understand marketing. Jakkallas Digital understands how service businesses actually operate — job cards, quotations, technician management, service contracts, and compliance workflows.`,
        `We are not a generic web design agency. We are the digital growth partner for ${location.province} service businesses that want more customers, not just a prettier website.`,
        `Our founder has hands-on experience with fire protection, air conditioning, security, electrical, and compliance-based businesses. This operational understanding sets us apart from agencies that only know design and code.`,
      ],
    },
    {
      title: `${location.displayName} Local SEO Strategy`,
      content: [
        `Ranking in ${location.displayName} requires more than a contact page with your address. Our local SEO strategy includes:`,
      ],
      list: [
        `Google Business Profile optimisation for ${location.displayName} searches`,
        `Location landing pages targeting ${location.displayName} and ${location.nearby.join(", ")}`,
        "Industry-specific pages for fire, aircon, electrical, plumbing, and security",
        "Citation building across South African business directories",
        "Review acquisition strategy to build trust on Google Maps",
        "Content targeting 'near me' and city-specific service searches",
        "Technical SEO and site speed optimisation for mobile users",
      ],
    },
    {
      title: `Lead Generation for ${location.displayName} Service Businesses`,
      content: [
        `A website without lead generation is a brochure. We implement conversion systems that capture every opportunity:`,
      ],
      list: [
        "WhatsApp CTA buttons for instant mobile enquiries",
        "Quote request forms with service type selection",
        "Emergency click-to-call for urgent trade services",
        "Lead magnets — free audits, checklists, and guides",
        "CRM integration so no enquiry falls through the cracks",
        "Automated follow-up for quotes that have not been accepted",
        "Analytics tracking which pages and channels produce booked jobs",
      ],
    },
  ];
}

const siteCoreMessage =
  "We don't just build websites. We build digital systems that generate leads and grow businesses.";

export function generateIndustrySections(industry: IndustryData) {
  return [
    {
      title: `Why ${industry.pluralName} Struggle Online`,
      content: [
        `${industry.pluralName} face unique digital challenges that generic agencies do not understand. Without industry-specific strategy, you lose enquiries to competitors with better Google visibility and faster response systems.`,
      ],
      list: industry.painPoints,
    },
    {
      title: `What ${industry.name} Customers Search For`,
      content: [
        `Understanding customer search behaviour is the foundation of effective SEO. Here are real searches your potential customers use:`,
      ],
      list: industry.customerSearches,
    },
    {
      title: `Website Strategy for ${industry.pluralName}`,
      content: [
        `A generic website will not convert ${industry.name.toLowerCase()} enquiries. Your website needs:`,
      ],
      list: industry.websiteNeeds,
    },
    {
      title: `Local SEO Strategy for ${industry.pluralName}`,
      content: [
        `Local SEO puts your ${industry.name.toLowerCase()} business in front of customers searching in Mpumalanga and Limpopo:`,
      ],
      list: industry.localSeoStrategy,
    },
    {
      title: `Google Business Profile Strategy`,
      content: [
        `Your Google Business Profile is critical for ${industry.name.toLowerCase()} enquiries. Our optimisation includes:`,
      ],
      list: industry.gbpStrategy,
    },
    {
      title: `Lead Capture Strategy`,
      content: [
        `Every ${industry.name.toLowerCase()} website we build includes conversion-focused lead capture:`,
      ],
      list: industry.leadCapture,
    },
    {
      title: `Automation & CRM Opportunities`,
      content: [
        `Stop losing leads to slow follow-up. Automation opportunities for ${industry.pluralName}:`,
      ],
      list: industry.automationOpportunities,
    },
    {
      title: `Why Jakkallas Digital Understands Your Industry`,
      content: [industry.founderExpertise],
    },
    {
      title: `Regional Focus: Mpumalanga & Limpopo`,
      content: [
        `We build ${industry.name.toLowerCase()} marketing systems for businesses across Mpumalanga and Limpopo — from Nelspruit and White River to Polokwane and Tzaneen. Our location pages and industry expertise combine to create powerful local search dominance.`,
      ],
    },
  ];
}

export function generateIndustryFaqs(industry: IndustryData) {
  return [
    {
      question: `How can ${industry.pluralName.toLowerCase()} get more leads online?`,
      answer: `By combining a conversion-optimised website, local SEO, Google Business Profile optimisation, and lead capture systems. Jakkallas Digital builds integrated digital growth systems specifically for ${industry.pluralName.toLowerCase()}.`,
    },
    {
      question: `What should a ${industry.name.toLowerCase()} website include?`,
      answer: industry.websiteNeeds.slice(0, 3).join(". ") + ".",
    },
    {
      question: `How much does a website cost for ${industry.pluralName.toLowerCase()}?`,
      answer: "Packages start from R4,500. Business websites with SEO foundations from R8,500. Contact us for a tailored quote.",
    },
    {
      question: `Do you offer SEO for ${industry.pluralName.toLowerCase()}?`,
      answer: `Yes. We specialise in local SEO and Google Business optimisation for ${industry.pluralName.toLowerCase()} in Mpumalanga and Limpopo.`,
    },
    {
      question: `Can you integrate our CRM and quotation system?`,
      answer: "Yes. We integrate websites with CRM systems for quotation workflows, job cards, technician dispatch, and follow-up automation.",
    },
    {
      question: `How is Jakkallas Digital different from other agencies?`,
      answer: industry.founderExpertise,
    },
    {
      question: `Do you serve Mpumalanga and Limpopo?`,
      answer: "Yes. Our primary market is Mpumalanga and Limpopo, with deep location and industry expertise across both provinces.",
    },
    {
      question: `Can I get a free audit of my current website?`,
      answer: "Yes. Book a free website audit and we will identify the biggest opportunities to improve your lead generation.",
    },
  ];
}
