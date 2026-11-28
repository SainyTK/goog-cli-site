import type { Release } from "@/types";

export const V0_2_3: Release = {
  version: "v0.2.3",
  date: "2026-07-07",
  apps: ["docs", "gmail"],
  title: "Create documents and a simpler token store",
  summary:
    "Create Docs from scratch with page breaks, headers, footers, footnotes and named ranges. Tokens move to one local file, so agents run without password prompts.",
  changes: [
    {
      title: "Create documents",
      body: "Start a blank document from the terminal.",
      commands: ['goog docs create "Q3 Report"'],
    },
    {
      title: "Document structure",
      body: "Add page breaks, headers, footers, footnotes and named ranges without raw batch updates.",
      commands: [
        "goog docs break page DOCUMENT_ID --at 'heading:Summary'",
        "goog docs header create DOCUMENT_ID",
        "goog docs footnote insert DOCUMENT_ID --at 'after-text:quarterly plan'",
        'goog docs named-range create DOCUMENT_ID "highlights" --text "quarterly plan"',
      ],
    },
    {
      title: "Edit Gmail drafts",
      body: "Change an existing draft from the terminal.",
      commands: ["goog mail draft DRAFT_ID --body @./revised.txt"],
    },
    {
      title: "File token store",
      body: "Accounts and tokens live in ~/.goog/auth.json with restricted permissions, so terminal and agent workflows read tokens without operating-system password prompts.",
    },
  ],
};
