import type { AgentTrait } from "@/types";

export const AGENT_TRAITS: AgentTrait[] = [
  {
    title: "Readable by default, JSON on request",
    body: "Tables for people, the full structured result for scripts.",
    example: "goog calendar events list primary --json",
  },
  {
    title: "Clean stdout",
    body: "Progress and update notices go to stderr, so pipes and exit codes stay intact.",
    example: "goog sheets values get-table ID 'A1:D9' --format csv | wc -l",
  },
  {
    title: "Preview before writing",
    body: "Dry runs show the exact change. Revision guards stop overwriting a newer edit.",
    example: "goog docs text replace ID --find draft --replace final --dry-run",
  },
  {
    title: "Respect other people's files",
    body: "Edits can land as suggestions and comments anchor to the text they discuss.",
    example: "goog docs text replace ID --find old --replace new --suggest",
  },
  {
    title: "No browser in the loop",
    body: "One consent screen per account at login. Ordinary commands never open a browser or prompt.",
    example: "goog auth login",
  },
];
