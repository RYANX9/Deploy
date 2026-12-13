import LegalPage from "../LegalPage";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Terms of Use", description: "Terms for using Deploy's independent Next.js and Vercel educational guides.", path: "/terms" });

export default function TermsPage() {
  return <LegalPage title="Terms of Use" intro="By accessing Deploy, you agree to use this website in accordance with these terms. If you do not agree, do not use the site." sections={[
    { heading: "About this website", paragraphs: ["Deploy publishes educational material about Next.js websites and deployment workflows on Vercel. It is an independent resource and is not affiliated with, sponsored by, or endorsed by Vercel or the Next.js project."] },
    { heading: "Educational information", paragraphs: ["Guides and articles are provided for general informational and educational purposes. Interfaces, product features, prices, limits, and platform behavior can change. Check the relevant provider's current documentation before making production changes."] },
    { heading: "Your use of the site", items: ["Do not use the site in a way that violates applicable law or infringes another person's rights.", "Do not attempt to disrupt, damage, overload, or gain unauthorized access to the site or its infrastructure.", "Do not misrepresent Deploy's content as official guidance from Vercel or another provider."] },
    { heading: "Intellectual property", paragraphs: ["Unless otherwise stated, original text and design published on Deploy belong to the site owner or are used with permission. Third-party names, logos, product names, and trademarks belong to their respective owners. You may link to public pages. Do not republish substantial portions of the site's content without permission or an applicable legal basis."] },
    { heading: "External services and links", paragraphs: ["The site may link to third-party websites, tools, and documentation. Those services are operated independently and have their own terms, privacy practices, availability, and content. Deploy does not control them."] },
    { heading: "Availability and liability", paragraphs: ["The site is provided on an as-available basis. To the extent permitted by applicable law, Deploy makes no guarantee that content will always be complete, current, uninterrupted, or error-free. You are responsible for reviewing commands, configuration, and changes before applying them to your projects. Nothing in these terms excludes liability that cannot legally be excluded."] },
    { heading: "Changes", paragraphs: ["These terms may be updated as the website changes. Continued use after an update means you accept the revised terms, to the extent permitted by applicable law."] },
    { heading: "Contact", paragraphs: ["A verified contact address has not been published on this site. The site owner should add a monitored contact method here before launch."] },
  ]} />;
}
