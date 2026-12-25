import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/breadcrumbs";
import IndexList from "../../../components/index-list";
import { articles } from "../../../lib/articles";
import { guides, topics } from "../../../lib/guides";
import { pageMetadata } from "../../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(topics).map((topic) => ({ topic }));
}

export async function generateMetadata({ params }) {
  const { topic } = await params;
  const item = topics[topic];
  return item ? pageMetadata({ title: item.title, description: item.blurb, path: `/topics/${topic}` }) : {};
}

export default async function TopicPage({ params }) {
  const { topic: key } = await params;
  const topic = topics[key];
  if (!topic) notFound();

  const topicGuides = guides.filter((guide) => guide.category === key);
  const topicArticles = articles.filter((article) => article.category === key);
  const otherTopics = Object.entries(topics).filter(([slug]) => slug !== key);

  return (
    <>
      <div className="container page-header">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: topic.title }]} />
        <h1 className="page-title">{topic.title}</h1>
        <p className="lead">{topic.blurb}</p>
        <nav className="topic-switcher" aria-label="Other topics">
          {otherTopics.map(([slug, value]) => (
            <Link key={slug} className="draw-link" href={`/topics/${slug}`}>
              {value.title}
            </Link>
          ))}
        </nav>
      </div>

      <section className="container section" aria-labelledby="topic-guides">
        <div className="section-head">
          <h2 id="topic-guides">Guides</h2>
        </div>
        <IndexList
          items={topicGuides.map((guide) => ({
            href: `/guides/${guide.slug}`,
            title: guide.title,
            description: guide.description,
            meta: `${guide.minutes} min`,
          }))}
        />
      </section>


      {topicArticles.length > 0 && (
        <section className="container section" aria-labelledby="topic-articles">
          <div className="section-head">
            <h2 id="topic-articles">In-depth articles</h2>
            <p>Longer explanations that add context to the guides in this topic.</p>
          </div>
          <IndexList
            items={topicArticles.map((article) => ({
              href: `/articles/${article.slug}`,
              title: article.title,
              description: article.description,
              meta: `${article.minutes} min`,
            }))}
          />
        </section>
      )}
    </>
  );
}
