import LegalPage from "../LegalPage";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Cookie Policy", description: "Information about cookies and similar technologies that may be used by Deploy and its service providers.", path: "/cookies" });

export default function CookiesPage() {
  return <LegalPage title="Cookie Policy" intro="This page explains how cookies and similar technologies may be used when you visit Deploy." sections={[
    { heading: "What cookies are", paragraphs: ["Cookies are small files stored by a browser. Similar technologies, such as local storage or tracking pixels, can also store or access information on a device."] },
    { heading: "What this site uses", paragraphs: ["Deploy's core reading and search experience is not intended to require advertising or preference cookies. The hosting platform and any optional services added to the site may use cookies or similar technologies for security, delivery, measurement, or advertising. The exact technologies depend on the services enabled at the time of your visit."] },
    { heading: "Third-party services", paragraphs: ["If analytics, embedded content, or an advertising provider is added, that provider may set or read its own cookies and process information under its own policies. The site owner should list the active providers and link to their policies here whenever those services are enabled."] },
    { heading: "Managing cookies", paragraphs: ["Most browsers let you view, block, or delete cookies in their settings. You can also configure your browser to notify you when a cookie is set. Blocking cookies may affect third-party features, but the core pages should remain readable."] },
    { heading: "Updates", paragraphs: ["This policy should be reviewed whenever analytics, advertising, embeds, or other third-party services are added or removed. The revision date at the top indicates the latest policy review."] },
  ]} />;
}
