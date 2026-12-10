import Link from "next/link";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Is Vercel the right host for your Next.js app?", description: "Understand when Vercel, a Node.js server, Docker, or static hosting fits a Next.js project, and what trade-offs to check before choosing.", path: "/compare" });

const rows = [
  ["Vercel", "A managed deployment platform with a workflow built around Git, previews, and production deployments.", "You want a managed path for a Next.js application and are comfortable with the platform's features, limits, and plan terms."],
  ["Managed Node.js hosting", "Run the Next.js application on a Node.js server managed by a hosting provider.", "You need a conventional server runtime or provider-specific controls and are prepared to check how Next.js features are supported."],
  ["Docker or container hosting", "Package the application and its runtime into a container image.", "You want a portable container workflow and can manage the container platform, runtime configuration, and operations."],
  ["Static hosting", "Serve generated HTML, CSS, JavaScript, and assets without a Next.js server at request time.", "Your application fits the limitations of static export and does not depend on features that require a server."],
];

export default function Compare() {
  return (
    <div className="c page-shell">
      <h1 className="d" style={{ maxWidth: 850 }}>Is Vercel the right place to deploy your Next.js app?</h1>
      <p className="page-intro">This site focuses on deploying with Vercel, but Vercel is not automatically the right choice for every application. The best fit depends on the Next.js features you use, how much infrastructure you want to manage, and the control your project needs.</p>
      <div className="scroll" style={{ marginTop: 42 }}>
        <table>
          <thead><tr><th>Approach</th><th>How it works</th><th>Consider it when</th></tr></thead>
          <tbody>{rows.map(([name, how, fit]) => <tr key={name}><td className="b">{name}</td><td>{how}</td><td>{fit}</td></tr>)}</tbody>
        </table>
      </div>
      <section style={{ marginTop: 56, maxWidth: 760 }}>
        <h2 className="p b" style={{ fontSize: 22 }}>Check your app before choosing</h2>
        <p className="p">List the features the application depends on, including server rendering, route handlers, image optimization, middleware, caching, and scheduled work. Then compare that list with the current support and operational model of each platform. A workflow that is convenient for a static site may not fit an application that needs a running server.</p>
        <p className="p">For the Vercel workflow, start with the <Link href="/guides/deploy-nextjs-vercel" style={{ textDecoration: "underline" }}>Next.js deployment guide</Link>. For alternatives, see how to <Link href="/guides/deploy-nextjs-docker" style={{ textDecoration: "underline" }}>run a Next.js app with Docker</Link>, <Link href="/guides/nextjs-static-export" style={{ textDecoration: "underline" }}>export a static site</Link>, or <Link href="/guides/move-nextjs-site-from-vercel" style={{ textDecoration: "underline" }}>move a site away from Vercel</Link>.</p>
      </section>
    </div>
  );
}
