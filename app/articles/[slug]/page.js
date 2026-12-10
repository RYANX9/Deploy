import Link from "next/link";
import { notFound } from "next/navigation";
import Ad from "../../Ad";
import T from "../../Text";
import { articles } from "../../../lib/articles";
import { guides, topics } from "../../../lib/guides";
import { SITE_URL, pageMetadata } from "../../../lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.description, path: `/articles/${article.slug}`, type: "article" });
}

function headingId(text, index) {
  const slug = text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
  return `section-${index}-${slug || "details"}`;
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const related = (article.related || []).map((relatedSlug) => guides.find((guide) => guide.slug === relatedSlug)).filter(Boolean);
  const toc = article.sections.map(([heading], index) => ({ title: heading, id: headingId(heading, index) }));
  const canonicalUrl = `${SITE_URL}/articles/${article.slug}`;
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": canonicalUrl,
    name: article.title,
    description: article.description,
    url: canonicalUrl,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Deploy" },
    inLanguage: "en",
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/articles` },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <div className="c g2 guide-layout">
      <article className="content-article">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/articles">Articles</Link>
        </nav>
        <h1 className="d article-title">{article.title}</h1>
        <p className="s article-meta"><Link href={`/topics/${article.category}`}>{topics[article.category].title}</Link><span aria-hidden="true">·</span>{article.minutes} min read</p>
        <p className="p guide-lead">{article.intro}</p>
        {toc.length > 2 && <nav className="article-toc" aria-label="On this page"><h2>On this page</h2><ul>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ul></nav>}
        {article.sections.map(([heading, paragraph], index) => (
          <>
            {index === Math.max(1, Math.floor(article.sections.length / 3)) && <div className="article-ad-slot" key={`ad-one-${index}`}><Ad h={110} /></div>}
            {index === Math.max(2, Math.floor((article.sections.length * 2) / 3)) && <div className="article-ad-slot" key={`ad-two-${index}`}><Ad h={110} /></div>}
            <section key={heading} className="article-content-section">
              <h2 id={headingId(heading, index)} className="p b article-section-title">{heading}</h2>
              <p className="p"><T text={paragraph} /></p>
            </section>
          </>
        ))}
        <div className="article-ad-slot article-ad-end"><Ad h={110} /></div>
        <section className="related-content">
          <h2 className="p b">Related guides</h2>
          <div className="list">{related.map((guide) => <Link key={guide.slug} href={`/guides/${guide.slug}`} className="row"><span className="b">{guide.title}</span><span className="s">{guide.minutes} min</span></Link>)}</div>
          <p className="related-return"><Link href="/articles">Browse all articles</Link><span aria-hidden="true"> · </span><Link href="/start">Follow the learning path</Link></p>
        </section>
      </article>
    </div>
  );
}
