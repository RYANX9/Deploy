import Link from "next/link";
import React from "react";
import { guides, topics } from "../../lib/guides";
import SearchForm from "../SearchForm";
import Ad from "../Ad";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Vercel deployment guides for Next.js", description: "Browse practical guides to deploying Next.js on Vercel, configuring domains and environment variables, managing previews, and improving search visibility.", path: "/guides" });

export default function AllGuides() {
  return (
    <div className="c page-shell">
      <h1 className="d">Guides to deploying Next.js on Vercel.</h1>
      <p className="page-intro">Find a focused walkthrough for a specific Vercel task, or browse the topic groups to understand how deployment, Next.js configuration, and search visibility fit together.</p>
      <SearchForm compact />
      <div className="page-ad-slot"><Ad h={100} /></div>
      {Object.entries(topics).map(([key, topic], index) => (
        <React.Fragment key={key}>
        <section style={{ marginTop: 58 }}>
          <h2 className="section-title"><Link href={`/topics/${key}`}>{topic.title}</Link></h2>
          <p className="s" style={{ margin: "8px 0 18px", maxWidth: 620 }}>{topic.blurb}</p>
          <div className="list">{guides.filter((guide) => guide.category === key).map((guide) => <Link key={guide.slug} href={`/guides/${guide.slug}`} className="row"><span className="b">{guide.title}</span><span className="s">{guide.minutes} min</span></Link>)}</div>
          <p style={{ marginTop: 16 }}><Link className="text-link" href={`/topics/${key}`}>Explore this topic</Link></p>
        </section>
        {index === 0 && <div className="page-ad-slot"><Ad h={100} /></div>}
        </React.Fragment>
      ))}
    </div>
  );
}
