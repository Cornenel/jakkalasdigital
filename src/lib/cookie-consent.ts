export type CookieCategory = "necessary" | "analytics" | "marketing" | "functional";

export interface CookieConsent {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  timestamp: string;
  version: string;
}

export const COOKIE_CONSENT_KEY = "jakkallas-digital-cookie-consent";
export const COOKIE_CONSENT_VERSION = "1.0";

export const defaultConsent: CookieConsent = {
  necessary: true,
  analytics: false,
  marketing: false,
  functional: false,
  timestamp: "",
  version: COOKIE_CONSENT_VERSION,
};

export const cookieCategories: {
  id: CookieCategory;
  title: string;
  description: string;
  required: boolean;
}[] = [
  {
    id: "necessary",
    title: "Necessary Cookies",
    description:
      "Essential cookies required for the website to function, including security, consent storage, and basic functionality.",
    required: true,
  },
  {
    id: "analytics",
    title: "Analytics Cookies",
    description:
      "Help us understand how visitors use our website through tools such as Google Analytics 4. Disabled until you consent.",
    required: false,
  },
  {
    id: "marketing",
    title: "Marketing Cookies",
    description:
      "Used to measure advertising effectiveness and deliver relevant content through tools such as Meta Pixel and LinkedIn Insight Tag. Disabled until you consent.",
    required: false,
  },
  {
    id: "functional",
    title: "Functional Cookies",
    description:
      "Enable enhanced functionality such as chat widgets, embedded media, and preference storage.",
    required: false,
  },
];
