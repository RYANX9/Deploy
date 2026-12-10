export const SITE_NAME = "Deploy";
export const SITE_DESCRIPTION = "Independent, step-by-step guides to deploying, configuring, and maintaining Next.js websites on Vercel.";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://deploy.vercel.app").replace(/\/+$/, "");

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
