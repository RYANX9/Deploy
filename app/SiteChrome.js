"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";

const menuGroups = [
  {
    title: "Learn",
    links: [
      { href: "/start", label: "Start here", detail: "A guided path from your first project to production." },
      { href: "/guides", label: "Deployment guides", detail: "Follow a practical walkthrough for one Vercel task." },
      { href: "/articles", label: "Articles", detail: "Understand the choices behind a reliable deployment." },
    ],
  },
  {
    title: "Build on Vercel",
    links: [
      { href: "/guides/deploy-nextjs-vercel", label: "First deployment", detail: "Import a Next.js repository and publish it." },
      { href: "/guides/vercel-custom-domain", label: "Custom domains", detail: "Connect a domain and configure DNS." },
      { href: "/guides/nextjs-environment-variables-vercel", label: "Environment variables", detail: "Set values for preview and production." },
    ],
  },
  {
    title: "Improve & maintain",
    links: [
      { href: "/guides/vercel-preview-deployments", label: "Preview deployments", detail: "Review changes before they reach production." },
      { href: "/guides/rollback-vercel-deployment", label: "Rollback a deployment", detail: "Recover when a production release goes wrong." },
      { href: "/topics/seo", label: "SEO for Vercel sites", detail: "Prepare pages for crawling and search." },
    ],
  },
];

export default function SiteChrome({ children }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        requestAnimationFrame(() => toggleRef.current?.focus());
      }
      if (event.key === "Tab") {
        const items = panelRef.current?.querySelectorAll("a[href]");
        if (!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <div className="site-frame">
      <nav id="site-navigation" className={`push-menu ${open ? "push-menu-open" : ""}`} ref={panelRef} aria-hidden={!open} aria-label="Main navigation">
        <div className="c push-menu-inner">
          <div className="push-menu-groups">
            {menuGroups.map((group, index) => (
              <section className="push-menu-group" key={group.title} aria-label={group.title}>
                <h2>{group.title}</h2>
                {group.links.map((item, itemIndex) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    ref={index === 0 && itemIndex === 0 ? firstLinkRef : undefined}
                    onClick={closeMenu}
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </section>
            ))}
          </div>
        </div>
      </nav>

      <div className={`site-shell ${open ? "site-shell-open" : ""}`}>
        <a href="#main" className="skip">Skip to content</a>
        <header className="top">
          <div className="c top-inner">
            <Link href="/" className="brand" aria-label="Deploy home">
              <BrandMark />
              <span className="brand-lockup"><strong>Deploy</strong></span>
            </Link>
            <form className="navbar-search" action="/search" method="get" role="search">
              <label className="visually-hidden" htmlFor="navbar-search-input">Search all guides and articles</label>
              <svg className="navbar-search-icon" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="m12.5 12.5 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <input id="navbar-search-input" type="search" name="q" placeholder="Search guides, tasks, errors…" autoComplete="off" />
              <kbd>Enter</kbd>
            </form>
            <div className="header-actions">
              <Link href="/start" className="header-link">Start here</Link>
              <Link href="/guides" className="header-link">Guides</Link>
              <Link href="/articles" className="header-link">Articles</Link>
              <button
                ref={toggleRef}
                className="menu-toggle"
                type="button"
                aria-label={open ? "Close navigation" : "Open navigation"}
                aria-expanded={open}
                aria-controls="site-navigation"
                onClick={() => setOpen((value) => !value)}
              >
                <span className={`menu-mark ${open ? "menu-mark-open" : ""}`} aria-hidden="true"><i /><i /></span>
              </button>
            </div>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="ft">
          <div className="c footer-inner">
            <div className="footer-minimal">
              <Link href="/" className="brand" aria-label="Deploy home"><BrandMark /><span className="brand-lockup"><strong>Deploy</strong></span></Link>
              <nav className="footer-links" aria-label="Footer">
                <Link href="/guides">Guides</Link><Link href="/articles">Articles</Link><Link href="/about">About</Link>
                <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/disclaimer">Disclaimer</Link>
              </nav>
            </div>
            <div className="footer-bottom"><span>© {new Date().getFullYear()} Deploy</span><span>Independent educational resource. Not affiliated with or endorsed by Vercel.</span></div>
          </div>
        </footer>
      </div>
    </div>
  );
}