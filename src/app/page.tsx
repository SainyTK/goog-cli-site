import {
  AccountsSection,
  AgentsSection,
  AppsSection,
  DemosSection,
  GetStartedSection,
  Hero,
  ReleasesSection,
} from "@/components/home";
import { SiteFooter, SiteHeader } from "@/components/layout";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AccountsSection />
        <DemosSection />
        <AppsSection />
        <AgentsSection />
        <ReleasesSection />
        <GetStartedSection />
      </main>
      <SiteFooter />
    </>
  );
}
