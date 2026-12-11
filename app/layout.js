import "./globals.css";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import SiteChrome from "./SiteChrome";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/site";

const serif = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--mono" });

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
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
