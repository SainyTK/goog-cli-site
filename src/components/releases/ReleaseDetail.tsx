import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { DemoPlayer } from "@/components/demo";
import { GitHubIcon, PageHero } from "@/components/layout";
import {
  RELEASE_NOTES_LABEL,
  RELEASE_NOTES_PATH,
  RELEASES_URL,
} from "@/constants";
import type { Release } from "@/types";
import { ReleaseApps } from "./ReleaseApps";
import { ReleaseChangeItem } from "./ReleaseChangeItem";
import { ReleaseMeta } from "./ReleaseMeta";
import { ReleaseNav } from "./ReleaseNav";

type ReleaseDetailProps = {
  release: Release;
};

export function ReleaseDetail({ release }: ReleaseDetailProps) {
  return (
    <>
      <PageHero
        eyebrow={
          <Link
            href={RELEASE_NOTES_PATH}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 font-bold text-foreground/80 text-xs shadow-clay-sm backdrop-blur hover:bg-white"
          >
            <ArrowLeft className="size-3.5" />
            {RELEASE_NOTES_LABEL}
          </Link>
        }
        title={release.title}
        description={release.summary}
      >
        <div className="mt-6 flex items-center gap-3 rounded-full bg-white/70 py-1.5 pr-4 pl-1.5 shadow-clay-sm backdrop-blur">
          <ReleaseApps apps={release.apps} />
          <ReleaseMeta release={release} />
        </div>
      </PageHero>
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-14 sm:py-20">
        {release.demo && (
          <div className="rounded-3xl bg-linear-to-b from-sky-mid/60 to-sky-low p-3 shadow-card sm:p-5">
            <DemoPlayer script={release.demo} />
          </div>
        )}
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
          {release.changes.map((change) => (
            <ReleaseChangeItem key={change.title} change={change} />
          ))}
          <a
            href={`${RELEASES_URL}/tag/${release.version}`}
            className="mx-auto mt-2 flex items-center gap-2 font-bold text-muted-foreground text-sm hover:text-foreground"
          >
            <GitHubIcon className="size-4" />
            Downloads and checksums on GitHub
          </a>
          <div className="mt-6">
            <ReleaseNav version={release.version} />
          </div>
        </div>
      </div>
    </>
  );
}
