import type { Release } from "@/types";
import {
  DOCS_MARKDOWN_DEMO,
  DOCS_TAB_EDIT_DEMO,
  MAIL_LABELS_DEMO,
  SHEETS_CHART_DEMO,
} from "../demos";

export const V0_2_18: Release = {
  version: "v0.2.18",
  date: "2026-11-29",
  apps: ["docs", "gmail", "sheets", "drive"],
  title: "Markdown Docs, Gmail labels and Sheets charts",
  summary:
    "Edit any Docs tab, move Markdown in and out of Docs, file Gmail with labels, chart a range in Sheets and upload whole folders to Drive.",
  changes: [
    {
      title: "Work on any Docs tab",
      body: "docs map, docs text and docs comment-create work on the first tab unless you pass --tab-id with a tab ID or title, including a child tab. When a title matches no tab or more than one, the command lists the tabs with their IDs.",
      commands: [
        'goog docs map DOCUMENT_ID --tab-id "Appendix"',
        `goog docs text replace DOCUMENT_ID --find '$40' --replace '$36' --tab-id "Appendix"`,
        'goog docs comment-create DOCUMENT_ID --text "Check this figure." --quote "revenue grew 12%" --tab-id "Appendix"',
      ],
    },
    {
      title: "Markdown in and out of Docs",
      body: "docs export-markdown writes headings, formatting, links, lists, tables, images and footnotes as Markdown, every tab or one with --tab-id. --markdown on docs create, docs text insert and docs text replace writes Markdown back as native Docs formatting, with --dry-run, --suggest and --tab-id still working. Anything one side cannot hold, such as underline, is listed on stderr.",
      commands: [
        "goog docs export-markdown DOCUMENT_ID > report.md",
        'goog docs create "Q3 Report" --markdown ./report.md',
        'goog docs text insert DOCUMENT_ID --markdown ./section.md --at "after-heading:Summary" --dry-run',
      ],
    },
    {
      title: "Gmail labels, archive and Trash",
      body: "List, create and delete labels, then add or remove labels, archive, mark read or unread, trash and untrash a message or a whole thread with --thread. goog never deletes a message permanently.",
      commands: [
        "goog mail labels",
        "goog mail label-create 'Projects/Alpha'",
        "goog mail modify MESSAGE_ID --add-label 'Projects/Alpha' --archive --read --dry-run",
        "goog mail trash MESSAGE_ID",
      ],
    },
    {
      title: "Change every match of a search",
      body: "modify, trash and untrash take --query to change every message a Gmail search finds. goog lists the matches first and stops when more than 50 match unless --max-messages covers them. untrash --query searches Trash only.",
      commands: [
        "goog mail modify --query 'from:newsletter@example.com older_than:30d' --add-label 'Projects/Alpha' --archive --dry-run",
        "goog mail trash --query 'from:newsletter@example.com older_than:1y' --max-messages 400",
      ],
    },
    {
      title: "Send mail, off until you turn it on",
      body: "mail send sends a new message, a reply, a reply to all, a forward or an existing draft. It refuses until you add send_mail = true under [settings] in ~/.goog/config.toml, and GOOG_SEND_MAIL=off blocks it for one agent even then. --dry-run previews the message either way.",
      commands: [
        "goog mail send --to teammate@example.com --subject 'Status update' --body @./message.txt --dry-run",
        "goog mail send --reply-to MESSAGE_ID --reply-all --body 'Thanks, I will review it today.'",
        "goog mail send DRAFT_ID",
      ],
    },
    {
      title: "Discard a draft",
      body: "mail discard-draft deletes a draft you no longer need.",
      commands: ["goog mail discard-draft DRAFT_ID"],
    },
    {
      title: "Sheets charts",
      body: "Create a column, bar, line or pie chart from a range, beside the data, at a cell or on its own sheet. List and delete charts by ID.",
      commands: [
        "goog sheets chart create SPREADSHEET_ID --type column --range 'Sales!A1:C13' --title \"Monthly sales\"",
        "goog sheets chart create SPREADSHEET_ID --type pie --range 'Sales!A1:B6' --at 'Summary!B2'",
        "goog sheets chart list SPREADSHEET_ID",
        "goog sheets chart delete SPREADSHEET_ID CHART_ID",
      ],
    },
    {
      title: "Upload a folder to Drive",
      body: "drive upload given a folder recreates its tree in Drive. Folders with the same name are reused and files with the same name are skipped, so a second run uploads only new files. One failed file does not stop the rest.",
      commands: [
        "goog drive upload ./photos --folder FOLDER_ID --dry-run",
        "goog drive upload ./photos --folder FOLDER_ID",
      ],
    },
    {
      title: "Trashed files stay out of lists",
      body: "docs list, sheets list and slides list no longer show files in the trash. drive ls --show-all still includes them.",
    },
  ],
  demos: [
    DOCS_TAB_EDIT_DEMO,
    DOCS_MARKDOWN_DEMO,
    SHEETS_CHART_DEMO,
    MAIL_LABELS_DEMO,
  ],
};
