"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";

const suggestions = [
  { label: "Deploy a Next.js project", href: "/guides/deploy-nextjs-vercel" },
  { label: "Connect a custom domain", href: "/guides/vercel-custom-domain" },
  { label: "Configure environment variables", href: "/guides/nextjs-environment-variables-vercel" },
  { label: "Recover from a bad release", href: "/guides/rollback-vercel-deployment" },
];

function scoreItem(item, query) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return 0;
  const title = item.title.toLowerCase();
  const description = item.description.toLowerCase();
  const text = item.searchText.toLowerCase();
  if (!words.every((word) => text.includes(word))) return -1;
  return words.reduce((score, word) => score + (title.includes(word) ? 8 : 0) + (description.includes(word) ? 3 : 0) + 1, 0);
}

export default function GlobalSearch({ items = [], onOpen }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const resultRefs = useRef([]);
  const triggerRef = useRef(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return items
      .map((item) => ({ ...item, score: scoreItem(item, query) }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
      .slice(0, 7);
  }, [items, query]);

  useEffect(() => {
    const handleShortcut = (event) => {
      const target = event.target;
      const isTyping = target instanceof HTMLElement && (
        target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      );
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpen?.();
        setOpen(true);
      } else if (event.key === "/" && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        onOpen?.();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [onOpen]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const handleEscape = (event) => {
      if (event.key === "Escape") closeSearch();
      if (event.key === "Tab") {
        const panel = document.querySelector(".search-dialog");
        const focusable = panel?.querySelectorAll('input,button,a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!query.trim()) return;
    results.slice(0, 4).forEach((item) => router.prefetch(item.href));
  }, [query, results, router]);

  useEffect(() => {
    resultRefs.current[activeIndex]?.scrollIntoView?.({ block: "nearest" });
  }, [activeIndex]);

  function closeSearch() {
    setOpen(false);
    setQuery("");
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  function openSearch() {
    onOpen?.();
    setOpen(true);
  }

  function handleInputKeyDown(event) {
    if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      router.push(results[activeIndex].href);
      closeSearch();
    }
  }

  return (
    <>
      <button ref={triggerRef} type="button" className="header-search" onClick={openSearch} aria-haspopup="dialog" aria-expanded={open}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.7" cy="8.7" r="5.7" /><path d="m13 13 4 4" /></svg>
        <span>Search</span>
        <kbd>⌘ K</kbd>
      </button>

      {open && typeof document !== "undefined" && createPortal((
        <div className="search-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeSearch(); }}>
          <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="global-search-title">
            <h2 id="global-search-title" className="visually-hidden">Search the Vercel guide library</h2>
            <div className="search-dialog-input-wrap">
              <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.7" cy="8.7" r="5.7" /><path d="m13 13 4 4" /></svg>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search deployment guides and tasks…"
                aria-label="Search deployment guides and tasks"
                aria-controls="global-search-results"
                aria-activedescendant={results.length ? `search-result-${activeIndex}` : undefined}
                autoComplete="off"
              />
              <button type="button" className="search-close" onClick={closeSearch}>Esc</button>
            </div>
            <div className="search-dialog-body" id="global-search-results" aria-live="polite">
              {query.trim() ? (
                results.length ? (
                  <>
                    <p className="search-dialog-label">{results.length} matching {results.length === 1 ? "page" : "pages"}</p>
                    <div className="global-search-results" role="listbox" aria-label="Search results">
                      {results.map((item, index) => (
                        <Link
                          ref={(node) => { resultRefs.current[index] = node; }}
                          id={`search-result-${index}`}
                          key={`${item.type}-${item.href}`}
                          href={item.href}
                          role="option"
                          aria-selected={activeIndex === index}
                          className={`global-search-result${activeIndex === index ? " is-active" : ""}`}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={closeSearch}
                          prefetch
                        >
                          <span className="global-result-type">{item.type === "guide" ? "GUIDE" : "ARTICLE"}</span>
                          <span className="global-result-main"><strong>{item.title}</strong><small>{item.description}</small></span>
                          <span className="global-result-time">{item.minutes} min</span>
                        </Link>
                      ))}
                    </div>
                    <Link className="search-all-results" href={`/search?q=${encodeURIComponent(query.trim())}`} onClick={closeSearch}>View all search results</Link>
                  </>
                ) : (
                  <div className="search-no-results"><strong>No matching guides yet</strong><span>Try “domain”, “deployment”, “environment variables”, or “build error”.</span></div>
                )
              ) : (
                <>
                  <p className="search-dialog-label">POPULAR TASKS</p>
                  <div className="search-quick-links">
                    {suggestions.map((item) => <Link href={item.href} key={item.href} onClick={closeSearch}>{item.label}</Link>)}
                  </div>
                  <p className="search-shortcut-help">Type to see matching guides instantly. Use ↑ and ↓ to move through results.</p>
                </>
              )}
            </div>
          </section>
        </div>
      ), document.body)}
    </>
  );
}
