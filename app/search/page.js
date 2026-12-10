import Link from "next/link";
import SearchForm from "../SearchForm";
import { guides, topics } from "../../lib/guides";
import { articles } from "../../lib/articles";
import { pageMetadata } from "../../lib/site";

export const metadata = {
  ...pageMetadata({ title: "Search Vercel deployment guides", description: "Search Vercel deployment guides, articles, and topic pages about Next.js deployments, domains, environment variables, previews, troubleshooting, and SEO." }),
  robots: { index: false, follow: true },
};

function searchableText(item) {
  if (item.type === "guide") {
    return [item.title, item.description, item.intro, item.category, ...(item.body || []).flatMap((part) => [part.h, part.p, ...(part.ul || [])])].join(" ").toLowerCase();
  }
  if (item.type === "topic") return [item.title, item.description, item.slug].join(" ").toLowerCase();
  return [item.title, item.description, item.intro, item.category, ...(item.sections || []).flat()].join(" ").toLowerCase();
}

function rank(item, query) {
  const title = item.title.toLowerCase();
  const description = item.description.toLowerCase();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = searchableText(item);
  if (!words.every((word) => haystack.includes(word))) return -1;
  return words.reduce((score, word) => score + (title.includes(word) ? 8 : 0) + (description.includes(word) ? 3 : 0) + (haystack.includes(word) ? 1 : 0), 0);
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = typeof params?.q === "string" ? params.q.trim().slice(0, 120) : "";
  const library = [
    ...guides.map((item) => ({ ...item, type: "guide", href: `/guides/${item.slug}` })),
    ...articles.map((item) => ({ ...item, type: "article", href: `/articles/${item.slug}` })),
    ...Object.entries(topics).map(([slug, item]) => ({ slug, title: item.title, description: item.blurb, category: slug, type: "topic", href: `/topics/${slug}` })),
    { slug: "start", title: "Start here: deploy a Next.js site on Vercel", description: "A staged learning path from creating a project to configuring production, domains, SEO, previews, and releases.", type: "page", href: "/start" },
    { slug: "about", title: "About Deploy", description: "Learn about this independent educational resource for deploying and maintaining Next.js websites on Vercel.", type: "page", href: "/about" },
    { slug: "privacy", title: "Privacy Policy", description: "How Deploy handles information, search requests, hosting logs, and third-party services.", type: "page", href: "/privacy" },
    { slug: "terms", title: "Terms of Use", description: "Terms for using Deploy's independent educational guides and articles.", type: "page", href: "/terms" },
    { slug: "cookies", title: "Cookie Policy", description: "How cookies and similar technologies may be used by Deploy and its service providers.", type: "page", href: "/cookies" },
    { slug: "disclaimer", title: "Disclaimer", description: "Limitations, third-party trademarks, and educational information on Deploy.", type: "page", href: "/disclaimer" },
  ];
  const results = query
    ? library.map((item) => ({ ...item, score: rank(item, query) })).filter((item) => item.score >= 0).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    : [];

  return (
    <div className="c page-shell search-page">
      <h1 className="d">Find a Vercel deployment answer.</h1>
      <p className="page-intro">Search all guides, articles, and topic pages for help with deploying Next.js on Vercel, setting up domains, configuring production, fixing build failures, production errors, caching problems, or understanding hosting costs.</p>
      <SearchForm defaultValue={query} />
      {query ? (
        <section className="search-results" aria-live="polite">
          <div className="section-heading-row">
            <h2>{results.length} {results.length === 1 ? "result" : "results"}</h2>
            <span className="s">For “{query}”</span>
          </div>
          {results.length ? <div className="list">{results.map((item) => (
            <Link key={`${item.type}-${item.slug}`} href={item.href} className="row search-result">
              <span>
                <span className="result-type">{item.type === "guide" ? "GUIDE" : item.type === "article" ? "ARTICLE" : item.type === "topic" ? "TOPIC" : "PAGE"}{item.category ? ` · ${topics[item.category]?.title || item.category}` : ""}</span>
                <span className="b result-title">{item.title}</span>
                <span className="s result-description">{item.description}</span>
              </span>
              <span className="s result-time">{item.minutes} min</span>
            </Link>
          ))}</div> : (
            <div className="empty-state">
              <h2>No matching guide found</h2>
              <p>Try a shorter term such as “domain”, “environment variables”, “preview”, “build error”, or “indexing”.</p>
              <Link href="/guides" className="text-link">Browse every guide</Link>
            </div>
          )}
        </section>
      ) : (
        <section className="search-suggestions">
          <h2>Common Vercel tasks</h2>
          <div className="suggestion-links">
            <Link href="/guides/deploy-nextjs-vercel">Deploy a Next.js site</Link>
            <Link href="/guides/vercel-custom-domain">Connect a custom domain</Link>
            <Link href="/guides/nextjs-environment-variables-vercel">Set environment variables</Link>
            <Link href="/guides/vercel-preview-deployments">Use preview deployments</Link>
            <Link href="/guides/rollback-vercel-deployment">Roll back a deployment</Link>
            <Link href="/articles/nextjs-works-locally-but-fails-on-vercel">Fix local vs production differences</Link>
            <Link href="/articles/fix-nextjs-404-after-deploying-to-vercel">Fix a deployed 404</Link>
            <Link href="/articles/nextjs-caching-isr-problems-on-vercel">Troubleshoot caching and ISR</Link>
          </div>
        </section>
      )}
    </div>
  );
}
