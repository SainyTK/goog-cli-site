import type { DemoScript, SheetsScene } from "@/types";
import { alignColumns } from "@/utils";

const SHEET_ID = "1Ch8Vb3Kt6";
const CHART_ID = "1638402711";

const COLUMNS = ["Month", "North", "South"];

const ROWS = [
  { id: "jul", cells: ["Jul", "42", "31"] },
  { id: "aug", cells: ["Aug", "48", "36"] },
  { id: "sep", cells: ["Sep", "51", "44"] },
  { id: "oct", cells: ["Oct", "57", "47"] },
  { id: "nov", cells: ["Nov", "63", "52"] },
];

const sales: SheetsScene = {
  app: "sheets",
  account: "work",
  path: `spreadsheets/d/${SHEET_ID}`,
  title: "Regional sales",
  tab: "Sales",
  columns: COLUMNS,
  rows: ROWS,
  boldHeader: true,
};

const charted: SheetsScene = {
  ...sales,
  chart: {
    id: CHART_ID,
    title: "Monthly sales",
    categoryColumn: 0,
    seriesColumns: [1, 2],
  },
};

export const SHEETS_CHART_DEMO: DemoScript = {
  id: "sheets-chart",
  label: "Add a chart",
  app: "sheets",
  surface: "shell",
  initialScene: sales,
  steps: [
    {
      entry: {
        kind: "command",
        text: `goog sheets chart create ${SHEET_ID} --type column --range 'Sales!A1:C6' --title "Monthly sales"`,
        output: [
          `{"chartId":${CHART_ID},"spec":{"title":"Monthly sales","basicChart":{"chartType":"COLUMN","legendPosition":"BOTTOM_LEGEND","headerCount":1}}}`,
        ],
      },
      scene: charted,
      runMs: 1100,
      holdMs: 2000,
    },
    {
      entry: {
        kind: "command",
        text: `goog sheets chart list ${SHEET_ID}`,
        output: alignColumns([[CHART_ID, "Sales", "column", "Monthly sales"]]),
      },
      runMs: 600,
      holdMs: 2600,
    },
  ],
};
