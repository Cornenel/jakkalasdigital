# Deployment Checklist — Jakkallas Digital

**Last Updated:** 23 June 2026

## Environment Variables

Set in Vercel (or hosting platform):

- [ ] `NEXT_PUBLIC_SITE_URL=https://www.novadigital.co.za`
- [ ] `RESEND_API_KEY`
- [ ] `RESEND_FROM_EMAIL`
- [ ] `CONTACT_EMAIL`
- [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID` (optional, consent-gated)
- [ ] `NEXT_PUBLIC_GTM_ID` (optional, consent-gated)
- [ ] `NEXT_PUBLIC_META_PIXEL_ID` (optional, consent-gated)
- [ ] `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` (optional, consent-gated)

## Domain & DNS

- [ ] Domain `www.novadigital.co.za` configured
- [ ] SSL certificate active
- [ ] Redirect non-www to www (or vice versa) — choose one canonical
- [ ] SPF/DKIM/DMARC for email domain

## Business Details

- [ ] Registration number updated in `src/lib/legal-config.ts`
- [ ] VAT number updated
- [ ] Physical address updated
- [ ] Phone number updated
- [ ] WhatsApp number updated
- [ ] Information Officer name updated

## Build & Test

- [ ] `npm run build` succeeds
- [ ] Contact form sends email via Resend
- [ ] Consent records saved to storage
- [ ] Cookie banner appears on first visit
- [ ] Analytics scripts do NOT load before consent
- [ ] All legal pages accessible
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Robots.txt accessible at `/robots.txt`
- [ ] Lighthouse Performance 95+ (target)
- [ ] Lighthouse Accessibility 95+ (target)
- [ ] Lighthouse SEO 95+ (target)

## Post-Launch

- [ ] Submit sitemap to Google Search Console
- [ ] Verify structured data in Google Rich Results Test
- [ ] Test on mobile devices
- [ ] Monitor error logs for 48 hours
