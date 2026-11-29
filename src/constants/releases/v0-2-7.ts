import type { Release } from "@/types";
import { DRIVE_CONVERT_DEMO } from "../demos";

export const V0_2_7: Release = {
  version: "v0.2.7",
  date: "2026-07-24",
  apps: ["drive", "sheets", "slides"],
  title: "Comments, Office conversion and recoverable trash",
  summary:
    "Work with comments on any Drive file, convert Office files to Google formats, download Google files as Office files, and trash files so they can be recovered.",
  changes: [
    {
      title: "Comments on any file",
      body: "List, create, edit, reply to, resolve and delete comments. The same commands work under sheets and slides.",
      commands: [
        "goog drive comments FILE_ID --open",
        'goog drive comment-reply FILE_ID --comment-id COMMENT_ID --text "Updated as requested."',
        'goog sheets comment-resolve SPREADSHEET_ID --comment-id COMMENT_ID --text "Addressed."',
      ],
    },
    {
      title: "Office conversion",
      body: "Turn an uploaded DOCX into a Document or an XLSX into a Spreadsheet.",
      commands: ["goog drive convert OFFICE_FILE_ID --to google-doc"],
    },
    {
      title: "Office downloads",
      body: "drive download exports Docs, Sheets and Slides to editable Office formats.",
      commands: ["goog drive download FILE_ID --output ./report.docx"],
    },
    {
      title: "Recoverable trash",
      body: "drive trash moves files to the Drive trash, where they can be restored.",
      commands: ["goog drive trash FILE_ID"],
    },
    {
      title: "Update notices",
      body: "Every command now prints a notice on stderr when a newer release is out.",
    },
  ],
  demos: [DRIVE_CONVERT_DEMO],
};
