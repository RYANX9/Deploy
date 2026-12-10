import Link from "next/link";
import Stack from "./Stack";
import Ad from "./Ad";
import { guides } from "../lib/guides";
import { articles } from "../lib/articles";
import { pageMetadata } from "../lib/site";

export const metadata = {
  ...pageMetadata({ title: "Deploy | Vercel deployment guides", description: "Independent, practical guides to deploying Next.js websites with Vercel: first deployments, domains, environment variables, previews, troubleshooting, and SEO.", path: "/" }),
  title: { absolute: "Deploy | Vercel deployment guides" },
};

const tasks = [
  ["Launch a Next.js site", "Connect GitHub and publish your first deployment.", "/guides/deploy-nextjs-vercel"],
  ["Connect a custom domain", "Configure DNS, www, and production domains.", "/guides/vercel-custom-domain"],
  ["Configure environment variables", "Set the right values for preview and production.", "/guides/nextjs-environment-variables-vercel"],
  ["Fix a failed deployment", "Find the cause of build errors and failed releases.", "/articles/vercel-deployment-errors-how-to-debug-them"],
  ["Understand preview deployments", "Test changes before they reach your live site.", "/guides/vercel-preview-deployments"],
  ["Improve search visibility", "Set metadata, canonical URLs, and indexing basics.", "/topics/seo"],
];

const problemArticles = [
  "nextjs-works-locally-but-fails-on-vercel",
  "github-push-not-triggering-vercel-deployment",
  "fix-nextjs-404-after-deploying-to-vercel",
  "nextjs-caching-isr-problems-on-vercel",
].map((slug) => articles.find((article) => article.slug === slug)).filter(Boolean);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="c hero-grid">
          <div className="hero-copy">
            <h1 className="d">Deploy your Next.js website with confidence.</h1>
            <p className="hero-description">Clear, step-by-step help for launching, configuring, and maintaining a production website on Vercel — including what to do when something breaks.</p>
            <div className="hero-actions">
              <Link className="btn" href="/start">Follow the learning path</Link>
              <Link className="hero-secondary-link" href="/guides">Browse Vercel guides</Link>
            </div>
          </div>
          <div className="hero-visual"><Stack /></div>
        </div>
      </section>

      <div className="c"><div className="page-ad-slot home-ad-slot"><Ad h={100} /></div></div>

      <section className="c home-tasks-section">
        <div className="home-section-heading">
          <h2>What are you trying to do?</h2>
          <p>Go straight to the guide or fix you need. Each one focuses on a real deployment task.</p>
        </div>
        <div className="home-task-path" aria-label="Common Vercel tasks">
          {tasks.map(([title, description, href], index) => (
            <Link className="home-task-path-item" href={href} key={href}>
              <span className="home-task-number">0{index + 1}</span>
              <span className="home-task-path-copy"><strong>{title}</strong><small>{description}</small></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="c home-path-section">
        <div className="path-preview">
          {[
            ["01", "Publish your first version", "Connect a Next.js project and deploy it on Vercel."],
            ["02", "Configure production", "Set environment variables and connect a domain."],
            ["03", "Prepare for search", "Add metadata, canonical URLs, and a sitemap."],
            ["04", "Release with confidence", "Review previews and recover from a bad release."],
          ].map(([number, title, desc]) => <Link className="path-preview-item" href="/start" key={number}><span className="path-preview-number">{number}</span><span><strong>{title}</strong><small>{desc}</small></span></Link>)}
        </div>
      </section>

      <div className="c"><div className="page-ad-slot home-ad-slot"><Ad h={100} /></div></div>

      <section className="home-problems-section">
        <div className="c">
          <div className="home-section-heading home-problems-heading">
            <h2>Answers to real deployment problems.</h2>
            <p>Production issues are often different from local development. Start with a focused explanation and work through the likely causes.</p>
          </div>
          <div className="home-problem-list">
            {problemArticles.map((article, index) => <Link href={`/articles/${article.slug}`} key={article.slug}><span className="home-problem-number">0{index + 1}</span><span className="home-problem-copy"><strong>{article.title}</strong><small>{article.description}</small></span></Link>)}
          </div>
          <Link className="text-link" href="/articles">Explore all troubleshooting articles</Link>
        </div>
      </section>

      <section className="c home-library-section">
        <div className="library-heading"><div><h2>Guides and articles.</h2><p className="home-library-intro">Practical walkthroughs for specific tasks, plus deeper explanations of how Vercel and Next.js behave in production.</p></div></div>
        <div className="library-grid">
          <div className="library-panel"><div className="library-panel-head"><h3>Popular guides</h3></div><div className="list">{guides.slice(0, 5).map((g) => <Link key={g.slug} href={`/guides/${g.slug}`} className="row"><span className="b">{g.title}</span><span className="s">{g.minutes} min</span></Link>)}</div><Link className="text-link library-more" href="/guides">Explore all guides</Link></div>
          <div className="library-panel"><div className="library-panel-head"><h3>Latest articles</h3></div><div className="list">{articles.slice(0, 5).map((a) => <Link key={a.slug} href={`/articles/${a.slug}`} className="row"><span className="b">{a.title}</span><span className="s">{a.minutes} min</span></Link>)}</div><Link className="text-link library-more" href="/articles">Explore all articles</Link></div>
        </div>
      </section>

      <section className="home-bottom-cta">
        <div className="c home-bottom-cta-inner"><div><h2>Make your next deployment a little more predictable.</h2><p>Start with the essentials, then return whenever you need to configure or troubleshoot your site.</p></div><Link className="btn" href="/start">Start here</Link></div>
      </section>
    </>
  );
}
