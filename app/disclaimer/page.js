import LegalPage from "../LegalPage";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({ title: "Disclaimer", description: "Important limitations and third-party trademark information for Deploy's educational content.", path: "/disclaimer" });

export default function DisclaimerPage() {
  return <LegalPage title="Disclaimer" intro="Deploy is an independent educational resource. The information on this website is provided for general learning and reference." sections={[
    { heading: "Not official Vercel or Next.js documentation", paragraphs: ["Deploy is not affiliated with, sponsored by, or endorsed by Vercel, Inc., or the maintainers of Next.js. Vercel, Next.js, and other product names are used only to identify the technologies discussed. Their respective owners retain all rights to their names and marks."] },
    { heading: "No professional or project-specific advice", paragraphs: ["The guides are not a substitute for reviewing official documentation or obtaining advice appropriate to your project. Deployment steps may have different effects depending on your codebase, account, configuration, region, and provider plan."] },
    { heading: "Accuracy and changes", paragraphs: ["We aim to make the material useful and accurate, but platforms and interfaces change. A screenshot, command, pricing detail, or workflow may become outdated. Verify important details against current provider documentation before relying on them."] },
    { heading: "External links", paragraphs: ["Links to third-party websites are provided for convenience and further reading. Deploy does not control those websites and is not responsible for their content, availability, or policies."] },
    { heading: "Use at your own discretion", paragraphs: ["You are responsible for reviewing and testing commands, code, environment settings, DNS changes, and production deployments before applying them. To the extent permitted by applicable law, Deploy is not responsible for loss or damage resulting from reliance on the site's general educational content."] },
  ]} />;
}
