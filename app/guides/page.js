import Link from "next/link";
import { Fragment } from "react";
import Breadcrumbs from "../../components/breadcrumbs";
import IndexList from "../../components/index-list";
import SearchForm from "../../components/search-form";
import { guides, topics } from "../../lib/guides";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Vercel deployment guides for Next.js",
  description: "Browse practical guides to deploying Next.js on Vercel, configuring domains and environment variables, managing previews, and improving search visibility.",
  path: "/guides",
});

export default function AllGuides() {
  return (
    <>
      <div className="container page-header">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
        <h1 className="page-title">Deployment guides</h1>
        <p className="lead">
          Each guide covers one Vercel or Next.js task from start to finish. Choose a topic, or search for the error or setting you are working with.
        </p>
        <SearchForm />
      </div>

      {Object.entries(topics).map(([key, topic]) => (
        <Fragment key={key}>
          <section className="container section" aria-labelledby={`topic-${key}`}>
            <div className="section-head">
              <h2 id={`topic-${key}`}>
                <Link href={`/topics/${key}`}>{topic.title}</Link>
              </h2>
              <p>{topic.blurb}</p>
            </div>
            <IndexList
              items={guides
                .filter((guide) => guide.category === key)
                .map((guide) => ({
                  href: `/guides/${guide.slug}`,
                  title: guide.title,
                  description: guide.description,
                  meta: `${guide.minutes} min`,
                }))}
            />
          </section>
                  </Fragment>
      ))}
    </>
  );
}
