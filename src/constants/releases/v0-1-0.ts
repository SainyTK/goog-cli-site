import type { Release } from "@/types";
import { MULTI_ACCOUNT_DEMO } from "../demos";

export const V0_1_0: Release = {
  version: "v0.1.0",
  date: "2026-07-02",
  apps: ["drive", "docs", "sheets", "gmail"],
  title: "First release",
  summary:
    "Sign in to many Google accounts with one OAuth app, and reach Drive, Docs, Sheets and Gmail without switching accounts.",
  changes: [
    {
      title: "Many accounts, one OAuth app",
      body: "Set up your OAuth app once, log in to each account, and pick the active one.",
      commands: [
        "goog auth setup",
        "goog auth login",
        "goog auth switch alice@example.com",
      ],
    },
    {
      title: "Unified Access",
      body: "Commands that target a file try the remembered account, then the active account, then the rest, and remember which one worked. --account uses exactly that account.",
      commands: ["goog --account bob@example.com drive ls"],
    },
    {
      title: "Drive, Docs, Sheets and Gmail",
      body: "List, upload and download Drive files, read Docs and Sheets, and search Gmail.",
      commands: [
        "goog drive upload ./report.pdf --folder FOLDER_ID",
        "goog sheets values get SPREADSHEET_ID 'Sheet1!A1:D10'",
        "goog mail list --limit 10",
      ],
    },
  ],
  demos: [MULTI_ACCOUNT_DEMO],
};
