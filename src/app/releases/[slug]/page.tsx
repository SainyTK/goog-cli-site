import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReleaseDetail } from "@/components/releases";
import { RELEASES, SITE_NAME } from "@/constants";
import { findReleaseBySlug, releaseSlug } from "@/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return RELEASES.map((release) => ({ slug: releaseSlug(release.version) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/releases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const release = findReleaseBySlug(RELEASES, slug);
  return {
    title: release
      ? `${release.version}: ${release.title} - ${SITE_NAME}`
      : SITE_NAME,
    description: release?.summary,
  };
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
