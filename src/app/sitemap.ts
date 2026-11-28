import type { MetadataRoute } from "next";
import {
  LATEST_RELEASE,
  RELEASE_NOTES_PATH,
  RELEASES,
  SETUP_GUIDE_PATH,
  SITE_URL,
} from "@/constants";
import { releasePath } from "@/utils";

export const dynamic = "force-static";

function absolute(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), lastModified: LATEST_RELEASE.date, priority: 1 },
    { url: absolute(SETUP_GUIDE_PATH), priority: 0.8 },
    {
      url: absolute(RELEASE_NOTES_PATH),
      lastModified: LATEST_RELEASE.date,
      priority: 0.7,
    },
    ...RELEASES.map((release) => ({
      url: absolute(releasePath(RELEASE_NOTES_PATH, release.version)),
      lastModified: release.date,
      priority: 0.5,
    })),
  ];
}
