import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/breadcrumbs";
import IndexList from "../../../components/index-list";
import RichText from "../../../components/rich-text";
import RouteStrip from "../../../components/route-strip";
import RouteToc from "../../../components/route-toc";
import { articles } from "../../../lib/articles";
import { guides, topics } from "../../../lib/guides";
import { headingId } from "../../../lib/headings";
import { stationKeyFor } from "../../../lib/route";
import { SITE_URL, pageMetadata } from "../../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const topic = topics[article.category];
  const station = stationKeyFor(`/articles/${article.slug}`);
  const related = (article.related || []).map((relatedSlug) => guides.find((guide) => guide.slug === relatedSlug)).filter(Boolean);
  const toc = article.sections.map(([heading], index) => ({ title: heading, id: headingId(heading, index) }));
  const url = `${SITE_URL}/articles/${article.slug}`;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": url,
    headline: article.title,
    name: article.title,
    description: article.description,
    url,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Deploy" },
    inLanguage: "en",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/articles` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="container page-header">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Articles", href: "/articles" }, { label: article.title }]}
        />
        <h1 className="page-title">{article.title}</h1>
        <p className="lead">{article.intro}</p>
        <p className="page-meta">
          <Link href={`/topics/${article.category}`}>{topic.title}</Link>
          <span>{article.minutes} min read</span>
        </p>
        {station && <RouteStrip current={station} />}
      </div>

      <div className={`container doc-layout${toc.length > 2 ? " has-aside" : ""}`}>
        {toc.length > 2 && (
          <aside className="doc-aside">
            <RouteToc items={toc} />
          </aside>
        )}
        <div className="doc-body">
          {article.sections.map(([heading, paragraph], index) => (
            <Fragment key={heading}>
              <h2 id={headingId(heading, index)} className="doc-heading">
                {heading}
              </h2>
              <p>
                <RichText text={paragraph} />
              </p>
            </Fragment>
          ))}

          {related.length > 0 && (
            <section className="related" aria-labelledby="related-heading">
              <h2 id="related-heading">Related guides</h2>
              <IndexList
                items={related.map((guide) => ({
                  href: `/guides/${guide.slug}`,
                  title: guide.title,
                  description: guide.description,
                  meta: `${guide.minutes} min`,
                }))}
              />
            </section>
          )}
        </div>
      </div>
    </>
  );
}
