import Link from "next/link";
import BrandMark from "./brand-mark";

const columns = [
  {
    title: "Learn",
    links: [
      ["/start", "Learning path"],
      ["/guides", "Guides"],
      ["/articles", "Articles"],
      ["/compare", "Compare hosting"],
    ],
  },
  {
    title: "Topics",
    links: [
      ["/topics/hosting", "Operations"],
      ["/topics/nextjs", "Next.js setup"],
      ["/topics/seo", "SEO"],
    ],
  },
  {
    title: "Site",
    links: [
      ["/about", "About"],
      ["/privacy", "Privacy"],
      ["/terms", "Terms"],
      ["/cookies", "Cookies"],
      ["/disclaimer", "Disclaimer"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="wordmark" aria-label="Deploy, home">
            <BrandMark />
            <span>Deploy</span>
          </Link>
          <p>Independent guides for deploying, configuring, and maintaining Next.js sites on Vercel.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Deploy. Independent educational resource. Not affiliated with or endorsed by Vercel.</p>
      </div>
    </footer>
  );
}
