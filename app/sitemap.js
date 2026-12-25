import { articles } from "../lib/articles";
import { guides, topics } from "../lib/guides";
import { SITE_URL } from "../lib/site";

export default function sitemap() {
  const paths = [
    "", "/start", "/guides", "/articles", "/compare", "/hosting", "/about",
    ...Object.keys(topics).map((topic) => `/topics/${topic}`),
    ...guides.map((guide) => `/guides/${guide.slug}`),
    ...articles.map((article) => `/articles/${article.slug}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
