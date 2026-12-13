export const routeStations = [
  {
    key: "push",
    name: "Push",
    note: "Commit your project and push it to GitHub.",
    href: "/guides/deploy-nextjs-vercel",
    pages: ["/guides/deploy-nextjs-vercel", "/articles/github-push-not-triggering-vercel-deployment"],
  },
  {
    key: "build",
    name: "Build",
    note: "Vercel installs dependencies and runs your build.",
    href: "/articles/nextjs-works-locally-but-fails-on-vercel",
    pages: [
      "/guides/deploy-nextjs-monorepo-root-directory",
      "/guides/nextjs-node-version-vercel",
      "/articles/nextjs-works-locally-but-fails-on-vercel",
      "/articles/vercel-deployment-errors-how-to-debug-them",
    ],
  },
  {
    key: "preview",
    name: "Preview",
    note: "Every other branch gets its own URL to review.",
    href: "/guides/vercel-preview-deployments",
    branch: true,
    pages: [
      "/guides/vercel-preview-deployments",
      "/articles/preview-deployments-workflow-for-small-teams",
      "/articles/staging-vs-preview-environments",
    ],
  },
  {
    key: "production",
    name: "Production",
    note: "Set variables for each environment, then merge to main.",
    href: "/guides/nextjs-environment-variables-vercel",
    pages: [
      "/guides/nextjs-environment-variables-vercel",
      "/guides/rollback-vercel-deployment",
      "/guides/nextjs-error-pages",
      "/articles/what-happens-after-deploying-nextjs-to-vercel",
      "/articles/release-checklist-nextjs-production",
      "/articles/debug-nextjs-500-errors-on-vercel",
      "/articles/fix-nextjs-404-after-deploying-to-vercel",
      "/articles/nextjs-caching-isr-problems-on-vercel",
    ],
  },
  {
    key: "domain",
    name: "Domain",
    note: "Point your domain at the project.",
    href: "/guides/vercel-custom-domain",
    pages: ["/guides/vercel-custom-domain", "/guides/redirect-www-to-non-www-vercel"],
  },
  {
    key: "search",
    name: "Search",
    note: "Let search engines crawl and index the pages.",
    href: "/guides/nextjs-google-indexing",
    pages: [
      "/guides/nextjs-google-indexing",
      "/guides/nextjs-robots-and-sitemap",
      "/guides/nextjs-metadata-title-description",
      "/guides/nextjs-canonical-urls",
      "/guides/crawled-currently-not-indexed",
      "/articles/why-google-is-not-indexing-your-new-pages",
      "/articles/nextjs-seo-checklist-before-launch",
    ],
  },
];

export function stationKeyFor(href) {
  return routeStations.find((station) => station.pages.includes(href))?.key;
}
