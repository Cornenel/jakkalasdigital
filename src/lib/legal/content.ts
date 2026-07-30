import type { Metadata } from "next";
import { legalConfig, legalPages } from "@/lib/legal-config";

export interface LegalSection {
  id?: string;
  title: string;
  content: string[];
  list?: string[];
}

export interface LegalDocument {
  slug: string;
  title: string;
  description: string;
  sections: LegalSection[];
}

const entity = legalConfig.entity.fullTradingDescription;

export function getLegalMetadata(doc: LegalDocument): Metadata {
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: `${legalConfig.entity.website}/${doc.slug}`,
    },
    robots: { index: true, follow: true },
  };
}

export const legalDocuments: Record<string, LegalDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description:
      "Privacy Policy for Jakkallas Digital. Learn how Jakkallas Co (Pty) Ltd trading as Jakkallas Digital collects, uses, and protects your personal information under POPIA.",
    sections: [
      {
        title: "1. Introduction",
        content: [
          `This Privacy Policy explains how ${entity} ("we", "us", "our") collects, uses, stores, shares, and protects personal information when you visit www.jakkallasdigital.co.za, contact us, request services, or otherwise interact with Jakkallas Digital.`,
          "We are committed to processing personal information lawfully, fairly, and in a transparent manner in accordance with the Protection of Personal Information Act, 4 of 2013 (POPIA) and other applicable South African laws.",
          legalConfig.disclaimers.compliance,
        ],
      },
      {
        title: "2. Responsible Party",
        content: [
          `The responsible party for purposes of POPIA is ${entity}.`,
          `Registration Number: ${legalConfig.entity.registrationNumber}`,
          `Physical Address: ${legalConfig.entity.physicalAddress}`,
          `Email: ${legalConfig.entity.privacyEmail}`,
          `Information Officer: ${legalConfig.entity.informationOfficer}`,
        ],
      },
      {
        title: "3. Personal Information We Collect",
        content: ["We may collect the following categories of personal information:"],
        list: [
          "Identity and contact details: name, email address, telephone number, business name",
          "Enquiry details: messages, service requirements, project information",
          "Technical data: IP address, browser type, device information, pages visited",
          "Consent records: privacy consent, marketing consent, timestamps",
          "Communication records: emails, form submissions, support requests",
          "Payment-related information where applicable for invoicing and billing",
        ],
      },
      {
        title: "4. How We Collect Information",
        content: ["We collect personal information when you:"],
        list: [
          "Complete a contact or enquiry form on our website",
          "Email, phone, or WhatsApp us",
          "Request a quote, proposal, or consultation",
          "Subscribe to marketing communications with your consent",
          "Use cookies or similar technologies where consent is given",
          "Engage with us as a client, supplier, or partner",
        ],
      },
      {
        title: "5. Purpose of Processing",
        content: ["We process personal information for the following purposes:"],
        list: [
          "Responding to enquiries and providing requested services",
          "Preparing proposals, contracts, and project delivery",
          "Website design, SEO, hosting, automation, and digital marketing services",
          "Client communication, support, and account management",
          "Billing, invoicing, and payment administration",
          "Improving our website, services, and user experience",
          "Analytics and performance measurement where consent is given",
          "Marketing communications where consent is given",
          "Legal compliance, record-keeping, and dispute resolution",
          "Protecting our website, systems, and users from fraud and abuse",
        ],
      },
      {
        title: "6. Legal Basis for Processing",
        content: [
          "Under POPIA, we rely on one or more of the following grounds:",
        ],
        list: [
          "Consent: where you have given clear consent, such as for marketing or non-essential cookies",
          "Contract: where processing is necessary to take steps at your request or perform a contract",
          "Legal obligation: where we must comply with applicable law",
          "Legitimate interest: where processing is reasonably necessary for our business operations, provided your rights are not overridden",
        ],
      },
      {
        title: "7. Marketing Communications",
        content: [
          "We will only send direct marketing communications where permitted by law and, where required, with your consent.",
          "You may withdraw marketing consent at any time by using the unsubscribe link in emails or contacting us at info@jakkallasdigital.co.za.",
          "See our Marketing Consent Policy for further details.",
        ],
      },
      {
        title: "8. Cookies and Analytics",
        content: [
          "We use cookies and similar technologies on our website. Non-essential cookies, including analytics and marketing cookies, are disabled until you provide consent through our cookie banner.",
          "See our Cookie Policy for full details on cookie categories, third-party tools, and how to manage preferences.",
        ],
      },
      {
        title: "9. Third-Party Processors",
        content: [
          "We may share personal information with trusted third-party service providers who assist us in operating our business, including:",
        ],
        list: [
          "Website hosting and infrastructure providers",
          "Email delivery services (e.g. Resend)",
          "CRM and project management tools",
          "Analytics providers (only with consent)",
          "Payment processors where applicable",
          "Professional advisers where legally required",
        ],
      },
      {
        title: "9.1 Processor Safeguards",
        content: [
          "We require processors to implement appropriate security safeguards and process personal information only for specified purposes.",
        ],
      },
      {
        title: "10. Cross-Border Transfers",
        content: [
          "Some of our service providers may process personal information outside South Africa. Where this occurs, we take reasonable steps to ensure appropriate safeguards are in place as required by POPIA.",
        ],
      },
      {
        title: "11. Data Retention",
        content: [
          "We retain personal information only for as long as necessary to fulfil the purposes for which it was collected, including legal, accounting, and reporting requirements.",
          "Enquiry records are generally retained for up to 24 months unless a client relationship is established. Client records are retained in accordance with contractual and legal obligations.",
        ],
      },
      {
        title: "12. Data Security",
        content: [
          "We implement appropriate technical and organisational measures to protect personal information against unauthorised access, loss, misuse, alteration, or disclosure.",
          "See our Security Policy for further information on our security practices.",
        ],
      },
      {
        title: "13. Your Rights Under POPIA",
        content: ["You have the right to:"],
        list: [
          "Request access to personal information we hold about you",
          "Request correction or deletion of personal information where applicable",
          "Object to processing in certain circumstances",
          "Withdraw consent where processing is based on consent",
          "Request restriction of processing in certain circumstances",
          "Lodge a complaint with the Information Regulator (South Africa)",
        ],
      },
      {
        title: "14. How to Exercise Your Rights",
        content: [
          `To submit a privacy request, contact us at ${legalConfig.entity.privacyEmail} with sufficient detail to identify you and describe your request.`,
          "We may need to verify your identity before processing certain requests. We will respond within a reasonable period as required by POPIA.",
        ],
      },
      {
        title: "15. Complaints",
        content: [
          "If you believe your personal information has been processed unlawfully, you may contact us first so we can try to resolve the matter.",
          "You also have the right to lodge a complaint with the Information Regulator (South Africa).",
        ],
      },
      {
        title: "16. Children",
        content: [
          "Our services are directed at businesses. We do not knowingly collect personal information from children under 18 without appropriate consent.",
        ],
      },
      {
        title: "17. Changes to This Policy",
        content: [
          `We may update this Privacy Policy from time to time. The "Last Updated" date at the top of this page will reflect the latest version.`,
        ],
      },
    ],
  },
  "popia-policy": {
    slug: "popia-policy",
    title: "POPIA Policy",
    description:
      "POPIA compliance policy for Jakkallas Digital. Information about how we process personal information in accordance with South African data protection law.",
    sections: [
      {
        title: "1. Purpose",
        content: [
          `This POPIA Policy sets out how ${entity} complies with the Protection of Personal Information Act, 4 of 2013 (POPIA) when processing personal information.`,
          "Jakkallas Digital is POPIA-aware and privacy-focused. This policy supports transparency and accountability in our data processing activities.",
        ],
      },
      {
        title: "2. Scope",
        content: [
          "This policy applies to personal information processed through our website, contact channels, client engagements, marketing activities, hosting services, and related business operations.",
        ],
      },
      {
        title: "3. Responsible Party",
        content: [
          `${entity} is the responsible party for personal information processed in connection with Jakkallas Digital services.`,
          `Information Officer: ${legalConfig.entity.informationOfficer}`,
          `Privacy Contact: ${legalConfig.entity.privacyEmail}`,
        ],
      },
      {
        title: "4. Conditions for Lawful Processing",
        content: ["We process personal information in accordance with POPIA's conditions, including:"],
        list: [
          "Accountability",
          "Processing limitation",
          "Purpose specification",
          "Further processing limitation",
          "Information quality",
          "Openness",
          "Security safeguards",
          "Data subject participation",
        ],
      },
      {
        title: "5. Consent Management",
        content: [
          "Where consent is relied upon, we obtain clear, specific, and informed consent before processing.",
          "Website forms include a mandatory privacy consent checkbox and an optional marketing consent checkbox.",
          "Consent records include the data subject details, consent status, timestamp, source page, and technical metadata where available.",
        ],
      },
      {
        title: "6. Data Subject Rights",
        content: ["Data subjects may request:"],
        list: [
          "Access to their personal information",
          "Correction of inaccurate or incomplete information",
          "Deletion of personal information where legally permissible",
          "Withdrawal of consent for consent-based processing",
          "Objection to direct marketing",
          "Information about third parties who have received their information",
        ],
      },
      {
        title: "7. Request Process",
        content: [
          `Submit POPIA requests to ${legalConfig.entity.privacyEmail}. Include your full name, contact details, and the nature of your request.`,
          "We will acknowledge receipt and respond within the timeframes required by POPIA, subject to verification and legal exceptions.",
        ],
      },
      {
        title: "8. Marketing Opt-Out",
        content: [
          "You may opt out of marketing communications at any time by contacting us or using unsubscribe mechanisms in our communications.",
        ],
      },
      {
        title: "9. Security Safeguards",
        content: [
          "We implement reasonable technical and organisational measures to secure personal information against loss, unauthorised access, and misuse.",
        ],
      },
      {
        title: "10. Operator Agreements",
        content: [
          "Where we use operators (processors) to process personal information on our behalf, we take reasonable steps to ensure they comply with POPIA and contractual safeguards.",
        ],
      },
      {
        title: "11. Data Breach Response",
        content: [
          "We maintain an incident response process for suspected personal information breaches and will take appropriate steps in accordance with POPIA where required.",
        ],
      },
      {
        title: "12. Complaints to the Information Regulator",
        content: [
          "If you are not satisfied with our response, you may lodge a complaint with the Information Regulator (South Africa).",
        ],
      },
    ],
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    description:
      "Cookie Policy for Jakkallas Digital. Learn about the cookies we use, how to manage preferences, and consent-based tracking.",
    sections: [
      {
        title: "1. What Are Cookies?",
        content: [
          "Cookies are small text files placed on your device when you visit a website. They help websites function, remember preferences, and understand how visitors use the site.",
        ],
      },
      {
        title: "2. How We Use Cookies",
        content: [
          `${entity} uses cookies and similar technologies on www.jakkallasdigital.co.za.`,
          "Non-essential cookies are disabled until you provide consent through our cookie banner or preferences centre.",
        ],
      },
      {
        title: "3. Cookie Categories",
        content: ["We use the following cookie categories:"],
        list: [
          "Necessary: Required for core website functionality and consent storage. Always active.",
          "Analytics: Help us understand website usage (e.g. Google Analytics 4). Disabled until consent.",
          "Marketing: Used for advertising measurement (e.g. Meta Pixel, LinkedIn Insight Tag). Disabled until consent.",
          "Functional: Enable enhanced features such as chat widgets or embedded content. Optional.",
        ],
      },
      {
        title: "4. Consent Storage",
        content: [
          "Your cookie preferences are stored locally in your browser so we can remember your choices between visits.",
          "You can change or withdraw consent at any time using the Cookie Settings option in our website footer.",
        ],
      },
      {
        title: "5. Third-Party Cookies",
        content: [
          "Third-party services may set cookies when you consent to analytics or marketing categories. These providers have their own privacy policies.",
        ],
      },
      {
        title: "6. Google Consent Mode",
        content: [
          "Our website is structured to support Google Consent Mode v2. Analytics and advertising tags will not load until you provide the relevant consent.",
        ],
      },
      {
        title: "7. Managing Cookies",
        content: [
          "You can manage cookies through our cookie preferences modal, your browser settings, or by clearing stored site data.",
          "Disabling necessary cookies may affect website functionality.",
        ],
      },
      {
        title: "8. More Information",
        content: [
          "For questions about cookies, contact info@jakkallasdigital.co.za. See also our Privacy Policy and POPIA Policy.",
        ],
      },
    ],
  },
  "terms-of-service": {
    slug: "terms-of-service",
    title: "Terms of Service",
    description: "Terms of Service governing the provision of digital services by Jakkallas Digital to clients in South Africa.",
    sections: [
      { title: "1. Agreement", content: [`These Terms of Service ("Terms") govern the provision of services by ${entity} ("Jakkallas Digital", "we", "us") to clients ("you", "Client") in South Africa.`] },
      { title: "2. Services", content: ["Jakkallas Digital provides digital services including:"], list: ["Website design and development", "SEO and local search optimisation", "Google Business Profile optimisation", "Hosting and maintenance", "Lead generation systems", "AI chatbots and automation", "CRM integration", "Digital marketing support"] },
      { title: "3. Quotes and Proposals", content: ["Services are provided based on approved proposals, statements of work, or written agreements. Pricing, scope, and deliverables will be specified in writing before work commences."] },
      { title: "4. Deposits and Payment", content: ["A deposit may be required before project commencement. Unless otherwise agreed in writing:",], list: ["Deposits are non-refundable once work has commenced", "Invoices are payable within 7 days unless otherwise stated", "Late payments may result in project suspension", "Monthly retainers are billed in advance"] },
      { title: "5. Client Responsibilities", content: ["You agree to:"], list: ["Provide accurate information, content, and feedback in a timely manner", "Ensure you have rights to all content and materials supplied", "Appoint an authorised contact for approvals and communications", "Review deliverables and provide feedback within agreed timeframes"] },
      { title: "6. Project Timelines", content: ["Timelines depend on scope, client responsiveness, and third-party dependencies. Delays caused by late feedback, content, or approvals may extend delivery dates."] },
      { title: "7. Revisions", content: ["Reasonable revisions are included as specified in your proposal. Additional revisions or scope changes may incur extra fees."] },
      { title: "8. Content Responsibility", content: ["You are responsible for the accuracy, legality, and appropriateness of content you provide or approve for publication. Jakkallas Digital may assist with drafting but does not guarantee factual accuracy of client-supplied content."] },
      { title: "9. Third-Party Tools", content: ["Services may involve third-party platforms (hosting, analytics, CRM, payment gateways, AI tools). Their terms and availability apply. We are not responsible for third-party outages or policy changes."] },
      { title: "10. Domain Registration", content: ["Domains may be registered in the Client's name where agreed. You are responsible for renewal fees unless covered by a maintenance plan."] },
      { title: "11. Hosting Limitations", content: ["Hosting is provided on a shared or managed basis subject to fair use policies. Excessive resource usage may require plan upgrades."] },
      { title: "12. AI Chatbot Services", content: ["AI chatbots are configured based on approved content and workflows. You are responsible for reviewing chatbot responses and ensuring compliance with applicable laws. See our AI Usage Disclosure."] },
      { title: "13. Intellectual Property", content: ["Upon full payment, you receive rights to custom deliverables as specified in your agreement. Jakkallas Digital retains rights to pre-existing tools, frameworks, and methodologies. We may showcase completed work in our portfolio unless otherwise agreed in writing."] },
      { title: "14. Cancellations and Refunds", content: ["Cancellations must be submitted in writing. Work completed to date and non-recoverable costs are payable. Refunds are at our discretion except where required by law or expressly agreed."] },
      { title: "15. Limitation of Liability", content: ["To the fullest extent permitted by South African law, Jakkallas Digital is not liable for indirect, consequential, or special damages. Our total liability is limited to fees paid for the specific service giving rise to the claim, except where liability cannot be limited by law."] },
      { title: "16. Service Availability", content: ["We aim for high availability but do not guarantee uninterrupted website or service availability. Maintenance windows and third-party outages may occur."] },
      { title: "17. Support Boundaries", content: ["Support is provided as defined in your package or care plan. Support does not include unlimited custom development unless expressly included."] },
      { title: "18. Governing Law", content: ["These Terms are governed by the laws of the Republic of South Africa. Disputes shall be subject to the jurisdiction of South African courts."] },
    ],
  },
  "website-terms": {
    slug: "website-terms",
    title: "Website Terms of Use",
    description: "Terms governing use of the Jakkallas Digital website under South African law including ECTA.",
    sections: [
      { title: "1. Acceptance", content: [`By accessing www.jakkallasdigital.co.za, you agree to these Website Terms of Use and our related policies. The website is operated by ${entity}.`] },
      { title: "2. Electronic Communications (ECTA)", content: ["In accordance with the Electronic Communications and Transactions Act, 25 of 2002 (ECTA), you consent to receive communications from us electronically when you submit forms or contact us through the website."] },
      { title: "3. Permitted Use", content: ["You may use this website for lawful purposes related to learning about and engaging with Jakkallas Digital services."] },
      { title: "4. Prohibited Use", content: ["You may not:"], list: ["Use the website for unlawful purposes", "Attempt unauthorised access to systems or data", "Introduce malware or harmful code", "Scrape or harvest data without permission", "Impersonate Jakkallas Digital or any person", "Interfere with website security or performance"] },
      { title: "5. Intellectual Property", content: ["All website content, branding, design, and materials are owned by or licensed to Jakkallas Digital and protected by applicable intellectual property laws."] },
      { title: "6. Third-Party Links", content: ["The website may contain links to third-party websites. We are not responsible for their content, privacy practices, or availability."] },
      { title: "7. Disclaimer", content: ["Website content is provided for general information. See our Disclaimer for important limitations."] },
      { title: "8. Privacy", content: ["Your use of the website is also governed by our Privacy Policy, POPIA Policy, and Cookie Policy."] },
      { title: "9. Changes", content: ["We may update these Website Terms at any time. Continued use after changes constitutes acceptance of the updated terms."] },
      { title: "10. Governing Law", content: ["These Website Terms are governed by the laws of the Republic of South Africa."] },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Disclaimer",
    description: "Disclaimer for Jakkallas Digital website content, services, SEO, and lead generation outcomes.",
    sections: [
      { title: "1. General Information", content: ["Content on this website is provided for general information purposes only and does not constitute legal, financial, technical, or professional advice unless expressly agreed in a signed contract."] },
      { title: "2. No Guaranteed Results", content: ["While Jakkallas Digital aims to deliver high-quality digital services, we do not guarantee specific marketing results, rankings, traffic levels, lead volumes, or revenue outcomes."] },
      { title: "3. SEO Disclaimer", content: ["Search engine rankings depend on numerous factors outside our control, including algorithm changes and competitor activity. SEO improvements may take time and cannot be guaranteed."] },
      { title: "4. Lead Generation", content: ["Lead generation performance depends on market conditions, pricing, competition, offer quality, sales follow-up, and other business factors."] },
      { title: "5. Third-Party Tools", content: ["We use and recommend third-party tools that may change features, pricing, or availability without notice."] },
      { title: "6. Website Availability", content: ["We do not guarantee uninterrupted access to this website or client websites. Downtime may occur due to maintenance, hosting issues, or force majeure events."] },
      { title: "7. AI-Generated Content", content: ["Where AI tools assist with content or automation, outputs should be reviewed for accuracy. See our AI Usage Disclosure."] },
      { title: "8. Professional Advice", content: ["For legal, tax, or compliance advice specific to your business, consult qualified South African professionals."] },
    ],
  },
  "data-processing-notice": {
    slug: "data-processing-notice",
    title: "Data Processing Notice",
    description: "Notice regarding the processing of personal information by Jakkallas Digital in accordance with POPIA.",
    sections: [
      { title: "1. Purpose of This Notice", content: [`This Data Processing Notice informs you how ${entity} processes personal information when you interact with Jakkallas Digital.`] },
      { title: "2. Categories of Data Subjects", content: ["We process personal information relating to:"], list: ["Website visitors", "Prospective clients", "Existing clients", "Suppliers and partners", "Communication contacts"] },
      { title: "3. Categories of Personal Information", content: ["Depending on your interaction, we may process:"], list: ["Contact details", "Business information", "Communication content", "Technical and usage data", "Consent and preference records", "Billing information where applicable"] },
      { title: "4. Purposes of Processing", content: ["See our Privacy Policy for detailed purposes including enquiry handling, service delivery, marketing (with consent), analytics (with consent), and security."] },
      { title: "5. Recipients", content: ["Personal information may be shared with authorised staff and trusted processors such as hosting providers, email services, and CRM tools under appropriate safeguards."] },
      { title: "6. Retention", content: ["Personal information is retained only as long as necessary for the purposes collected, subject to legal and contractual requirements."] },
      { title: "7. Your Rights", content: ["You have rights under POPIA including access, correction, deletion, objection, and withdrawal of consent. Contact info@jakkallasdigital.co.za to exercise your rights."] },
      { title: "8. Security", content: ["We implement reasonable safeguards to protect personal information. See our Security Policy."] },
    ],
  },
  "accessibility-statement": {
    slug: "accessibility-statement",
    title: "Accessibility Statement",
    description: "Accessibility commitment and WCAG 2.2 AA-focused improvements for the Jakkallas Digital website.",
    sections: [
      { title: "1. Our Commitment", content: [`${entity} is committed to making www.jakkallasdigital.co.za accessible to the widest possible audience, including people with disabilities.`] },
      { title: "2. Standards", content: ["We aim to conform to Web Content Accessibility Guidelines (WCAG) 2.2 Level AA where reasonably practicable."] },
      { title: "3. Measures Implemented", content: ["Our website includes:"], list: ["Semantic HTML structure", "Keyboard navigable menus and forms", "Visible focus indicators", "Skip-to-content link", "ARIA labels on interactive elements", "Form labels and error messaging", "Sufficient colour contrast in the design system", "Reduced motion support via prefers-reduced-motion", "Responsive layout for multiple devices", "Alt text on meaningful images"] },
      { title: "4. Known Limitations", content: ["Some third-party embedded content may not fully meet accessibility standards. We review integrations and aim to select accessible tools where possible."] },
      { title: "5. Feedback", content: ["If you experience accessibility barriers, contact us at info@jakkallasdigital.co.za with the page URL and description of the issue. We will endeavour to respond promptly."] },
      { title: "6. Continuous Improvement", content: ["Accessibility is an ongoing effort. We regularly review our website and implement improvements as part of our development process."] },
    ],
  },
  "acceptable-use-policy": {
    slug: "acceptable-use-policy",
    title: "Acceptable Use Policy",
    description: "Acceptable use policy for Jakkallas Digital websites, hosting, and digital services.",
    sections: [
      { title: "1. Scope", content: [`This Acceptable Use Policy applies to use of websites, hosting, email, automation, and related services provided by ${entity}.`] },
      { title: "2. Prohibited Activities", content: ["You may not use our services to:"], list: ["Violate any South African or applicable law", "Send spam or unsolicited bulk communications", "Distribute malware, phishing, or harmful content", "Infringe intellectual property rights", "Harass, threaten, or defame others", "Attempt unauthorised system access", "Mine cryptocurrency without written approval", "Host illegal, hateful, or exploitative content"] },
      { title: "3. Resource Usage", content: ["Hosting and automation services must be used fairly. Excessive resource consumption may require plan upgrades or suspension."] },
      { title: "4. Security", content: ["You must maintain secure credentials and promptly report suspected security incidents."] },
      { title: "5. Enforcement", content: ["We may suspend or terminate services for material breaches of this policy, with notice where reasonably practicable."] },
      { title: "6. Reporting", content: ["Report abuse to info@jakkallasdigital.co.za."] },
    ],
  },
  "marketing-consent-policy": {
    slug: "marketing-consent-policy",
    title: "Marketing Consent Policy",
    description: "How Jakkallas Digital obtains, records, and manages marketing consent under POPIA.",
    sections: [
      { title: "1. Purpose", content: ["This policy explains how Jakkallas Digital manages consent for direct marketing communications in accordance with POPIA."] },
      { title: "2. What Constitutes Marketing", content: ["Marketing communications include promotional emails, service updates, newsletters, and offers about Jakkallas Digital services."] },
      { title: "3. Consent", content: ["Where required, we obtain opt-in consent through website forms with a clearly labelled optional marketing checkbox. Consent is not a condition of responding to general enquiries."] },
      { title: "4. Records", content: ["We maintain records of marketing consent including identity details, consent status, timestamp, source page, and technical metadata where available."] },
      { title: "5. Withdrawal", content: ["You may withdraw marketing consent at any time by clicking unsubscribe in emails or contacting info@jakkallasdigital.co.za."] },
      { title: "6. Processing After Withdrawal", content: ["After withdrawal, we will stop sending marketing communications within a reasonable period, subject to processing necessary to record your opt-out preference."] },
    ],
  },
  "ai-usage-disclosure": {
    slug: "ai-usage-disclosure",
    title: "AI Usage Disclosure",
    description: "Disclosure of how Jakkallas Digital uses AI tools in service delivery and website operations.",
    sections: [
      { title: "1. Overview", content: [`${entity} may use artificial intelligence (AI) tools to assist in delivering digital services and operating our business.`] },
      { title: "2. How We May Use AI", content: ["AI tools may assist with:"], list: ["Website development and code assistance", "SEO research and content drafting", "Automation workflow design", "AI chatbot configuration and responses", "Analytics insights and reporting", "Internal productivity and support"] },
      { title: "3. Human Review", content: ["Where appropriate, human review is applied before client-facing deliverables are published or deployed. Clients remain responsible for approving final content."] },
      { title: "4. Accuracy", content: ["AI-generated content may contain errors or outdated information. All AI-assisted outputs should be fact-checked before reliance, especially for regulated industries."] },
      { title: "5. Client Responsibilities", content: ["Clients are responsible for ensuring published content complies with applicable laws, industry regulations, and advertising standards."] },
      { title: "6. Personal Information", content: ["Sensitive personal information should not be submitted into AI tools unless appropriate safeguards, contractual protections, and legal bases are in place."] },
      { title: "7. Third-Party AI Providers", content: ["AI features may rely on third-party providers subject to their own terms and privacy policies."] },
      { title: "8. Questions", content: ["For questions about our use of AI, contact info@jakkallasdigital.co.za."] },
    ],
  },
  "security-policy": {
    slug: "security-policy",
    title: "Security Policy",
    description: "Security practices and commitments for the Jakkallas Digital website and services.",
    sections: [
      { title: "1. Commitment", content: [`${entity} takes reasonable steps to protect website visitors, clients, and systems from security threats.`] },
      { title: "2. Website Security Measures", content: ["Our website implements:"], list: ["HTTPS/TLS encryption", "Security headers (CSP, HSTS, X-Frame-Options, and related controls)", "Form validation and spam protection", "Rate limiting on API endpoints", "Input sanitisation and output encoding", "Honeypot fields on public forms", "Consent-based third-party script loading"] },
      { title: "3. Data Protection", content: ["Personal information is processed with access controls and safeguards appropriate to the nature of the data. We avoid logging sensitive form data unnecessarily."] },
      { title: "4. Hosting", content: ["Client websites are hosted on reputable infrastructure with monitoring and backup practices as defined in service agreements."] },
      { title: "5. Incident Response", content: ["We maintain an incident response process for suspected security or data breaches. See our internal Incident Response Plan documentation."] },
      { title: "6. User Responsibilities", content: ["Users should keep credentials secure, use strong passwords, and report suspected security issues promptly."] },
      { title: "7. Reporting Security Issues", content: ["Report security concerns to info@jakkallasdigital.co.za with sufficient detail for investigation."] },
      { title: "8. Limitations", content: ["No system is completely secure. This policy describes our approach but does not guarantee absolute security."] },
    ],
  },
};

export function getRelatedLegalPages(currentSlug: string) {
  return legalPages.filter((p) => p.href !== `/${currentSlug}`).slice(0, 6);
}
