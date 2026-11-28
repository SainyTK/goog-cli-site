import type { Release } from "@/types";

export const V0_2_1: Release = {
  version: "v0.2.1",
  date: "2026-07-03",
  apps: ["docs"],
  title: "Docs style templates",
  summary:
    "goog caches a document's styles and applies them to the content you add. The installer also handles systems where /usr/local/bin is not writable.",
  changes: [
    {
      title: "Style templates",
      body: "Read the cached style template for a document to see the styles new content will use.",
      commands: ["goog docs style template DOCUMENT_ID"],
    },
    {
      title: "Installer fallback",
      body: "When /usr/local/bin is not writable, the installer uses $HOME/.local/bin and warns if it is not on PATH.",
      commands: [
        "curl -fsSL https://raw.githubusercontent.com/SainyTK/goog-cli/main/install.sh | sh",
      ],
    },
  ],
};
