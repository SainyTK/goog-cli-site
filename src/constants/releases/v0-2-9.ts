import type { Release } from "@/types";

export const V0_2_9: Release = {
  version: "v0.2.9",
  date: "2026-08-17",
  apps: [],
  title: "Native Windows support",
  summary: "goog now ships Windows x64 builds with a PowerShell installer.",
  changes: [
    {
      title: "PowerShell installer",
      body: "install.ps1 installs goog.exe under your user programs folder, adds it to PATH and verifies the published checksum. Open a new terminal after the first install.",
      commands: [
        "irm https://raw.githubusercontent.com/SainyTK/goog-cli/main/install.ps1 | iex",
      ],
    },
    {
      title: "Preview and pinned versions",
      body: "Pass options through a script block, or set GOOG_CHANNEL or GOOG_VERSION before piping.",
      commands: [
        "& ([scriptblock]::Create((irm https://raw.githubusercontent.com/SainyTK/goog-cli/main/install.ps1))) -Channel preview",
      ],
    },
  ],
};
