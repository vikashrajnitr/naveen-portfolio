# Naveen Kumar — Research Portfolio

Personal academic website built with Next.js 16 (App Router) and Tailwind CSS v4. It deploys for free on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (run before pushing)
```

## Where to edit content

| What | File |
| --- | --- |
| Name, affiliation, links (Scholar, LinkedIn, ORCID, ResearchGate), emails, about, interests, timeline, skills, workshops, awards | `data/profile.ts` |
| Publications | `lib/content.ts` |
| CV download button | put a PDF in `public/` and set `cv` in `data/profile.ts` |

Links left as `""` (e.g. ORCID) are hidden automatically. After deploying, set `siteUrl` in `data/profile.ts` to the final Vercel address.

## Deploy

Push to GitHub, then on vercel.com: Add New → Project → Import this repo → Deploy. Every `git push` redeploys.
