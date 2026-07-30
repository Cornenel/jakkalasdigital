import { NextResponse } from "next/server";
import { contactFormSchema, consentRecordSchema } from "@/lib/validation";
import {
  sanitizeString,
  getClientIp,
  getUserAgent,
} from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";
import { saveConsentRecord } from "@/lib/consent-storage";
import { isMailConfigured, sendContactEmail } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request) || "unknown";
    const limit = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 300_000 });

    if (!limit.success) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check
    if (body.website || body.honeypot) {
      return NextResponse.json({ success: true });
    }

    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Invalid form data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const data = parsed.data;
    const {
      name,
      businessName,
      email,
      phone,
      service,
      message,
      privacyConsent,
      marketingConsent,
      sourcePage,
      formType,
      location,
      industry,
      websiteUrl,
      mainChallenge,
    } = data;

    const safeName = sanitizeString(name, 100);
    const safeBusiness = sanitizeString(businessName, 150);
    const safeEmail = sanitizeString(email, 254);
    const safePhone = sanitizeString(phone, 20);
    const safeMessage = sanitizeString(message, 5000);
    const safeService = sanitizeString(service, 100);
    const safeFormType = sanitizeString(formType || "contact", 100);
    const safeSourcePage = sanitizeString(sourcePage || "/contact", 500);

    const consentRecord = {
      name: safeName,
      email: safeEmail,
      phone: safePhone,
      businessName: safeBusiness,
      message: safeMessage,
      privacyConsent,
      marketingConsent: marketingConsent ?? false,
      sourcePage: safeSourcePage,
      formType: safeFormType,
      userAgent: getUserAgent(request),
      ipAddress: ip !== "unknown" ? ip : undefined,
      timestamp: new Date().toISOString(),
    };

    const consentParsed = consentRecordSchema.safeParse(consentRecord);
    if (consentParsed.success) {
      await saveConsentRecord(consentParsed.data);
    }

    if (!isMailConfigured()) {
      console.error("SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_PASS)");
      return NextResponse.json(
        {
          error:
            "Contact form is not configured yet. Please email or WhatsApp us directly.",
        },
        { status: 503 }
      );
    }

    const sent = await sendContactEmail({
      formType: safeFormType,
      name: safeName,
      businessName: safeBusiness,
      email: safeEmail,
      phone: safePhone,
      service: safeService,
      message: safeMessage,
      location: location ? sanitizeString(location, 150) : undefined,
      industry: industry ? sanitizeString(industry, 150) : undefined,
      websiteUrl: websiteUrl ? sanitizeString(websiteUrl, 500) : undefined,
      mainChallenge: mainChallenge
        ? sanitizeString(mainChallenge, 1000)
        : undefined,
      marketingConsent: marketingConsent ?? false,
      sourcePage: safeSourcePage,
    });

    if (!sent) {
      return NextResponse.json(
        {
          error:
            "Failed to send message. Please try again or contact us directly.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "Failed to send message. Please try again or contact us directly.",
      },
      { status: 500 }
    );
  }
}
