import Link from "next/link";
import Ad from "../Ad";
import React from "react";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Start here: your Vercel deployment learning path", description: "Follow a practical path to deploy a Next.js app on Vercel, configure production, prepare pages for Google, and release updates safely.", path: "/start" });

const stages = [
  {
    number: "01",
    title: "Prepare your Next.js project",
    goal: "Make sure the application builds locally and its source code is ready to connect to Vercel.",
    links: [{ href: "/guides/deploy-nextjs-vercel", label: "Prerequisites and the first deployment" }],
    outcome: "Your project builds locally and its code is available in a Git repository.",
  },
  {
    number: "02",
    title: "Deploy the project to Vercel",
    goal: "Import the repository, review the detected framework settings, and publish the first production deployment.",
    links: [
      { href: "/guides/deploy-nextjs-vercel", label: "Deploy a Next.js app to Vercel" },
      { href: "/articles/what-happens-after-deploying-nextjs-to-vercel", label: "What happens after deployment?" },
    ],
    outcome: "You have a working Vercel deployment URL and know how updates reach production.",
  },
  {
    number: "03",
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
    number: "04",
    title: "Make important pages search-ready",
    goal: "Help search engines understand the site through useful page titles, canonical URLs, crawlable routes, and a sitemap.",
    links: [
      { href: "/guides/nextjs-metadata-title-description", label: "Set page titles and descriptions" },
      { href: "/guides/nextjs-canonical-urls", label: "Set canonical URLs" },
      { href: "/guides/nextjs-google-indexing", label: "Submit a sitemap and check indexing" },
    ],
    outcome: "Your key pages have clear metadata and the technical basics for discovery are in place.",
  },
  {
    number: "05",
    title: "Review changes before they go live",
    goal: "Use preview deployments to inspect a change in a real deployment environment before merging it into production.",
    links: [
      { href: "/guides/vercel-preview-deployments", label: "Understand Vercel preview deployments" },
      { href: "/articles/preview-deployments-workflow-for-small-teams", label: "Set up a review workflow" },
    ],
    outcome: "You can test a change separately from your public production site.",
  },
  {
    number: "06",
    title: "Troubleshoot and recover safely",
    goal: "Know where to look when a build or production release fails, and how to restore a working version while you investigate.",
    links: [
      { href: "/articles/vercel-deployment-errors-how-to-debug-them", label: "Debug common deployment errors" },
      { href: "/guides/rollback-vercel-deployment", label: "Roll back a production deployment" },
    ],
    outcome: "You have a repeatable first response for failed deployments and production incidents.",
  },
];

export default function StartPage() {
  return (
    <div className="c page-shell start-page">
      <h1 className="d">From a first Next.js deploy to a production site you can maintain.</h1>
      <p className="page-intro">Follow these stages in order if you are new to deploying with Vercel. Each stage has a practical goal, focused guides, and an outcome you can check before moving on. You can also jump directly to a topic when you already know what you need.</p>
      <div className="path-meta"><span>6 stages</span><span>Self-paced</span><span>Use the guides as a checklist</span></div>
      <div className="learning-path">
        {stages.map((stage, index) => (
          <React.Fragment key={stage.number}>
          {index === 3 && <div className="page-ad-slot"><Ad h={100} /></div>}
          <section className="path-stage">
            <div className="path-number">{stage.number}</div>
            <div className="path-content">
              <h2>{stage.title}</h2>
              <p>{stage.goal}</p>
              <ul className="path-links">{stage.links.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
              <p className="path-outcome"><strong>By the end:</strong> {stage.outcome}</p>
            </div>
          </section>
          </React.Fragment>
        ))}
      </div>
      <div className="page-ad-slot"><Ad h={100} /></div>
      <div className="path-next">
        <div><h2>Jump straight to a Vercel answer.</h2><p>Search the full guide and article library instead of following the stages.</p></div>
        <Link className="btn" href="/search">Search the guides</Link>
      </div>
    </div>
  );
}
