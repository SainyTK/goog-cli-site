import type { Release } from "@/types";

export const V0_2_8: Release = {
  version: "v0.2.8",
  date: "2026-08-13",
  apps: ["docs", "drive"],
  title: "Plain-text export and moving Drive files",
  summary:
    "Read a document as plain text and move files between folders. The goog agent skill is also listed on skills.sh.",
  changes: [
    {
      title: "Export a document as text",
      body: "Print a document's text, ready to pipe into other tools or an agent.",
      commands: ["goog docs export-text DOCUMENT_ID"],
    },
    {
      title: "Move files and folders",
      body: "drive move puts a file or folder into another folder.",
      commands: ["goog drive move FILE_ID --to FOLDER_ID"],
    },
    {
      title: "Agent skill on skills.sh",
      body: "Install the skill and your coding agent uses goog for Workspace tasks.",
      commands: ["npx skills add SainyTK/goog-cli"],
    },
  ],
};
