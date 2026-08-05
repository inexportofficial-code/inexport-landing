# Instagram Feed Setup

The homepage now includes a social-proof section after **Insight & Berita** and before the final CTA. It loads the latest Instagram posts on the server, so the access token is never exposed to the browser.

## Required account

Use an Instagram **Professional account** (Business or Creator) connected to the Meta app that owns the access token.

## Environment variables

Add these variables to `.env.local` and to Vercel → Project Settings → Environment Variables:

```env
INSTAGRAM_ACCESS_TOKEN=YOUR_LONG_LIVED_ACCESS_TOKEN
INSTAGRAM_USER_ID=YOUR_INSTAGRAM_PROFESSIONAL_ACCOUNT_ID
INSTAGRAM_GRAPH_API_VERSION=v26.0
INSTAGRAM_GRAPH_BASE_URL=https://graph.instagram.com
```

For the Facebook Login-based Instagram API, use:

```env
INSTAGRAM_GRAPH_BASE_URL=https://graph.facebook.com
```

Do not use a `NEXT_PUBLIC_` prefix for the access token.

## Deployment behavior

- The feed requests up to six posts.
- Results are revalidated every 30 minutes.
- If credentials are missing, expired, or rejected, the page still loads and shows a safe Instagram profile CTA instead of breaking.
- Supported media fields: image, video thumbnail, carousel cover, caption, permalink, and timestamp.

## Clean official social URLs

- Instagram: `https://www.instagram.com/pkmk_inexport/`
- TikTok: `https://www.tiktok.com/@inexport.id_pkmkusakti`
- LinkedIn: `https://www.linkedin.com/company/inexport/`
