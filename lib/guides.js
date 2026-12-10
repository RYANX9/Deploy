import { core } from "./content/core";
import { more } from "./content/more";
import { related } from "./links";
import { expansions } from "./content/expanded";

export const topics = {
  hosting: { title: "Vercel deployments and operations", blurb: "Deploy Next.js projects, troubleshoot production issues, manage previews and caching, and understand Vercel operations." },
  seo: { title: "SEO for Vercel-hosted sites", blurb: "Configure metadata, canonical URLs, sitemaps, and Google indexing for a site deployed on Vercel." },
  nextjs: { title: "Next.js setup for Vercel deployments", blurb: "Understand the Next.js features, application settings, and deployment choices that affect a project running on Vercel." },
};

export const guides = [...core, ...more].map((g) => ({
  ...g,
  body: [...g.body, ...(expansions[g.slug] || []).map(([h, p]) => ({ h, p }))],
  related: related[g.slug] || [],
}));

export const LINK = /\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g;

// Build-time checks protect real content relationships without imposing arbitrary link quotas.
(function validate() {
  const slugs = new Set(guides.map((guide) => guide.slug));
  const titles = new Set();
  const descriptions = new Set();

  for (const guide of guides) {
    const fail = (message) => { throw new Error(`Guide "${guide.slug}": ${message}`); };
    if (!guide.slug || !guide.title?.trim() || !guide.description?.trim()) fail("missing slug, title, or description");
    if (!topics[guide.category]) fail("unknown category");
    if (titles.has(guide.title)) fail("duplicate title");
    titles.add(guide.title);
    if (descriptions.has(guide.description)) fail("duplicate description");
    descriptions.add(guide.description);

    const relatedSlugs = new Set();
    for (const relatedSlug of guide.related) {
      if (!slugs.has(relatedSlug)) fail(`related slug "${relatedSlug}" does not exist`);
      if (relatedSlug === guide.slug) fail("cannot link to itself as a related guide");
      if (relatedSlugs.has(relatedSlug)) fail(`duplicate related slug "${relatedSlug}"`);
      relatedSlugs.add(relatedSlug);
    }

    for (const block of guide.body) {
      for (const text of [block.p, ...(block.ul || [])]) {
        if (!text) continue;
        for (const match of text.matchAll(LINK)) {
          if (!slugs.has(match[1])) fail(`inline link to missing guide "${match[1]}"`);
        }
      }
    }
  }
})();
