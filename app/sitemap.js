import { SITE_URL } from "../lib/site";

const priorityPages = [
  "",
  "/start",
  "/guides",
  "/articles",
  "/compare",
  "/topics/hosting",
  "/topics/seo",
  "/topics/nextjs",
  "/guides/deploy-nextjs-vercel",
  "/guides/nextjs-environment-variables-vercel",
  "/guides/vercel-custom-domain",
  "/guides/vercel-preview-deployments",
  "/guides/rollback-vercel-deployment",
  "/guides/deploy-nextjs-monorepo-root-directory",
  "/guides/nextjs-node-version-vercel",
  "/guides/nextjs-google-indexing",
  "/guides/nextjs-canonical-urls",
  "/guides/nextjs-robots-and-sitemap",
  "/guides/nextjs-error-pages",
  "/articles/nextjs-seo-checklist-before-launch",
  "/articles/why-google-is-not-indexing-your-new-pages",
  "/articles/vercel-deployment-errors-how-to-debug-them",
  "/articles/nextjs-works-locally-but-fails-on-vercel",
  "/articles/github-push-not-triggering-vercel-deployment",
  "/articles/fix-nextjs-404-after-deploying-to-vercel",
  "/articles/nextjs-caching-isr-problems-on-vercel",
  "/articles/debug-nextjs-500-errors-on-vercel",
  "/articles/release-checklist-nextjs-production",
  "/articles/vercel-pricing-as-nextjs-site-grows",
];

export default function sitemap() {
  return priorityPages.map((path) => ({ url: `${SITE_URL}${path}` }));
}
