import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "The page you're looking for could not be found. Browse Deploy guides and articles about Next.js on Vercel.",
};

export default function NotFound() {
  return (
    <main className="status-page">
      <div className="status-inner">
        <p className="status-code">404 · PAGE NOT FOUND</p>
        <h1 className="status-title">This page isn’t here.</h1>
        <p className="status-copy">The link may be outdated, or the page may have moved. Find what you need in the guides and articles.</p>
        <div className="status-actions">
          <Link className="btn" href="/guides">Explore guides</Link>
          <Link className="status-secondary" href="/">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
