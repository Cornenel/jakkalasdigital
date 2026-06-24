# Cookie Implementation — Jakkallas Digital

**Last Updated:** 23 June 2026

## Architecture

### Components

| File | Purpose |
|------|---------|
| `src/lib/cookie-consent.ts` | Types, categories, storage key |
| `src/components/cookies/cookie-provider.tsx` | React context for consent state |
| `src/components/cookies/cookie-banner.tsx` | Banner + preferences modal |
| `src/components/cookies/consent-scripts.tsx` | Consent-gated script loading |
| `src/components/cookies/footer-cookie-settings.tsx` | Footer settings trigger |

### Storage

Consent is stored in `localStorage` under key `nova-digital-cookie-consent`.

```json
{
  "necessary": true,
  "analytics": false,
  "marketing": false,
  "functional": false,
  "timestamp": "2026-06-23T12:00:00.000Z",
  "version": "1.0"
}
```

## Cookie Categories

| Category | Default | Scripts |
|----------|---------|---------|
| Necessary | Always on | Consent storage |
| Analytics | Off until consent | GA4, GTM |
| Marketing | Off until consent | Meta Pixel, LinkedIn Insight |
| Functional | Off until consent | Reserved for chat/widgets |

## Google Consent Mode v2

`consent-scripts.tsx` initialises:

```js
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  ...
});
```

Consent updates fire on user preference save.

## Adding New Scripts

1. Add environment variable for script ID
2. Add loader function in `consent-scripts.tsx`
3. Gate behind appropriate consent category
4. Update Cookie Policy page content
5. Test with consent denied and granted

## Testing

1. Clear localStorage and reload — banner should appear
2. Click "Reject Non-Essential" — no analytics network requests
3. Click "Accept All" — GA/GTM/Meta/LinkedIn scripts load (if env vars set)
4. Open Cookie Settings from footer — change preferences
5. Verify preferences persist on reload
