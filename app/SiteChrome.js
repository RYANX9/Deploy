"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "./BrandMark";

const menuGroups = [
  {
    title: "Learn",
    links: [
      { href: "/start", label: "Start here", detail: "A guided path from your first project to production." },
      { href: "/guides", label: "Deployment guides", detail: "Follow a practical walkthrough for one Vercel task." },
      { href: "/articles", label: "Articles", detail: "Understand the choices behind a reliable deployment." },
      { href: "/compare", label: "Compare hosts", detail: "See how Vercel stacks up against other options." },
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

const headerLinks = [
  { href: "/start", label: "Start here" },
  { href: "/guides", label: "Guides" },
  { href: "/articles", label: "Articles" },
  { href: "/compare", label: "Compare" },
];

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuReady, setMenuReady] = useState(false);
  const toggleRef = useRef(null);
  const searchToggleRef = useRef(null);
  const searchInputRef = useRef(null);

  // Close everything when the route changes.
  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Allow the menu to scroll internally only AFTER its open animation ends (avoids a flashing scrollbar).
  useEffect(() => {
    if (!open) { setMenuReady(false); return; }
    const timer = setTimeout(() => setMenuReady(true), 360);
    return () => clearTimeout(timer);
  }, [open]);

  // Soft shadow under the sticky header only after the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes menu / search; "/" and Cmd/Ctrl+K jump to search.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (searchOpen) {
          setSearchOpen(false);
          requestAnimationFrame(() => searchToggleRef.current?.focus());
        } else if (open) {
          setOpen(false);
          requestAnimationFrame(() => toggleRef.current?.focus());
        }
        return;
      }
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const hotkey = ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") || (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey);
      if (hotkey) {
        event.preventDefault();
        setOpen(false);
        setSearchOpen(true);
        requestAnimationFrame(() => searchInputRef.current?.focus());
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, searchOpen]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const closeMenu = () => setOpen(false);
  const toggleMenu = () => {
    setSearchOpen(false);
    setOpen((value) => !value);
  };
  const toggleSearch = () => {
    setOpen(false);
    setSearchOpen((value) => !value);
  };
  const isActive = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="site-frame">
      <a href="#main" className="skip">Skip to content</a>
      <div className="site-shell">
        {/* Menu + header are ONE sticky unit: the menu opens at the top of the screen wherever you
            are scrolled, and the header and the page content below it are pushed down. */}
        <div className={`top-wrap ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
          <nav id="site-navigation" className={`push-menu ${open ? "push-menu-open" : ""} ${menuReady ? "push-menu-ready" : ""}`} aria-hidden={!open} aria-label="Main navigation">
            <div className="push-menu-clip">
              <div className="c push-menu-inner">
                <div className="push-menu-groups">
                  {menuGroups.map((group) => (
                    <section className="push-menu-group" key={group.title} aria-label={group.title}>
                      <h2>{group.title}</h2>
                      {group.links.map((item) => (
                        <Link key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={closeMenu}>
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <header className="top">
            <div className="c top-inner">
              <Link href="/" className="brand" aria-label="Deploy home">
                <BrandMark />
                <span className="brand-lockup"><strong>Deploy</strong></span>
              </Link>
              <form
                className={`navbar-search ${searchOpen ? "is-open" : ""}`}
                action="/search"
                method="get"
                role="search"
                onSubmit={() => setSearchOpen(false)}
              >
                <label className="visually-hidden" htmlFor="navbar-search-input">Search all guides and articles</label>
                <svg className="navbar-search-icon" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="m12.5 12.5 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                <input ref={searchInputRef} id="navbar-search-input" type="search" name="q" placeholder="Search guides, tasks, errors…" autoComplete="off" enterKeyHint="search" />
                <kbd aria-hidden="true">/</kbd>
                <button type="button" className="navbar-search-close" aria-label="Close search" onClick={toggleSearch}>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                </button>
              </form>
              <div className="header-actions">
                {headerLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="header-link" aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
                ))}
                <button
                  ref={searchToggleRef}
                  className="search-toggle"
                  type="button"
                  aria-label="Open search"
                  aria-expanded={searchOpen}
                  onClick={toggleSearch}
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="m12.5 12.5 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                </button>
                <button
                  ref={toggleRef}
                  className="menu-toggle"
                  type="button"
                  aria-label={open ? "Close navigation" : "Open navigation"}
                  aria-expanded={open}
                  aria-controls="site-navigation"
                  onClick={toggleMenu}
                >
                  <span className={`menu-mark ${open ? "menu-mark-open" : ""}`} aria-hidden="true"><i /><i /></span>
                </button>
              </div>
            </div>
          </header>
        </div>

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