import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";
import { contactFormSchema, consentRecordSchema } from "@/lib/validation";
import {
  escapeHtml,
  sanitizeString,
  getClientIp,
  getUserAgent,
} from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";
import { saveConsentRecord } from "@/lib/consent-storage";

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

    const consentRecord = {
      name: safeName,
      email: safeEmail,
      phone: safePhone,
      businessName: safeBusiness,
      message: safeMessage,
      privacyConsent,
      marketingConsent: marketingConsent ?? false,
      sourcePage: sanitizeString(sourcePage || "/contact", 500),
      formType: sanitizeString(formType || "contact", 100),
      userAgent: getUserAgent(request),
      ipAddress: ip !== "unknown" ? ip : undefined,
      timestamp: new Date().toISOString(),
    };

    const consentParsed = consentRecordSchema.safeParse(consentRecord);
    if (consentParsed.success) {
      await saveConsentRecord(consentParsed.data);
    }

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from:
          process.env.RESEND_FROM_EMAIL ||
          "Jakkallas Digital <onboarding@resend.dev>",
        to: process.env.CONTACT_EMAIL || siteConfig.contact.email,
        replyTo: safeEmail,
        subject: `[${escapeHtml(sanitizeString(formType || "contact", 100))}] New Enquiry from ${safeBusiness}`,
        html: `
          <h2>New Form Submission</h2>
          <p><strong>Form Type:</strong> ${escapeHtml(sanitizeString(formType || "contact", 100))}</p>
          <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Business:</strong> ${escapeHtml(safeBusiness)}</p>
          <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(safePhone)}</p>
          <p><strong>Service:</strong> ${escapeHtml(safeService)}</p>
          ${location ? `<p><strong>Location:</strong> ${escapeHtml(sanitizeString(location, 150))}</p>` : ""}
          ${industry ? `<p><strong>Industry:</strong> ${escapeHtml(sanitizeString(industry, 150))}</p>` : ""}
          ${websiteUrl ? `<p><strong>Website:</strong> ${escapeHtml(sanitizeString(websiteUrl, 500))}</p>` : ""}
          ${mainChallenge ? `<p><strong>Main Challenge:</strong> ${escapeHtml(sanitizeString(mainChallenge, 1000))}</p>` : ""}
          <p><strong>Privacy Consent:</strong> Yes</p>
          <p><strong>Marketing Consent:</strong> ${marketingConsent ? "Yes" : "No"}</p>
          <p><strong>Source:</strong> ${escapeHtml(sourcePage || "/contact")}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(safeMessage).replace(/\n/g, "<br>")}</p>
        `,
      });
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
