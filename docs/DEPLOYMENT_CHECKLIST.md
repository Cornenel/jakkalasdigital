# Deployment Checklist — Jakkallas Digital

**Last Updated:** 23 June 2026

## Environment Variables

Set in Vercel (or hosting platform):

- [ ] `NEXT_PUBLIC_SITE_URL=https://www.jakkallasdigital.co.za`
- [ ] `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- [ ] `CONTACT_EMAIL=info@jakkallasdigital.co.za`
- [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID` (optional, consent-gated)
- [ ] `NEXT_PUBLIC_GTM_ID` (optional, consent-gated)
- [ ] `NEXT_PUBLIC_META_PIXEL_ID` (optional, consent-gated)
- [ ] `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` (optional, consent-gated)

## Domain & DNS

- [ ] Domain `www.jakkallasdigital.co.za` configured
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
- [ ] `NEXT_PUBLIC_SITE_URL` matches live domain (`https://www.jakkallasdigital.co.za`)
- [ ] `/robots.txt` sitemap URL points to `https://www.jakkallasdigital.co.za/sitemap.xml`
- [ ] Contact form sends email via SMTP (Nodemailer)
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
