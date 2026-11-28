import type { DemoScript, DriveScene } from "@/types";
import { alignColumns } from "@/utils";

const FOLDER_ID = "0Q4pLn7Fdw";
const DOC_ID = "1Pl4Dc8Rv2";
const SHEET_ID = "1Bg4Sh6Tm3";
const DECK_ID = "1Rv4Sl2Kp7";

const myDrive: DriveScene = {
  app: "drive",
  account: "work",
  path: "drive/my-drive",
  trail: ["My Drive"],
  files: [
    { id: FOLDER_ID, name: "Q4 Planning", kind: "folder", modified: "Nov 27" },
    { id: "board", name: "Board update", kind: "slides", modified: "Nov 26" },
  ],
};

const planningFolder: DriveScene = {
  app: "drive",
  account: "work",
  path: `drive/folders/${FOLDER_ID}`,
  trail: ["My Drive", "Q4 Planning"],
  files: [
    { id: "kickoff", name: "Kickoff notes", kind: "doc", modified: "Nov 27" },
  ],
};

const withDoc: DriveScene = {
  ...planningFolder,
  files: [
    { id: DOC_ID, name: "Q4 plan", kind: "doc", modified: "Just now" },
    ...planningFolder.files,
  ],
};

const withSheet: DriveScene = {
  ...planningFolder,
  files: [
    { id: SHEET_ID, name: "Q4 budget", kind: "sheet", modified: "Just now" },
    ...withDoc.files,
  ],
};

const withDeck: DriveScene = {
  ...planningFolder,
  files: [
    { id: DECK_ID, name: "Q4 review", kind: "slides", modified: "Just now" },
    ...withSheet.files,
  ],
};

export const CREATE_IN_FOLDER_DEMO: DemoScript = {
  id: "create-in-folder",
  label: "Create in a folder",
  app: "drive",
  surface: "shell",
  initialScene: myDrive,
  steps: [
    {
      entry: {
        kind: "command",
        text: 'goog drive ls --name "Q4 Planning" --type folders',
        output: alignColumns([
          ["NAME", "FOLDER ID", "PARENT FOLDER IDS", "MODIFIED"],
          ["Q4 Planning", FOLDER_ID, "0AmYdR1ve", "2026-11-27"],
        ]),
      },
      scene: planningFolder,
      runMs: 700,
      holdMs: 1400,
    },
    {
      entry: {
        kind: "command",
        text: `goog docs create "Q4 plan" --folder ${FOLDER_ID}`,
        output: [
          `${DOC_ID}  https://docs.google.com/document/d/${DOC_ID}/edit`,
        ],
      },
      scene: withDoc,
      runMs: 900,
      holdMs: 1200,
    },
    {
      entry: {
        kind: "command",
        text: `goog sheets create "Q4 budget" --folder ${FOLDER_ID}`,
        output: [
          `${SHEET_ID}  https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`,
        ],
      },
      scene: withSheet,
      runMs: 900,
      holdMs: 1200,
    },
    {
      entry: {
        kind: "command",
        text: `goog slides create "Q4 review" --folder ${FOLDER_ID}`,
        output: [
          `${DECK_ID}  https://docs.google.com/presentation/d/${DECK_ID}/edit`,
        ],
      },
      scene: withDeck,
      runMs: 900,
      holdMs: 2200,
    },
  ],
};
