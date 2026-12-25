"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "./brand-mark";
import SearchDialog from "./search-dialog";
import { CloseIcon, MenuIcon, SearchIcon } from "./icons";

const navLinks = [
  { href: "/start", label: "Start here" },
  { href: "/guides", label: "Guides" },
  { href: "/articles", label: "Articles" },
  { href: "/compare", label: "Compare" },
];

const menuGroups = [
  { title: "Learn", links: navLinks },
  {
    title: "Topics",
    links: [
      { href: "/topics/hosting", label: "Vercel deployments and operations" },
      { href: "/topics/nextjs", label: "Next.js setup" },
      { href: "/topics/seo", label: "SEO for Vercel sites" },
    ],
  },
];

export default function SiteHeader({ entries }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(event) {
      const target = event.target;
      const editing =
        target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const commandK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !editing && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (!commandK && !slash) return;
      event.preventDefault();
      setMenuOpen(false);
      setSearchOpen(true);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  function openSearch() {
    setMenuOpen(false);
    setSearchOpen(true);
  }

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header-row">
          <Link href="/" className="wordmark" aria-label="Deploy, home">
            <BrandMark />
            <span className="wordmark-name">Deploy</span>
            <span className="wordmark-tag">Next.js on Vercel</span>
          </Link>
          <nav className="primary-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="primary-link"
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button type="button" className="search-button" aria-haspopup="dialog" onClick={openSearch}>
              <SearchIcon />
              <span>Search</span>
              <kbd>/</kbd>
            </button>
            <button
              type="button"
              className="menu-button"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
              <span className="visually-hidden">{menuOpen ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
        <div id="site-menu" className="menu-panel" data-open={menuOpen} inert={!menuOpen}>
          <div className="menu-panel-inner">
            <div className="container menu-grid">
              {menuGroups.map((group) => (
                <nav key={group.title} className="menu-group" aria-label={group.title}>
                  <h2>{group.title}</h2>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={() => setMenuOpen(false)}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
        </div>
      </header>
      <SearchDialog entries={entries} open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
