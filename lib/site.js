const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const SITE_NAME = "Deploy";
export const SITE_DESCRIPTION = "Practical Next.js and Vercel deployment guides. Learn to deploy your site, configure domains and environment variables, fix production errors, and improve search visibility.";
export const SITE_URL = configuredUrl || "https://deploypath.vercel.app";

export function pageMetadata({ title, description, path, type = "website" }) {
  return {
    title,
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type,
      siteName: SITE_NAME,
      title,
      description,
      ...(path ? { url: path } : {}),
    },
    twitter: { card: "summary", title, description },
  };
}
