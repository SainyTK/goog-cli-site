import type { Release } from "@/types";

export const V0_2_2: Release = {
  version: "v0.2.2",
  date: "2026-07-06",
  apps: ["gmail"],
  title: "Gmail drafts",
  summary:
    "Write drafts with attachments or replies from the terminal, and open messages straight from a Gmail link.",
  changes: [
    {
      title: "Create drafts",
      body: "Write a draft with any number of attachments. The body can come from text, a file or stdin.",
      commands: [
        "goog mail draft --to teammate@example.com --subject 'Status update' --body @./message.txt --attachment ./report.pdf",
      ],
    },
    {
      title: "Reply drafts",
      body: "--reply-to creates the draft in the original message's thread.",
      commands: [
        "goog mail draft --reply-to MESSAGE_ID --body 'Thanks, I will review it today.'",
      ],
    },
    {
      title: "Gmail links",
      body: "mail read accepts a message link copied from Gmail in the browser.",
      commands: [
        'goog mail read "https://mail.google.com/mail/u/0/#inbox/MESSAGE_ID"',
      ],
    },
  ],
};
