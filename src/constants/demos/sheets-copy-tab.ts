import type { DemoScript, SheetsScene } from "@/types";
import { alignColumns } from "@/utils";

const SOURCE_ID = "1Qt3Rk8Lp2";
const ARCHIVE_ID = "1Ar6Vm2Xn9";
const SOURCE_SHEET_ID = "123456789";

const COLUMNS = ["Milestone", "Owner", "Status"];

const ROWS = [
  { id: "m1", cells: ["Pilot launch", "Priya", "Done"] },
  { id: "m2", cells: ["Kiosk firmware", "Tom", "Done"] },
  { id: "m3", cells: ["Training", "Alex", "Done"] },
];

const tracker: SheetsScene = {
  app: "sheets",
  account: "work",
  path: `spreadsheets/d/${SOURCE_ID}`,
  title: "Q3 tracker",
  tab: "Milestones",
  tabs: ["Milestones", "Risks"],
  columns: COLUMNS,
  rows: ROWS,
  boldHeader: true,
};

const archiveBefore: SheetsScene = {
  app: "sheets",
  account: "work",
  path: `spreadsheets/d/${ARCHIVE_ID}`,
  title: "2026 archive",
  tab: "Q2",
  tabs: ["Q1", "Q2"],
  columns: COLUMNS,
  rows: [
    { id: "q2-1", cells: ["Vendor shortlist", "Priya", "Done"] },
    { id: "q2-2", cells: ["Store survey", "Tom", "Done"] },
  ],
  boldHeader: true,
};

const archiveAfter: SheetsScene = {
  ...archiveBefore,
  tab: "Q3",
  tabs: ["Q3", "Q1", "Q2"],
  rows: ROWS,
};

export const SHEETS_COPY_TAB_DEMO: DemoScript = {
  id: "sheets-copy-tab",
  label: "Copy a tab",
  app: "sheets",
  surface: "shell",
  initialScene: tracker,
  steps: [
    {
      entry: {
        kind: "command",
        text: "goog sheets list --limit 2",
        output: alignColumns([
          ["NAME", "SPREADSHEET ID", "PARENT FOLDER IDS", "MODIFIED"],
          ["Q3 tracker", SOURCE_ID, "0AmYdR1ve", "2026-11-27"],
          ["2026 archive", ARCHIVE_ID, "0AmYdR1ve", "2026-07-01"],
        ]),
      },
      scene: archiveBefore,
      runMs: 700,
      holdMs: 1600,
    },
    {
      entry: {
        kind: "command",
        text: `goog sheets sheet copy-to ${SOURCE_ID} ${SOURCE_SHEET_ID} ${ARCHIVE_ID} --title "Q3" --index 0`,
        output: ['{"sheetId":918273645,"title":"Q3","index":0}'],
      },
      scene: archiveAfter,
      runMs: 1000,
      holdMs: 1800,
    },
    {
      entry: {
        kind: "command",
        text: `goog sheets values get-table ${ARCHIVE_ID} 'Q3!A1:C4'`,
        output: alignColumns([COLUMNS, ...ROWS.map((row) => row.cells)]),
      },
      runMs: 600,
      holdMs: 2400,
    },
  ],
};
