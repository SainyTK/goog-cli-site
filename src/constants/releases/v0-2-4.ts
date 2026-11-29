import type { Release } from "@/types";
import { INBOX_TO_DOC_DEMO } from "../demos";

export const V0_2_4: Release = {
  version: "v0.2.4",
  date: "2026-07-13",
  apps: ["slides", "calendar"],
  title: "Slides and Calendar",
  summary:
    "Two new apps. Build and edit presentations from the terminal, and manage calendars, events and sharing.",
  changes: [
    {
      title: "Slides",
      body: "Create presentations and slides, add text boxes, images, tables, shapes, lines and videos, then style, move, group and reorder them.",
      commands: [
        'goog slides create "Quarterly Review"',
        "goog slides slide create PRESENTATION_ID",
        'goog slides text-box PRESENTATION_ID --page-id SLIDE_ID --text "Q3 highlights"',
        'goog slides replace-text PRESENTATION_ID --find "{{quarter}}" --replace "Q3"',
      ],
    },
    {
      title: "Calendar events",
      body: "Create, update, move and delete events with flags, including recurrence, reminders and Google Meet links. Check free/busy before you book.",
      commands: [
        'goog calendar events create primary --summary "Planning" --start 2026-07-09T09:00:00+07:00 --end 2026-07-09T09:30:00+07:00 --google-meet',
        'goog calendar events quick-add primary "Lunch with Sam tomorrow at noon"',
        "goog calendar freebusy --time-min 2026-07-09T09:00:00Z --time-max 2026-07-09T17:00:00Z --calendar primary --calendar teammate@example.com",
      ],
    },
    {
      title: "Calendars and sharing",
      body: "Create secondary calendars and share them with access rules.",
      commands: [
        'goog calendar calendars create --summary "Team Launches" --time-zone Asia/Bangkok',
        "goog calendar acl add team-launches@example.com --scope user --value teammate@example.com --role writer",
      ],
    },
  ],
  demos: [INBOX_TO_DOC_DEMO],
};
