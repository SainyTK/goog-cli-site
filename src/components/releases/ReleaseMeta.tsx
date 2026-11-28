import type { Release } from "@/types";
import { formatReleaseDate } from "@/utils";

type ReleaseMetaProps = {
  release: Release;
};

export function ReleaseMeta({ release }: ReleaseMetaProps) {
  return (
    <span className="flex items-baseline gap-2">
      <span className="font-black font-mono text-primary text-sm">
        {release.version}
      </span>
      <time dateTime={release.date} className="text-muted-foreground text-xs">
        {formatReleaseDate(release.date)}
      </time>
    </span>
  );
}
