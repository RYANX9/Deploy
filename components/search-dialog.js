"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CloseIcon, SearchIcon } from "./icons";
import { search } from "../lib/search";
import { commonTasks } from "../lib/path";

const tasks = commonTasks.map((task) => ({ type: "Task", title: task.title, description: task.description, href: task.href }));

function ResultLink({ item, onNavigate }) {
  const meta = [item.type, item.meta].filter(Boolean).join(", ");
  return (
    <Link className="search-result" href={item.href} onClick={onNavigate}>
      <span className="search-result-meta">{meta}</span>
      <span className="search-result-title">{item.title}</span>
      {item.description && <span className="search-result-desc">{item.description}</span>}
    </Link>
  );
}

export default function SearchDialog({ entries, open, onClose }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const results = useMemo(() => search(entries, trimmed, 8), [entries, trimmed]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setQuery("");
    onClose();
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) closeDialog();
  }

  function handleKeyDown(event) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = [...(resultsRef.current?.querySelectorAll("a") ?? [])];
    if (!links.length) return;
    event.preventDefault();
    const current = links.indexOf(document.activeElement);
    if (event.key === "ArrowDown") {
      links[Math.min(current + 1, links.length - 1)].focus();
    } else if (current <= 0) {
      inputRef.current?.focus();
    } else {
      links[current - 1].focus();
    }
  }

  const list = trimmed ? results : tasks;

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-labelledby="search-dialog-title"
      onClose={handleClose}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
    >
      <h2 id="search-dialog-title" className="visually-hidden">
        Search Deploy
      </h2>
      <div className="search-dialog-head">
        <form className="search-dialog-form" action="/search" method="get" role="search">
          <SearchIcon className="search-dialog-icon" />
          <input
            ref={inputRef}
            type="search"
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tasks, errors, or settings"
            autoComplete="off"
            enterKeyHint="search"
            aria-label="Search"
          />
        </form>
        <button type="button" className="icon-button" onClick={closeDialog}>
          <CloseIcon />
          <span className="visually-hidden">Close search</span>
        </button>
      </div>
      <div className="search-dialog-results" ref={resultsRef}>
        {!trimmed && <h3 className="search-heading">Common tasks</h3>}
        {trimmed && !results.length && (
          <p className="search-empty">No matches for “{trimmed}”. Try a shorter term, such as domain or preview.</p>
        )}
        {list.length > 0 && (
          <ul className="search-list">
            {list.map((item) => (
              <li key={item.href}>
                <ResultLink item={item} onNavigate={closeDialog} />
              </li>
            ))}
          </ul>
        )}
      </div>
      {trimmed && (
        <div className="search-dialog-foot">
          <Link className="text-link draw-link" href={`/search?q=${encodeURIComponent(trimmed)}`} onClick={closeDialog}>
            See all results
          </Link>
        </div>
      )}
    </dialog>
  );
}
