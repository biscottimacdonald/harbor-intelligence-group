# Harbor Intelligence Group

Company website for Harbor Intelligence Group, LLC, a Florida LLC based in Pensacola. The site describes the company, lists ventures, and accepts partnership inquiries.

This v1 site is ready to deploy on Vercel.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Vercel Analytics
- Resend-ready contact API
- `sitemap.ts` and `robots.ts`

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for sitemap, robots, and metadata. Defaults to `http://localhost:3000`, or `https://$VERCEL_URL` on Vercel when unset. |
| `RESEND_API_KEY` | Resend API key for contact-form email. |
| `RESEND_FROM_EMAIL` | Verified from-address for Resend. |
| `CONTACT_TO_EMAIL` | Inbox that receives contact inquiries. |

If the three Resend variables are missing, `POST /api/contact` still accepts a valid inquiry, logs it, and returns a preview confirmation. It does not pretend a live email was sent.

## Add a venture

Ventures live in `content/ventures.ts`.

1. Copy an existing object in the `ventures` array.
2. Give it a unique `slug`.
3. Set `status` to `"live"` or `"in-development"`.
4. For a live venture, add a public `href` and set `featured: true` if it should appear on the homepage.
5. Keep placeholder cards clearly labeled. Do not invent a public URL.
6. Rebuild or redeploy. The ventures page, homepage featured section, and cards all read from that file.

## Project map

- `/` homepage
- `/ventures` venture cards
- `/about` company approach and founder
- `/contact` inquiry form
- `/privacy` and `/terms` basic placeholder notices
- `/api/contact` form handler
- `/sitemap.xml`, `/robots.txt`

Brand assets are in `public/brand/`. The primary logo icon is `harbor-shield.svg`. Favicon, `app/icon.png`, `app/apple-icon.png`, and the Open Graph image are generated from `harbor-shield-1200dpi.png`. The header and footer wordmark is live text: **HARBOR** in Oxanium ExtraBold near-black, with **INTELLIGENCE GROUP** in letter-spaced Oxanium Safety Green (`#33B34A`). Body copy uses Nunito Sans. Stone is `#726658`.

## Deploy to Vercel

1. Import this repository in the Vercel dashboard (team Harbor).
2. Framework preset: Next.js. Build command: `npm run build`.
3. Add the environment variables from `.env.example`.
4. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
5. Deploy.

No `vercel.json` is required for this Next.js app.
