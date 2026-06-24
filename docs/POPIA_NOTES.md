# POPIA Notes — Jakkallas Digital

**Entity:** Jakkallas Co (Pty) Ltd trading as Jakkallas Digital  
**Last Updated:** 23 June 2026

## Status

This website is **POPIA-aware** and **privacy-focused**. It has been designed with South African compliance considerations but does **not** constitute legal certification or guaranteed POPIA compliance.

## Key POPIA Concepts Applied

### Responsible Party
Jakkallas Co (Pty) Ltd trading as Jakkallas Digital is identified as the responsible party in all privacy documentation.

### Conditions for Lawful Processing
Processing is limited to specified purposes with consent where required, contract necessity, legal obligation, or legitimate interest as documented in the Privacy Policy.

### Consent
- Explicit opt-in for privacy processing (required on forms)
- Separate opt-in for marketing (optional)
- Consent records stored with metadata

### Data Subject Participation
Rights processes documented for access, correction, deletion, objection, and consent withdrawal.

### Security Safeguards
Technical measures include HTTPS, security headers, form validation, rate limiting, and access controls on stored consent records.

## Information Officer

**Appointed:** Jacques Nel (`src/lib/legal-config.ts`)

The Information Officer should:
- Handle data subject requests
- Maintain processing records
- Liaise with the Information Regulator if needed
- Review policy updates

## Operator (Processor) Management

When using third-party services that process personal information on your behalf, ensure written operator agreements are in place covering:
- Processing scope and purpose
- Security safeguards
- Sub-processor disclosure
- Breach notification
- Return/deletion of data

## Consent Record Storage

Records are saved to `data/consent-records/` as JSON files. In production:
- Restrict filesystem access
- Consider encrypted database storage
- Define retention period
- Implement secure deletion process

## Recommended Next Steps

1. Legal review of all policies by SA attorney
2. Appoint and register Information Officer
3. Create Record of Processing Activities (ROPA)
4. Execute operator agreements with vendors
5. Conduct staff privacy training
