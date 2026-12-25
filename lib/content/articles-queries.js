export const queryArticles = [
  {
    "slug": "vercel-skip-unaffected-projects-not-working",
    "title": "Vercel skip deployments not working in a Bun or pnpm monorepo",
    "description": "Why Vercel still builds every project when there are no changes, and what to check in npm, Yarn, pnpm and Bun workspaces.",
    "category": "hosting",
    "minutes": 3,
    "intro": "If every push still builds all your projects, the workspace usually fails one of the requirements for skipping unaffected projects. Check these in order.",
    "sections": [
      [
        "Confirm the repository and workspace setup",
        "Built-in skipping works only with GitHub repositories that use npm, Yarn, pnpm or Bun workspaces. Every package must be covered by the workspaces key in the root package.json, or by pnpm-workspace.yaml for pnpm. Commit one lockfile at the repository root and remove stale lockfiles inside apps."
      ],
      [
        "Declare unique names and internal dependencies",
        "Give every package a unique name. If apps/web imports a shared package, list that package in the dependencies of apps/web/package.json. An import that only resolves through a TypeScript path alias does not tell Vercel the two are related."
      ],
      [
        "Look for changes outside the workspaces",
        "A changed file that belongs to no workspace package can be treated as a global change and rebuild everything. Compare the files in the commit with your workspace globs."
      ],
      [
        "Check the project settings",
        "In each project, open Build and Deployment settings, check the Root Directory, and confirm that skipping unaffected projects is enabled. Older projects may need it turned on."
      ],
      [
        "Use Ignored Build Step as a fallback",
        "If your repository cannot meet the requirements, set an Ignored Build Step command, for example git diff HEAD^ HEAD --quiet -- . from the app directory. Exit code 0 cancels the build. This check ignores shared packages unless you add their paths, and canceled builds still count toward deployment limits."
      ]
    ],
    "related": [
      "deploy-nextjs-vercel",
      "vercel-preview-deployments"
    ]
  },
  {
    "slug": "how-to-delete-vercel-project-or-deployment",
    "title": "How to delete a project or deployment from Vercel",
    "description": "Delete a deployed project or a single deployment from the Vercel dashboard or CLI, and know what is removed first.",
    "category": "hosting",
    "minutes": 3,
    "intro": "Deleting a project and deleting one deployment are different actions. Pick the smallest one that solves your problem.",
    "sections": [
      [
        "Delete a whole project",
        "Open the project, go to Settings, then General, scroll to Delete Project and confirm. This removes its deployments, settings and environment variables, so copy anything you need first. Your Git repository is not deleted."
      ],
      [
        "Delete a single deployment",
        "Open the project's Deployments tab, open the three-dot menu beside the deployment and choose Delete. Check that it is not the one serving your production domain."
      ],
      [
        "Delete from the command line",
        "Run vercel remove followed by a deployment URL to delete one deployment, or by a project name to remove that project's deployments. Read the confirmation list before accepting."
      ],
      [
        "Take a site offline without losing it",
        "If you only want to stop new releases, disconnect the Git repository in the project settings. That leaves existing deployments online. To stop serving the site, pause the project or remove its domain, depending on what your plan offers."
      ]
    ],
    "related": [
      "rollback-vercel-deployment",
      "vercel-custom-domain"
    ]
  },
  {
    "slug": "vercel-is-not-recognized-command",
    "title": "Fix: 'vercel' is not recognized as an internal or external command",
    "description": "Fix the Vercel CLI not recognized or command not found error on Windows, macOS and Linux.",
    "category": "hosting",
    "minutes": 3,
    "intro": "This error means your terminal cannot find the Vercel CLI. It is either not installed or its folder is not on your PATH.",
    "sections": [
      [
        "Install the CLI",
        "Run npm install -g vercel, close the terminal, open a new one and run vercel --version."
      ],
      [
        "Fix PATH on Windows",
        "Run npm config get prefix. Add the folder it prints, usually %APPDATA%\\npm, to your user Path environment variable, then restart the terminal and your editor."
      ],
      [
        "Fix PATH on macOS or Linux",
        "Global binaries are in the bin folder under the npm prefix. Add it to PATH in your shell profile. If you installed with pnpm, run pnpm setup and open a new shell."
      ],
      [
        "Run it without a global install",
        "Use npx vercel, pnpm dlx vercel or bunx vercel. This is also the simplest choice for CI."
      ]
    ],
    "related": [
      "deploy-nextjs-vercel",
      "nextjs-environment-variables-vercel"
    ]
  },
  {
    "slug": "jenkins-vs-vercel",
    "title": "Jenkins vs Vercel: which should deploy your app?",
    "description": "Compare Jenkins and Vercel for CI/CD and hosting, and see how to use them together.",
    "category": "hosting",
    "minutes": 3,
    "intro": "Jenkins is an automation server you run yourself. Vercel is a managed platform that builds and hosts web apps. They overlap on deployment but are not direct replacements.",
    "sections": [
      [
        "When Vercel fits",
        "Choose it for a Next.js or frontend project that needs previews, hosting and rollbacks with little setup."
      ],
      [
        "When Jenkins fits",
        "Choose it for custom pipelines, self-hosted runners, many languages or strict network rules. You maintain the server, plugins and security updates, and you still need somewhere to host."
      ],
      [
        "Use Jenkins with Vercel",
        "Run tests in Jenkins, then run vercel pull, vercel build --prod and vercel deploy --prebuilt --prod. Supply VERCEL_TOKEN, VERCEL_ORG_ID and VERCEL_PROJECT_ID as credentials, and turn off automatic Git deployments to avoid building twice."
      ]
    ],
    "related": [
      "deploy-nextjs-vercel",
      "vercel-preview-deployments"
    ]
  },
  {
    "slug": "check-vercel-deployment-region",
    "title": "How to check your Vercel deployment region",
    "description": "Find which region runs your Vercel Functions, change it and confirm the result.",
    "category": "hosting",
    "minutes": 3,
    "intro": "Static files are served from the network close to visitors, while functions run in the regions you configure.",
    "sections": [
      [
        "Check the setting",
        "Open the project's Settings, then Functions, and look at the function region. New projects default to iad1 in Washington, D.C. unless changed."
      ],
      [
        "Verify from a live request",
        "Run curl -I against a dynamic route and read the x-vercel-id header. It shows the edge location and, for function responses, the region that ran the code."
      ],
      [
        "Change the region",
        "Change it in the dashboard or set regions in vercel.json, then redeploy. Pick the region closest to your database."
      ]
    ],
    "related": [
      "deploy-nextjs-vercel",
      "nextjs-route-handlers-vercel"
    ]
  },
  {
    "slug": "vercel-drop-deploy",
    "title": "Vercel Drop: deploy a folder or zip without Git",
    "description": "How Vercel Drop works, when to use it and how to update a site afterwards.",
    "category": "hosting",
    "minutes": 3,
    "intro": "Vercel Drop publishes a file, folder or zip from your browser with no Git repository or CLI.",
    "sections": [
      [
        "Deploy with drag and drop",
        "Go to vercel.com/drop, add your files, choose a team and project name, and select Deploy."
      ],
      [
        "Update a dropped site",
        "Dropping again on vercel.com/drop creates a new project. To update the same one, connect a Git repository or use the CLI, or drop the folder onto the project in the dashboard."
      ],
      [
        "When to use Git instead",
        "Use Git when you want a deployment on every push and a preview for each branch."
      ]
    ],
    "related": [
      "deploy-nextjs-vercel",
      "vercel-custom-domain"
    ]
  }
];

export const querySections = {
  "rollback-vercel-deployment": [
    [
      "Vercel rollback vs redeploy",
      "A rollback points production back to an existing build, so nothing is rebuilt. A redeploy builds again and can fail or behave differently if dependencies or environment variables changed. Use rollback to recover, then fix and redeploy."
    ]
  ],
  "vercel-custom-domain": [
    [
      "How to change the domain on a Vercel project",
      "Add the new domain under the project's Domains settings and wait for it to verify. Then set the old domain to redirect to it permanently, and update your canonical URL and sitemap."
    ],
    [
      "Vercel nameservers or DNS records",
      "You can keep your DNS provider and add the A or CNAME record the dashboard shows, or move to ns1.vercel-dns.com and ns2.vercel-dns.com. Before changing nameservers, recreate existing records, especially MX, or email can stop."
    ]
  ],
  "vercel-preview-deployments": [
    [
      "Make a Vercel deployment private",
      "Open Settings, then Deployment Protection, and enable Vercel Authentication. Standard Protection covers previews and generated URLs but leaves the production domain public. Protecting production too depends on your plan."
    ],
    [
      "Preview API changes before publishing",
      "Push to a branch and call the route on the preview URL. Give the Preview environment its own database and keys so tests cannot change production data."
    ]
  ],
  "deploy-nextjs-vercel": [
    [
      "Vercel CDN and caching",
      "Deployments are served through Vercel's network. To see whether a response was cached, read the x-vercel-cache header: HIT, MISS and STALE are the common values."
    ]
  ],
  "fix-nextjs-404-after-deploying-to-vercel": [
    [
      "What Vercel 404 NOT_FOUND means",
      "The request reached Vercel but nothing matched that path. Check the route file exists with the same letter case, the Root Directory is correct and the framework preset is Next.js."
    ],
    [
      "How to fix DEPLOYMENT_NOT_FOUND",
      "This code means the deployment itself cannot be found. It may have been deleted, the URL may be mistyped, or a domain may point to a project with no production deployment. Open the project, confirm a current production deployment and reassign the domain."
    ],
    [
      "DEPLOYMENT_PAUSED or temporarily paused",
      "This is not a 404. The project has been paused, often because of a usage limit or spend setting. Check the team's usage and billing pages, then resume the project."
    ]
  ],
  "github-push-not-triggering-vercel-deployment": [
    [
      "Vercel not deploying the latest commit",
      "Compare the commit hash on the deployment with GitHub. Then check the production branch, the Git connection, any Ignored Build Step and whether the commit author is allowed to trigger deployments for your team."
    ]
  ],
  "nextjs-metadata-title-description": [
    [
      "Next.js metadata title: default, template and absolute",
      "In the root layout, title.default is used when a page sets none, and title.template, such as %s | Brand, wraps page titles. Use title.absolute on a page that should ignore the template."
    ]
  ],
  "nextjs-dynamic-routes": [
    [
      "Dynamic routes in Next.js on Vercel",
      "A folder such as app/blog/[slug] creates a dynamic route. In current App Router versions params is a promise, so await it. Use generateStaticParams to prebuild known slugs, and dynamicParams = false to return 404 for the rest."
    ]
  ],
  "vercel-pricing-as-nextjs-site-grows": [
    [
      "Vercel price and plans at a glance",
      "As of December 2026, Hobby is free for personal, non-commercial use. Pro costs $20 per month per paid seat and includes $20 of monthly usage credit. Enterprise is custom. Usage beyond the included amounts can cost extra, so check Vercel's pricing page before you decide."
    ]
  ]
};
