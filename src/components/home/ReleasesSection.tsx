import Link from "next/link";
import { Section } from "@/components/layout";
import { ReleaseRow } from "@/components/releases";
import {
  HOME_RELEASE_COUNT,
  RELEASE_NOTES_LABEL,
  RELEASE_NOTES_PATH,
  RELEASES,
} from "@/constants";

export function ReleasesSection() {
  return (
    <Section id="whats-new" eyebrow={RELEASE_NOTES_LABEL} title="What's new">
      <ol className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-card">
        {RELEASES.slice(0, HOME_RELEASE_COUNT).map((release) => (
          <li
            key={release.version}
            className="border-border border-b last:border-b-0"
          >
            <ReleaseRow release={release} />
          </li>
        ))}
      </ol>
      <div className="mt-6 text-center">
        <Link
          href={RELEASE_NOTES_PATH}
          className="font-bold text-primary hover:underline"
        >
          All release notes
        </Link>
      </div>
    </Section>
  );
}
