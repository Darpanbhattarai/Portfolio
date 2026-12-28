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
- **Screenshots:** put them in `public/work` and add them to the project's `screenshots`.
- **New project:** add an entry to `projects`. Its page, card and sitemap entry are created for you.

Dashed "Draft note" boxes list what is missing. They show with `npm run dev` and never on the live site.

## Deploying to Vercel

1. Import the GitHub repository in Vercel. No build settings need changing.
2. Add the variables from `.env.example` under Settings, Environment Variables.
3. Redeploy, then send yourself a message through the form.

### Contact form

Messages are sent with [Resend](https://resend.com). `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are required.
Until you verify a domain, Resend only delivers to the address you signed up with, so use that one.

Submissions are validated on the server, limited to this site's origin, size-limited, rate-limited and checked with a
hidden spam field. The rate limit is per server instance. For a strict limit, add a Vercel Firewall rule for `/api/contact`.

## Notes

- The hero dots are real sun positions over Darwin (`src/lib/sun.ts`). The brighter arc is today and the blue dot is the sun now.
- Three.js isn't used: a small canvas does the same job with far less to download.
- The portrait's studio backdrop was made transparent. The person in the photo was not altered.
- All motion respects the visitor's reduced-motion setting.
