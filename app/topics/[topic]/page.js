import Link from "next/link";
import { notFound } from "next/navigation";
import Ad from "../../Ad";
import { guides, topics } from "../../../lib/guides";
import { articles } from "../../../lib/articles";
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
  const { topic } = await params;
  const item = topics[topic];
  if (!item) notFound();
  const list = guides.filter((guide) => guide.category === topic);
  const relatedArticles = articles.filter((article) => article.category === topic);
  const otherTopics = Object.entries(topics).filter(([key]) => key !== topic);

  return (
    <div className="c page-shell topic-page">
      <h1 className="d">{item.title}</h1>
      <p className="page-intro">{item.blurb}</p>
      <nav className="topic-switcher" aria-label="Other guide topics">
        <span>Explore:</span>
        {otherTopics.map(([key, value]) => <Link key={key} href={`/topics/${key}`}>{value.title}</Link>)}
      </nav>
      <div className="page-ad-slot"><Ad h={100} /></div>
      <section className="topic-guide-list" aria-label={`${item.title} guides`}>
        <div className="list">{list.map((guide) => <Link key={guide.slug} href={`/guides/${guide.slug}`} className="row"><span><span className="b">{guide.title}</span><span className="s topic-row-description">{guide.description}</span></span><span className="s">{guide.minutes} min</span></Link>)}</div>
      </section>
      <div className="page-ad-slot"><Ad h={100} /></div>
      {relatedArticles.length > 0 && (
        <section className="topic-articles" style={{ marginTop: 48 }}>
          <h2 className="section-title">In-depth articles</h2>
          <p className="s" style={{ margin: "8px 0 18px" }}>Longer explanations that add context to the step-by-step guides in this topic.</p>
          <div className="list">{relatedArticles.map((article) => <Link key={article.slug} href={`/articles/${article.slug}`} className="row"><span><span className="b">{article.title}</span><span className="s topic-row-description">{article.description}</span></span><span className="s">{article.minutes} min</span></Link>)}</div>
        </section>
      )}

    </div>
  );
}
