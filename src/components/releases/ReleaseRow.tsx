import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { RELEASE_NOTES_PATH } from "@/constants";
import type { Release } from "@/types";
import { releasePath } from "@/utils";
import { ReleaseApps } from "./ReleaseApps";
import { ReleaseMeta } from "./ReleaseMeta";

type ReleaseRowProps = {
  release: Release;
};

export function ReleaseRow({ release }: ReleaseRowProps) {
  return (
    <Link
      href={releasePath(RELEASE_NOTES_PATH, release.version)}
      className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-secondary/60 sm:px-6"
    >
      <ReleaseApps apps={release.apps.slice(0, 1)} />
      <div className="min-w-0 flex-1">
        <ReleaseMeta release={release} />
        <p className="mt-0.5 font-semibold">{release.title}</p>
      </div>
      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
