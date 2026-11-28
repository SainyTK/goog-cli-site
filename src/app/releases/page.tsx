import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { ReleaseList } from "@/components/releases";
import { RELEASE_NOTES_LABEL, RELEASE_NOTES_PATH } from "@/constants";
import { pageMetadata } from "@/lib/metadata";

const DESCRIPTION = "Every goog release, newest first.";

export const metadata: Metadata = pageMetadata({
  title: RELEASE_NOTES_LABEL,
  description: DESCRIPTION,
  path: RELEASE_NOTES_PATH,
});

export default function ReleasesPage() {
  return (
    <>
      <PageHero title={RELEASE_NOTES_LABEL} description={DESCRIPTION} />
      <ReleaseList />
    </>
  );
}
