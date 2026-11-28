import type { CalendarScene, DemoScript, DocsScene, GmailScene } from "@/types";
import { alignColumns, textBlock } from "@/utils";
import { GOOGLE_COLORS } from "../colors";

const DOC_ID = "1Dk8Hs2Wq5";

const northwindInbox: GmailScene = {
  app: "gmail",
  account: "client",
  path: "mail/u/1/#inbox",
  label: "Inbox",
  messages: [
    {
      id: "m1",
      from: "Priya Shah",
      subject: "Pilot store list",
      snippet: "All 12 pilot stores confirmed for 7 December.",
      time: "Nov 27",
    },
    {
      id: "m2",
      from: "Tom Reyes",
      subject: "Kiosk firmware delay",
      snippet: "Firmware 2.4 slips one week, to 18 December.",
      time: "Nov 26",
    },
    {
      id: "m3",
      from: "Facilities",
      subject: "Parking pass renewal",
      snippet: "Renew your pass before the end of the month.",
      time: "Nov 25",
    },
    {
      id: "m4",
      from: "Priya Shah",
      subject: "Week 48 budget sign-off",
      snippet: "Budget approved, with a 5% buffer for training.",
      time: "Nov 24",
    },
  ],
};

const highlightedInbox: GmailScene = {
  ...northwindInbox,
  path: "mail/u/1/#search/newer_than%3A7d",
  messages: northwindInbox.messages.map((message) => ({
    ...message,
    highlighted: message.id !== "m3",
  })),
};

const blankDoc: DocsScene = {
  app: "docs",
  account: "client",
  path: `document/d/${DOC_ID}`,
  title: "Northwind status, week 48",
  blocks: [textBlock("t", "title", "Northwind status, week 48")],
  cards: [],
};

const filledDoc: DocsScene = {
  ...blankDoc,
  blocks: [
    ...blankDoc.blocks,
    textBlock("h", "heading", "Highlights"),
    textBlock("b1", "bullet", "Pilot: all 12 stores confirmed for 7 December."),
    textBlock("b2", "bullet", "Risk: kiosk firmware 2.4 moves to 18 December."),
    textBlock("b3", "bullet", "Budget: approved with a 5% training buffer."),
  ],
};

const DAYS = ["Mon 30", "Tue 1", "Wed 2", "Thu 3", "Fri 4"];

const personalCalendar: CalendarScene = {
  app: "calendar",
  account: "personal",
  path: "calendar/u/2/r/week/2026/11/30",
  days: DAYS,
  events: [
    {
      id: "gym",
      day: 0,
      start: 7,
      end: 8,
      title: "Gym",
      color: GOOGLE_COLORS.green,
    },
    {
      id: "dentist",
      day: 2,
      start: 12,
      end: 13,
      title: "Dentist",
      color: "#F29900",
    },
    {
      id: "dinner",
      day: 3,
      start: 18,
      end: 19.5,
      title: "Dinner with Sam",
      color: GOOGLE_COLORS.red,
    },
  ],
};

const bookedCalendar: CalendarScene = {
  ...personalCalendar,
  events: [
    ...personalCalendar.events,
    {
      id: "review",
      day: 4,
      start: 16,
      end: 16.5,
      title: "Review Northwind status",
      color: GOOGLE_COLORS.blue,
    },
  ],
};

export const INBOX_TO_DOC_DEMO: DemoScript = {
  id: "inbox-to-doc",
  label: "Inbox to Doc and Calendar",
  app: "gmail",
  surface: "claude",
  initialScene: northwindInbox,
  steps: [
    {
      entry: {
        kind: "prompt",
        text: "Summarize this week's Northwind emails into a status doc, then block 30 minutes on my personal calendar on Friday to review it.",
      },
      runMs: 900,
      holdMs: 300,
    },
    {
      entry: {
        kind: "tool",
        command:
          "goog --account alex@northwind.io mail list 'from:northwind.io newer_than:7d' --limit 3",
        output: alignColumns([
          ["DATE", "FROM", "SUBJECT", "MESSAGE ID"],
          ["2026-11-27", "Priya Shah", "Pilot store list", "18c2a9f0e1"],
          ["2026-11-26", "Tom Reyes", "Kiosk firmware delay", "18c29b77d4"],
          ["2026-11-24", "Priya Shah", "Week 48 budget sign-off", "18c27e1a3c"],
        ]),
      },
      scene: highlightedInbox,
      runMs: 1000,
      holdMs: 1800,
    },
    {
      entry: {
        kind: "tool",
        command: `goog --account alex@northwind.io docs create "Northwind status, week 48"`,
        output: [
          `${DOC_ID}  https://docs.google.com/document/d/${DOC_ID}/edit`,
        ],
      },
      scene: blankDoc,
      runMs: 900,
      holdMs: 1200,
    },
    {
      entry: {
        kind: "tool",
        command: `goog docs text insert ${DOC_ID} "$(cat status.md)" --at after-heading:"Northwind status, week 48"`,
        output: [`{"documentId":"${DOC_ID}","replies":[{}]}`],
      },
      scene: filledDoc,
      runMs: 1000,
      holdMs: 1800,
    },
    {
      entry: {
        kind: "tool",
        command:
          'goog --account alex.personal@gmail.com calendar events create primary --summary "Review Northwind status" --start 2026-12-04T16:00:00+07:00 --end 2026-12-04T16:30:00+07:00',
        output: [
          '{"id":"7q2kd9vfh3","status":"confirmed","summary":"Review Northwind status"}',
        ],
      },
      scene: bookedCalendar,
      runMs: 1000,
      holdMs: 1200,
    },
    {
      entry: {
        kind: "reply",
        text: "Done. The status doc is in your Northwind Drive, and the review is on your personal calendar on Friday, 4:00 to 4:30 PM.",
      },
      runMs: 0,
      holdMs: 2000,
    },
  ],
};
