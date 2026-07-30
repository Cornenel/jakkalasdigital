import nodemailer from "nodemailer";

export interface ContactEmailPayload {
  formType: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  location?: string;
  industry?: string;
  websiteUrl?: string;
  mainChallenge?: string;
  marketingConsent: boolean;
  sourcePage: string;
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const secure =
    process.env.SMTP_SECURE === "true" || String(port) === "465";

  return { host, user, pass, port, secure };
}

export function isMailConfigured(): boolean {
  return getSmtpConfig() !== null;
}

export async function sendContactEmail(
  payload: ContactEmailPayload
): Promise<boolean> {
  const config = getSmtpConfig();
  if (!config) return false;

  const to =
    process.env.CONTACT_EMAIL?.trim() || config.user;
  const fromName = process.env.SMTP_FROM_NAME || "Jakkallas Digital";
  const from = `"${fromName}" <${config.user}>`;

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const textLines = [
    `Form Type: ${payload.formType}`,
    `Name: ${payload.name}`,
    `Business: ${payload.businessName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Service: ${payload.service}`,
    payload.location ? `Location: ${payload.location}` : "",
    payload.industry ? `Industry: ${payload.industry}` : "",
    payload.websiteUrl ? `Website: ${payload.websiteUrl}` : "",
    payload.mainChallenge ? `Main Challenge: ${payload.mainChallenge}` : "",
    `Privacy Consent: Yes`,
    `Marketing Consent: ${payload.marketingConsent ? "Yes" : "No"}`,
    `Source Page: ${payload.sourcePage}`,
    "",
    "Message:",
    payload.message || "(No message provided)",
  ].filter(Boolean);

  const text = textLines.join("\n");
  const html = textLines
    .map((line) => (line === "" ? "<br>" : `<p>${escapeHtml(line)}</p>`))
    .join("");

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: payload.email,
      subject: `[${payload.formType}] New enquiry from ${payload.businessName}`,
      text,
      html: `<div style="font-family: sans-serif; line-height: 1.5;">${html}</div>`,
    });
    return true;
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return false;
  }
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
