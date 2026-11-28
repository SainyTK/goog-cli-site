import type { AppId, WorkspaceApp } from "@/types";

export const WORKSPACE_APPS: WorkspaceApp[] = [
  {
    id: "drive",
    name: "Drive",
    summary:
      "List, find, upload, replace, move, convert Office files and trash. Comments on any file.",
  },
  {
    id: "docs",
    name: "Docs",
    summary:
      "Create from templates, edit text, images, tables and styles, anchor comments and write suggestions.",
  },
  {
    id: "sheets",
    name: "Sheets",
    summary:
      "Read and write values as tables or CSV, format ranges, manage tabs, filters and protection.",
  },
  {
    id: "slides",
    name: "Slides",
    summary:
      "Create decks and edit slides, text, images, tables and shapes, or send raw batch updates.",
  },
  {
    id: "calendar",
    name: "Calendar",
    summary:
      "Check free/busy, then create, update, move and delete events and calendars.",
  },
  {
    id: "gmail",
    name: "Gmail",
    summary:
      "Search and read messages, download attachments, write reply drafts and edit drafts in place.",
  },
];

export const APP_NAMES: Record<AppId, string> = {
  drive: "Drive",
  docs: "Docs",
  sheets: "Sheets",
  slides: "Slides",
  calendar: "Calendar",
  gmail: "Gmail",
};

export const APP_HOSTS: Record<AppId, string> = {
  drive: "drive.google.com",
  docs: "docs.google.com",
  sheets: "docs.google.com",
  slides: "docs.google.com",
  calendar: "calendar.google.com",
  gmail: "mail.google.com",
};
