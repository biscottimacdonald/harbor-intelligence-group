# Harbor Intelligence Group

Company website for Harbor Intelligence Group, LLC, a Florida holding company based in Pensacola. The site is a simple umbrella presence: who the company is, and a general contact form.

This site is ready to deploy on Vercel.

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
| `CONTACT_TO_EMAIL` | Inbox that receives contact messages. |

If the three Resend variables are missing, `POST /api/contact` still accepts a valid message, logs it, and returns a preview confirmation. It does not pretend a live email was sent.

## Project map

- `/` homepage
- `/about` company and founder
- `/contact` general contact form
- `/privacy` and `/terms` basic placeholder notices
- `/ventures` redirects to `/`
- `/api/contact` form handler
- `/sitemap.xml`, `/robots.txt`

## Brand

The primary logo icon is `public/brand/harbor-shield.svg`, the navy shield. Favicon, `app/icon.png`, `app/apple-icon.png`, and the Open Graph image are rendered from that SVG.

The header and footer use deep navy `#13294B`. The wordmark is live text: **HARBOR** in Oxanium ExtraBold white, with **INTELLIGENCE GROUP** in letter-spaced Oxanium brass `#C19A5B` on navy. Body copy uses Nunito Sans. Secondary text is slate `#5A6B85`. Muted borders are light slate `#9AA8BD`. Page backgrounds are white and off-white `#F7F8FA`.

Brass is used on navy or as large button text on navy, where it meets WCAG AA. It is not used for small text on white or off-white.

## Deploy to Vercel

1. Import this repository in the Vercel dashboard (team Harbor).
2. Framework preset: Next.js. Build command: `npm run build`.
3. Add the environment variables from `.env.example`.
4. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
5. Deploy.

No `vercel.json` is required for this Next.js app. The `/ventures` redirect lives in `next.config.ts`.
