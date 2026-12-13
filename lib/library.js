import { articles } from "./articles";
import { guides, topics } from "./guides";

export function metaFor(href) {
  const [, section, slug] = href.split("/");
  if (section === "guides") {
    const guide = guides.find((item) => item.slug === slug);
    return guide ? `${guide.minutes} min` : undefined;
  }
  if (section === "articles") {
    const article = articles.find((item) => item.slug === slug);
    return article ? `${article.minutes} min` : undefined;
  }
  if (section === "topics" && topics[slug]) {
    return `${guides.filter((guide) => guide.category === slug).length} guides`;
  }
  return undefined;
}
