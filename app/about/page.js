import Link from "next/link";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "About", description: "Learn what Deploy covers, how the independent guide library is organized, and where to verify current Vercel platform details.", path: "/about" });

export default function About() {
  return (
    <div className="c page-shell">
      <h1 className="d" style={{ maxWidth: 800 }}>A practical guide library for deploying with Vercel.</h1>
      <div style={{ maxWidth: 700, marginTop: 34 }}>
        <p className="p">Deploy is an independent educational website focused on deploying, configuring, and maintaining Next.js websites on Vercel. It brings related tasks into one place: the first deployment, production settings, custom domains, preview workflows, troubleshooting, and search visibility.</p>
        <p className="p">This site is not operated by or affiliated with Vercel. Product names, dashboard labels, plan details, and platform behavior can change. When a guide requires an action in an external product, it links to that product workflow or dashboard at the point where the action is needed; it does not add a generic documentation link list to every page.</p>
        <p className="p">The guides are educational material, not official Vercel support. Dashboard paths and settings can vary by project or account, so confirm the details shown in your own Vercel account before changing production settings.</p>
        {process.env.NEXT_PUBLIC_CONTACT_EMAIL ? <p className="p">Found an outdated instruction? Send a note to <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`} style={{ textDecoration: "underline" }}>{process.env.NEXT_PUBLIC_CONTACT_EMAIL}</a>.</p> : null}
      </div>
      <div style={{ maxWidth: 700, marginTop: 38 }}>
        <h2 className="p b" style={{ fontSize: 20 }}>Where to start</h2>
        <p className="p"><Link href="/start" style={{ textDecoration: "underline" }}>Follow the Vercel deployment learning path</Link> for a guided sequence, or browse the <Link href="/guides" style={{ textDecoration: "underline" }}>Vercel deployment guides</Link> to solve a specific problem. You can also <Link href="/search" style={{ textDecoration: "underline" }}>search the library</Link>.</p>
      </div>
    </div>
  );
}
