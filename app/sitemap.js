import { SITE_URL } from "../lib/site";

// Keep the XML sitemap focused on the site's highest-priority search entry points.
// Other guides and articles remain discoverable through the site's internal links.
const priorityPages = [
  "",
  "/guides",
  "/articles",
  "/topics/hosting",
  "/topics/seo",
  "/topics/nextjs",

  // Core Vercel setup searches
  "/guides/deploy-nextjs-vercel",
  "/guides/nextjs-environment-variables-vercel",
  "/guides/vercel-custom-domain",
  "/guides/vercel-preview-deployments",
  "/guides/rollback-vercel-deployment",

  // Google indexing and technical SEO
  "/guides/nextjs-google-indexing",
  "/guides/nextjs-canonical-urls",
  "/articles/nextjs-seo-checklist-before-launch",
  "/articles/why-google-is-not-indexing-your-new-pages",

  // High-intent Vercel and Next.js problems
  "/articles/vercel-deployment-errors-how-to-debug-them",
  "/articles/nextjs-works-locally-but-fails-on-vercel",
  "/articles/github-push-not-triggering-vercel-deployment",
  "/articles/fix-nextjs-404-after-deploying-to-vercel",
  "/articles/nextjs-caching-isr-problems-on-vercel",

  // Vercel cost evaluation
  "/articles/vercel-pricing-as-nextjs-site-grows",
];

export default function sitemap() {
  return priorityPages.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
