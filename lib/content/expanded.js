export const expansions = {
  "deploy-nextjs-vercel": [
    [
      "What happens after the first Vercel deployment",
      "A successful deployment is the start of the workflow, not the end of it. Vercel connects the Git repository to a deployment pipeline, so later commits can trigger new builds without you uploading the site manually. The production branch normally updates the live domain, while other branches can produce preview URLs for testing. This makes Git the source of truth: make changes locally, commit them, and let the deployment system publish the version represented by that commit."
    ],
    [
      "How to check a deployment before sharing it",
      "Open the deployment URL and test more than the homepage. Visit important routes directly, refresh a nested page, submit forms, and check images, fonts, and any feature that depends on an environment variable. Also inspect the build log when something looks wrong; a page that loads does not prove every route or integration works. Keep the previous working deployment available until the new version has passed these checks, especially when the site is already receiving visitors."
    ]
  ],
  "vercel-custom-domain": [
    [
      "How DNS changes affect your live website",
      "DNS connects the domain name people type to the infrastructure serving your Next.js application. Updating a record does not move your project or change its files; it changes where browsers are directed when they look up the hostname. Because DNS answers may be cached, the new configuration can appear at different times for different visitors. Avoid repeatedly changing records while a valid update is propagating, since each additional change makes it harder to identify the active configuration."
    ],
    [
      "Protect email and other services when changing DNS",
      "A domain can use the same DNS zone for its website, email, verification records, and third-party services. Before replacing nameservers or cleaning up old records, make a copy of the complete zone and identify records used by mail providers, including MX and related TXT records. The website may appear healthy even while email delivery has stopped, so test both web and mail services after the change. Use the exact record values displayed for your Vercel project rather than copying values from an unrelated tutorial."
    ],
    [
      "Fix a Vercel domain that works with www but not the root domain",
      "The apex domain (example.com) and the www hostname are separate DNS names and can have different records or verification states. If www works but the root domain does not, inspect the apex A or ALIAS record shown in your Vercel project and check for conflicting A, AAAA or CNAME records at the DNS provider. Confirm that both hostnames are added to the intended project and that the preferred hostname redirects to the other one. Do not copy an IP address or CNAME target from a generic tutorial: use the current values displayed for this project."
    ],
    [
      "Troubleshoot SSL and redirect loops with a DNS proxy",
      "If the domain resolves but HTTPS fails or redirects repeat, check the certificate status in Vercel and review any proxy or SSL mode enabled at the DNS provider. With Cloudflare in front of Vercel, avoid a configuration that sends HTTP to the origin while Vercel redirects the visitor to HTTPS; that mismatch can create a redirect loop. Change one setting at a time, verify the origin and proxy behavior, and retest both the apex and www hostnames."
    ]
  ],
  "nextjs-environment-variables-vercel": [
    [
      "How to separate development, preview, and production values",
      "A variable can have different values depending on where the application runs. A local database URL is usually appropriate for development, a test service can be used for preview deployments, and production should point to production infrastructure. Keeping these environments separate prevents a preview build from accidentally writing to live data. When you add or change a variable in Vercel, create a new deployment so the build or runtime receives the updated configuration."
    ],
    [
      "Keep secrets out of source code and browser bundles",
      "Environment variables are configuration, not a secure place to expose values to every part of an application. Never commit API keys, database passwords, signing secrets, or private tokens to Git, and do not add the NEXT_PUBLIC_ prefix to a secret. That prefix makes a value available to browser-side code, where visitors can inspect it. If a credential has already been committed or exposed, rotate it at the service that issued it; deleting the line from the latest commit does not make the old credential safe."
    ],
    [
      "Troubleshoot environment variables that work locally but fail in production",
      "If process.env is undefined on Vercel, compare the exact variable name and capitalization with the code, check whether it is assigned to Production rather than only Development or Preview, and confirm that the deployment was created after the value was saved. A local .env or .env.local file is not uploaded automatically. For integrations such as Supabase, Stripe or OAuth, also verify provider-side URLs, allowed callback addresses and project credentials; a correct Vercel variable cannot compensate for an incorrect callback configuration. Use vercel env pull .env.local when you need the configured Development values locally, and keep the resulting file out of Git."
    ]
  ],
  "vercel-preview-deployments": [
    [
      "How to use preview deployments in a real review process",
      "A preview deployment gives teammates a stable URL for reviewing a proposed change before it reaches production. Share the preview link with the specific task to check, such as whether a navigation change works on mobile or whether a new article layout is readable. Ask reviewers to test the changed flow as well as nearby pages, because shared components can affect more than the route being edited. Once the change is approved, merge the branch and verify the production deployment separately."
    ],
    [
      "Preview deployments are not always identical to production",
      "A preview can use different environment variables, access rules, external service accounts, or sample data from the live site. A feature that works in preview may still fail in production if the production environment is missing a variable or has stricter permissions. Conversely, preview protection can prevent a public visitor from opening a URL even when the build itself succeeded. Treat the preview as a useful test environment, then perform a short production smoke test after merging."
    ]
  ],
  "nextjs-google-indexing": [
    [
      "What Google needs before it can index a Next.js page",
      "A page must be accessible to Googlebot, return an appropriate response, and contain content that is useful enough to be considered for the index. A sitemap helps discovery, but it does not force indexing or guarantee that every submitted URL will appear in search. Check the rendered page and its HTTP response, confirm that important content is available without a user interaction, and make sure internal links point to the canonical URL. Thin, duplicate, blocked, or erroring pages need to be improved before repeated indexing requests are likely to help."
    ],
    [
      "How to monitor indexing after publishing",
      "Use Search Console's Page indexing report to understand whether Google discovered, crawled, and indexed your URLs. Inspect a small set of important pages individually when you publish or substantially update them, and compare the user-declared canonical with Google's selected canonical. A sitemap submission is a discovery signal rather than an approval process, so allow time for crawling and reassess the reported reason if a URL remains excluded. Track changes over time instead of treating one inspection result as a permanent verdict."
    ]
  ],
  "move-nextjs-site-from-vercel": [
    [
      "What can change when you move hosting providers",
      "The Next.js code may remain the same while the hosting environment changes around it. Build commands, Node.js versions, runtime support, serverless limits, image optimization, scheduled jobs, file storage, and environment variable handling can all differ between providers. Make an inventory of the features your site actually uses and compare them with the destination host before switching DNS. This avoids discovering after launch that a route depends on a platform feature that the new environment does not provide."
    ],
    [
      "Plan the domain cutover so visitors see a working site",
      "Deploy and test the new host on its temporary URL before changing the domain. Confirm that HTTPS certificates, redirects, canonical URLs, forms, analytics, and important routes work, then lower DNS TTL ahead of the move if your provider supports it and the timing allows. Keep the old deployment available during the transition so you can restore service if the new host has a serious issue. After the switch, check the site from more than one network and monitor logs, Search Console, and conversion paths."
    ]
  ],
  "nextjs-metadata-title-description": [
    [
      "How metadata works across layouts and nested routes",
      "The App Router lets a layout provide shared metadata while an individual page supplies details for its own content. Next.js combines these values through the route tree, which is useful for keeping a consistent site name without giving every article the same title. Be deliberate about which fields are global and which belong to a specific page; a generic description inherited by every route is usually less useful than a concise summary of the page visitors are about to open."
    ],
    [
      "Write metadata that matches the page visitors actually see",
      "A title and description should set an accurate expectation, not promise something the article does not deliver. Include the central subject naturally, then explain the practical value: what the reader will learn, configure, compare, or fix. Avoid repeating the same keyword several times or using a description as a list of search terms. Search engines can generate a different title or snippet, so make the visible H1 and opening paragraphs clear as well."
    ]
  ],
  "nextjs-canonical-urls": [
    [
      "When canonical tags help and when they do not",
      "Canonical URLs are useful when substantially identical content is accessible through multiple addresses, such as tracking parameters or alternate hostnames. They are not a way to merge unrelated pages or force Google to index a page that it considers low value. Use one consistent preferred URL format across internal links, sitemaps, redirects, and metadata so search engines receive matching signals instead of being asked to choose between conflicting versions."
    ],
    [
      "How to verify the canonical URL in a live deployment",
      "Inspect the page source or rendered HTML and confirm that the canonical points to the intended public URL, including the correct protocol and hostname. Then use Search Console URL Inspection to compare the declared canonical with Google's selected canonical when data is available. Check representative pages from each route type, not just the homepage. A canonical generated from the wrong metadataBase can quietly point every page at the wrong domain, so verify after changing domains or deployment settings."
    ]
  ],
  "crawled-currently-not-indexed": [
    [
      "How to improve a page Google has crawled but not indexed",
      "Start by reading the page as a visitor rather than immediately requesting another crawl. Check whether it answers a distinct need, explains the topic in enough depth, and offers information that is not duplicated across several URLs on the site. Add missing steps, examples, constraints, or evidence where those additions genuinely help. Then improve internal links from relevant pages and ensure the canonical, status code, and rendered content are correct before asking Google to recrawl."
    ],
    [
      "Why repeatedly requesting indexing is not a content fix",
      "The URL Inspection request can help signal that an updated page is ready to be revisited, but it cannot make a weak or duplicate page valuable. Repeated submissions do not replace improving the page or resolving technical problems. If many URLs share the same status, look for a site-wide pattern such as thin template pages, duplicate route variants, weak internal discovery, or rendering problems. Prioritize a small number of important pages and measure whether the underlying issue has changed."
    ]
  ],
  "redirect-www-to-non-www-vercel": [
    [
      "Choose one hostname and use it consistently",
      "The www and non-www versions are separate hostnames, even when they display the same website. Choose the version that best fits your existing brand and infrastructure, then use it consistently in canonical URLs, sitemap entries, internal links, analytics configuration, and external profiles where you control them. The redirect should preserve the requested path so a visitor opening an old article URL reaches the matching page on the preferred hostname rather than being sent to the homepage."
    ],
    [
      "Avoid redirect chains and conflicting rules",
      "A clean setup sends the alternate hostname directly to the preferred hostname in one permanent redirect. If both your DNS provider and application add redirects, check the full path to make sure they do not create loops or multiple hops. Test the root domain and several nested URLs, including one with a query string if your application relies on it. After the change, update canonical metadata and sitemap URLs so search engines and visitors are consistently directed to the same version."
    ]
  ],
  "rollback-vercel-deployment": [
    [
      "When rolling back is safer than fixing forward",
      "A rollback is useful when a new release causes a serious production problem and the previous deployment is known to work. Examples include a broken build artifact, a failed route, or a frontend change that prevents users from completing an important task. It is not automatically the right response to every warning: a database migration or external service change may not be reversed by restoring the previous frontend. Identify what changed and whether the older application version remains compatible with the current data and services."
    ],
    [
      "Verify the site after the rollback",
      "Once the previous deployment is active, test the user journeys that were affected rather than assuming the rollback solved everything. Check forms, authentication, API requests, redirects, and any pages that depend on recently changed data. Review deployment and runtime logs to confirm that errors have stopped. Record the commit and deployment that caused the issue, then reproduce and fix it in a branch before sending another release to production."
    ]
  ],
  "deploy-nextjs-docker": [
    [
      "Understand what the production container needs",
      "A production Docker image should contain the built application and only the runtime files it needs. Next.js standalone output can reduce the amount of material copied into the final image, but the container still needs the correct Node.js runtime, required assets, and a startup command that listens on the expected interface and port. Keep the build environment and runtime assumptions aligned, especially when native dependencies or image processing are involved."
    ],
    [
      "Make container configuration portable",
      "Do not bake production secrets into a Docker image, because image layers can be inspected and may be stored in registries. Pass environment-specific values when the container starts, and use the same image across staging and production where practical. Run the container locally with production-like settings before deploying it, then inspect its logs and health endpoint. If it works locally but not on the host, compare port binding, filesystem permissions, memory limits, and environment variables."
    ]
  ],
  "nextjs-static-export": [
    [
      "Understand the trade-offs of static HTML export",
      "A static export creates files that can be served by a basic web server or static hosting provider, which can make deployment simple and fast. The trade-off is that features requiring a Next.js server at request time are unavailable in a pure export. Before choosing this approach, check whether the project uses server actions, request-dependent rendering, API routes, or built-in image optimization that expects a server. The right hosting model depends on the features the site needs, not only on how small the output folder looks."
    ],
    [
      "Prepare routes and assets for static hosting",
      "Every route that must exist in the exported site needs to be generated at build time, including dynamic paths. Test direct navigation to nested URLs on the actual static host because some servers need a fallback or trailing-slash configuration to serve exported pages correctly. Check asset paths, caching headers, and 404 behavior as well. A successful local build confirms that files were generated; it does not prove the destination host is configured to serve every route as intended."
    ]
  ],
  "nextjs-dynamic-routes": [
    [
      "Use dynamic segments for content that shares a template",
      "A dynamic route is useful when many pages follow the same structure but each has a different slug, product identifier, or category. The route file defines the shared layout, while the data lookup determines which content appears for a particular URL. Keep the slug format predictable and validate it before using it to retrieve content. This makes URLs easier to maintain and reduces the chance that small naming differences create duplicate pages."
    ],
    [
      "Keep dynamic pages useful for search and navigation",
      "Each generated page should have a unique title, description, canonical URL, and meaningful main content. Link to important dynamic pages from category or hub pages so visitors can discover them without guessing URLs. If a slug no longer exists, return a real not-found response rather than rendering an empty template with a successful status. When a slug changes, use a relevant permanent redirect if the old URL has an established replacement."
    ]
  ],
  "first-guide": [
    [
      "Build a reliable workflow before adding more pages",
      "Start with one clear route and make sure its content, metadata, and navigation work before expanding the site. A repeatable structure makes later guides easier to maintain, but each page still needs a distinct purpose and enough detail to solve its own visitor problem. Use the first page as a test of the publishing process: check the mobile layout, code formatting, internal links, and whether the opening paragraphs answer the main search intent."
    ],
    [
      "Improve the guide using real reader needs",
      "After publishing, collect questions from actual users, support messages, and Search Console queries where available. Use those signals to identify explanations that are missing or steps that readers misunderstand. Do not add sections simply to make the article longer; expand the parts where extra context, examples, or troubleshooting would help someone complete the task. Record substantial updates so the page stays accurate as the underlying tools change."
    ]
  ],
  "second-guide": [
    [
      "Connect this guide to the wider topic cluster",
      "A supporting guide works best when readers can reach it from a relevant hub and continue to closely related material. Add contextual links where the next step is genuinely useful, such as moving from setup instructions to troubleshooting or from a concept explanation to an implementation example. Use descriptive anchor text so readers know what they will find before they click, and avoid forcing the same exact keyword into every link."
    ],
    [
      "Keep technical instructions accurate over time",
      "Interfaces, command-line options, and framework behavior can change between versions. Before applying a code example, compare it with the version installed in your project and test it in a clean environment where possible. Some settings also depend on the hosting plan or project configuration, so confirm those conditions instead of assuming one setup applies to every project."
    ]
  ],
  "nextjs-redirects": [
    [
      "Choose the right place to implement a redirect",
      "Use configuration-level redirects for stable URL changes that should happen before a page renders, such as moving an old route to a replacement. Use application logic only when the decision genuinely depends on request or user context and the chosen Next.js runtime supports that behavior. Keeping simple redirects centralized makes them easier to audit and reduces the risk that a redirect is hidden inside a page component where it is harder to discover."
    ],
    [
      "Preserve the destination and test every redirect path",
      "A redirect should normally take visitors to the closest relevant replacement, preserving useful path segments and query parameters when appropriate. Test the old URL, the new URL, trailing-slash variants, and any overlapping patterns. Watch for loops, chains, and accidental broad matches that redirect unrelated pages. For SEO-sensitive URL changes, update internal links and sitemap entries as well as the redirect rule, then monitor crawl and indexing reports."
    ]
  ],
  "nextjs-custom-404-page": [
    [
      "What a useful 404 page should help visitors do",
      "A not-found page should explain that the requested address could not be found and offer a clear way to continue. Useful options include a link to the homepage, links to major topic areas, and a site search when one exists. Keep the design consistent with the rest of the site, but do not make the message so subtle that visitors mistake an error page for a normal article. A helpful 404 reduces frustration without pretending the missing content is available."
    ],
    [
      "Make sure missing URLs return the correct response",
      "A custom-looking error screen is not enough if the server still returns HTTP 200 for a URL that does not exist. Search engines and other clients use the response status as well as the page content to understand the result. Trigger the framework's not-found behavior for missing records and test an invented URL in production. Also check that real pages do not accidentally call notFound because of a failed data request or a mismatched slug."
    ]
  ],
  "nextjs-image-component": [
    [
      "Choose image dimensions and formats for the layout",
      "The Image component needs enough information to reserve the correct space before an image loads. For fixed layouts, provide width and height; for responsive layouts, use a fill container with a defined aspect ratio and an appropriate sizes value. This helps prevent layout shifts and avoids downloading an unnecessarily large image on a small screen. Use image files sized for their actual display role instead of uploading enormous originals for every thumbnail."
    ],
    [
      "Balance image quality, performance, and accessibility",
      "A meaningful alt description helps people using assistive technology understand the image, while decorative images should not add noise to screen-reader output. Choose priority loading only for the image that is genuinely important above the fold; marking every image as priority can compete for bandwidth. For remote sources, configure only the hostnames the site needs. Test the result on a slower connection and check that images remain understandable when they fail to load."
    ]
  ],
  "nextjs-fonts": [
    [
      "Load only the font weights and styles the site uses",
      "Every additional font file can add network and rendering work, so choose a small set of weights that covers the actual design. Use a variable font when it is appropriate and supported, or define only the static weights required by the interface. Apply the font through the root layout or a shared CSS variable so headings, body text, and components remain consistent across routes."
    ],
    [
      "Check readability and layout after changing fonts",
      "A font change can alter line breaks, heading height, button width, and the overall density of an article. Review long paragraphs, code blocks, navigation, and mobile screens after applying it rather than checking only the homepage hero. Prefer readable line lengths and adequate contrast, and avoid loading a decorative typeface for large amounts of body copy. If the build cannot fetch a remote font, consider a locally stored font file so production builds do not depend on that network request."
    ]
  ],
  "nextjs-third-party-scripts": [
    [
      "Load third-party scripts only where they are needed",
      "Analytics, chat widgets, advertising tags, and embedded services can add requests and execute code on pages that do not need them. Before adding a script globally, decide whether every route genuinely uses it. A site-wide analytics tag may be appropriate, while a booking widget or video embed may belong only on a particular page. Limiting unnecessary scripts reduces work for the browser and makes it easier to identify which integration is responsible when performance changes."
    ],
    [
      "Review privacy, consent, and script reliability",
      "Third-party code can collect data or set cookies, so check the provider's documentation and the privacy requirements that apply to your audience before enabling it. Avoid placing secret credentials in client-side script configuration, and do not let a failed marketing script block the main content from rendering. Test the page with the browser console open, with consent accepted and declined where relevant, and on a slower connection to see whether the core experience remains usable."
    ]
  ],
  "nextjs-incremental-static-regeneration": [
    [
      "Choose a revalidation period that matches the content",
      "Revalidation is useful when content changes occasionally but does not need to be rebuilt for every request. A news-like feed may need a shorter refresh interval than a stable reference article, while rarely changing pages may not need frequent regeneration at all. Think about how quickly an update must appear, how often the underlying data changes, and whether a slightly stale page is acceptable. A shorter interval is not automatically better if it creates unnecessary work or pressure on the data source."
    ],
    [
      "Use on-demand revalidation when an editor publishes a change",
      "For content managed through a CMS, on-demand revalidation can refresh a route when an editor publishes or updates an item. Protect the revalidation endpoint with a secret, validate the requested path or tag, and trigger it only after the content is successfully saved. Test both the first request after invalidation and subsequent requests to confirm that the new content appears. If stale content remains, inspect caching layers and make sure the correct path or tag is being invalidated."
    ]
  ]
};
