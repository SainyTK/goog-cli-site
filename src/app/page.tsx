import {
  AccountsSection,
  AgentsSection,
  AppsSection,
  DemosSection,
  GetStartedSection,
  Hero,
  ReleasesSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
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
