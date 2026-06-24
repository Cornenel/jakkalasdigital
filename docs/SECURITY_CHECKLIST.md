# Security Checklist — Jakkallas Digital

**Last Updated:** 23 June 2026

## Implemented Controls

- [x] HTTPS/TLS (enforced via HSTS header in production)
- [x] Content-Security-Policy header
- [x] X-Frame-Options: DENY
- [x] X-Content-Type-Options: nosniff
- [x] Referrer-Policy: strict-origin-when-cross-origin
- [x] Permissions-Policy restrictive defaults
- [x] Cross-Origin-Opener-Policy: same-origin
- [x] Cross-Origin-Resource-Policy: same-origin
- [x] API rate limiting (middleware + route level)
- [x] Honeypot spam protection on forms
- [x] Zod server-side validation
- [x] Input sanitisation and HTML output encoding
- [x] No sensitive data in client-side environment variables
- [x] External links use rel="noopener noreferrer"
- [x] Consent-gated third-party scripts

## Pre-Launch Security Tasks

- [ ] Rotate all API keys before production
- [ ] Verify `.env` is not committed to git
- [ ] Enable Vercel deployment protection if needed
- [ ] Configure WAF/CDN rules if using Cloudflare or similar
- [ ] Review CSP for production analytics IDs
- [ ] Penetration test or vulnerability scan
- [ ] Secure consent record storage (encrypt at rest if on shared hosting)
- [ ] Set up security monitoring/alerting
- [ ] Document incident response contacts

## Ongoing

- [ ] Monthly dependency updates (`npm audit`)
- [ ] Quarterly security header review
- [ ] Annual penetration test recommended

## Incident Response

See `INCIDENT_RESPONSE_PLAN.md`
