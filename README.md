# Posters4Protests

A community site connecting people with a protest idea to volunteer designers
who turn it into a free, print-ready A3 poster.

## Adding posters to the live gallery

The home page and `/gallery` are built entirely from files in
[`public/posters/`](public/posters). There's no admin panel or database —
adding a poster is just adding a folder:

```
public/posters/
  your-poster-slug/
    meta.json
    preview.jpg   (or .png / .svg — shown in the grid)
    print.pdf     (optional — the actual print-ready file; falls back to the preview image if omitted)
```

`meta.json` fields:

```json
{
  "title": "Poster title",
  "quote": "The quote or slogan on the poster",
  "tags": ["environment", "water"],
  "language": "English",
  "designer": "Designer's name",
  "credit": true,
  "date": "2026-07-25"
}
```

- `credit: false` (or omitting `designer`) hides the designer's name — useful
  for anyone who wants to stay anonymous given the sensitivity of some causes.
- `tags` and `language` populate the gallery's filter chips automatically.
- `date` controls sort order (newest first) — use `YYYY-MM-DD`.

**To publish a new poster:** add the folder, commit, and push. Vercel rebuilds
and the gallery picks it up automatically — that rebuild is what "syncs" the
folder with the live site. There's no way to add a poster without a deploy in
this first cut.

## Environment variables

Copy `.env.local.example` to `.env.local` for local development:

```bash
cp .env.local.example .env.local
```

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | From [resend.com](https://resend.com). Without it, emails are skipped and logged to the console instead of sent — useful for local dev. |
| `RESEND_FROM_EMAIL` | Must be on a domain verified with Resend (or use the `onboarding@resend.dev` test sender). |
| `ADMIN_EMAIL` | Where new submissions and designer applications get emailed. Defaults to `pmshah707@gmail.com`. |

On Vercel, set these under Project Settings → Environment Variables instead
of committing `.env.local`.

## How submissions are tracked (v1)

There's intentionally no database yet. Every new poster submission or
designer application sends two emails: one to `ADMIN_EMAIL` with the full
details, and one confirmation to the person who submitted. The admin inbox
*is* the tracker for now — assign designers manually by replying to the
submitter's email. A structured tracker (Airtable, a real dashboard) is a
natural next step once volume warrants it.

## Local development

```bash
npm install
npm run dev
```

## Deploying

Push this repo to GitHub and import it on [Vercel](https://vercel.com/new).
Set the environment variables above in the Vercel project settings, then
every push to the main branch redeploys — including any new poster folders.
