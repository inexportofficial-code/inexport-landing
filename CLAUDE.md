# CLAUDE.md — inexport-landing

Company profile website (https://www.inexport.id) plus Content Studio CMS at `/studio`.
Product context and workspace map live in `app.inexport/CLAUDE.md` (primary reference).
Setup docs: `README.md`, `CMS_SETUP.md`, `INSTAGRAM_SETUP.md`, `UPDATE_NOTES.md`.

## Stack and commands

Next.js App Router + TypeScript + Tailwind; Node >= 22.13 (`package.json` engines).

```bash
npm ci
npm run dev    # localhost:3000; works without Supabase (Studio in preview mode)
npm run lint
npm run build
```

Env (`.env.example`): `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY` (or legacy
`SUPABASE_SERVICE_ROLE_KEY`), `CMS_ADMIN_PASSWORD`, `CMS_SESSION_SECRET`, `INSTAGRAM_*`. Server-only
secrets: never `NEXT_PUBLIC_`.

## Deployment

- Vercel project `inexport-landing-page` (team `inexport-team`) serves `www.inexport.id` / `inexport.id` from `main`.
- A second Vercel project `inexport-landing` (no custom domain, last deploy Aug 2026) looks like a duplicate; don't deploy to it.
- There's **no staging branch or staging Vercel/Supabase target** for this repo. Test locally or on
  preview deployments. Any production deploy or DB change needs CTO approval.

## Data

- Schema: `supabase/cms-schema.sql` (tables `cms_articles`, `cms_popup_campaigns`, `cms_popup_events`,
  bucket `cms-campaign-assets`) and `supabase/migrations/20260810090000_add_popup_campaigns.sql`.
- `supabase/migrations/*_remote_history.sql` are 1-line placeholders mirroring the **production app
  database's** migration history: the CMS currently lives in the same Supabase project as
  `app.inexport` production, contrary to `CMS_SETUP.md`'s advice to isolate it. Don't run
  `supabase db push` from this repo without CTO approval; coordinate with `inexport-backend-supabase`.

## Cross-repo

- CTAs link to `https://app.inexport.id` (main app).
- Shares the production Supabase project with the app (see above).
