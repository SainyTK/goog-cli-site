import type { Release } from "@/types";

export const V0_2_16: Release = {
  version: "v0.2.16",
  date: "2026-11-28",
  apps: [],
  title: "Anonymous usage counts",
  summary:
    "Release builds now send one anonymous event per command, so maintainers can see which commands people use. Nothing that identifies you or your files leaves your machine, and one setting turns it off.",
  changes: [
    {
      title: "What is sent",
      body: "The command name (such as drive ls), the result, the exit code, the duration, the local hour and weekday, the goog version and the operating system. Devices are counted by a random ID and accounts by a one-way hash.",
    },
    {
      title: "What is never sent",
      body: "Arguments, file and resource IDs, file contents and email addresses. Source builds, CI runs and test runs send nothing.",
    },
    {
      title: "Turn it off",
      body: "The first run prints a notice and sends nothing. Set either variable, or telemetry = false under [settings] in ~/.goog/config.toml.",
      commands: ["export GOOG_TELEMETRY=off", "export DO_NOT_TRACK=1"],
    },
  ],
};
