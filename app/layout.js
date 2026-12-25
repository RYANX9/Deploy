import "./globals.css";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import { articles } from "../lib/articles";
import { guides, topics } from "../lib/guides";
import { buildEntries } from "../lib/search";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/site";
import { Analytics } from "@vercel/analytics/next";


const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const searchEntries = buildEntries({ guides, articles, topics });

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: { icon: "/deploy-mark.svg", shortcut: "/deploy-mark.svg", apple: "/deploy-mark.svg" },
  title: { default: "Next.js & Vercel Deployment Guides | Deploy", template: "%s | Deploy" },
  description: SITE_DESCRIPTION,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: "Next.js & Vercel Deployment Guides | Deploy",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: "Next.js & Vercel Deployment Guides | Deploy",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader entries={searchEntries} />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
