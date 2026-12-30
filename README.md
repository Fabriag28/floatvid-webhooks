# FloatVid site
User guide, privacy policy, install page and Shopify webhooks. Hosted on Netlify.

| Address | File |
|---|---|
| `/` (Shopify "App URL") | `public/index.html` |
| `/privacy-policy/` | `public/privacy-policy/index.html` |
| `/installed/` (Shopify redirect URL) | `public/installed/index.html` |
| `/api/webhooks/*` | `netlify/functions/webhooks.js` |

**Setup:** in Netlify, set `SHOPIFY_WEBHOOK_SECRET` to the app's client secret (Shopify Dev Dashboard). Never write it in these files.

**Test:** `npm test`
