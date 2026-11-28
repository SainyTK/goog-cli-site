import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReleaseDetail } from "@/components/releases";
import { RELEASE_NOTES_PATH, RELEASES } from "@/constants";
import { pageMetadata } from "@/lib/metadata";
import { findReleaseBySlug, releasePath, releaseSlug } from "@/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return RELEASES.map((release) => ({ slug: releaseSlug(release.version) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/releases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const release = findReleaseBySlug(RELEASES, slug);
  if (!release) {
    return {};
  }
  return pageMetadata({
    title: `${release.version}: ${release.title}`,
    description: release.summary,
    path: releasePath(RELEASE_NOTES_PATH, release.version),
  });
}

export default async function ReleasePage({
  params,
}: PageProps<"/releases/[slug]">) {
  const { slug } = await params;
  const release = findReleaseBySlug(RELEASES, slug);
  if (!release) {
    notFound();
  }
  return <ReleaseDetail release={release} />;
}
