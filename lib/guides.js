import { querySections } from "./content/articles-queries";
import { core } from "./content/core";
import { more } from "./content/more";
import { extra } from "./content/extra";
import { expansions } from "./content/expanded";
import { related } from "./links";

export const topics = {
  hosting: { title: "Vercel deployments and operations", blurb: "Deploy Next.js projects, troubleshoot production issues, manage previews and caching, and understand Vercel operations." },
  seo: { title: "SEO for Vercel-hosted sites", blurb: "Configure metadata, canonical URLs, sitemaps, and Google indexing for a site deployed on Vercel." },
  nextjs: { title: "Next.js setup for Vercel deployments", blurb: "Understand the Next.js features, application settings, and deployment choices that affect a project running on Vercel." },
};

export const LINK = /\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g;

export const guides = [...core, ...more, ...extra].map((guide) => ({
  ...guide,
  body: [...guide.body, ...(expansions[guide.slug] || []).map(([h, p]) => ({ h, p }))],
  related: related[guide.slug] || [],
}));

function validateGuides() {
  const slugs = new Set(guides.map((guide) => guide.slug));
  const titles = new Set();
  const descriptions = new Set();

  for (const guide of guides) {
    const fail = (message) => {
      throw new Error(`Guide "${guide.slug}": ${message}`);
    };
    if (!guide.slug || !guide.title?.trim() || !guide.description?.trim()) fail("missing slug, title, or description");
    if (!topics[guide.category]) fail("unknown category");
    if (titles.has(guide.title)) fail("duplicate title");
    if (descriptions.has(guide.description)) fail("duplicate description");
    titles.add(guide.title);
    descriptions.add(guide.description);

    const seen = new Set();
    for (const slug of guide.related) {
      if (!slugs.has(slug)) fail(`related slug "${slug}" does not exist`);
      if (slug === guide.slug) fail("cannot link to itself as a related guide");
      if (seen.has(slug)) fail(`duplicate related slug "${slug}"`);
      seen.add(slug);
    }

    for (const block of guide.body) {
      for (const text of [block.p, ...(block.ul || [])]) {
        for (const match of (text || "").matchAll(LINK)) {
          if (!slugs.has(match[1])) fail(`inline link to missing guide "${match[1]}"`);
        }
      }
    }
  }
}

for (const guide of guides) {
  guide.body = [...guide.body, ...(querySections[guide.slug] ?? []).flatMap(([h, p]) => [{ h }, { p }])];
}

validateGuides();
