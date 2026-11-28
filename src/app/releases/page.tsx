import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { ReleaseList } from "@/components/releases";
import { RELEASE_NOTES_LABEL, SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: `${RELEASE_NOTES_LABEL} - ${SITE_NAME}`,
};

export default function ReleasesPage() {
  return (
    <>
      <PageHero
        title={RELEASE_NOTES_LABEL}
        description="Every goog release, newest first."
      />
      <ReleaseList />
    </>
  );
}
