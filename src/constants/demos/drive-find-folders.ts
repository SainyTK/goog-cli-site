import type { DemoScript, DriveScene } from "@/types";
import { alignColumns } from "@/utils";

const LEGAL_DRIVE_ID = "0ALg2Wd8kPz";
const FOLDER_ID = "1CnTr4Fd7Qx";

const myDrive: DriveScene = {
  app: "drive",
  account: "work",
  path: "drive/my-drive",
  trail: ["My Drive"],
  files: [
    { id: "q4", name: "Q4 Planning", kind: "folder", modified: "Nov 27" },
    { id: "board", name: "Board update", kind: "slides", modified: "Nov 26" },
    { id: "budget", name: "Team budget", kind: "sheet", modified: "Nov 20" },
  ],
};

const legalDrive: DriveScene = {
  app: "drive",
  account: "work",
  path: `drive/folders/${LEGAL_DRIVE_ID}`,
  trail: ["Shared drives", "Legal"],
  files: [
    { id: FOLDER_ID, name: "Contracts", kind: "folder", modified: "Nov 18" },
    { id: "policies", name: "Policies", kind: "folder", modified: "Oct 30" },
    { id: "nda", name: "NDA template", kind: "doc", modified: "Sep 12" },
  ],
};

const contractsFolder: DriveScene = {
  app: "drive",
  account: "work",
  path: `drive/folders/${FOLDER_ID}`,
  trail: ["Shared drives", "Legal", "Contracts"],
  files: [
    { id: "msa", name: "Northwind MSA", kind: "doc", modified: "Nov 18" },
    { id: "acme-nda", name: "Acme NDA", kind: "pdf", modified: "Oct 02" },
  ],
};

export const DRIVE_FIND_FOLDERS_DEMO: DemoScript = {
  id: "drive-find-folders",
  label: "Find folders",
  app: "drive",
  surface: "shell",
  initialScene: myDrive,
  steps: [
    {
      entry: {
        kind: "command",
        text: "goog drive drives",
        output: alignColumns([
          ["NAME", "DRIVE ID"],
          ["Finance", "0AFn7Rt2wQa"],
          ["Legal", LEGAL_DRIVE_ID],
          ["Marketing", "0AMk3Vp9sLe"],
        ]),
      },
      runMs: 700,
      holdMs: 1400,
    },
    {
      entry: {
        kind: "command",
        text: 'goog drive ls --name "Contracts" --type folders',
        output: alignColumns([
          ["NAME", "FOLDER ID", "PARENT FOLDER IDS", "MODIFIED"],
          ["Contracts", FOLDER_ID, LEGAL_DRIVE_ID, "2026-11-18"],
        ]),
      },
      scene: legalDrive,
      runMs: 900,
      holdMs: 1800,
    },
    {
      entry: {
        kind: "command",
        text: `goog drive info ${FOLDER_ID}`,
        output: alignColumns([
          ["NAME", "Contracts"],
          ["ID", FOLDER_ID],
          ["MIME TYPE", "application/vnd.google-apps.folder"],
          ["PARENT FOLDER IDS", LEGAL_DRIVE_ID],
          ["SHARED DRIVE ID", LEGAL_DRIVE_ID],
          ["MODIFIED", "2026-11-18T08:41:12.000Z"],
        ]),
      },
      scene: contractsFolder,
      runMs: 700,
      holdMs: 2400,
    },
  ],
};
