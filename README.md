# Deploy

An independent Next.js App Router guide site focused on deploying, configuring, and maintaining Next.js websites on Vercel. The project contains 20 focused guides, six long-form articles, searchable content, topic hubs, and a step-by-step learning path.

## Run locally

```bash
npm install
npm run dev
```

The first `npm install` creates `package-lock.json`. Commit that generated lockfile with your project so later local and deployment installs can use the same dependency tree. After the lockfile exists, use `npm ci` for clean, repeatable installs.

Open http://localhost:3000. To create a production build:

```bash
npm run build
npm run start
```

## Site structure

- `/start` — guided path from a first deploy through production configuration, search setup, previews, and recovery.
- `/guides` — the main guide hub, grouped into topic clusters.
- `/guides/[slug]` — focused walkthroughs.
- `/topics/[topic]` — topical hubs that link to their supporting guides.
- `/articles` and `/articles/[slug]` — longer explanations and practical workflows.
- `/search` — server-rendered search across guides and articles. Search results are `noindex` and the search route is not in the XML sitemap.
- `/compare` — a supporting decision page for readers evaluating whether Vercel fits their application.

## Add or update a guide

1. Add the guide in `lib/content/core.js` or `lib/content/more.js` with a unique `slug`, `title`, `description`, `category`, `minutes`, and `body`.
2. Use one clear page purpose and write for the task the visitor is trying to complete. Do not create a separate page for every wording variation of the same question.
3. Add relevant links using `[[slug|descriptive anchor text]]`. Add genuinely related guide links in `lib/links.js`; there is intentionally no fixed minimum link quota.
4. Add a direct product action in `lib/actions.js` only when a step requires the reader to open an external tool (for example, Vercel project creation or Search Console). Link to the task page or dashboard, not to a generic documentation index.
5. Re-check instructions, commands, dashboard labels, plan terms, and examples against official documentation before publishing. Only record a review date if the page was actually reviewed.
6. Run `npm run build` and inspect the page at desktop and mobile widths.

Long-form articles live in `lib/articles.js`. Additional article sections can be added there as needed. Shared page layouts add canonical metadata, visible breadcrumbs, and related internal links. The guide layout renders contextual product actions from `lib/actions.js` beside the step that needs them; it does not append a general documentation list to each page.

## SEO and technical notes

- Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin, for example `https://deploy.vercel.app`. The code trims a trailing slash before generating canonical URLs, `robots.txt`, and `sitemap.xml`.
- The sitemap includes canonical indexable pages only. It does not emit `lastModified` until a verified editorial review date is available; do not use the build date as a substitute.
- `/search` is `noindex,follow` because query-result URLs are not intended to be search landing pages.
- Guide titles and descriptions are unique and validated at build time. There is no fixed description character quota.
- Structured data is limited to the site, page, and visible breadcrumb information. It does not guarantee enhanced search results or rankings.
- No Google Search Console verification token is included. Add one only after creating the property and receiving the token from Search Console.
- Check indexing, queries, clicks, and impressions in Search Console after launch. The repository does not contain Search Console or analytics data, so no traffic or ranking claims are made.

## Ads and Vercel plan terms

The ad components are placeholders. Add an ad network's code only after approval and after checking its implementation requirements. Vercel's current fair-use guidance restricts Hobby teams to non-commercial personal use and requires Pro or Enterprise for commercial usage. Review the current [Vercel Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) before monetizing this site.

## Environment variables

```env
NEXT_PUBLIC_SITE_URL=https://deploy.vercel.app
NEXT_PUBLIC_CONTACT_EMAIL=contact@example.com
```

`NEXT_PUBLIC_CONTACT_EMAIL` is optional. Replace the example with a real public contact address or leave it unset.

## Runtime versions

The project pins Next.js `16.5.1` with React and React DOM `19.3.1`. It requires Node.js `20.9.0` or later. The route pages already await `params` and `searchParams`, which is required by Next.js 16. Generate and commit a fresh `package-lock.json` with `npm install` before relying on repeatable production builds.

## Important limitation

This is an independent educational resource, not official Vercel support. Platform interfaces, plan details, limits, and framework behavior can change. Check the live product interface and current account-specific settings before changing production deployments.
