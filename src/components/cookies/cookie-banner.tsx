"use client";

import Link from "next/link";
import { useState } from "react";
import { Settings, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cookieCategories } from "@/lib/cookie-consent";
import { useCookieConsent } from "./cookie-provider";

export function CookieBanner() {
  const { showBanner, acceptAll, rejectNonEssential, openPreferences } =
    useCookieConsent();

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-modal="true"
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6"
    >
      <div className="container-narrow mx-auto max-w-4xl glass rounded-xl p-6 shadow-glow-lg border border-white/10">
        <h2 className="text-lg font-semibold text-white mb-2">
          Cookie Preferences
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          We use cookies to operate our website and, with your consent, for
          analytics and marketing. Necessary cookies are always active. You can
          change your preferences at any time. See our{" "}
          <Link href="/cookie-policy" className="text-nova-blue hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={acceptAll} size="sm">
            Accept All
          </Button>
          <Button onClick={rejectNonEssential} variant="outline" size="sm">
            Reject Non-Essential
          </Button>
          <Button onClick={openPreferences} variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
            Manage Preferences
          </Button>
        </div>
      </div>
    </div>
  );
}

export function CookiePreferencesModal() {
  const {
    showPreferences,
    setShowPreferences,
    consent,
    savePreferences,
    rejectNonEssential,
    acceptAll,
  } = useCookieConsent();

  const [analytics, setAnalytics] = useState(consent?.analytics ?? false);
  const [marketing, setMarketing] = useState(consent?.marketing ?? false);
  const [functional, setFunctional] = useState(consent?.functional ?? false);

  if (!showPreferences) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences settings"
      aria-modal="true"
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-nova-black/80 backdrop-blur-sm"
    >
      <div className="glass rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Cookie Settings</h2>
          <button
            onClick={() => setShowPreferences(false)}
            className="p-2 text-muted-foreground hover:text-white transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-blue"
            aria-label="Close cookie settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6">
          {cookieCategories.map((category) => {
            const isRequired = category.required;
            const checked =
              category.id === "necessary"
                ? true
                : category.id === "analytics"
                  ? analytics
                  : category.id === "marketing"
                    ? marketing
                    : functional;

            const onChange = (value: boolean) => {
              if (category.id === "analytics") setAnalytics(value);
              if (category.id === "marketing") setMarketing(value);
              if (category.id === "functional") setFunctional(value);
            };

            return (
              <div key={category.id} className="space-y-2">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={`cookie-${category.id}`}
                    checked={checked}
                    disabled={isRequired}
                    onCheckedChange={(v) => onChange(v === true)}
                  />
                  <div>
                    <Label
                      htmlFor={`cookie-${category.id}`}
                      className="text-white font-medium cursor-pointer"
                    >
                      {category.title}
                      {isRequired && (
                        <span className="text-xs text-muted-foreground ml-2">
                          (Always active)
                        </span>
                      )}
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Button
            onClick={() =>
              savePreferences({ analytics, marketing, functional })
            }
            className="flex-1"
          >
            Save Preferences
          </Button>
          <Button onClick={acceptAll} variant="outline" className="flex-1">
            Accept All
          </Button>
          <Button
            onClick={rejectNonEssential}
            variant="ghost"
            className="flex-1"
          >
            Reject Non-Essential
          </Button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton() {
  const { openPreferences } = useCookieConsent();

  return (
    <button
      onClick={openPreferences}
      className="text-sm text-muted-foreground hover:text-nova-blue transition-colors text-left"
    >
      Cookie Settings
    </button>
  );
}
