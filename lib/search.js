const CLEAN_LINK = /\[\[[a-z0-9-]+\|([^\]]+)\]\]/g;

function plain(text) {
  return (text ?? "").replace(CLEAN_LINK, "$1");
}

function joinText(parts) {
  return parts.filter(Boolean).map(plain).join(" ");
}

const pageEntries = [
  { type: "Page", title: "Learning path", description: "A staged path from creating a project to configuring production, domains, search, previews, and releases.", href: "/start", text: "start learning path stages deploy" },
  { type: "Page", title: "Compare hosting options", description: "When Vercel fits a Next.js app, and when Docker, Node.js hosting, or static hosting may be a better match.", href: "/compare", text: "compare hosting vercel docker static node" },
  { type: "Page", title: "About Deploy", description: "What this independent guide library covers and where to verify current platform details.", href: "/about", text: "about independent" },
  { type: "Page", title: "Privacy policy", description: "How Deploy handles information, search requests, hosting logs, and third-party services.", href: "/privacy", text: "privacy" },
  { type: "Page", title: "Terms of use", description: "Terms for using Deploy's independent educational guides and articles.", href: "/terms", text: "terms" },
  { type: "Page", title: "Cookie policy", description: "How cookies and similar technologies may be used by Deploy and its service providers.", href: "/cookies", text: "cookies" },
  { type: "Page", title: "Disclaimer", description: "Limitations, third-party trademarks, and educational information on Deploy.", href: "/disclaimer", text: "disclaimer trademarks" },
];

export function buildEntries({ guides, articles, topics, full = false }) {
  const guideEntries = guides.map((guide) => ({
    type: "Guide",
    title: guide.title,
    description: guide.description,
    href: `/guides/${guide.slug}`,
    meta: `${guide.minutes} min`,
    text: joinText(
      full
        ? guide.body.flatMap((block) => [block.h, block.p, ...(block.ul || []), ...[block.code ?? []].flat()])
        : guide.body.map((block) => block.h),
    ),
  }));

  const articleEntries = articles.map((article) => ({
    type: "Article",
    title: article.title,
    description: article.description,
    href: `/articles/${article.slug}`,
    meta: `${article.minutes} min`,
    text: joinText(full ? [article.intro, ...article.sections.flat()] : article.sections.map(([heading]) => heading)),
  }));

  const topicEntries = Object.entries(topics).map(([slug, topic]) => ({
    type: "Topic",
    title: topic.title,
    description: topic.blurb,
    href: `/topics/${slug}`,
    text: topic.blurb,
  }));

  return [...guideEntries, ...articleEntries, ...topicEntries, ...pageEntries];
}

export function search(entries, query, limit = Infinity) {
  const terms = (query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  const scored = [];
  for (const entry of entries) {
    const title = entry.title.toLowerCase();
    const description = (entry.description || "").toLowerCase();
    const text = (entry.text || "").toLowerCase();
    let score = 0;
    let matched = true;

    for (const term of terms) {
      const inTitle = title.includes(term);
      const inDescription = description.includes(term);
      const inText = text.includes(term);
      if (!inTitle && !inDescription && !inText) {
        matched = false;
        break;
      }
      score += (inTitle ? 8 : 0) + (inDescription ? 3 : 0) + (inText ? 1 : 0);
    }

    if (matched) scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map(({ entry }) => entry);
}
