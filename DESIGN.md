# Design direction: Deploy, the route map

## Thesis

Shipping a Next.js site is a route. A commit leaves the station called Push, passes through Build, and either joins the main line to production or travels a branch to a preview. Deploy shows that route as a transit diagram, so a reader can see where they are before they read a word, and it shows the product itself (a real build log) so the claim is visible at once.

## Mechanism

The first screen shows the output a developer will recognise: a production build log. The next section explains the process as a route, and the route is the navigation. Each station links to the guide for that step. Guides and articles that belong to a station show a route strip with their stage marked, so the reader always knows where they are on the route. One motif, one meaning: a sequence of stops.

## Audience and primary job

Developers mid-task, often on a laptop, sometimes on a phone during a release. Their job: find the guide or fix for the step in front of them and trust the instructions enough to act. Speed of scanning matters more than emotional tone.

## Visual world

Transit diagrams the audience knows by heart: one strong main line, stations as rings, a second colour for the branch, one grotesque typeface, and no decoration. Surfaces are flat paper, with one tinted band for the route. The product appears as a real-looking terminal panel, not as stock imagery. There are no gradients, glass, glows, blobs, or stock photography.

## Palette

| Role | Light | Dark | Use |
|---|---|---|---|
| Paper | `#F4F5F1` | `#111417` | Page background |
| Surface | `#FBFCFA` | `#171C20` | Build log, route band, search dialog |
| Surface sunk | `#E9EBE6` | `#1D2328` | Code blocks, hover fills |
| Ink | `#16191D` | `#ECEEEA` | Headings, main line, the closing band |
| Ink soft | `#3B4249` | `#C4CBC6` | Body copy in guides, lead text |
| Muted | `#5D656D` | `#9AA5A0` | Meta, captions, descriptions |
| Rule | `#D5D9D3` | `#2A3137` | Section and row dividers |
| Rule strong | `#A2AAA5` | `#4C565C` | Stations, borders on controls |
| Route | `#0F7A69` | `#5FCAB5` | The single accent: branch, current stage, status, focus, link hover |
| Route soft | `#DCEFE9` | `#17332E` | Selection, action callouts |

Contrast: body and muted text clear 4.5:1 on paper in both modes. The route colour is used for the branch, the current stage, status, and focus, never as body text on a coloured surface.

## Typography

- Families: Schibsted Grotesk for headings, interface, and reading text. JetBrains Mono for code, the build log, and keys. Monospace is never used as a decorative voice.
- Scale: body 17px, lead 20px, section heading up to about 35px, display up to 78px. Weights 400, 500, 600, and 700.
- Contrast within the type: headings are bold (700 for page and section titles, 600 for subheads). Long-form body copy sits in the softer ink so the headings carry the page.
- Tracking: display -0.03em, headings -0.02em, body at zero. Line length kept near 68ch.
- Headings use balanced wrapping. Body paragraphs use pretty wrapping. Numerals in metadata are tabular.
- No italics, no all-caps labels, no accent on a single headline word, no labels above headings.

## Layout

- Container 1200px with equal gutters on both sides.
- Sticky 68px header with a hairline that appears on scroll. The wordmark reads "Deploy" with a "Next.js on Vercel" tag from 720px up.
- Home order: hero (copy and build log), route band (tinted, explains the route and holds the map), tasks, symptoms, learning path, topics, closing band.
- Sections are separated by hairline rules and lists, not cards.
- Guides and articles use a two-column layout at 960px and up: a sticky route contents rail on the left and a 68ch reading column on the right. Below 960px the contents collapse into a disclosure.
- Breakpoints: 480px (single-column rows), 720px (wordmark tag, footer grid), 860px (desktop navigation and route map), 900px (hero and route band two-column), 960px (guide layout).

## Components

- Header: wordmark lockup, four primary links, a search button with a "/" hint, and a menu button under 860px. The menu opens as a push-down panel inside the sticky header.
- Search: a native modal dialog with keyboard arrows through results, Escape to close, and a click outside to dismiss. It searches guides, articles, topics, and pages. The full search page searches the complete text.
- Build log: the hero's product view. Example output of a deploy, labelled as example output in its footer. Keyboard focusable for horizontal scroll on small screens.
- Route map: six stations on a main line with one preview branch. Built with CSS and one SVG path, with no client JavaScript. The stations come from `lib/route.js`.
- Route strip: a horizontal version of the route on guide and article pages that belong to a station. The current station is filled and labelled "This page". Other stations link to their guides.
- Route rail: the vertical line used for the contents and the learning path.
- Action link: appears beside the step that needs an external product, with a full border, a tinted fill, and an external-link icon.
- Code block: a copy button and a focusable scroll region.
- Index row: the primary list pattern for tasks, symptoms, guides, articles, and topics.

## Advertising

No ad units are rendered. The site has no placeholder boxes. When an approved provider is connected, add its component and place it between sections; the README explains where.

## Motion

One authored moment: the preview branch draws itself as the route band scrolls into view, using a scroll-linked animation where supported and a static drawing elsewhere. Everything else is functional or quiet: underlines draw on link hover, buttons lift 1px on hover and press on click, the menu opens with a height transition, and the search dialog appears without decoration. Reduced-motion preferences turn all of it off.

## States

- Hover: links draw an underline, buttons shift to the route colour, rows show the underline on the title.
- Focus: a 2px route outline with 3px offset on every interactive element.
- Active and pressed: buttons move 1px down.
- Disabled: 50% opacity and a not-allowed cursor.
- Empty: search without results offers a shorter term and a link to the guide index.
- Error: a plain statement of what happened and a retry or home link. No stack traces and no apology phrasing.

## Accessibility and quality floor

- Skip link, landmark regions, and a single h1 on each page.
- Keyboard operable menu, search, contents, and build log.
- Visible focus everywhere and touch targets of at least 44px.
- Reduced motion respected for the route entrance, smooth scrolling, and transitions.
- Selection, scrollbar, and caret colours come from the palette.
- Structured data kept for the site, pages, and breadcrumbs. No ranking or rich-result claims.

## Copy

Plain verbs and sentence case. Controls name their action ("Start the learning path", "Copy", "Search"). Error and empty states say what happened and what to do next. Headlines carry the problem or the claim ("Get your Next.js site live on Vercel, then keep it running", "A release is a route, not a button", "Make your next release boring").

## Revision history

- Revision 1: the route-map direction, replacing the earlier stack demo and onyx hero.
- Revision 2: a product view in the hero, the route as its own band, a route strip on related pages, ad placeholders removed, heading and body contrast increased, and a wordmark lockup.

## Feel

Calm, exact, and easy to scan, like a transit map you already know how to read, with the output of a real build sitting at the front.
