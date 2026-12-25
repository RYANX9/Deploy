import Link from "next/link";
import Breadcrumbs from "../../components/breadcrumbs";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: "Learn what Deploy covers, how the independent guide library is organized, and where to verify current Vercel platform details.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <div className="container page-header">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        <h1 className="page-title">A practical guide library for deploying with Vercel.</h1>
      </div>
      <article className="container prose-page section">
        <p>
          Deploy is an independent educational website focused on deploying, configuring, and maintaining Next.js websites on Vercel. It brings related tasks into one place: the first deployment, production settings, custom domains, preview workflows, troubleshooting, and search visibility.
        </p>
        <p>
          This site is not operated by or affiliated with Vercel. Product names, dashboard labels, plan details, and platform behavior can change. When a guide requires an action in an external product, it links to that product workflow at the point where the action is needed, rather than adding a general documentation list to every page.
        </p>
        <p>
          The guides are educational material, not official Vercel support. Dashboard paths and settings can vary by project or account, so confirm the details shown in your own Vercel account before changing production settings.
        </p>
        {process.env.NEXT_PUBLIC_CONTACT_EMAIL ? (
          <p>
            Found an outdated instruction? Send a note to{" "}
            <a className="prose-link" href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>
              {process.env.NEXT_PUBLIC_CONTACT_EMAIL}
            </a>
            .
          </p>
        ) : null}
        <h2>Where to start</h2>
        <p>
          <Link className="prose-link" href="/start">
            Follow the Vercel deployment learning path
          </Link>{" "}
          for a guided sequence, or browse the{" "}
          <Link className="prose-link" href="/guides">
            Vercel deployment guides
          </Link>{" "}
          to solve a specific problem. You can also{" "}
          <Link className="prose-link" href="/search">
            search the library
          </Link>
          .
        </p>
      </article>
    </>
  );
}
