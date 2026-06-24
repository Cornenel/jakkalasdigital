import { siteConfig } from "./site-config";

export const services = [
  {
    id: "website-design",
    title: "Website Design",
    description:
      "High-converting, mobile-first websites engineered to turn visitors into paying customers.",
    icon: "Layout",
    href: "/services#website-design",
  },
  {
    id: "seo",
    title: "SEO Optimisation",
    description:
      "Rank higher on Google and capture organic traffic from customers actively searching for your services.",
    icon: "Search",
    href: "/services#seo",
  },
  {
    id: "google-business",
    title: "Google Business Profile",
    description:
      "Dominate local search results with optimised Google Business profiles that drive calls and enquiries.",
    icon: "MapPin",
    href: "/services#google-business",
  },
  {
    id: "hosting",
    title: "Hosting & Maintenance",
    description:
      "Enterprise-grade hosting with proactive maintenance, security updates, and 99.9% uptime.",
    icon: "Server",
    href: "/services#hosting",
  },
  {
    id: "lead-generation",
    title: "Lead Generation",
    description:
      "Integrated lead capture systems, landing pages, and conversion funnels that fill your pipeline.",
    icon: "Target",
    href: "/services#lead-generation",
  },
  {
    id: "ai-chatbots",
    title: "AI Chatbots",
    description:
      "24/7 intelligent chatbots that qualify leads, answer questions, and book appointments automatically.",
    icon: "Bot",
    href: "/services#ai-chatbots",
  },
  {
    id: "automation",
    title: "Business Automation",
    description:
      "Streamline operations with automated workflows that save time and ensure no lead falls through the cracks.",
    icon: "Workflow",
    href: "/services#automation",
  },
  {
    id: "crm",
    title: "CRM Integration",
    description:
      "Connect your website to your CRM for seamless lead management and follow-up automation.",
    icon: "Database",
    href: "/services#crm",
  },
] as const;

export const industries = [
  {
    title: "Fire Protection",
    description: "Compliance-focused websites that generate inspection and installation enquiries.",
    icon: "Flame",
  },
  {
    title: "Electricians",
    description: "Emergency-ready sites optimised for local search and instant call conversions.",
    icon: "Zap",
  },
  {
    title: "Plumbers",
    description: "24/7 lead capture systems for urgent plumbing service requests.",
    icon: "Droplets",
  },
  {
    title: "Air Conditioning",
    description: "Seasonal campaigns and service booking systems for HVAC businesses.",
    icon: "Wind",
  },
  {
    title: "Security Companies",
    description: "Trust-building websites with quote forms and monitoring service pages.",
    icon: "Shield",
  },
  {
    title: "Solar Installers",
    description: "ROI calculators and lead magnets for residential and commercial solar.",
    icon: "Sun",
  },
  {
    title: "Pest Control",
    description: "Location-based landing pages that capture pest emergency enquiries.",
    icon: "Bug",
  },
  {
    title: "General Services",
    description: "Custom growth systems for any South African service business.",
    icon: "Building2",
  },
] as const;

export const processSteps = [
  {
    step: 1,
    title: "Discovery Call",
    description:
      "We learn about your business, goals, competitors, and ideal customers to build the right strategy.",
  },
  {
    step: 2,
    title: "Growth Strategy",
    description:
      "A tailored digital growth plan covering website structure, SEO, lead capture, and conversion optimisation.",
  },
  {
    step: 3,
    title: "Design & Development",
    description:
      "Premium design and development with mobile-first performance, SEO foundations, and conversion focus.",
  },
  {
    step: 4,
    title: "Launch",
    description:
      "Thorough testing, analytics setup, and a smooth launch with Google indexing and tracking in place.",
  },
  {
    step: 5,
    title: "Optimisation & Growth",
    description:
      "Ongoing SEO, performance monitoring, A/B testing, and continuous improvements to maximise leads.",
  },
] as const;

export const whyNova = [
  {
    title: "Built for Service Businesses",
    description: "Every element is designed around how SA service businesses win customers online.",
    icon: "Wrench",
  },
  {
    title: "South African Market Expertise",
    description: "We understand local search behaviour, pricing sensitivity, and regional competition.",
    icon: "Globe",
  },
  {
    title: "SEO-Ready From Day One",
    description: "Technical SEO, schema markup, and local optimisation built into every project.",
    icon: "TrendingUp",
  },
  {
    title: "Mobile-First Design",
    description: "Over 80% of your customers search on mobile. We design for them first.",
    icon: "Smartphone",
  },
  {
    title: "Fast Performance",
    description: "Sub-2-second load times that improve rankings and reduce bounce rates.",
    icon: "Gauge",
  },
  {
    title: "Lead Generation Focused",
    description: "Every page, form, and CTA is engineered to generate qualified enquiries.",
    icon: "Magnet",
  },
  {
    title: "Ongoing Support",
    description: "Dedicated support and monthly care plans to keep your digital systems performing.",
    icon: "Headphones",
  },
  {
    title: "AI-Powered Solutions",
    description: "Chatbots, automation, and intelligent systems that work while you sleep.",
    icon: "Sparkles",
  },
] as const;

export const pricingPlans = [
  {
    id: "starter",
    name: "Starter Website",
    price: "R4,500",
    priceNote: "From",
    description: "Perfect for new businesses ready to establish a professional online presence.",
    features: [
      "Up to 5 pages",
      "Mobile-responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "Google Analytics",
      "SSL certificate",
      "1 month support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    id: "business",
    name: "Business Website",
    price: "R8,500",
    priceNote: "From",
    description: "The complete package for established businesses serious about growth.",
    features: [
      "Up to 10 pages",
      "Premium custom design",
      "Advanced SEO optimisation",
      "Google Business setup",
      "Lead capture forms",
      "WhatsApp integration",
      "Blog setup",
      "3 months support",
    ],
    cta: "Most Popular",
    highlighted: true,
  },
  {
    id: "growth",
    name: "Growth Website + SEO",
    price: "R14,500",
    priceNote: "From",
    description: "Full growth system with ongoing SEO to dominate your local market.",
    features: [
      "Up to 15 pages",
      "Conversion-optimised design",
      "Comprehensive SEO strategy",
      "Local SEO optimisation",
      "Landing page creation",
      "Monthly SEO reports",
      "CRM integration",
      "6 months support",
    ],
    cta: "Scale Your Business",
    highlighted: false,
  },
  {
    id: "care",
    name: "Monthly Care Plan",
    price: "R750",
    priceNote: "From",
    period: "/month",
    description: "Keep your website secure, fast, and continuously improving.",
    features: [
      "Security updates",
      "Performance monitoring",
      "Content updates",
      "Backup management",
      "Uptime monitoring",
      "Priority support",
      "Monthly reports",
      "SEO health checks",
    ],
    cta: "Protect Your Investment",
    highlighted: false,
  },
] as const;

export const testimonials = [
  {
    quote:
      "Our fire protection business went from 3 enquiries a month to over 20. Jakkallas Digital understood our industry and built a site that actually converts.",
    author: "James Mkhize",
    role: "Director",
    company: "SafeGuard Fire Solutions",
    industry: "Fire Protection",
    rating: 5,
  },
  {
    quote:
      "The SEO work alone paid for itself within 2 months. We're now ranking #1 for 'electrician Pretoria' and the phone hasn't stopped ringing.",
    author: "David van der Merwe",
    role: "Owner",
    company: "Volt Electrical Services",
    industry: "Electrical Contractors",
    rating: 5,
  },
  {
    quote:
      "Professional, fast, and they actually understand technology. Our new website looks like a R100k project but cost a fraction of that.",
    author: "Sarah Naidoo",
    role: "Managing Director",
    company: "CoolAir HVAC",
    industry: "Air Conditioning",
    rating: 5,
  },
  {
    quote:
      "The AI chatbot handles enquiries after hours and we've booked 15 new installations from leads that would have been lost.",
    author: "Michael Botha",
    role: "CEO",
    company: "SecureHome SA",
    industry: "Security",
    rating: 5,
  },
] as const;

export const caseStudies = [
  {
    industry: "Fire Protection",
    client: "SafeGuard Fire Solutions",
    challenge:
      "Outdated website with no mobile optimisation and zero Google visibility in a competitive Johannesburg market.",
    solution:
      "Complete website rebuild with local SEO, Google Business optimisation, and emergency contact CTAs.",
    results: [
      { label: "Monthly Enquiries", before: "3", after: "22" },
      { label: "Google Ranking", before: "Page 4", after: "Top 3" },
      { label: "Mobile Traffic", before: "45%", after: "78%" },
    ],
  },
  {
    industry: "Electrical Contractors",
    client: "Volt Electrical Services",
    challenge:
      "Relied entirely on word-of-mouth with no digital presence and losing jobs to competitors with better websites.",
    solution:
      "SEO-optimised service pages, location landing pages, and Google Ads integration with conversion tracking.",
    results: [
      { label: "Organic Traffic", before: "120/mo", after: "1,400/mo" },
      { label: "Monthly Leads", before: "5", after: "35" },
      { label: "Revenue Growth", before: "—", after: "+180%" },
    ],
  },
  {
    industry: "Air Conditioning",
    client: "CoolAir HVAC",
    challenge:
      "Seasonal business with inconsistent lead flow and no system to capture summer demand peaks.",
    solution:
      "Conversion-focused website with seasonal landing pages, online booking, and automated follow-up sequences.",
    results: [
      { label: "Summer Enquiries", before: "40", after: "156" },
      { label: "Booking Rate", before: "12%", after: "34%" },
      { label: "Avg. Job Value", before: "R3,200", after: "R4,800" },
    ],
  },
] as const;

export const stats = [
  { label: "Businesses Served", value: 150, suffix: "+" },
  { label: "Websites Launched", value: 200, suffix: "+" },
  { label: "Leads Generated", value: 5000, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
] as const;

export const contactServices = [
  "Website Design",
  "SEO Optimisation",
  "Google Business Profile",
  "Hosting & Maintenance",
  "Lead Generation",
  "AI Chatbots",
  "Business Automation",
  "CRM Integration",
  "Not Sure — Need Advice",
] as const;

// Schema functions moved to @/lib/seo.ts
