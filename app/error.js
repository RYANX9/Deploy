"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ reset }) {
  useEffect(() => {
    // Keep technical details out of the interface; the framework handles server logging.
  }, []);

  return (
    <main className="status-page">
      <div className="status-inner">
        <p className="status-code">SOMETHING WENT WRONG</p>
        <h1 className="status-title">This page couldn’t load.</h1>
        <p className="status-copy">There was a temporary problem loading this page. Try again, or return to the homepage.</p>
        <div className="status-actions">
          <button className="btn status-button" onClick={() => reset()}>Try again</button>
          <Link className="status-secondary" href="/">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
