import Link from "next/link";
import Breadcrumbs from "../../components/breadcrumbs";
import IndexList from "../../components/index-list";
import SearchForm from "../../components/search-form";
import { articles } from "../../lib/articles";
import { guides, topics } from "../../lib/guides";
import { commonTasks } from "../../lib/path";
import { buildEntries, search } from "../../lib/search";
import { pageMetadata } from "../../lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Search Vercel deployment guides",
    description: "Search Vercel deployment guides, articles, and topic pages about Next.js deployments, domains, environment variables, previews, troubleshooting, and SEO.",
  }),
  robots: { index: false, follow: true },
};

const library = buildEntries({ guides, articles, topics, full: true });

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const raw = Array.isArray(params?.q) ? params.q[0] : params?.q;
  const query = typeof raw === "string" ? raw.trim().slice(0, 120) : "";
  const results = query ? search(library, query) : [];

  return (
    <>
      <div className="container page-header">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
        <h1 className="page-title">Search</h1>
        <p className="lead">Search guides, articles, topics, and pages for deployment tasks, settings, and errors.</p>
        <SearchForm defaultValue={query} />
      </div>

      <section className="container section" aria-live="polite">
        {query && results.length > 0 && (
          <>
            <h2 className="results-heading">
              {results.length} {results.length === 1 ? "result" : "results"} for “{query}”
            </h2>
            <IndexList
              items={results.map((item) => ({
                href: item.href,
                title: item.title,
                description: item.description,
                meta: [item.type, item.meta].filter(Boolean).join(", "),
              }))}
            />
          </>
        )}

        {query && results.length === 0 && (
          <div className="empty-state">
            <h2>No matching pages</h2>
            <p>Try a shorter term, such as domain, preview, environment, or indexing.</p>
            <Link className="text-link draw-link" href="/guides">
              Browse every guide
            </Link>
          </div>
        )}

        {!query && (
          <>
            <div className="section-head">
              <h2>Common tasks</h2>
            </div>
            <IndexList
              items={commonTasks.map((task) => ({
                href: task.href,
                title: task.title,
                description: task.description,
              }))}
            />
          </>
        )}
      </section>
    </>
  );
}
