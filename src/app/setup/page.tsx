import type { Metadata } from "next";
import { SetupGuide } from "@/components/guide";
import { PageHero } from "@/components/layout";
import { SITE_NAME } from "@/constants";

const TITLE = "Create your OAuth app";

export const metadata: Metadata = {
  title: `${TITLE} - ${SITE_NAME}`,
};

export default function SetupPage() {
  return (
    <>
      <PageHero
        title={TITLE}
        description="goog signs in through an OAuth app in your own Google Cloud project. Set it up once, then log in to as many accounts as you like."
      />
      <SetupGuide />
    </>
  );
}
