import type { Release } from "@/types";

export const V0_2_17: Release = {
  version: "v0.2.17",
  date: "2026-11-28",
  apps: [],
  title: "Safer sign-in and local files",
  summary:
    "Browser sign-in now uses PKCE and a random state, and the files that hold your tokens and settings are readable only by you.",
  changes: [
    {
      title: "PKCE browser sign-in",
      body: "goog auth login sends a PKCE S256 challenge and a random state taken from the operating system, so a login code caught on the way back cannot be used by another program.",
      commands: ["goog auth login"],
    },
    {
      title: "Private local files",
      body: "auth.json and config.toml are written with 0600 permissions through a temporary file and a rename, so a crash never leaves a half-written file. A new ~/.goog folder is created as 0700.",
    },
    {
      title: "Corrected telemetry notice",
      body: "The first-run notice now lists the local hour, weekday and hashed account ID that v0.2.16 sends. Anyone who saw the old wording sees the notice once more.",
    },
  ],
};
