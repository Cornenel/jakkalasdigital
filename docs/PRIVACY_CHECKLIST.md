# Privacy Checklist — Jakkallas Digital

**Entity:** Jakkallas Co (Pty) Ltd trading as Jakkallas Digital  
**Last Updated:** 23 June 2026

## Data Collection

- [x] Privacy Policy published
- [x] POPIA Policy published
- [x] Data Processing Notice published
- [x] Purpose specification documented
- [x] Consent mechanisms on forms
- [x] Marketing consent separate from service consent

## Data Processing

- [x] Consent records stored with timestamp and source
- [x] IP address captured server-side where available
- [x] User agent captured where available
- [ ] Data retention schedule implemented operationally
- [ ] Data deletion process tested
- [ ] Processor list maintained and reviewed annually

## Data Subject Rights

- [x] Access request process documented
- [x] Correction request process documented
- [x] Deletion request process documented
- [x] Consent withdrawal process documented
- [x] Marketing opt-out process documented
- [ ] Internal SLA for responding to requests (recommended: 30 days)

## Storage

- [x] Consent records stored in `/data/consent-records/` (gitignored)
- [ ] Encrypt consent records at rest in production
- [ ] Backup policy for consent records
- [ ] Access controls on consent record directory

## Third Parties

- [ ] Resend (email) — data processing agreement
- [ ] Vercel (hosting) — terms reviewed
- [ ] Google Analytics — only with consent
- [ ] Meta Pixel — only with consent
- [ ] LinkedIn Insight Tag — only with consent

## Information Officer Tasks

- [ ] Appoint Information Officer
- [ ] Register with Information Regulator if required
- [ ] Maintain Record of Processing Activities
- [ ] Conduct Privacy Impact Assessment for new features
