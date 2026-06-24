"use client";

import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { legalConfig } from "@/lib/legal-config";
import { cn } from "@/lib/utils";

interface ConsentCheckboxesProps {
  privacyConsent: boolean;
  marketingConsent: boolean;
  onPrivacyChange: (checked: boolean) => void;
  onMarketingChange: (checked: boolean) => void;
  privacyError?: string;
  className?: string;
}

export function ConsentCheckboxes({
  privacyConsent,
  marketingConsent,
  onPrivacyChange,
  onMarketingChange,
  privacyError,
  className,
}: ConsentCheckboxesProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Checkbox
            id="privacyConsent"
            checked={privacyConsent}
            onCheckedChange={(checked) => onPrivacyChange(checked === true)}
            aria-required="true"
            aria-invalid={!!privacyError}
            aria-describedby={privacyError ? "privacy-error" : undefined}
          />
          <Label
            htmlFor="privacyConsent"
            className="text-sm text-muted-foreground leading-relaxed font-normal cursor-pointer"
          >
            {legalConfig.consent.required}{" "}
            <Link
              href="/privacy-policy"
              className="text-nova-blue hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/popia-policy" className="text-nova-blue hover:underline">
              POPIA Policy
            </Link>
            . <span className="text-nova-magenta">*</span>
          </Label>
        </div>
        {privacyError && (
          <p id="privacy-error" className="text-sm text-red-400 ml-8" role="alert">
            {privacyError}
          </p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="marketingConsent"
          checked={marketingConsent}
          onCheckedChange={(checked) => onMarketingChange(checked === true)}
        />
        <Label
          htmlFor="marketingConsent"
          className="text-sm text-muted-foreground leading-relaxed font-normal cursor-pointer"
        >
          {legalConfig.consent.marketing}
        </Label>
      </div>

      <p className="text-xs text-muted-foreground/70 leading-relaxed">
        {legalConfig.consent.notice}
      </p>
    </div>
  );
}
