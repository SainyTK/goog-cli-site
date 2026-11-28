import type { AccountId } from "./account";

export type MailItem = {
  id: string;
  from: string;
  subject: string;
  snippet: string;
  time: string;
  highlighted?: boolean;
};

export type MailDraft = {
  to: string;
  cc?: string;
  subject: string;
  body: string[];
  attachments: string[];
};

export type DocMark = "inserted" | "deleted" | "commented";

export type DocSegment = {
  text: string;
  mark?: DocMark;
};

export type DocBlockKind = "title" | "heading" | "paragraph" | "bullet";

export type DocBlock = {
  id: string;
  kind: DocBlockKind;
  segments: DocSegment[];
};

export type DocCard = {
  id: string;
  kind: "suggestion" | "comment";
  author: string;
  body: string;
};

export type SheetRow = {
  id: string;
  cells: string[];
  highlighted?: number[];
};

export type CalendarEvent = {
  id: string;
  day: number;
  start: number;
  end: number;
  title: string;
  color: string;
};

export type DriveFileKind =
  | "folder"
  | "doc"
  | "sheet"
  | "slides"
  | "word"
  | "pdf";

export type DriveFile = {
  id: string;
  name: string;
  kind: DriveFileKind;
  modified: string;
  note?: string;
};

type SceneBase = {
  account: AccountId;
  path: string;
};

export type GmailScene = SceneBase & {
  app: "gmail";
  label: string;
  messages: MailItem[];
  draft?: MailDraft;
};

export type DocsScene = SceneBase & {
  app: "docs";
  title: string;
  blocks: DocBlock[];
  cards: DocCard[];
};

export type SheetsScene = SceneBase & {
  app: "sheets";
  title: string;
  tab: string;
  tabs?: string[];
  columns: string[];
  rows: SheetRow[];
  boldHeader?: boolean;
};

export type CalendarScene = SceneBase & {
  app: "calendar";
  days: string[];
  events: CalendarEvent[];
};

export type DriveScene = SceneBase & {
  app: "drive";
  trail: string[];
  files: DriveFile[];
};

export type WorkspaceScene =
  | GmailScene
  | DocsScene
  | SheetsScene
  | CalendarScene
  | DriveScene;
