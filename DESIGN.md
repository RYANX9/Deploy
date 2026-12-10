# Design direction — Deploy

## Thesis

A calm, precise technical reading site for developers deploying Next.js on Vercel. Feels like a single well-edited reference manual: cool stone surfaces, clear hierarchy, no marketing noise. One continuous system across every page.

## Audience and context

Developers and small teams setting up or maintaining Next.js apps on Vercel. Often mid-task, scanning for a concrete answer. Desktop and laptop first; mobile must remain usable.

## Primary job

Get the reader to the right walkthrough or learning stage as quickly as possible, with enough context to trust the steps.

## Visual world

Cool neutral stone, not warm paper. Quiet, editorial, dense but breathable. Surfaces are flat and honest. Motion is limited to the push-down nav and the primary button arrow. No gradients, glass, glows, or decorative blobs.

## Palette

| Role              | Value     | Use                                      |
|-------------------|-----------|------------------------------------------|
| Onyx              | `#2B2E2F` | Primary text, dark surfaces, code, hero, primary actions |
| Main light        | `#F2F3F3` | Page background                          |
| Secondary surface | `#E7EAEA` | Cards, panels, inputs, TOC               |
| Borders           | `#D0D5D5` | Rules, form borders, dividers            |
| Muted text        | `#687071` | Secondary copy, meta, captions           |

Dark mode is designed separately (near-black surfaces, light text) and follows the same roles.

## Typography

- **Families:** Newsreader (serif, body + display) + JetBrains Mono (labels, meta, code). Max two.
- **Weights:** 400 and 600 only.
- **Sizes:** Three roles — display (clamp ~36–52px), body (17px), small (13–14px).
- **Headings:** Tight leading (~1.05–1.15), slightly negative tracking. No italics.

## Composition

- Content width ~1200px, readable measure for long copy.
- Header: logo left, actions right, sticky.
- Hero: full-bleed Onyx surface, headline + actions left, interactive stack right.
- Interior pages: shared page-shell padding, same title + intro pattern, consistent list rows.
- Footer: four-column grid that collapses cleanly; same brand mark and link language as the header.

## Navigation

Push-down drawer (existing pattern kept). Page content translates down to reveal grouped links on the Onyx surface. Keyboard operable, Escape closes, focus returns to the toggle. Reduced-motion falls back to instant state.

## Signature moments

1. Dark Onyx hero with the interactive 3D page stack.
2. Compact primary button whose arrow slides in on hover.
3. Push-down navigation that treats the whole page as the drawer panel.

## What was removed for cohesion

- All section eyebrows / kickers (anti-slop).
- Warm paper palette and mixed hard-coded colors.
- Inconsistent heading sizes and ad-hoc inline styles where a shared token exists.
- Competing visual languages between home, start, guides, and topic pages.

## Feel

Focused. Trustworthy. Editorial. One designer, one system, one continuous site.


## Homepage layout and mark refinement

- The learning-path preview uses a single flexible content column inside its right-hand panel; no narrow number column is reserved when no number is rendered.
- On small screens, the title and learning-path list stack into one readable column.
- The Deploy mark is a solid white D on a black circle. On the dark footer, a thin white circular outline separates the mark from the background without inverting the D.
