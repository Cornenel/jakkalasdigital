"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactServices } from "@/lib/data";
import { contactFormSchema } from "@/lib/validation";
import { formTypes, industries, locations } from "@/lib/seo/lead-magnets";
import { ConsentCheckboxes } from "@/components/forms/consent-checkboxes";
import { HoneypotField } from "@/components/forms/honeypot";

type FormStatus = "idle" | "loading" | "success" | "error";

interface ContactFormProps {
  variant?: "contact" | "audit" | "strategy" | "lead-magnet";
  formType?: string;
  leadMagnetTitle?: string;
}

export function ContactForm({
  variant = "contact",
  formType,
  leadMagnetTitle,
}: ContactFormProps) {
  const pathname = usePathname();
  const config = formTypes[variant] ?? formTypes.contact;
  const resolvedFormType = formType ?? variant;

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [privacyError, setPrivacyError] = useState("");
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const showExtendedFields = variant !== "contact";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    setPrivacyError("");
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const honeypot = (formData.get("website") as string) || "";

    const messageBase = (formData.get("message") as string) || "";
    const mainChallenge = (formData.get("mainChallenge") as string) || "";
    const combinedMessage = mainChallenge
      ? `${messageBase}\n\nMain challenge: ${mainChallenge}`
      : messageBase;

    const payload = {
      name: formData.get("name") as string,
      businessName: formData.get("businessName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      service: service || (formData.get("service") as string) || "Not Sure — Need Advice",
      message: combinedMessage || mainChallenge || "Enquiry submitted",
      privacyConsent: privacyConsent as true,
      marketingConsent,
      honeypot,
      sourcePage: pathname,
      formType: resolvedFormType,
      location: location || undefined,
      industry: industry || undefined,
      websiteUrl: (formData.get("websiteUrl") as string) || undefined,
      mainChallenge: mainChallenge || undefined,
    };

    const parsed = contactFormSchema.safeParse(payload);

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const err of parsed.error.issues) {
        const field = err.path[0] as string;
        if (!errors[field]) errors[field] = err.message;
      }
      setFieldErrors(errors);
      if (errors.privacyConsent) setPrivacyError(errors.privacyConsent);
      setStatus("error");
      setErrorMessage("Please correct the errors below.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      setStatus("success");
      setService("");
      setLocation("");
      setIndustry("");
      setPrivacyConsent(false);
      setMarketingConsent(false);
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to send message"
      );
    }
  }

  if (status === "success") {
    return (
      <div className="glass rounded-xl p-8 text-center" role="status">
        <CheckCircle className="h-12 w-12 text-nova-blue mx-auto mb-4" aria-hidden="true" />
        <h3 className="text-xl font-semibold text-white mb-2">
          {variant === "lead-magnet" ? "Guide Request Received" : "Message Sent Successfully"}
        </h3>
        <p className="text-muted-foreground mb-6">
          {variant === "lead-magnet"
            ? `We'll send ${leadMagnetTitle ?? "your guide"} to your email within 24 hours.`
            : "Thank you for reaching out. We'll get back to you within 24 hours."}
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-white mb-6">{config.title}</h2>
      <form onSubmit={handleSubmit} className="space-y-6 relative" noValidate>
        <HoneypotField />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input id="name" name="name" required maxLength={100} placeholder="Your name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="businessName">Business Name *</Label>
            <Input id="businessName" name="businessName" required maxLength={150} placeholder="Your business" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@business.co.za" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input id="phone" name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="+27 XX XXX XXXX" />
          </div>
        </div>

        {showExtendedFields && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Select value={location} onValueChange={setLocation} required>
                  <SelectTrigger id="location">
                    <SelectValue placeholder="Select your area" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((loc) => (
                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry *</Label>
                <Select value={industry} onValueChange={setIndustry} required>
                  <SelectTrigger id="industry">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((ind) => (
                      <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="websiteUrl">Current Website URL</Label>
              <Input id="websiteUrl" name="websiteUrl" type="url" maxLength={500} placeholder="https://yourbusiness.co.za" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mainChallenge">Main Challenge *</Label>
              <Input id="mainChallenge" name="mainChallenge" required maxLength={1000} placeholder="e.g. Not ranking on Google, website not generating leads" />
            </div>
          </>
        )}

        <div className="space-y-2">
          <Label htmlFor="service">Service Required *</Label>
          <Select value={service} onValueChange={setService} required>
            <SelectTrigger id="service">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {contactServices.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">{variant === "lead-magnet" ? "Additional Notes" : "Message *"}</Label>
          <Textarea
            id="message"
            name="message"
            required={variant === "contact"}
            maxLength={5000}
            placeholder={config.messagePlaceholder}
            rows={4}
          />
        </div>

        <ConsentCheckboxes
          privacyConsent={privacyConsent}
          marketingConsent={marketingConsent}
          onPrivacyChange={setPrivacyConsent}
          onMarketingChange={setMarketingConsent}
          privacyError={privacyError}
        />

        {status === "error" && errorMessage && (
          <div className="flex items-center gap-2 text-red-400 text-sm" role="alert">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            {errorMessage}
          </div>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            config.submitLabel
          )}
        </Button>
      </form>
    </div>
  );
}
