import type { Release } from "@/types";

export const V0_2_6: Release = {
  version: "v0.2.6",
  date: "2026-07-20",
  apps: ["docs", "drive", "gmail"],
  title: "Local images in Docs, Drive folders and HTML drafts",
  summary:
    "Insert images from your disk into Docs with page-aware sizing, create Drive folders, write HTML drafts, and copy or compare documents.",
  changes: [
    {
      title: "Local images in Docs",
      body: "Local files are staged through Drive and cleaned up afterwards, or through your own staging command.",
      commands: [
        "goog docs image insert DOCUMENT_ID --file ./chart.png --at 'heading:Summary'",
      ],
    },
    {
      title: "Fit images to the page",
      body: "Maximum sizes keep the aspect ratio. --fit-page uses the section's page size and margins, and exact sizes that would distort need --allow-distortion.",
      commands: [
        "goog docs image insert DOCUMENT_ID \"https://example.test/chart.png\" --fit-page --reserve-height 72 --at 'heading:Summary'",
      ],
    },
    {
      title: "Create Drive folders",
      body: "drive mkdir creates a folder inside another folder.",
      commands: ['goog drive mkdir --folder FOLDER_ID "Q4 Planning"'],
    },
    {
      title: "HTML drafts",
      body: "--html sends the body as HTML, so drafts can carry bold text, highlights and links.",
      commands: [
        "goog mail draft --to teammate@example.com --subject 'Rich update' --body '<p><strong>Important</strong>: review today</p>' --html",
      ],
    },
    {
      title: "Copy and compare documents",
      body: "docs copy duplicates a document with every component intact, and docs compare reports semantic differences between two documents.",
      commands: [
        'goog docs copy SOURCE_DOCUMENT_ID "Q3 Report from template"',
        "goog docs compare SOURCE_DOCUMENT_ID TARGET_DOCUMENT_ID",
      ],
    },
    {
      title: "Hide trashed items",
      body: "drive ls skips soft-deleted items unless you pass --show-all.",
      commands: ["goog drive ls --show-all"],
    },
  ],
};
