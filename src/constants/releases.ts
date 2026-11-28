import type { Release } from "@/types";

export const RELEASES: Release[] = [
  {
    version: "v0.2.16",
    date: "2026-11-28",
    headline:
      "Anonymous usage counts with a first-run notice and a one-line opt-out",
  },
  {
    version: "v0.2.15",
    date: "2026-11-25",
    app: "docs",
    headline:
      "Write Docs edits as suggestions and anchor comments to text, like the Docs editor",
  },
  {
    version: "v0.2.14",
    date: "2026-11-12",
    app: "drive",
    headline: "Find Drive folders by name without knowing their IDs",
  },
  {
    version: "v0.2.13",
    date: "2026-11-11",
    app: "drive",
    headline: "Create, copy and convert files straight into a Drive folder",
  },
  {
    version: "v0.2.12",
    date: "2026-11-04",
    app: "sheets",
    headline: "Copy tabs between spreadsheets",
  },
  {
    version: "v0.2.11",
    date: "2026-10-27",
    app: "gmail",
    headline:
      "List, read and edit Gmail drafts in place, keeping attachments and the reply thread",
  },
  {
    version: "v0.2.10",
    date: "2026-10-26",
    app: "drive",
    headline: "Replace a Drive file's content in place and list its revisions",
  },
];

export const LATEST_RELEASE = RELEASES[0];
