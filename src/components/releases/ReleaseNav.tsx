import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { RELEASE_NOTES_PATH, RELEASES } from "@/constants";
import { cn } from "@/lib/utils";
import type { Release } from "@/types";
import { adjacentReleases, releasePath } from "@/utils";

type ReleaseNavProps = {
  version: string;
};

function ReleaseNavLink({
  release,
  direction,
}: {
  release: Release;
  direction: "newer" | "older";
}) {
  const Icon = direction === "newer" ? ArrowRight : ArrowLeft;
  return (
    <Link
      href={releasePath(RELEASE_NOTES_PATH, release.version)}
      className={cn(
        "group flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-white p-4 shadow-card transition-transform hover:-translate-y-0.5",
        direction === "newer" && "flex-row-reverse text-right",
      )}
    >
      <Icon className="size-4 shrink-0 text-primary" />
      <span className="min-w-0">
        <span className="block font-semibold text-muted-foreground text-xs">
          {direction === "newer" ? "Newer" : "Older"} - {release.version}
        </span>
        <span className="block truncate font-bold">{release.title}</span>
      </span>
    </Link>
  );
}

export function ReleaseNav({ version }: ReleaseNavProps) {
  const { newer, older } = adjacentReleases(RELEASES, version);
  return (
    <nav className="flex flex-col gap-3 sm:flex-row">
      {older ? (
        <ReleaseNavLink release={older} direction="older" />
      ) : (
        <span className="flex-1" />
      )}
      {newer ? (
        <ReleaseNavLink release={newer} direction="newer" />
      ) : (
        <span className="flex-1" />
      )}
    </nav>
  );
}
