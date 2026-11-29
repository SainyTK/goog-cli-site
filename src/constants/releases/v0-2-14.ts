import type { Release } from "@/types";
import { DRIVE_FIND_FOLDERS_DEMO } from "../demos";

export const V0_2_14: Release = {
  version: "v0.2.14",
  date: "2026-11-12",
  apps: ["drive"],
  title: "Find Drive folders by name",
  summary:
    "Find a folder on any shared drive without knowing its ID, and walk up from any file to its shared drive root.",
  changes: [
    {
      title: "Search by name",
      body: "drive ls --name keeps items whose name contains the text. Without --folder it searches My Drive, shared drives and items shared with you.",
      commands: ['goog drive ls --name "Contracts" --type folders'],
    },
    {
      title: "List shared drives",
      body: "drive drives lists every shared drive you belong to. A shared drive ID works as a --folder ID.",
      commands: ["goog drive drives", "goog drive ls --folder SHARED_DRIVE_ID"],
    },
    {
      title: "Inspect any item",
      body: "drive info shows the name, type, parent folder IDs, shared drive ID and link, with the same account fallback as other single-file commands.",
      commands: ["goog drive info FILE_ID"],
    },
  ],
  demos: [DRIVE_FIND_FOLDERS_DEMO],
};
