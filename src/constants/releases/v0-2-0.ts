import type { Release } from "@/types";
import { SHEETS_APPEND_DEMO } from "../demos";

export const V0_2_0: Release = {
  version: "v0.2.0",
  date: "2026-07-03",
  apps: ["docs", "sheets", "gmail", "drive"],
  title: "High-level Docs editing and Sheets writes",
  summary:
    "Edit Docs with human anchors such as headings and quoted text, write Sheets values, read Gmail as Markdown, and install goog with one command.",
  changes: [
    {
      title: "Edit Docs by headings and text",
      body: "Map a document, then insert, replace and style text, images, tables and lists by heading or quoted text.",
      commands: [
        "goog docs map DOCUMENT_ID",
        'goog docs text replace DOCUMENT_ID --find "draft" --replace "final"',
        "goog docs image insert DOCUMENT_ID \"https://example.test/chart.png\" --at 'heading:Summary'",
      ],
    },
    {
      title: "Sheets values",
      body: "Read, write, append and clear values, or send structural batch updates.",
      commands: [
        "goog sheets values get SPREADSHEET_ID 'Sheet1!A1:D10'",
        "goog sheets values append SPREADSHEET_ID 'Sheet1!A:D' --values ./rows.json",
      ],
    },
    {
      title: "Gmail as Markdown",
      body: "mail read renders messages as Markdown and separates attachments from inline images.",
      commands: [
        "goog mail list 'from:alerts@example.com newer_than:7d'",
        "goog mail read MESSAGE_ID",
      ],
    },
    {
      title: "Shared drives and Office files",
      body: "Drive listings include shared-drive items, and Docs and Sheets can read .docx and .xlsx files.",
    },
    {
      title: "One consent screen",
      body: "goog auth login asks for every supported scope at once.",
      commands: ["goog auth login"],
    },
    {
      title: "One-line installer",
      body: "Install the latest release on macOS or Linux.",
      commands: [
        "curl -fsSL https://raw.githubusercontent.com/SainyTK/goog-cli/main/install.sh | sh",
      ],
    },
  ],
  demos: [SHEETS_APPEND_DEMO],
};
