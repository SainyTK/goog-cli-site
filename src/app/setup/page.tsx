import type { Metadata } from "next";
import { SetupGuide } from "@/components/guide";
import { PageHero } from "@/components/layout";
import { SETUP_GUIDE_PATH } from "@/constants";
import { pageMetadata } from "@/lib/metadata";

const TITLE = "Create your OAuth app";

const DESCRIPTION =
  "goog signs in through an OAuth app in your own Google Cloud project. Set it up once, then log in to as many accounts as you like.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: SETUP_GUIDE_PATH,
});

export default function SetupPage() {
  return (
    <>
      <PageHero title={TITLE} description={DESCRIPTION} />
      <SetupGuide />
    </>
  );
}
