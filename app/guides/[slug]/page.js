import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import ActionLink from "../../../components/action-link";
import Breadcrumbs from "../../../components/breadcrumbs";
import CodeBlock from "../../../components/code-block";
import IndexList from "../../../components/index-list";
import RichText from "../../../components/rich-text";
import RouteStrip from "../../../components/route-strip";
import RouteToc from "../../../components/route-toc";
import { guideActions } from "../../../lib/actions";
import { guides, topics } from "../../../lib/guides";
import { headingId } from "../../../lib/headings";
import { stationKeyFor } from "../../../lib/route";
import { SITE_URL, pageMetadata } from "../../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
  });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const topic = topics[guide.category];
  const action = guideActions[guide.slug];
  const station = stationKeyFor(`/guides/${guide.slug}`);
  const related = guide.related.map((relatedSlug) => guides.find((item) => item.slug === relatedSlug)).filter(Boolean);
  const toc = guide.body.flatMap((block, index) => (block.h ? [{ title: block.h, id: headingId(block.h, index) }] : []));
  const url = `${SITE_URL}/guides/${guide.slug}`;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": url,
    headline: guide.title,
    name: guide.title,
    description: guide.description,
    url,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Deploy" },
    inLanguage: "en",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: topic.title, item: `${SITE_URL}/topics/${guide.category}` },
      { "@type": "ListItem", position: 4, name: guide.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="container page-header">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Guides", href: "/guides" },
            { label: topic.title, href: `/topics/${guide.category}` },
            { label: guide.title },
          ]}
        />
        <h1 className="page-title">{guide.title}</h1>
        <p className="lead">{guide.description}</p>
        <p className="page-meta">
          <Link href={`/topics/${guide.category}`}>{topic.title}</Link>
          <span>{guide.minutes} min read</span>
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
          {guide.body.map((block, index) => (
            <Fragment key={index}>
              {block.h && (
                <h2 id={headingId(block.h, index)} className="doc-heading">
                  {block.h}
                </h2>
              )}
              {action && block.h === action.afterHeading && <ActionLink action={action} />}
              {block.p && (
                <p className={index === 0 && !block.h ? "lead-paragraph" : undefined}>
                  <RichText text={block.p} />
                </p>
              )}
              {block.code && <CodeBlock code={Array.isArray(block.code) ? block.code.join("\n") : block.code} />}
              {block.ul && (
                <ul className="doc-list">
                  {block.ul.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}
            </Fragment>
          ))}

          {related.length > 0 && (
            <section className="related" aria-labelledby="related-heading">
              <h2 id="related-heading">Related guides</h2>
              <IndexList
                items={related.map((item) => ({
                  href: `/guides/${item.slug}`,
                  title: item.title,
                  description: item.description,
                  meta: `${item.minutes} min`,
                }))}
              />
            </section>
          )}
        </div>
      </div>
    </>
  );
}
