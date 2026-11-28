import { ArrowUpRight } from "lucide-react";
import { AppIcon, GoogMark } from "@/components/brand";
import { Section } from "@/components/layout";
import { RELEASES, RELEASES_URL } from "@/constants";
import { formatReleaseDate } from "@/utils";

export function ReleasesSection() {
  return (
    <Section id="whats-new" eyebrow="Releases" title="What's new">
      <ol className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-card">
        {RELEASES.map((release) => (
          <li
            key={release.version}
            className="border-border border-b last:border-b-0"
          >
            <a
              href={`${RELEASES_URL}/tag/${release.version}`}
              className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-secondary/60 sm:px-6"
            >
              {release.app ? (
                <AppIcon app={release.app} size="md" />
              ) : (
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-clay-sm">
                  <GoogMark className="h-6 w-auto" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-black font-mono text-primary text-sm">
                    {release.version}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {formatReleaseDate(release.date)}
                  </span>
                </div>
                <p className="mt-0.5 font-semibold">{release.headline}</p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        ))}
      </ol>
      <div className="mt-6 text-center">
        <a
          href={RELEASES_URL}
          className="font-bold text-primary hover:underline"
        >
          All releases
        </a>
      </div>
    </Section>
  );
}
