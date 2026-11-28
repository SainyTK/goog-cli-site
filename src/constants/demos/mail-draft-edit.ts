import type { DemoScript, GmailScene } from "@/types";
import { alignColumns } from "@/utils";

const DRAFT_ID = "r-4821937562";

const inbox: GmailScene = {
  app: "gmail",
  account: "work",
  path: "mail/u/0/#drafts",
  label: "Drafts",
  messages: [
    {
      id: "d1",
      from: "Draft",
      subject: "Q3 status update",
      snippet: "Hi Dana, the Q3 report is attached.",
      time: "Nov 27",
    },
    {
      id: "d2",
      from: "Draft",
      subject: "Offsite agenda",
      snippet: "Rough agenda for the January offsite.",
      time: "Nov 21",
    },
  ],
  draft: {
    to: "dana@acme.com",
    subject: "Q3 status update",
    body: ["Hi Dana,", "The Q3 report is attached. Revenue came in at $4.1M."],
    attachments: ["q3-report-v1.pdf"],
  },
};

const edited: GmailScene = {
  ...inbox,
  draft: {
    to: "dana@acme.com",
    cc: "priya@acme.com",
    subject: "Q3 status update",
    body: [
      "Hi Dana,",
      "The revised Q3 report is attached. Revenue closed at $4.2M after the finance close.",
    ],
    attachments: ["q3-report-v2.pdf"],
  },
};

export const MAIL_DRAFT_EDIT_DEMO: DemoScript = {
  id: "mail-draft-edit",
  label: "Edit a draft",
  app: "gmail",
  surface: "claude",
  initialScene: inbox,
  steps: [
    {
      entry: {
        kind: "prompt",
        text: "Update my Q3 status draft to Dana with the final revenue figure, cc Priya, and swap the report for v2.",
      },
      runMs: 900,
      holdMs: 300,
    },
    {
      entry: {
        kind: "tool",
        command: "goog mail drafts 'subject:\"Q3 status\"'",
        output: alignColumns([
          ["DATE", "TO", "SUBJECT", "DRAFT ID"],
          ["2026-11-27", "dana@acme.com", "Q3 status update", DRAFT_ID],
        ]),
      },
      runMs: 900,
      holdMs: 1200,
    },
    {
      entry: {
        kind: "tool",
        command: `goog mail draft ${DRAFT_ID} --body @./revised.txt --add-cc priya@acme.com --remove-attachment q3-report-v1.pdf --attachment ./q3-report-v2.pdf`,
        output: alignColumns([
          ["DRAFT ID", "MESSAGE ID", "THREAD ID", "LINK"],
          [
            DRAFT_ID,
            "18c2f0a9d3",
            "18c2e7b1c4",
            "https://mail.google.com/mail/u/0/#drafts?compose=18c2f0a9d3",
          ],
        ]),
      },
      scene: edited,
      runMs: 1100,
      holdMs: 1400,
    },
    {
      entry: {
        kind: "reply",
        text: "The draft now says $4.2M, copies Priya and carries q3-report-v2.pdf. It is still a draft, so nothing was sent.",
      },
      runMs: 0,
      holdMs: 2000,
    },
  ],
};
