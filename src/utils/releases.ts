import type { Release } from "@/types";

export function releaseSlug(version: string): string {
  return version.replaceAll(".", "-");
}

export function releasePath(basePath: string, version: string): string {
  return `${basePath}${releaseSlug(version)}/`;
}

export function findReleaseBySlug(
  releases: Release[],
  slug: string,
): Release | undefined {
  return releases.find((release) => releaseSlug(release.version) === slug);
}

export function adjacentReleases(releases: Release[], version: string) {
  const index = releases.findIndex((release) => release.version === version);
  return {
    newer: index > 0 ? releases[index - 1] : undefined,
    older: index >= 0 ? releases[index + 1] : undefined,
  };
}
