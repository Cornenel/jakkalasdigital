# Environment Variables — Jakkallas Digital

**Last Updated:** 30 July 2026

## Required for Production

| Variable | Description | Client-Side |
|----------|-------------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL | Yes |
| `SMTP_HOST` | Mail server hostname from your email host | No |
| `SMTP_PORT` | Usually `587` (TLS) or `465` (SSL) | No |
| `SMTP_USER` | Mailbox used to send, e.g. `info@jakkallasdigital.co.za` | No |
| `SMTP_PASS` | Mailbox password | No |
| `CONTACT_EMAIL` | Inbox for form submissions (defaults to `SMTP_USER`) | No |

## Optional — SMTP

| Variable | Description |
|----------|-------------|
| `SMTP_SECURE` | Set to `true` for port 465; `false` for 587 |
| `SMTP_FROM_NAME` | Display name in the From field (default: Jakkallas Digital) |

## Optional — Analytics (Consent-Gated)

These are exposed as `NEXT_PUBLIC_*` but scripts only load after user consent.

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) Pixel ID |
| `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` | LinkedIn Insight Tag partner ID |

## Security Notes

- Never commit `.env` or `.env.local` to version control
- Rotate SMTP credentials if exposed
- SMTP variables must only be used server-side
- Analytics IDs in `NEXT_PUBLIC_*` are visible in browser — this is expected; loading is consent-gated

## Local Development

```bash
cp .env.example .env.local
# Add your SMTP details from your email hosting provider
npm run dev
```

Without SMTP configured, contact forms will validate and save consent records but will not send emails.

## Vercel Setup

1. Project Settings → Environment Variables
2. Add all required SMTP variables for Production
3. Redeploy after saving
