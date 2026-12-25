import Breadcrumbs from "../../components/breadcrumbs";
import IndexList from "../../components/index-list";
import { articles } from "../../lib/articles";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Articles about deploying with Vercel",
  description: "In-depth articles about Vercel deployments, deployment troubleshooting, production behavior, caching, and Vercel operations.",
  path: "/articles",
});

export default function ArticlesIndex() {
  return (
    <>
      <div className="container page-header">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Articles" }]} />
        <h1 className="page-title">In-depth articles about deploying with Vercel.</h1>
        <p className="lead">
          Practical explanations for the problems and decisions that come up when deploying and running Next.js on Vercel.
        </p>
      </div>
      <section className="container section">
        <IndexList
          items={articles.map((article) => ({
            href: `/articles/${article.slug}`,
            title: article.title,
            description: article.description,
            meta: `${article.minutes} min`,
          }))}
        />
      </section>
    </>
  );
}
