import {
  AccountsSection,
  AgentsSection,
  AppsSection,
  DemosSection,
  GetStartedSection,
  Hero,
  ReleasesSection,
} from "@/components/home";
import { SoftwareJsonLd } from "@/components/seo";

export default function HomePage() {
  return (
    <>
      <SoftwareJsonLd />
      <Hero />
      <AccountsSection />
      <DemosSection />
      <AppsSection />
      <AgentsSection />
      <ReleasesSection />
      <GetStartedSection />
    </>
  );
}
