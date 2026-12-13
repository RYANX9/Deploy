"use client";

import "./globals.css";

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body>
        <main className="status-page">
          <div className="container">
            <h1>We could not load this page.</h1>
            <p className="lead">Something went wrong on our side. Try again in a moment.</p>
            <div className="hero-actions">
              <button type="button" className="button" onClick={() => reset()}>
                Try again
              </button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
