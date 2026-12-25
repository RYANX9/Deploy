export const learningPath = [
  {
    title: "Prepare your Next.js project",
    goal: "Make sure the application builds locally and its source code is ready to connect to Vercel.",
    links: [
      { href: "/guides/deploy-nextjs-vercel", label: "Prerequisites and the first deployment" },
      { href: "/guides/nextjs-node-version-vercel", label: "Match the Node.js version" },
    ],
    outcome: "Your project builds locally and its code is available in a Git repository.",
  },
  {
    title: "Deploy the project to Vercel",
    goal: "Import the repository, review the detected framework settings, and publish the first production deployment.",
    links: [
      { href: "/guides/deploy-nextjs-vercel", label: "Deploy a Next.js app to Vercel" },
      { href: "/guides/deploy-nextjs-monorepo-root-directory", label: "Deploy from a monorepo folder" },
      { href: "/articles/what-happens-after-deploying-nextjs-to-vercel", label: "What happens after deployment?" },
    ],
    outcome: "You have a working Vercel deployment URL and know how updates reach production.",
  },
  {
    title: "Configure the production site",
    goal: "Add the configuration your application needs and connect the domain visitors will use.",
    links: [
      { href: "/guides/nextjs-environment-variables-vercel", label: "Set environment variables" },
      { href: "/guides/vercel-custom-domain", label: "Connect a custom domain" },
      { href: "/guides/redirect-www-to-non-www-vercel", label: "Choose a preferred domain version" },
    ],
    outcome: "The production deployment has the right settings and a preferred public domain.",
  },
  {
    title: "Make important pages search-ready",
    goal: "Help search engines understand the site through useful page titles, canonical URLs, crawlable routes, and a sitemap.",
    links: [
      { href: "/guides/nextjs-metadata-title-description", label: "Set page titles and descriptions" },
      { href: "/guides/nextjs-canonical-urls", label: "Set canonical URLs" },
      { href: "/guides/nextjs-robots-and-sitemap", label: "Generate robots.txt and sitemap.xml" },
      { href: "/guides/nextjs-google-indexing", label: "Submit a sitemap and check indexing" },
    ],
    outcome: "Your key pages have clear metadata and the technical basics for discovery are in place.",
  },
  {
    title: "Review changes before they go live",
    goal: "Use preview deployments to inspect a change in a real deployment environment before merging it into production.",
    links: [
      { href: "/guides/vercel-preview-deployments", label: "Understand Vercel preview deployments" },
      { href: "/articles/preview-deployments-workflow-for-small-teams", label: "Set up a review workflow" },
      { href: "/articles/release-checklist-nextjs-production", label: "Use a release checklist" },
    ],
    outcome: "You can test a change separately from your public production site.",
  },
  {
    title: "Troubleshoot and recover safely",
    goal: "Know where to look when a build or production release fails, and how to restore a working version while you investigate.",
    links: [
      { href: "/articles/vercel-deployment-errors-how-to-debug-them", label: "Debug common deployment errors" },
      { href: "/articles/debug-nextjs-500-errors-on-vercel", label: "Debug 500 errors on a live site" },
      { href: "/guides/rollback-vercel-deployment", label: "Roll back a production deployment" },
    ],
    outcome: "You have a repeatable first response for failed deployments and production incidents.",
  },
];

export const commonTasks = [
  { title: "Launch a Next.js site", description: "Connect GitHub and publish your first deployment.", href: "/guides/deploy-nextjs-vercel" },
  { title: "Connect a custom domain", description: "Configure DNS, www, and production domains.", href: "/guides/vercel-custom-domain" },
  { title: "Configure environment variables", description: "Set the right values for preview and production.", href: "/guides/nextjs-environment-variables-vercel" },
  { title: "Fix a failed deployment", description: "Find the cause of build errors and failed releases.", href: "/articles/vercel-deployment-errors-how-to-debug-them" },
  { title: "Understand preview deployments", description: "Test changes before they reach your live site.", href: "/guides/vercel-preview-deployments" },
  { title: "Improve search visibility", description: "Set metadata, canonical URLs, and indexing basics.", href: "/topics/seo" },
];

export const symptoms = [
  { symptom: "The build passes locally but fails on Vercel", href: "/articles/nextjs-works-locally-but-fails-on-vercel" },
  { symptom: "A push to GitHub does not start a deployment", href: "/articles/github-push-not-triggering-vercel-deployment" },
  { symptom: "A page returns 404 after it deployed", href: "/articles/fix-nextjs-404-after-deploying-to-vercel" },
  { symptom: "The live site returns 500 errors", href: "/articles/debug-nextjs-500-errors-on-vercel" },
  { symptom: "Content does not update after a deploy", href: "/articles/nextjs-caching-isr-problems-on-vercel" },
  { symptom: "Google has not indexed new pages", href: "/articles/why-google-is-not-indexing-your-new-pages" },
];
