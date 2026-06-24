"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  type CookieConsent,
  COOKIE_CONSENT_KEY,
  COOKIE_CONSENT_VERSION,
  defaultConsent,
} from "@/lib/cookie-consent";

interface CookieContextValue {
  consent: CookieConsent | null;
  hasResponded: boolean;
  showBanner: boolean;
  showPreferences: boolean;
  setShowPreferences: (show: boolean) => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: Omit<CookieConsent, "necessary" | "timestamp" | "version">) => void;
  openPreferences: () => void;
}

const CookieContext = createContext<CookieContextValue | null>(null);

function loadConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as CookieConsent;
    if (parsed.version !== COOKIE_CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveConsent(consent: CookieConsent) {
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
  window.dispatchEvent(new CustomEvent("cookie-consent-updated", { detail: consent }));
}

export function CookieProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<CookieConsent | null>(null);
  const [hasResponded, setHasResponded] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = loadConsent();
    if (stored) {
      setConsent(stored);
      setHasResponded(true);
      setShowBanner(false);
    } else {
      setShowBanner(true);
    }
    setMounted(true);
  }, []);

  const applyConsent = useCallback((partial: Partial<CookieConsent>) => {
    const newConsent: CookieConsent = {
      necessary: true,
      analytics: partial.analytics ?? false,
      marketing: partial.marketing ?? false,
      functional: partial.functional ?? false,
      timestamp: new Date().toISOString(),
      version: COOKIE_CONSENT_VERSION,
    };
    saveConsent(newConsent);
    setConsent(newConsent);
    setHasResponded(true);
    setShowBanner(false);
    setShowPreferences(false);
  }, []);

  const acceptAll = useCallback(() => {
    applyConsent({ analytics: true, marketing: true, functional: true });
  }, [applyConsent]);

  const rejectNonEssential = useCallback(() => {
    applyConsent({ analytics: false, marketing: false, functional: false });
  }, [applyConsent]);

  const savePreferences = useCallback(
    (prefs: Omit<CookieConsent, "necessary" | "timestamp" | "version">) => {
      applyConsent(prefs);
    },
    [applyConsent]
  );

  const openPreferences = useCallback(() => {
    setShowPreferences(true);
    setShowBanner(false);
  }, []);

  if (!mounted) {
    return (
      <CookieContext.Provider
        value={{
          consent: null,
          hasResponded: false,
          showBanner: false,
          showPreferences: false,
          setShowPreferences: () => {},
          acceptAll: () => {},
          rejectNonEssential: () => {},
          savePreferences: () => {},
          openPreferences: () => {},
        }}
      >
        {children}
      </CookieContext.Provider>
    );
  }

  return (
    <CookieContext.Provider
      value={{
        consent,
        hasResponded,
        showBanner,
        showPreferences,
        setShowPreferences,
        acceptAll,
        rejectNonEssential,
        savePreferences,
        openPreferences,
      }}
    >
      {children}
    </CookieContext.Provider>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieContext);
  if (!context) {
    throw new Error("useCookieConsent must be used within CookieProvider");
  }
  return context;
}

export { defaultConsent };
