"use client";

import Link from "next/link";

export default function ErrorPage({ reset }) {
  return (
    <div className="status-page">
      <div className="container">
        <h1>This page could not load.</h1>
        <p className="lead">There was a temporary problem. Try again, or return to the home page.</p>
        <div className="hero-actions">
          <button type="button" className="button" onClick={() => reset()}>
            Try again
          </button>
          <Link className="text-link draw-link" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
