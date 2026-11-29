import type { DemoScript, GmailScene, MailItem } from "@/types";
import { alignColumns } from "@/utils";

const LABEL = "Invoices";
const QUERY = "from:billing@acme.com";

const INVOICES: MailItem[] = [
  {
    id: "18c3a1f2b7",
    from: "Acme Billing",
    subject: "Invoice INV-1184",
    snippet: "Your November invoice is ready.",
    time: "Nov 28",
  },
  {
    id: "18c1d9e4a0",
    from: "Acme Billing",
    subject: "Invoice INV-1127",
    snippet: "Your October invoice is ready.",
    time: "Oct 29",
  },
];

const OTHERS: MailItem[] = [
  {
    id: "o1",
    from: "Priya Shah",
    subject: "Pilot store list",
    snippet: "All 12 pilot stores confirmed for 7 December.",
    time: "Nov 27",
  },
  {
    id: "o2",
    from: "Tom Reyes",
    subject: "Kiosk firmware delay",
    snippet: "Firmware 2.4 slips one week, to 18 December.",
    time: "Nov 26",
  },
];

const inbox: GmailScene = {
  app: "gmail",
  account: "work",
  path: "mail/u/0/#inbox",
  label: "Inbox",
  userLabels: ["Clients"],
  messages: [INVOICES[0], OTHERS[0], OTHERS[1], INVOICES[1]],
};

const withLabel: GmailScene = {
  ...inbox,
  userLabels: ["Clients", LABEL],
};

const matched: GmailScene = {
  ...withLabel,
  path: `mail/u/0/#search/${encodeURIComponent(QUERY)}`,
  messages: withLabel.messages.map((message) => ({
    ...message,
    highlighted: INVOICES.includes(message),
  })),
};

const filed: GmailScene = {
  ...withLabel,
  messages: OTHERS,
};

const labelView: GmailScene = {
  ...withLabel,
  path: `mail/u/0/#label/${encodeURIComponent(LABEL)}`,
  label: LABEL,
  messages: INVOICES.map((message) => ({ ...message, labels: [LABEL] })),
};

const MATCH_TABLE = alignColumns([
  ["DATE", "FROM", "SUBJECT", "MESSAGE ID"],
  ["2026-11-28", "Acme Billing", INVOICES[0].subject, INVOICES[0].id],
  ["2026-10-29", "Acme Billing", INVOICES[1].subject, INVOICES[1].id],
]);

export const MAIL_LABELS_DEMO: DemoScript = {
  id: "mail-labels",
  label: "Label and archive",
  app: "gmail",
  surface: "claude",
  initialScene: inbox,
  steps: [
    {
      entry: {
        kind: "prompt",
        text: "File every Acme invoice under a new Invoices label and take them out of my inbox.",
      },
      runMs: 900,
      holdMs: 300,
    },
    {
      entry: {
        kind: "tool",
        command: `goog mail label-create '${LABEL}'`,
        output: alignColumns([["Created label", LABEL, "Label_4821"]]),
      },
      scene: withLabel,
      runMs: 900,
      holdMs: 1200,
    },
    {
      entry: {
        kind: "tool",
        command: `goog mail modify --query '${QUERY}' --add-label '${LABEL}' --archive --dry-run`,
        output: [
          `Would modify 2 messages matching \`${QUERY}\`: add ${LABEL}; remove INBOX`,
          ...MATCH_TABLE,
        ],
      },
      scene: matched,
      runMs: 1000,
      holdMs: 1600,
    },
    {
      entry: {
        kind: "tool",
        command: `goog mail modify --query '${QUERY}' --add-label '${LABEL}' --archive`,
        output: [
          `Modified 2 messages matching \`${QUERY}\`: add ${LABEL}; remove INBOX`,
        ],
      },
      scene: filed,
      runMs: 1000,
      holdMs: 1400,
    },
    {
      entry: {
        kind: "reply",
        text: "Both Acme invoices are under Invoices and out of your inbox. Nothing was deleted.",
      },
      scene: labelView,
      runMs: 0,
      holdMs: 2400,
    },
  ],
};
