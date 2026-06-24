export type Province = "Mpumalanga" | "Limpopo";

export interface LocationData {
  slug: string;
  name: string;
  displayName: string;
  province: Province;
  alternateNames?: string[];
  nearby: string[];
  economy: string;
  businessLandscape: string;
  digitalChallenges: string[];
  opportunities: string[];
  localExamples: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const mpumalangaLocations: LocationData[] = [
  {
    slug: "web-design-nelspruit",
    name: "Nelspruit",
    displayName: "Nelspruit",
    province: "Mpumalanga",
    alternateNames: ["Mbombela"],
    nearby: ["White River", "Hazyview", "Barberton", "Malelane"],
    economy:
      "Nelspruit (Mbombela) is the commercial hub of Mpumalanga, serving as the gateway to the Kruger Lowveld. The city supports a strong base of contractors, hospitality businesses, logistics operators, and field service companies that depend on local enquiries.",
    businessLandscape:
      "Service businesses in Nelspruit compete for visibility across residential estates, industrial parks, tourism corridors, and agricultural operations. Most customers search on mobile and choose the business that appears first on Google Maps or has the most trustworthy website.",
    digitalChallenges: [
      "Outdated websites that do not convert mobile visitors into calls or WhatsApp enquiries",
      "Weak Google Business Profiles with incomplete services, photos, and review strategies",
      "No lead tracking — owners cannot tell which marketing channels produce booked jobs",
      "Slow response systems that lose emergency and quote requests to faster competitors",
      "No CRM or automation — follow-ups depend on memory and spreadsheets",
    ],
    opportunities: [
      "Dominate 'near me' searches for electricians, plumbers, aircon, and security in Nelspruit",
      "Build location-specific landing pages for suburbs and industrial areas",
      "Use WhatsApp and quote forms to capture after-hours enquiries",
      "Integrate CRM workflows for quotations, job cards, and service contracts",
    ],
    localExamples: [
      "Fire protection companies servicing Nelspruit industrial and commercial properties",
      "Air conditioning installers handling Lowveld heat and hospitality cooling contracts",
      "Security companies protecting residential estates and retail parks",
      "Electricians and plumbers responding to emergency call-outs across Mbombela",
    ],
    primaryKeyword: "web design Nelspruit",
    secondaryKeywords: [
      "SEO Nelspruit",
      "lead generation Nelspruit",
      "digital marketing Nelspruit",
      "Google Business Profile Nelspruit",
    ],
  },
  {
    slug: "web-design-mbombela",
    name: "Mbombela",
    displayName: "Mbombela",
    province: "Mpumalanga",
    alternateNames: ["Nelspruit"],
    nearby: ["White River", "Hazyview", "Barberton"],
    economy:
      "Mbombela is the official name for the Nelspruit metropolitan area and anchors much of Mpumalanga's service economy. Contractors, compliance businesses, and trade services rely heavily on local search and referrals.",
    businessLandscape:
      "Mbombela service businesses often serve both urban households and surrounding towns. Winning online means appearing for city and regional searches while converting visitors into qualified leads fast.",
    digitalChallenges: [
      "Competing against national brands with bigger marketing budgets",
      "Websites that look generic and do not speak to Mbombela customers",
      "Poor local SEO structure — no city pages, weak internal linking",
      "Manual quotation processes that slow down sales cycles",
      "Limited review generation on Google Business Profile",
    ],
    opportunities: [
      "Rank for Mbombela and Nelspruit service searches simultaneously",
      "Build authority content for Lowveld service industries",
      "Automate quote requests and route leads to the right technician",
      "Use case studies from local clients to build trust",
    ],
    localExamples: [
      "Pest control operators serving Mbombela suburbs and complexes",
      "Solar installers targeting estates and commercial rooftops",
      "Fire compliance contractors managing inspections and certifications",
    ],
    primaryKeyword: "web design Mbombela",
    secondaryKeywords: [
      "SEO Mbombela",
      "lead generation Mbombela",
      "digital growth agency Mbombela",
    ],
  },
  {
    slug: "web-design-white-river",
    name: "White River",
    displayName: "White River",
    province: "Mpumalanga",
    nearby: ["Nelspruit", "Hazyview", "Sabie"],
    economy:
      "White River is a growing residential and lifestyle town with strong demand for home services, security, HVAC, and property maintenance. Many homeowners and small businesses search locally before hiring.",
    businessLandscape:
      "White River businesses often compete with Nelspruit providers but can win by targeting hyper-local SEO, estate-specific content, and fast response systems.",
    digitalChallenges: [
      "Being outranked by Nelspruit agencies and contractors online",
      "Websites that do not mention White River or local service areas",
      "Low review counts compared to larger-city competitors",
      "No dedicated landing pages for estate and suburb searches",
    ],
    opportunities: [
      "Own 'White River + service' keyword combinations",
      "Target estate managers and sectional title complexes",
      "Build trust with local testimonials and Google reviews",
      "Offer online booking and WhatsApp quote flows",
    ],
    localExamples: [
      "Electricians serving White River estates and smallholdings",
      "Aircon companies maintaining holiday homes and lodges",
      "Security installers for residential complexes",
    ],
    primaryKeyword: "web design White River",
    secondaryKeywords: ["SEO White River", "lead generation White River"],
  },
  {
    slug: "web-design-hazyview",
    name: "Hazyview",
    displayName: "Hazyview",
    province: "Mpumalanga",
    nearby: ["Nelspruit", "White River", "Sabie", "Kruger area"],
    economy:
      "Hazyview's economy is driven by tourism, hospitality, agriculture, and residential development. Service businesses support lodges, guest houses, farms, and growing suburbs.",
    businessLandscape:
      "Seasonal demand peaks create opportunities for HVAC, pest control, plumbing, and maintenance businesses — but only if they are visible when tourists and property owners search.",
    digitalChallenges: [
      "Seasonal lead fluctuations with no year-round SEO strategy",
      "Websites that do not target hospitality and tourism-related services",
      "Weak Google Maps presence for Hazyview-specific searches",
      "No automation for enquiry follow-up during busy seasons",
    ],
    opportunities: [
      "Rank for hospitality maintenance and emergency services",
      "Create seasonal landing pages for peak demand periods",
      "Build review campaigns with lodge and estate clients",
      "Integrate CRM for recurring service contracts",
    ],
    localExamples: [
      "Pest control for lodges and guest houses",
      "Aircon maintenance for hospitality properties",
      "Electrical contractors for farm and lodge upgrades",
    ],
    primaryKeyword: "web design Hazyview",
    secondaryKeywords: ["SEO Hazyview", "digital marketing Hazyview"],
  },
  {
    slug: "web-design-barberton",
    name: "Barberton",
    displayName: "Barberton",
    province: "Mpumalanga",
    nearby: ["Nelspruit", "Malelane", "Kaapsche Hoop"],
    economy:
      "Barberton has mining heritage, tourism, and agricultural activity. Local service businesses support mines, farms, tourism operators, and residential communities.",
    businessLandscape:
      "Barberton customers often need reliable contractors for compliance, maintenance, and emergency work. Trust and fast response matter more than flashy design alone.",
    digitalChallenges: [
      "Limited online visibility beyond word-of-mouth referrals",
      "Websites that do not communicate reliability and compliance credentials",
      "No local SEO for Barberton and Makhonjwa searches",
      "Missed leads due to no after-hours contact options",
    ],
    opportunities: [
      "Dominate Barberton trade and compliance service searches",
      "Highlight certifications and industry experience online",
      "Use WhatsApp and emergency CTAs for urgent enquiries",
      "Build location pages linking Barberton to nearby towns",
    ],
    localExamples: [
      "Fire protection and compliance contractors",
      "Plumbers and electricians for mining-adjacent industries",
      "Security companies for residential and commercial sites",
    ],
    primaryKeyword: "web design Barberton",
    secondaryKeywords: ["SEO Barberton", "lead generation Barberton"],
  },
  {
    slug: "web-design-malelane",
    name: "Malelane",
    displayName: "Malelane",
    province: "Mpumalanga",
    nearby: ["Nelspruit", "Komatipoort", "Barberton"],
    economy:
      "Malelane sits on major transport routes near the Mozambique border, supporting logistics, agriculture, sugar industry services, and cross-border trade-related businesses.",
    businessLandscape:
      "Service businesses in Malelane serve farms, warehouses, retail, and residential areas. Local SEO and Google Business visibility drive most new customer acquisition.",
    digitalChallenges: [
      "Competing with Nelspruit providers who rank regionally",
      "Websites with no Malelane-specific service area content",
      "Poor mobile experience for drivers and on-site workers searching",
      "No structured lead capture for quote requests",
    ],
    opportunities: [
      "Target Malelane and border-region service keywords",
      "Optimise for mobile and click-to-call conversions",
      "Build citations and local directory presence",
      "Create industry pages for agricultural and industrial services",
    ],
    localExamples: [
      "Solar installers for farms and commercial buildings",
      "Electricians for industrial and agricultural clients",
      "Pest control for storage and agricultural facilities",
    ],
    primaryKeyword: "web design Malelane",
    secondaryKeywords: ["SEO Malelane", "digital marketing Malelane"],
  },
  {
    slug: "web-design-lydenburg",
    name: "Lydenburg",
    displayName: "Lydenburg",
    province: "Mpumalanga",
    nearby: ["Middelburg", "Sabie", "Belfast"],
    economy:
      "Lydenburg (Mashishing) supports farming, mining support services, and regional trade. Service businesses cover a wide rural and town catchment area.",
    businessLandscape:
      "Customers search for trusted local providers across plumbing, electrical, HVAC, and security. Businesses that appear professional online win higher-value contracts.",
    digitalChallenges: [
      "Rural catchment areas not reflected in website service pages",
      "Low Google review volume limiting Maps rankings",
      "No CRM to manage quotes across dispersed job sites",
      "Websites that fail to load quickly on mobile networks",
    ],
    opportunities: [
      "Rank for Lydenburg and surrounding Highveld searches",
      "Build service area pages for farms and regional towns",
      "Use automation for quote follow-ups and job scheduling",
      "Showcase compliance and field service expertise",
    ],
    localExamples: [
      "Fire and compliance services for farms and workshops",
      "Plumbers covering Lydenburg and rural routes",
      "Security patrol and installation companies",
    ],
    primaryKeyword: "web design Lydenburg",
    secondaryKeywords: ["SEO Lydenburg", "lead generation Lydenburg"],
  },
  {
    slug: "web-design-middelburg",
    name: "Middelburg",
    displayName: "Middelburg",
    province: "Mpumalanga",
    nearby: ["Witbank", "Lydenburg", "Belfast", "Hendrina"],
    economy:
      "Middelburg is an industrial and mining centre with strong demand for electrical, mechanical, security, fire, and maintenance services across factories, mines, and residential areas.",
    businessLandscape:
      "B2B and B2C service companies compete intensely. Professional websites, local SEO, and lead systems separate growing businesses from stagnant ones.",
    digitalChallenges: [
      "Industrial clients researching suppliers online before calling",
      "Websites lacking case studies, certifications, and service detail",
      "No dedicated SEO for Middelburg industrial keywords",
      "Leads lost due to slow quotation turnaround",
    ],
    opportunities: [
      "Target industrial and compliance service searches",
      "Build authority content for mining and factory maintenance",
      "Integrate CRM for B2B quote pipelines",
      "Improve Google Business categories for industrial services",
    ],
    localExamples: [
      "Fire protection companies servicing factories and warehouses",
      "Electrical contractors for industrial installations",
      "Aircon companies maintaining commercial HVAC systems",
    ],
    primaryKeyword: "web design Middelburg",
    secondaryKeywords: ["SEO Middelburg", "digital marketing Middelburg"],
  },
  {
    slug: "web-design-witbank",
    name: "Witbank",
    displayName: "Witbank",
    province: "Mpumalanga",
    alternateNames: ["eMalahleni"],
    nearby: ["Middelburg", "Secunda", "Bethal"],
    economy:
      "Witbank (eMalahleni) is a major coal mining and energy hub. Service businesses support mines, power-related industries, logistics, and a large residential population.",
    businessLandscape:
      "High competition among contractors drives the need for strong digital positioning, reviews, and conversion-focused websites.",
    digitalChallenges: [
      "Commodity-cycle uncertainty affecting marketing investment",
      "Websites that do not speak to industrial and mining clients",
      "Weak differentiation from dozens of similar contractors",
      "No analytics on which pages generate qualified leads",
    ],
    opportunities: [
      "Rank for Witbank and eMalahleni service keywords",
      "Create industry-specific landing pages for mining support services",
      "Build review velocity on Google Business Profile",
      "Deploy lead magnets like compliance checklists",
    ],
    localExamples: [
      "Security companies for mines and industrial sites",
      "Fire compliance and extinguisher servicing businesses",
      "Electrical and instrumentation contractors",
    ],
    primaryKeyword: "web design Witbank",
    secondaryKeywords: ["SEO Witbank", "lead generation Witbank", "web design eMalahleni"],
  },
  {
    slug: "web-design-secunda",
    name: "Secunda",
    displayName: "Secunda",
    province: "Mpumalanga",
    nearby: ["Witbank", "Ermelo", "Bethal", "Trichardt"],
    economy:
      "Secunda is dominated by petrochemical and industrial activity. Service businesses support Sasol-related industries, factories, and the surrounding residential community.",
    businessLandscape:
      "Industrial compliance, maintenance, and emergency services are high-value sectors. Online credibility influences procurement and contract decisions.",
    digitalChallenges: [
      "B2B buyers comparing multiple contractors online before RFQs",
      "Websites missing technical credentials and service scope detail",
      "Limited content targeting Secunda industrial searches",
      "Manual lead management across complex job workflows",
    ],
    opportunities: [
      "Own Secunda industrial service search terms",
      "Publish case studies from factory and compliance projects",
      "Automate RFQ intake and CRM routing",
      "Optimise Google Business for industrial categories",
    ],
    localExamples: [
      "Fire protection and safety compliance contractors",
      "Industrial aircon and ventilation specialists",
      "Electrical maintenance contractors",
    ],
    primaryKeyword: "web design Secunda",
    secondaryKeywords: ["SEO Secunda", "digital marketing Secunda"],
  },
  {
    slug: "web-design-ermelo",
    name: "Ermelo",
    displayName: "Ermelo",
    province: "Mpumalanga",
    nearby: ["Secunda", "Bethal", "Carolina", "Wakkerstroom"],
    economy:
      "Ermelo is a regional agricultural and transport centre. Service businesses support farms, transport companies, retail, and residential customers across the Highveld.",
    businessLandscape:
      "Local search drives enquiries for trades, security, pest control, and solar. Businesses with strong Google presence capture rural and town demand.",
    digitalChallenges: [
      "Large service radius not communicated on websites",
      "Seasonal agricultural demand not captured with targeted pages",
      "Low digital marketing maturity among local competitors",
      "Missed opportunities for recurring service contracts online",
    ],
    opportunities: [
      "Rank for Ermelo and Highveld regional searches",
      "Create agricultural and farm service landing pages",
      "Use automation for seasonal campaign follow-ups",
      "Build WhatsApp-first lead capture for field teams",
    ],
    localExamples: [
      "Solar installers for farms and rural properties",
      "Pest control for agricultural and residential clients",
      "Plumbers and electricians across Ermelo routes",
    ],
    primaryKeyword: "web design Ermelo",
    secondaryKeywords: ["SEO Ermelo", "lead generation Ermelo"],
  },
];

export const limpopoLocations: LocationData[] = [
  {
    slug: "web-design-polokwane",
    name: "Polokwane",
    displayName: "Polokwane",
    province: "Limpopo",
    nearby: ["Mokopane", "Tzaneen", "Burgersfort"],
    economy:
      "Polokwane is the capital of Limpopo and the province's largest commercial centre. Service businesses support government, retail, logistics, mining supply chains, and a growing residential market.",
    businessLandscape:
      "Polokwane customers search online for everything from emergency plumbers to fire compliance contractors. The businesses that rank on Google and convert website visitors win market share.",
    digitalChallenges: [
      "High competition among local contractors with similar websites",
      "Google Business Profiles with outdated information and few reviews",
      "No lead tracking between website, phone, and WhatsApp enquiries",
      "Websites that do not reflect Polokwane service areas and industries",
      "Lost contracts due to slow quote response times",
    ],
    opportunities: [
      "Dominate Polokwane 'near me' searches across trade services",
      "Build industry authority pages for Limpopo service sectors",
      "Deploy CRM and automation for quotations and follow-ups",
      "Create multilingual-ready structure for broader reach",
    ],
    localExamples: [
      "Fire protection companies serving Polokwane commercial properties",
      "Aircon installers handling Limpopo heat and retail cooling",
      "Security companies for estates, schools, and businesses",
      "Electricians and plumbers for emergency and planned work",
    ],
    primaryKeyword: "web design Polokwane",
    secondaryKeywords: [
      "SEO Polokwane",
      "digital marketing Polokwane",
      "lead generation Polokwane",
      "digital growth agency Limpopo",
    ],
  },
  {
    slug: "web-design-tzaneen",
    name: "Tzaneen",
    displayName: "Tzaneen",
    province: "Limpopo",
    nearby: ["Polokwane", "Phalaborwa", "Hoedspruit"],
    economy:
      "Tzaneen is an agricultural powerhouse — tea, citrus, avocados, and forestry drive the economy. Service businesses support farms, packhouses, agri-businesses, and tourism.",
    businessLandscape:
      "Agri and tourism-related service demand is strong. Businesses need websites and SEO that capture seasonal peaks and year-round maintenance contracts.",
    digitalChallenges: [
      "Websites that ignore agricultural and farm service keywords",
      "Seasonal cash flow affecting marketing consistency",
      "Weak Google presence for Tzaneen rural searches",
      "No systems to manage recurring farm maintenance contracts",
    ],
    opportunities: [
      "Rank for farm electrical, irrigation, pest, and solar services",
      "Build content around Tzaneen agricultural seasons",
      "Use automation for contract renewals and reminders",
      "Target estate and lodge markets in nearby tourism areas",
    ],
    localExamples: [
      "Solar installers for farms and packhouses",
      "Pest control for agricultural operations",
      "Electrical contractors for farm infrastructure",
    ],
    primaryKeyword: "web design Tzaneen",
    secondaryKeywords: ["SEO Tzaneen", "lead generation Tzaneen"],
  },
  {
    slug: "web-design-hoedspruit",
    name: "Hoedspruit",
    displayName: "Hoedspruit",
    province: "Limpopo",
    nearby: ["Phalaborwa", "Tzaneen", "Burgersfort"],
    economy:
      "Hoedspruit's economy revolves around wildlife tourism, lodges, conservation, and high-end residential estates. Service businesses support hospitality, wildlife estates, and luxury properties.",
    businessLandscape:
      "Premium service positioning matters. Customers expect professionalism, fast response, and strong online credibility.",
    digitalChallenges: [
      "Competing with national brands for estate and lodge contracts",
      "Websites that do not convey premium trust signals",
      "Limited reviews from high-value hospitality clients",
      "No dedicated pages for estate and lodge service offerings",
    ],
    opportunities: [
      "Target Hoedspruit estate maintenance and security searches",
      "Build case studies from lodge and estate projects",
      "Optimise for high-intent emergency and maintenance keywords",
      "Use WhatsApp and concierge-style enquiry flows",
    ],
    localExamples: [
      "Security and access control for estates",
      "Aircon and refrigeration for lodges",
      "Pest control for hospitality properties",
    ],
    primaryKeyword: "web design Hoedspruit",
    secondaryKeywords: ["SEO Hoedspruit", "digital marketing Hoedspruit"],
  },
  {
    slug: "web-design-burgersfort",
    name: "Burgersfort",
    displayName: "Burgersfort",
    province: "Limpopo",
    nearby: ["Polokwane", "Lydenburg", "Steelpoort"],
    economy:
      "Burgersfort is a mining and platinum belt centre. Industrial maintenance, compliance, security, and logistics support services are in constant demand.",
    businessLandscape:
      "Mining supply chain businesses need credible online presence for procurement visibility and local contract wins.",
    digitalChallenges: [
      "Websites lacking industrial credentials and compliance detail",
      "Poor SEO for mining support service keywords",
      "No B2B lead capture for RFQ and tender enquiries",
      "Slow follow-up on quotation requests",
    ],
    opportunities: [
      "Rank for Burgersfort industrial and compliance searches",
      "Publish technical service pages for mining support",
      "Integrate CRM for B2B pipeline management",
      "Build Google reviews from industrial clients",
    ],
    localExamples: [
      "Fire compliance contractors for mining support",
      "Electrical and instrumentation services",
      "Security for industrial sites",
    ],
    primaryKeyword: "web design Burgersfort",
    secondaryKeywords: ["SEO Burgersfort", "lead generation Burgersfort"],
  },
  {
    slug: "web-design-mokopane",
    name: "Mokopane",
    displayName: "Mokopane",
    province: "Limpopo",
    nearby: ["Polokwane", "Mookgophong", "Modimolle"],
    economy:
      "Mokopane supports platinum mining, agriculture, and regional trade. Service businesses cover mining communities, farms, and the town's growing residential areas.",
    businessLandscape:
      "Local contractors compete for household and industrial work. Google visibility and conversion-optimised websites determine who gets the call.",
    digitalChallenges: [
      "Being overshadowed by Polokwane competitors in search results",
      "Websites with no Mokopane-specific content",
      "Low review counts on Google Business Profile",
      "No automation for quote and job card workflows",
    ],
    opportunities: [
      "Own Mokopane trade service keyword combinations",
      "Link internally to Polokwane and regional pages",
      "Target mining community residential services",
      "Deploy field-service CRM integrations",
    ],
    localExamples: [
      "Plumbers and electricians for Mokopane households",
      "Aircon installers for mining community homes",
      "Pest control for residential and agricultural clients",
    ],
    primaryKeyword: "web design Mokopane",
    secondaryKeywords: ["SEO Mokopane", "digital marketing Mokopane"],
  },
  {
    slug: "web-design-phalaborwa",
    name: "Phalaborwa",
    displayName: "Phalaborwa",
    province: "Limpopo",
    nearby: ["Tzaneen", "Hoedspruit", "Kruger area"],
    economy:
      "Phalaborwa is known for mining, tourism gateway access, and agricultural activity. Service businesses support mines, tourism operators, and local communities.",
    businessLandscape:
      "Emergency trades, compliance services, and tourism-related maintenance create steady enquiry demand for businesses visible online.",
    digitalChallenges: [
      "Limited digital marketing among local service providers",
      "Websites that do not target tourism and mining keywords",
      "No after-hours lead capture for emergencies",
      "Weak internal linking from regional SEO pages",
    ],
    opportunities: [
      "Rank for Phalaborwa emergency and compliance searches",
      "Build tourism and lodge service landing pages",
      "Connect to Hoedspruit and Tzaneen regional clusters",
      "Use click-to-call and WhatsApp CTAs prominently",
    ],
    localExamples: [
      "Electrical emergency services",
      "Fire extinguisher servicing and compliance",
      "Aircon maintenance for tourism properties",
    ],
    primaryKeyword: "web design Phalaborwa",
    secondaryKeywords: ["SEO Phalaborwa", "lead generation Phalaborwa"],
  },
  {
    slug: "web-design-louis-trichardt",
    name: "Louis Trichardt",
    displayName: "Louis Trichardt",
    province: "Limpopo",
    alternateNames: ["Makhado"],
    nearby: ["Polokwane", "Tzaneen", "Musina"],
    economy:
      "Louis Trichardt (Makhado) is the commercial centre of the Soutpansberg region, supporting agriculture, retail, logistics, and cross-border trade toward Musina and Zimbabwe.",
    businessLandscape:
      "Service businesses cover a wide northern Limpopo catchment. Strong regional SEO and service area pages help capture dispersed demand.",
    digitalChallenges: [
      "Large geographic service areas poorly represented online",
      "Websites not optimised for northern Limpopo searches",
      "Competition from Polokwane providers ranking regionally",
      "No structured lead management for dispersed teams",
    ],
    opportunities: [
      "Dominate Louis Trichardt and Makhado search terms",
      "Build northern Limpopo service area content",
      "Target agricultural and logistics-related services",
      "Integrate CRM for multi-site field teams",
    ],
    localExamples: [
      "Solar installers for farms and businesses",
      "Security companies for retail and logistics",
      "Plumbers covering Soutpansberg routes",
    ],
    primaryKeyword: "web design Louis Trichardt",
    secondaryKeywords: ["SEO Louis Trichardt", "web design Makhado"],
  },
];

export const allLocations = [...mpumalangaLocations, ...limpopoLocations];

export const locationBySlug = Object.fromEntries(
  allLocations.map((l) => [l.slug, l])
);
