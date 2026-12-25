"use client";

import { useEffect, useState } from "react";

export default function RouteToc({ items }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!headings.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        setActiveId(visible[0].target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  const list = (
    <ol className="rail toc-rail">
      {items.map((item) => {
        const current = item.id === activeId;
        return (
          <li key={item.id} data-current={current}>
            <a href={`#${item.id}`} aria-current={current ? "location" : undefined}>
              {item.title}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <details className="toc-mobile">
        <summary>On this page</summary>
        <nav aria-label="On this page">{list}</nav>
      </details>
      <nav className="toc-desktop" aria-label="On this page">
        {list}
      </nav>
    </>
  );
}
