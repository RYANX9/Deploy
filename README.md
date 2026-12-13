# Deploy

An independent Next.js App Router guide site focused on deploying, configuring, and maintaining Next.js websites on Vercel. The project contains 26 focused guides, 14 long-form articles, a route-based learning path, topic hubs, and a search dialog with a full search page.

The visual system is documented in `DESIGN.md`.

## Run locally

```bash
npm install
npm run dev
```

The first `npm install` creates `package-lock.json`. Commit that lockfile so local and deployment installs use the same dependency tree. After the lockfile exists, use `npm ci` for clean, repeatable installs.

Open http://localhost:3000. To create a production build:

```bash
npm run build
npm run start
```

## Project layout

- `app/` routes, layouts, metadata routes, and the status pages.
- `components/` shared UI: site header, search dialog, footer, the route map, the contents rail, code blocks, and list rows.
- `lib/` data and logic: site configuration, guide and article loaders, related-link map, product actions, learning path, route stations (`lib/route.js`), search.
- `lib/content/` guide and article content. `core.js`, `more.js`, `expanded.js`, and `extra.js` hold guides. `articles-extra.js` holds articles; the main articles file lives in `lib/articles.js`.
- `public/` static files, including the mark and `llms.txt`.

## Site structure

- `/start` is the guided path from a first deploy through production configuration, search setup, previews, and recovery.
- `/guides` is the guide index, grouped by topic.
- `/guides/[slug]` contains focused walkthroughs with a route contents rail, copy buttons on code, and product actions beside the steps that need them.
- `/topics/[topic]` is a topical hub that links to its guides and articles.
- `/articles` and `/articles/[slug]` contain longer explanations and practical workflows.
- `/search` is a server-rendered search across guides, articles, topics, and pages. It is `noindex` and is not in the sitemap.
- `/compare` is a decision page for readers evaluating whether Vercel fits their application.
- `/hosting` redirects permanently to `/topics/hosting`.

## Add or update a guide

1. Add the guide to `lib/content/extra.js`, or to `core.js` or `more.js`, with a unique `slug`, `title`, `description`, `category` (`hosting`, `nextjs`, or `seo`), `minutes`, and `body`. Body blocks are `{ h }`, `{ p }`, `{ code }` (string or array of lines), and `{ ul }`.
2. Use one clear page purpose and write for the task the visitor is trying to complete. Do not create a separate page for every wording variation of the same question.
3. Link related guides with `[[slug|descriptive anchor text]]`. Inline links must point to a guide slug, and the build checks them. Add the related list to `lib/links.js`; the build checks those too.
4. Add a product action in `lib/actions.js` only when a step requires the reader to open an external tool. Link to the task page or dashboard, not to a generic documentation index. Set `afterHeading` to the exact heading text.
5. Re-check instructions, commands, dashboard labels, plan terms, and examples against official documentation before publishing. Record a review date only when the page was actually reviewed.
6. Run `npm run build`, then inspect the page at desktop and mobile widths.

Articles live in `lib/articles.js` (the main list) and `lib/content/articles-extra.js` (additional entries merged into the same export). Article links use the same `[[slug|text]]` syntax and must point to guide slugs.

## Learning path, tasks, and symptoms

`lib/path.js` holds the six learning-path stages, the common tasks on the home page, and the symptom list. Update these when a guide is renamed or a new entry should appear on the home page.

`lib/route.js` holds the six route stations shown on the home page and in the route strip. Each station lists the guide and article slugs that belong to it (`pages`). A guide or article that appears in a station list shows the route strip; one that does not, shows none. Keep the paths there in sync when you rename or add a page.

## SEO and technical notes

- Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin, for example `https://deploy.vercel.app`. The code trims a trailing slash before generating canonical URLs, `robots.txt`, and `sitemap.xml`. `NEXT_PUBLIC_` values are inlined at build time, so redeploy after changing them.
- The sitemap lists canonical indexable pages only. It does not emit `lastModified` until a verified editorial review date is available; do not use the build date as a substitute.
- `/search` is `noindex,follow` because query-result URLs are not intended to be search landing pages.
- Guide titles and descriptions are unique and checked at build time.
- Structured data is limited to the site, page, and visible breadcrumb information. It does not guarantee enhanced search results or rankings.
- No Google Search Console verification token is included. Add one only after creating the property and receiving the token from Search Console.
- Check indexing, queries, clicks, and impressions in Search Console after launch. The repository does not contain Search Console or analytics data, so no traffic or ranking claims are made.

## Ads and Vercel plan terms

The site renders no ad units. Add an ad network's code only after approval and after checking its implementation requirements: create a component under `components/`, then place it between sections on the pages that should show it. Vercel's current fair-use guidance restricts Hobby teams to non-commercial personal use and requires Pro or Enterprise for commercial usage. Review the current [Vercel Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) before monetizing this site.

## Environment variables

```env
NEXT_PUBLIC_SITE_URL=https://deploy.vercel.app
NEXT_PUBLIC_CONTACT_EMAIL=contact@example.com
```

`NEXT_PUBLIC_CONTACT_EMAIL` is optional. Replace the example with a real public contact address or leave it unset.

## Runtime versions

The project pins Next.js `16.5.1` with React and React DOM `19.3.1`. It requires Node.js `20.9.0` or later. Route pages await `params` and `searchParams`, which Next.js 16 requires.

## Important limitation

This is an independent educational resource, not official Vercel support. Platform interfaces, plan details, limits, and framework behavior can change. Check the live product interface and current account-specific settings before changing production deployments.
