import type { DemoScript, DriveScene } from "@/types";
import { alignColumns } from "@/utils";

const FOLDER_ID = "0BxCt4Rf1";
const UPLOAD_ID = "1Up9Wd3Ke6";
const DOC_ID = "1Cv2Gd8Hn4";

const myDrive: DriveScene = {
  app: "drive",
  account: "work",
  path: "drive/my-drive",
  trail: ["My Drive"],
  files: [
    { id: "contracts", name: "Contracts", kind: "folder", modified: "Nov 18" },
    { id: "q4", name: "Q4 Planning", kind: "folder", modified: "Nov 27" },
    { id: "board", name: "Board update", kind: "slides", modified: "Nov 26" },
  ],
};

const contracts: DriveScene = {
  app: "drive",
  account: "work",
  path: `drive/folders/${FOLDER_ID}`,
  trail: ["My Drive", "Contracts"],
  files: [
    { id: "acme-nda", name: "Acme NDA", kind: "pdf", modified: "Oct 02" },
    {
      id: "vendor",
      name: "Vendor terms 2026",
      kind: "doc",
      modified: "Nov 18",
    },
  ],
};

const uploaded: DriveScene = {
  ...contracts,
  files: [
    {
      id: UPLOAD_ID,
      name: "northwind-msa.docx",
      kind: "word",
      modified: "Just now",
    },
    ...contracts.files,
  ],
};

const converted: DriveScene = {
  ...contracts,
  files: [
    { id: DOC_ID, name: "northwind-msa", kind: "doc", modified: "Just now" },
    ...uploaded.files,
  ],
};

const tidied: DriveScene = {
  ...contracts,
  files: converted.files.filter((file) => file.id !== UPLOAD_ID),
};

export const DRIVE_CONVERT_DEMO: DemoScript = {
  id: "drive-convert",
  label: "Drive",
  app: "drive",
  surface: "shell",
  initialScene: myDrive,
  steps: [
    {
      entry: {
        kind: "command",
        text: 'goog drive ls --name "Contracts" --type folders',
        output: alignColumns([
          ["NAME", "FOLDER ID", "PARENT FOLDER IDS", "MODIFIED"],
          ["Contracts", FOLDER_ID, "0AmYdR1ve", "2026-11-18"],
        ]),
      },
      scene: contracts,
      runMs: 700,
      holdMs: 1500,
    },
    {
      entry: {
        kind: "command",
        text: `goog drive upload ./northwind-msa.docx --folder ${FOLDER_ID}`,
        output: [
          `${UPLOAD_ID}  https://drive.google.com/file/d/${UPLOAD_ID}/view`,
        ],
      },
      scene: uploaded,
      runMs: 1100,
      holdMs: 1500,
    },
    {
      entry: {
        kind: "command",
        text: `goog drive convert ${UPLOAD_ID} --to google-doc --folder ${FOLDER_ID}`,
        output: [
          `${DOC_ID}  https://docs.google.com/document/d/${DOC_ID}/edit`,
        ],
      },
      scene: converted,
      runMs: 1000,
      holdMs: 1500,
    },
    {
      entry: {
        kind: "command",
        text: `goog drive trash ${UPLOAD_ID}`,
        output: [`Trashed  ${UPLOAD_ID}`],
      },
      scene: tidied,
      runMs: 700,
      holdMs: 2000,
    },
  ],
};
