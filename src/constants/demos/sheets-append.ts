import type { DemoScript, SheetsScene } from "@/types";

const SHEET_ID = "1Sg5Ut2Pv8";

const before: SheetsScene = {
  app: "sheets",
  account: "work",
  path: `spreadsheets/d/${SHEET_ID}`,
  title: "Weekly signups",
  tab: "Signups",
  columns: ["Week", "Channel", "Region", "Signups"],
  rows: [
    { id: "r1", cells: ["W45", "Search", "EMEA", "84"] },
    { id: "r2", cells: ["W46", "Search", "APAC", "131"] },
    { id: "r3", cells: ["W47", "Referral", "EMEA", "96"] },
  ],
};

const appended: SheetsScene = {
  ...before,
  rows: [
    ...before.rows,
    { id: "r4", cells: ["W48", "Search", "APAC", "142"] },
    { id: "r5", cells: ["W48", "Referral", "EMEA", "77"] },
    { id: "r6", cells: ["W48", "Social", "AMER", "118"] },
  ],
};

const SIGNUP_COLUMN = 3;
const HIGHLIGHT_THRESHOLD = 100;

const highlighted: SheetsScene = {
  ...appended,
  rows: appended.rows.map((row) => ({
    ...row,
    highlighted:
      Number(row.cells[SIGNUP_COLUMN]) > HIGHLIGHT_THRESHOLD
        ? [SIGNUP_COLUMN]
        : [],
  })),
};

const formatted: SheetsScene = {
  ...highlighted,
  boldHeader: true,
};

export const SHEETS_APPEND_DEMO: DemoScript = {
  id: "sheets-append",
  label: "Sheets",
  app: "sheets",
  surface: "shell",
  initialScene: before,
  steps: [
    {
      entry: {
        kind: "command",
        text: `cat w48.csv | goog sheets values append-table ${SHEET_ID} 'Signups!A:D' --data - --format csv`,
        output: [
          '{"updates":{"updatedRange":"Signups!A5:D7","updatedRows":3,"updatedCells":12}}',
        ],
      },
      scene: appended,
      runMs: 900,
      holdMs: 1800,
    },
    {
      entry: {
        kind: "command",
        text: `goog sheets sheet conditional-format-color ${SHEET_ID} 0 --start-row 1 --end-row 100 --start-column 3 --end-column 4 --condition number-greater --value 100 --background-color "#d6f5df"`,
        output: [],
      },
      scene: highlighted,
      runMs: 800,
      holdMs: 1800,
    },
    {
      entry: {
        kind: "command",
        text: `goog sheets sheet bold ${SHEET_ID} 0 --start-row 0 --end-row 1 --start-column 0 --end-column 4`,
        output: [],
      },
      scene: formatted,
      runMs: 700,
      holdMs: 2000,
    },
  ],
};
