import type { Account, AccountId, ProbeReason } from "@/types";
import { GOOGLE_COLORS } from "./colors";

export const DEMO_ACCOUNTS: Record<AccountId, Account> = {
  work: {
    id: "work",
    email: "alex@acme.com",
    label: "Work",
    color: GOOGLE_COLORS.blue,
  },
  client: {
    id: "client",
    email: "alex@northwind.io",
    label: "Client",
    color: GOOGLE_COLORS.green,
  },
  personal: {
    id: "personal",
    email: "alex.personal@gmail.com",
    label: "Personal",
    color: "#F29900",
  },
};

export const DEMO_ACCOUNT_ORDER: AccountId[] = ["work", "client", "personal"];

export const ACTIVE_ACCOUNT: AccountId = "work";

export const PROBE_REASON_LABELS: Record<ProbeReason, string> = {
  remembered: "Remembered",
  active: "Active",
  fallback: "Fallback",
  explicit: "--account",
};

export const ACCOUNT_HIGHLIGHTS = [
  {
    title: "Log in once per account",
    body: "One consent screen covers all six apps. Commands never open a browser again.",
  },
  {
    title: "Paste any link",
    body: "goog tries the remembered account, then the active one, then the rest, and remembers which one worked.",
  },
  {
    title: "Strict when you say so",
    body: "--account uses exactly that account, with no fallback.",
  },
];
