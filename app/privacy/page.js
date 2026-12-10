import LegalPage from "../LegalPage";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How Deploy handles information when you visit and use this independent educational website.", path: "/privacy" });

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro="This policy explains what information may be processed when you use Deploy, an independent educational resource about deploying Next.js websites on Vercel." sections={[
    { heading: "Information you provide", paragraphs: ["Deploy does not currently require an account to read its guides and articles. If you choose to contact the site owner through a channel provided elsewhere on the site, the information you send may be used to respond to your message."] },
    { heading: "Search and server information", paragraphs: ["Search terms entered on the site are sent as part of the search page URL so that results can be displayed and a search can be shared. Like most websites, the hosting and delivery infrastructure may process technical request information such as IP address, browser details, requested pages, and timestamps for security, reliability, and troubleshooting. The exact logs and retention periods depend on the hosting provider and its settings."] },
    { heading: "Cookies and similar technologies", paragraphs: ["The site is not designed to require an account or advertising profile to read its content. Hosting, embedded services, analytics tools, or advertising providers may use cookies or similar technologies if they are enabled. See the Cookie Policy for more information. This policy should be updated if additional services are introduced."] },
    { heading: "Advertising and third parties", paragraphs: ["An advertising space may appear at the end of some articles and guides. A placeholder alone does not mean an advertising provider is active. If an advertising provider is connected, that provider may process information through its own technologies and under its own privacy terms. The site owner should identify the provider here before enabling ads."] },
    { heading: "How information is used", items: ["To deliver pages and search results.", "To protect the site and diagnose errors or abuse.", "To understand and improve site performance if analytics are enabled.", "To respond to messages if a contact channel is provided and used."] },
    { heading: "Retention and your choices", paragraphs: ["Technical log retention and any third-party processing are controlled in part by the relevant service providers. You can control cookies through your browser settings. Blocking certain technologies may affect features supplied by third parties."] },
    { heading: "Children and policy changes", paragraphs: ["Deploy is a general educational website and is not intended to collect personal information from children. This policy may be updated when the site's features or service providers change. The revision date appears at the top of this page."] },
    { heading: "Privacy questions", paragraphs: ["A verified privacy contact address has not been published on this site. The site owner should add a monitored contact method here before launch and keep it current."] },
  ]} />;
}
