import type { Release } from "@/types";
import { SHEETS_COPY_TAB_DEMO } from "../demos";

export const V0_2_12: Release = {
  version: "v0.2.12",
  date: "2026-11-04",
  apps: ["sheets"],
  title: "Copy tabs between spreadsheets",
  summary:
    "Copy a tab into another spreadsheet, then name and place it in the same command.",
  changes: [
    {
      title: "Copy a tab",
      body: "sheets sheet copy-to copies one tab, with its data and formatting, into another spreadsheet. --title renames the copy and --index sets its position.",
      commands: [
        'goog sheets sheet copy-to SPREADSHEET_ID 123456789 DESTINATION_SPREADSHEET_ID --title "Archive" --index 0',
      ],
    },
  ],
  demos: [SHEETS_COPY_TAB_DEMO],
};
