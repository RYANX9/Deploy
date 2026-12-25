import Link from "next/link";
import Breadcrumbs from "../../components/breadcrumbs";
import { learningPath } from "../../lib/path";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Start here: your Vercel deployment learning path",
  description: "Follow a practical path to deploy a Next.js app on Vercel, configure production, prepare pages for Google, and release updates safely.",
  path: "/start",
});

export default function StartPage() {
  return (
    <>
      <div className="container page-header">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Learning path" }]} />
        <h1 className="page-title">From a first Next.js deploy to a production site you can maintain.</h1>
        <p className="lead">
          Follow these stages in order if you are new to deploying with Vercel. Each stage has a clear goal, focused guides, and an outcome you can check before moving on. Skip ahead when you already know what you need.
        </p>
        <p className="page-meta">
          <span>6 stages</span>
          <span>Self-paced</span>
          <span>Use the guides as a checklist</span>
        </p>
      </div>

      <section className="container section">
        <ol className="rail path-rail is-solid">
          {learningPath.map((stage) => (
            <li key={stage.title}>
              <h2 className="stage-title">{stage.title}</h2>
              <p className="stage-goal">{stage.goal}</p>
              <ul className="stage-links">
                {stage.links.map((item) => (
                  <li key={item.href}>
                    <Link className="prose-link" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="stage-outcome">
                <strong>By the end</strong> {stage.outcome}
              </p>
            </li>
          ))}
        </ol>
      </section>


      <section className="container section path-next">
        <div>
          <h2>Jump straight to an answer</h2>
          <p>Search the guides and articles instead of following the stages.</p>
        </div>
        <Link className="button" href="/search">
          Search the library
        </Link>
      </section>
    </>
  );
}
