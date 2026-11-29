import type { Release } from "@/types";
import { MAIL_DRAFT_EDIT_DEMO } from "../demos";

export const V0_2_11: Release = {
  version: "v0.2.11",
  date: "2026-10-26",
  apps: ["gmail"],
  title: "List, read and edit Gmail drafts",
  summary:
    "Find your drafts, read them, and change only what you need. Attachments and the reply thread stay intact.",
  changes: [
    {
      title: "Find and read drafts",
      body: "Search drafts with the same query syntax as Gmail, then read one in full.",
      commands: [
        "goog mail drafts 'subject:status'",
        "goog mail read-draft DRAFT_ID",
      ],
    },
    {
      title: "Edit in place",
      body: "goog mail draft DRAFT_ID changes only the fields you pass. Untouched fields, attachments and the reply thread stay as they were.",
      commands: [
        "goog mail draft DRAFT_ID --body @./revised.txt",
        "goog mail draft DRAFT_ID --add-cc lead@example.com --remove-attachment old-report.pdf",
      ],
    },
  ],
  demos: [MAIL_DRAFT_EDIT_DEMO],
};
