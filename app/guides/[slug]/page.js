import Link from "next/link";
import { notFound } from "next/navigation";
import Ad from "../../Ad";
import T from "../../Text";
import VercelAction from "../../VercelAction";
import { guides, topics } from "../../../lib/guides";
import { guideActions } from "../../../lib/actions";
import { SITE_URL, pageMetadata } from "../../../lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return {};
  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}`, type: "article" });
}

function headingId(text, index) {
  const slug = text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
  return `section-${index}-${slug || "details"}`;
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const related = guide.related.map((relatedSlug) => guides.find((item) => item.slug === relatedSlug)).filter(Boolean);
  const toc = guide.body.flatMap((block, index) => block.h ? [{ title: block.h, id: headingId(block.h, index) }] : []);
  const canonicalUrl = `${SITE_URL}/guides/${guide.slug}`;
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": canonicalUrl,
    name: guide.title,
    description: guide.description,
    url: canonicalUrl,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Deploy" },
    inLanguage: "en",
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: topics[guide.category].title, item: `${SITE_URL}/topics/${guide.category}` },
      { "@type": "ListItem", position: 4, name: guide.title, item: canonicalUrl },
    ],
  };

  return (
    <div className="c g2 guide-layout">
      <article className="content-article">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/guides">Guides</Link><span aria-hidden="true">/</span>
          <Link href={`/topics/${guide.category}`}>{topics[guide.category].title}</Link>
        </nav>
        <h1 className="d article-title">{guide.title}</h1>
        <p className="s article-meta"><Link href={`/topics/${guide.category}`}>{topics[guide.category].title}</Link><span aria-hidden="true">·</span>{guide.minutes} min read</p>
        {toc.length > 2 && (
          <nav className="article-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ul>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ul>
          </nav>
        )}
        {guide.body.map((block, index) => (
          <div key={index}>
            {index === Math.max(1, Math.floor(guide.body.length / 3)) && <div className="article-ad-slot"><Ad h={110} /></div>}
            {index === Math.max(2, Math.floor((guide.body.length * 2) / 3)) && <div className="article-ad-slot"><Ad h={110} /></div>}
            {block.h && <h2 id={headingId(block.h, index)} className="p b article-section-title">{block.h}</h2>}
            {guideActions[guide.slug] && block.h === guideActions[guide.slug].afterHeading && <VercelAction action={guideActions[guide.slug]} />}
            {block.p && <p className={index === 0 && !block.h ? "p guide-lead" : "p"}><T text={block.p} /></p>}
            {block.code && <pre className="code mono">{Array.isArray(block.code) ? block.code.join("\n") : block.code}</pre>}
            {block.ul && <ul className="p article-list">{block.ul.map((text, itemIndex) => <li key={itemIndex}><T text={text} /></li>)}</ul>}
          </div>
        ))}
        <div className="article-ad-slot article-ad-end"><Ad h={110} /></div>
        <section className="related-content">
          <h2 className="p b">Related Vercel guides</h2>
          <div className="list">{related.map((item) => <Link key={item.slug} href={`/guides/${item.slug}`} className="row"><span className="b">{item.title}</span><span className="s">{item.minutes} min</span></Link>)}</div>
          <p className="related-return"><Link href="/guides">Browse all guides</Link><span aria-hidden="true"> · </span><Link href="/start">Follow the learning path</Link></p>
        </section>
      </article>
    </div>
  );
}
