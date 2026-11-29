import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { RELEASE_NOTES_PATH } from "@/constants";
import type { Release } from "@/types";
import { releasePath } from "@/utils";
import { ReleaseApps } from "./ReleaseApps";
import { ReleaseMeta } from "./ReleaseMeta";

type ReleaseCardProps = {
  release: Release;
};

export function ReleaseCard({ release }: ReleaseCardProps) {
  return (
    <Link
      href={releasePath(RELEASE_NOTES_PATH, release.version)}
      className="group block rounded-3xl bg-white p-6 shadow-card transition-transform hover:-translate-y-0.5 sm:p-7"
    >
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
        <ReleaseApps apps={release.apps} />
        <div className="min-w-0 flex-1">
          <ReleaseMeta release={release} />
          <h2 className="mt-1 font-extrabold text-xl tracking-tight">
            {release.title}
          </h2>
        </div>
      </div>
      <p className="mt-4 text-muted-foreground">{release.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {release.changes.map((change) => (
          <li
            key={change.title}
            className="rounded-full bg-secondary px-3 py-1 font-semibold text-secondary-foreground text-xs"
          >
            {change.title}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center gap-4 font-bold text-primary text-sm">
        <span className="flex items-center gap-1.5">
          Read more
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
        {release.demos && (
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Play className="size-3.5 fill-current" />
            {release.demos.length > 1
              ? `${release.demos.length} demos`
              : "Demo"}
          </span>
        )}
      </div>
    </Link>
  );
}
