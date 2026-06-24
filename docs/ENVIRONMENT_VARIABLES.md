# Environment Variables — Jakkallas Digital

**Last Updated:** 23 June 2026

## Required for Production

| Variable | Description | Client-Side |
|----------|-------------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL | Yes |
| `RESEND_API_KEY` | Resend API key for email | No |
| `RESEND_FROM_EMAIL` | Verified sender address | No |
| `CONTACT_EMAIL` | Recipient for form submissions | No |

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
- Rotate API keys if exposed
- `RESEND_API_KEY` must only be used server-side
- Analytics IDs in `NEXT_PUBLIC_*` are visible in browser — this is expected; loading is consent-gated

## Local Development

```bash
cp .env.example .env.local
# Edit values
npm run dev
```

Without `RESEND_API_KEY`, contact forms will still validate and save consent records but will not send emails.

## Vercel Setup

1. Project Settings → Environment Variables
2. Add all required variables for Production
3. Optionally add Preview environment variables for staging
