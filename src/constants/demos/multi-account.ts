import type { DemoScript, DocsScene, DriveScene, SheetsScene } from "@/types";
import { alignColumns, textBlock } from "@/utils";

const ROLLOUT_URL = "https://docs.google.com/document/d/1Nw4xR8kQ2/edit";

const workDrive: DriveScene = {
  app: "drive",
  account: "work",
  path: "drive/my-drive",
  trail: ["My Drive"],
  files: [
    { id: "q4", name: "Q4 Planning", kind: "folder", modified: "Nov 27" },
    { id: "board", name: "Board update", kind: "slides", modified: "Nov 26" },
    { id: "hiring", name: "Hiring plan 2027", kind: "doc", modified: "Nov 24" },
    { id: "budget", name: "Team budget", kind: "sheet", modified: "Nov 20" },
  ],
};

const rolloutDoc: DocsScene = {
  app: "docs",
  account: "client",
  path: "document/d/1Nw4xR8kQ2",
  title: "Northwind rollout plan",
  blocks: [
    textBlock("t", "title", "Northwind rollout plan"),
    textBlock("h1", "heading", "Phase 1"),
    textBlock(
      "p1",
      "paragraph",
      "The pilot starts on 7 December in 12 stores.",
    ),
    textBlock("h2", "heading", "Phase 2"),
    textBlock(
      "p2",
      "paragraph",
      "Full rollout follows in January once kiosk firmware 2.4 ships.",
    ),
  ],
  cards: [],
};

const homeBudget: SheetsScene = {
  app: "sheets",
  account: "personal",
  path: "spreadsheets/d/1Bq7Lm3Tz9",
  title: "Home budget",
  tab: "Budget",
  columns: ["Month", "Planned", "Spent"],
  rows: [
    { id: "oct", cells: ["October", "1,200", "1,140"] },
    { id: "nov", cells: ["November", "1,200", "1,310"] },
    { id: "dec", cells: ["December", "1,500", "420"] },
  ],
  boldHeader: true,
};

export const MULTI_ACCOUNT_DEMO: DemoScript = {
  id: "multi-account",
  label: "Unified access",
  app: "drive",
  surface: "shell",
  initialScene: workDrive,
  steps: [
    {
      entry: {
        kind: "command",
        text: "goog auth list",
        output: [
          "  EMAIL                    ACTIVE",
          "* alex@acme.com            *",
          "  alex@northwind.io",
          "  alex.personal@gmail.com",
        ],
      },
      runMs: 300,
    },
    {
      entry: {
        kind: "command",
        text: `goog docs export-text ${ROLLOUT_URL}`,
        output: [
          "Northwind rollout plan",
          "Phase 1",
          "The pilot starts on 7 December in 12 stores.",
          "Phase 2",
          "Full rollout follows in January once kiosk firmware 2.4 ships.",
        ],
      },
      scene: rolloutDoc,
      probe: {
        target: "Northwind rollout plan",
        attempts: [
          { account: "work", reason: "active", granted: false },
          { account: "client", reason: "fallback", granted: true },
        ],
      },
      runMs: 1100,
      holdMs: 2600,
    },
    {
      entry: {
        kind: "command",
        text: "goog sheets values get-table 1Bq7Lm3Tz9 'Budget!A1:C4'",
        output: alignColumns([
          ["Month", "Planned", "Spent"],
          ["October", "1,200", "1,140"],
          ["November", "1,200", "1,310"],
          ["December", "1,500", "420"],
        ]),
      },
      scene: homeBudget,
      probe: {
        target: "Home budget",
        attempts: [
          { account: "work", reason: "active", granted: false },
          { account: "client", reason: "fallback", granted: false },
          { account: "personal", reason: "fallback", granted: true },
        ],
      },
      runMs: 1400,
      holdMs: 2600,
    },
    {
      entry: {
        kind: "command",
        text: `goog docs export-text ${ROLLOUT_URL}`,
        output: [
          "Northwind rollout plan",
          "Phase 1",
          "The pilot starts on 7 December in 12 stores.",
          "Phase 2",
          "Full rollout follows in January once kiosk firmware 2.4 ships.",
        ],
      },
      scene: rolloutDoc,
      probe: {
        target: "Northwind rollout plan",
        attempts: [{ account: "client", reason: "remembered", granted: true }],
      },
      runMs: 400,
      holdMs: 2400,
    },
    {
      entry: {
        kind: "command",
        text: "goog --account alex@acme.com drive ls --limit 4",
        output: alignColumns([
          ["NAME", "FILE ID", "PARENT FOLDER IDS", "MIME TYPE", "MODIFIED"],
          ["Q4 Planning", "0AcF2kL9pQ", "0AmYdR1ve", "folder", "2026-11-27"],
          [
            "Board update",
            "1Bd8Up3Xs4",
            "0AmYdR1ve",
            "presentation",
            "2026-11-26",
          ],
          [
            "Hiring plan 2027",
            "1Hp7Rn2Wd5",
            "0AmYdR1ve",
            "document",
            "2026-11-24",
          ],
          [
            "Team budget",
            "1Tb3Gt6Vy1",
            "0AmYdR1ve",
            "spreadsheet",
            "2026-11-20",
          ],
        ]),
      },
      scene: workDrive,
      probe: {
        target: "My Drive",
        attempts: [{ account: "work", reason: "explicit", granted: true }],
      },
      runMs: 500,
      holdMs: 2600,
    },
  ],
};
