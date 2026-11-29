import type { Release } from "@/types";
import { CREATE_IN_FOLDER_DEMO } from "../demos";

export const V0_2_13: Release = {
  version: "v0.2.13",
  date: "2026-11-11",
  apps: ["drive", "docs", "sheets", "slides"],
  title: "Create files straight into a folder",
  summary:
    "Creating Docs, Sheets and Slides, copying templates and converting Office files now take --folder, so new files land where they belong.",
  changes: [
    {
      title: "Create in a folder",
      body: "New documents, spreadsheets and presentations go into the folder you name, in one command.",
      commands: [
        'goog docs create "Q4 plan" --folder FOLDER_ID',
        'goog sheets create "Q4 budget" --folder FOLDER_ID',
        'goog slides create "Q4 review" --folder FOLDER_ID',
      ],
    },
    {
      title: "Copy and convert into a folder",
      body: "Template copies and converted Office files skip My Drive too.",
      commands: [
        'goog docs copy SOURCE_DOCUMENT_ID "Q4 plan from template" --folder FOLDER_ID',
        "goog drive convert OFFICE_FILE_ID --to google-sheet --folder FOLDER_ID",
      ],
    },
  ],
  demos: [CREATE_IN_FOLDER_DEMO],
};
