import Link from "next/link";
import React from "react";
import { articles } from "../../lib/articles";
import Ad from "../Ad";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Articles about deploying with Vercel", description: "In-depth articles about Vercel deployments, deployment troubleshooting, production behavior, caching, and Vercel operations.", path: "/articles" });

export default function ArticlesIndex() {
  return (
    <div className="c page-shell" style={{ paddingBottom: 80 }}>
      <h1 className="d">In-depth articles about deploying with Vercel.</h1>
      <p className="page-intro">Practical explanations for the problems and decisions that come up when deploying and running Next.js on Vercel.</p>
      <div className="page-ad-slot"><Ad h={100} /></div>
      <div className="list">{articles.map((article, index) => <React.Fragment key={article.slug}>{index === Math.ceil(articles.length / 2) && <div className="page-ad-slot"><Ad h={100} /></div>}<Link key={article.slug} href={`/articles/${article.slug}`} className="row"><span><span className="b">{article.title}</span><span className="s" style={{ display: "block", marginTop: 7 }}>{article.description}</span></span><span className="s">{article.minutes} min</span></Link></React.Fragment>)}</div>
    </div>
  );
}
