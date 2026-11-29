import type { Release } from "@/types";
import { DRIVE_UPDATE_DEMO } from "../demos";

export const V0_2_10: Release = {
  version: "v0.2.10",
  date: "2026-10-25",
  apps: ["drive"],
  title: "Replace file content and list revisions",
  summary:
    "Upload a new version of a file without changing its ID or links, and see every version Drive keeps.",
  changes: [
    {
      title: "Update in place",
      body: "drive update uploads new content into an existing file. Drive keeps the previous version, and the name and type stay unless you change them.",
      commands: ["goog drive update FILE_ID ./report-v2.pdf"],
    },
    {
      title: "Guard against overwrites",
      body: "--expect-modified-time or --expect-md5 refuses the update when someone changed the file since you last read it.",
      commands: [
        "goog drive update FILE_ID ./report-v2.pdf --expect-modified-time 2026-01-31T09:15:00.000Z",
      ],
    },
    {
      title: "List revisions",
      body: "drive revisions lists the stored versions of an uploaded file, oldest first.",
      commands: ["goog drive revisions FILE_ID"],
    },
  ],
  demos: [DRIVE_UPDATE_DEMO],
};
