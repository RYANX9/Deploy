"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";
import { usePathname, useRouter } from "next/navigation";
import { guides } from "../lib/guides";
import { articles } from "../lib/articles";

const nav = [
  { href: "/start", label: "Start here" },
  { href: "/guides", label: "Guides" },
  { href: "/articles", label: "Articles" },
  { href: "/compare", label: "Compare" },
];

const library = [
  ...guides.map((g) => ({
    title: g.title,
    description: g.description,
    href: `/guides/${g.slug}`,
    type: "Guide",
    terms: `${g.category} ${g.intro || ""} ${(g.body || [])
      .map((p) => `${p.h || ""} ${p.p || ""} ${(p.ul || []).join(" ")}`)
      .join(" ")}`,
  })),
  ...articles.map((a) => ({
    title: a.title,
    description: a.description,
    href: `/articles/${a.slug}`,
    type: "Article",
    terms: `${a.category} ${a.intro || ""} ${(a.sections || []).flat().join(" ")}`,
  })),
];

const popular = [
  { title: "Deploy a Next.js site", href: "/guides/deploy-nextjs-vercel" },
  { title: "Connect a custom domain", href: "/guides/vercel-custom-domain" },
  { title: "Environment variables", href: "/guides/nextjs-environment-variables-vercel" },
];

function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Deploy home">
      <BrandMark className="logo-mark" />
      Deploy
    </Link>
  );
}

export default function Chrome({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const searchRef = useRef(null);
  const menuBtnRef = useRef(null);

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return library
      .map((item) => {
        const title = item.title.toLowerCase();
        const hay = `${item.description} ${item.terms}`.toLowerCase();
        const score = terms.reduce(
          (s, t) => s + (title.includes(t) ? 5 : 0) + (hay.includes(t) ? 1 : 0),
          0
        );
        return { ...item, score };
      })
      .filter((i) => i.score > 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
      .slice(0, 7);
  }, [query]);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchRef.current?.focus();
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      const typing =
        t instanceof HTMLElement &&
        (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen(true);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        if (searchOpen) {
          setSearchOpen(false);
        } else if (menuOpen) {
          setMenuOpen(false);
          menuBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, menuOpen]);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="site-header">
        <div className="wrap header-row">
          <Logo />
          <nav className="nav-desktop" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href || pathname.startsWith(item.href + "/") ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-haspopup="dialog"
            >
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`drawer-backdrop${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <aside className={`drawer${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <div className="drawer-head">
          <Logo />
          <button type="button" className="dialog-close" onClick={() => setMenuOpen(false)}>
            Close
          </button>
        </div>
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
            style={{ textAlign: "left", padding: "0.7rem 0", fontSize: "1.125rem", fontWeight: 600 }}
          >
            Search
          </button>
        </nav>
      </aside>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo />
              <p>Independent guides for deploying and maintaining Next.js sites on Vercel.</p>
            </div>
            <div className="footer-col">
              <h2>Learn</h2>
              <Link href="/start">Start here</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/articles">Articles</Link>
              <button type="button" onClick={() => setSearchOpen(true)}>
                Search
              </button>
            </div>
            <div className="footer-col">
              <h2>Common tasks</h2>
              <Link href="/guides/deploy-nextjs-vercel">First deploy</Link>
              <Link href="/guides/vercel-custom-domain">Custom domain</Link>
              <Link href="/guides/nextjs-environment-variables-vercel">Env variables</Link>
              <Link href="/guides/vercel-preview-deployments">Previews</Link>
            </div>
            <div className="footer-col">
              <h2>Site</h2>
              <Link href="/about">About</Link>
              <Link href="/compare">Compare hosts</Link>
            </div>
          </div>
          <div className="footer-base">
            <span>Independent educational resource. Not affiliated with Vercel.</span>
            <span>© {new Date().getFullYear()} Deploy</span>
          </div>
        </div>
      </footer>

      {searchOpen && (
        <div
          className="dialog-root"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <section className="dialog" role="dialog" aria-modal="true" aria-label="Search">
            <form className="dialog-head" onSubmit={submitSearch}>
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides and articles…"
                aria-label="Search"
                autoComplete="off"
              />
              <button type="button" className="dialog-close" onClick={() => setSearchOpen(false)}>
                Esc
              </button>
            </form>
            <div className="dialog-list" aria-live="polite">
              {query.trim() ? (
                results.length ? (
                  results.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="dialog-item"
                      onClick={() => setSearchOpen(false)}
                    >
                      <span className="tag">{item.type}</span>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </Link>
                  ))
                ) : (
                  <p className="dialog-empty">No matches. Try “domain”, “preview”, or “deploy”.</p>
                )
              ) : (
                <>
                  <p className="dialog-empty" style={{ textAlign: "left", paddingBottom: "0.25rem" }}>
                    Common tasks
                  </p>
                  {popular.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="dialog-item"
                      onClick={() => setSearchOpen(false)}
                    >
                      <strong>{item.title}</strong>
                    </Link>
                  ))}
                </>
              )}
            </div>
            <div className="dialog-foot">
              <span>Search the full library</span>
              <span>
                <kbd>Enter</kbd> all results · <kbd>Esc</kbd> close
              </span>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
