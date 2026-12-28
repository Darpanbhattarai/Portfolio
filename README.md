# Darpan Bhattarai: portfolio

Next.js, TypeScript, Tailwind CSS and Framer Motion.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production check
```

## Updating content

You never need to touch the components. Edit these files:

| What | Where |
|---|---|
| Email, CV, LinkedIn, GitHub, page description | `src/content/site.ts` |
| About, skills, journey, collaboration | `src/content/profile.ts` |
| Projects and case studies | `src/content/projects.ts` |

- **CV:** save it as `public/darpan-bhattarai-cv.pdf` and set `cv` in `site.ts`. The hero button changes from "Request my CV" to "Download CV".
- **Images:** they are served exactly as saved, so compress them first (WebP, under about 300 KB).
- **Screenshots:** put them in `public/work` and add them to the project's `screenshots`.
- **New project:** add an entry to `projects`. Its page, card and sitemap entry are created for you.

Dashed "Draft note" boxes list what is missing. They show with `npm run dev` and never on the live site.

## Deploying to Cloudflare

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare).

1. In the Cloudflare dashboard, open **Workers & Pages**, create an application and import the GitHub repository as a **Worker** (not Pages).
2. Use these settings:

   | Setting | Value |
   |---|---|
   | Worker name | `portfolio` (must match `name` in `wrangler.jsonc`) |
   | Production branch | `main` |
   | Build command | `npx opennextjs-cloudflare build` |
   | Deploy command | `npx opennextjs-cloudflare deploy` |

3. After the first deploy, copy the site's address and add it as a **build** variable: `NEXT_PUBLIC_SITE_URL`, for example `https://portfolio.yourname.workers.dev`. Then redeploy.
4. In the Worker's own **Settings, Variables and Secrets**, add `RESEND_API_KEY` as a secret and `CONTACT_TO_EMAIL`.

`npm run preview` runs the site locally in Cloudflare's runtime.

### Contact form

Messages are sent with [Resend](https://resend.com). `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are required.
Until you verify a domain, Resend only delivers to the address you signed up with, so use that one.

Submissions are validated on the server, limited to this site's origin, size-limited, rate-limited and checked with a
hidden spam field. The rate limit is per server instance. For a strict limit, add a Cloudflare rate limiting rule for `/api/contact`.

## Notes

- The hero dots are real sun positions over Darwin (`src/lib/sun.ts`). The brighter arc is today and the blue dot is the sun now.
- Three.js isn't used: a small canvas does the same job with far less to download.
- The portrait's studio backdrop was made transparent. The person in the photo was not altered.
- All motion respects the visitor's reduced-motion setting.
