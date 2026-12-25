import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "The page you're looking for could not be found. Browse Deploy guides and articles about Next.js on Vercel.",
};

export default function NotFound() {
  return (
    <div className="status-page">
      <div className="container">
        <h1>This page is not on the map.</h1>
        <p className="lead">The link may be outdated, or the page may have moved. Search the guides or start from the learning path.</p>
        <div className="hero-actions">
          <Link className="button" href="/guides">
            Browse guides
          </Link>
          <Link className="text-link draw-link" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
