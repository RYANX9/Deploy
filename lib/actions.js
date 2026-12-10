// Direct product actions are shown only beside steps where the reader needs to take that action.
// These intentionally point to product workflows, not general documentation indexes.
export const guideActions = {
  "deploy-nextjs-vercel": {
    afterHeading: "Import the repository",
    href: "https://vercel.com/new/import",
    label: "Open Vercel's project import",
    detail: "Import your Git repository or start a project from a Vercel template.",
    destination: "Vercel project creation",
  },
  "vercel-custom-domain": {
    afterHeading: "Add the domain to the project",
    href: "https://vercel.com/dashboard",
    label: "Open your Vercel dashboard",
    detail: "Choose the project, then open Settings → Domains to add your domain.",
    destination: "Vercel project dashboard",
  },
  "nextjs-environment-variables-vercel": {
    afterHeading: "Add a variable in Vercel",
    href: "https://vercel.com/dashboard",
    label: "Open your Vercel dashboard",
    detail: "Choose the project, then open Settings → Environment Variables.",
    destination: "Vercel project dashboard",
  },
  "vercel-preview-deployments": {
    afterHeading: "When Vercel creates one",
    href: "https://vercel.com/dashboard",
    label: "View your Vercel deployments",
    detail: "Choose a project and open its Deployments view to review previews and production releases.",
    destination: "Vercel project dashboard",
  },
  "rollback-vercel-deployment": {
    afterHeading: "Roll back from the dashboard",
    href: "https://vercel.com/dashboard",
    label: "Open your Vercel dashboard",
    detail: "Select the project and open Deployments to choose the release you want to restore.",
    destination: "Vercel project dashboard",
  },
  "redirect-www-to-non-www-vercel": {
    afterHeading: "Add both domains",
    href: "https://vercel.com/dashboard",
    label: "Open your Vercel dashboard",
    detail: "Select your project to manage its domains and redirect behavior.",
    destination: "Vercel project dashboard",
  },
  "nextjs-google-indexing": {
    afterHeading: "Add your site to Search Console",
    href: "https://search.google.com/search-console",
    label: "Open Google Search Console",
    detail: "Add or select your property before submitting its sitemap.",
    destination: "Google Search Console",
  },
};
