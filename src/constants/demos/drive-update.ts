import type { DemoScript, DriveScene } from "@/types";
import { alignColumns } from "@/utils";

const FILE_ID = "1Rp4Kq9Tz3";
const MODIFIED = "2026-11-20T09:15:00.000Z";

const reports: DriveScene = {
  app: "drive",
  account: "work",
  path: "drive/folders/0Rp7Ts1Lm",
  trail: ["My Drive", "Reports"],
  files: [
    { id: FILE_ID, name: "q3-report.pdf", kind: "pdf", modified: "Nov 20" },
    { id: "q2", name: "q2-report.pdf", kind: "pdf", modified: "Aug 14" },
  ],
};

const updated: DriveScene = {
  ...reports,
  files: [
    { id: FILE_ID, name: "q3-report.pdf", kind: "pdf", modified: "Just now" },
    ...reports.files.slice(1),
  ],
};

const withVersions: DriveScene = {
  ...updated,
  files: [
    {
      id: FILE_ID,
      name: "q3-report.pdf",
      kind: "pdf",
      modified: "Just now",
      note: "2 versions",
    },
    ...reports.files.slice(1),
  ],
};

export const DRIVE_UPDATE_DEMO: DemoScript = {
  id: "drive-update",
  label: "Replace a file",
  app: "drive",
  surface: "shell",
  initialScene: reports,
  steps: [
    {
      entry: {
        kind: "command",
        text: `goog drive info ${FILE_ID}`,
        output: alignColumns([
          ["NAME", "q3-report.pdf"],
          ["ID", FILE_ID],
          ["MIME TYPE", "application/pdf"],
          ["MODIFIED", MODIFIED],
        ]),
      },
      runMs: 700,
      holdMs: 1400,
    },
    {
      entry: {
        kind: "command",
        text: `goog drive update ${FILE_ID} ./q3-report.pdf --expect-modified-time ${MODIFIED}`,
        output: [`${FILE_ID}  https://drive.google.com/file/d/${FILE_ID}/view`],
      },
      scene: updated,
      runMs: 1100,
      holdMs: 1500,
    },
    {
      entry: {
        kind: "command",
        text: `goog drive revisions ${FILE_ID}`,
        output: alignColumns([
          [
            "REVISION ID",
            "MODIFIED",
            "SIZE",
            "MD5",
            "KEEP FOREVER",
            "FILE NAME",
          ],
          [
            "0B7rV1",
            MODIFIED,
            "418204",
            "9f2c41d0a7b3",
            "false",
            "q3-report.pdf",
          ],
          [
            "0B7rV2",
            "2026-11-28T03:12:40.000Z",
            "431877",
            "c81e5a2f6d90",
            "false",
            "q3-report.pdf",
          ],
        ]),
      },
      scene: withVersions,
      runMs: 700,
      holdMs: 2400,
    },
  ],
};
