import type { Release } from "@/types";

export const V0_2_5: Release = {
  version: "v0.2.5",
  date: "2026-07-13",
  apps: [],
  title: "No more surprise consent screens",
  summary:
    "Ordinary commands never reopen the Google consent screen. A token missing a scope fails at once with the one command that fixes it.",
  changes: [
    {
      title: "Fail fast on missing scopes",
      body: "Run login again for that account to grant every supported scope on one consent screen.",
      commands: ["goog auth login"],
    },
  ],
};
