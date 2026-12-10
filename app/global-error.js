"use client";

import { useEffect } from "react";

export default function GlobalError({ reset }) {
  useEffect(() => {
    // Technical exception details are intentionally not rendered to visitors.
  }, []);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", color: "#111", background: "#fff" }}>
        <main style={{ maxWidth: 1120, margin: "0 auto", padding: "100px 28px 120px", minHeight: "55vh" }}>
          <p style={{ fontSize: 12, letterSpacing: ".1em", color: "#666" }}>TEMPORARY PROBLEM</p>
          <h1 style={{ fontSize: "clamp(38px, 6vw, 58px)", letterSpacing: "-.04em", margin: "18px 0" }}>We couldn’t load this page.</h1>
          <p style={{ color: "#666", fontSize: 17, lineHeight: 1.6, maxWidth: 560 }}>Something went wrong on our side. Please try again in a moment.</p>
          <button onClick={() => reset()} style={{ marginTop: 24, padding: "14px 20px", background: "#111", color: "#fff", border: 0, borderRadius: 5, fontWeight: 600, cursor: "pointer" }}>Try again</button>
        </main>
      </body>
    </html>
  );
}
