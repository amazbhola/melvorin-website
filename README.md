# MELVORIN INDUSTRIES — Corporate Website

Next.js 15 (App Router) · TypeScript · static-first, deploys to Vercel.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

## Where to edit content
| What | File |
|---|---|
| Company details, divisions, products (32), industries, roadmap | `data/site.ts` |
| Chairman message + team (**placeholder – replace**) | `data/team.ts` |
| Team / chairman photos | put in `public/team/`, set `photo` in `data/team.ts` |
| Colours, typography | `app/globals.css` (`:root` variables) |

Add a product = add one `P(...)` line in `data/site.ts`; its page, catalogue card, sitemap entry and SEO are generated automatically.

## Enquiry forms → email
`/api/enquiry` validates, blocks spam (honeypot, timing, rate limit) and emails via [Resend](https://resend.com).
Set in Vercel → Settings → Environment Variables:

```
RESEND_API_KEY=...
ENQUIRY_TO=info@melvorin.com,sales@melvorin.com
ENQUIRY_FROM=Melvorin Website <no-reply@melvorin.com>   # needs melvorin.com verified in Resend
NEXT_PUBLIC_SITE_URL=https://www.melvorin.com
```
Without `RESEND_API_KEY` enquiries are only logged (fine for preview).

## Deploy to Vercel
Import the project, set **Root Directory = `site`**, framework auto-detects Next.js. Add the env vars above, then attach the domain `melvorin.com`.

## Things to replace before public launch
- Chairman message, team names/roles/photos (`data/team.ts`) — currently dummy.
- Social links in `data/site.ts` (`company.social`) — placeholders.
- Real product photos (pack-shots are brand-made vectors) – `components/ProductPack.tsx` can be swapped per product.
- TDS/SDS: nothing is published until validated; product pages say "provided in TDS / on request".
- Certifications (ISO, ZDHC, GOTS, OEKO-TEX): shown only after verified.

## Roadmap (not in this build)
Admin CMS (products, divisions, enquiries dashboard, roles), Bangla language, analytics with consent banner — recommended next: Sanity or Payload CMS reading the same data model as `data/site.ts`.
