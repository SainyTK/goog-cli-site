export type AppId =
  | "gmail"
  | "drive"
  | "docs"
  | "sheets"
  | "slides"
  | "calendar";

export type WorkspaceApp = {
  id: AppId;
  name: string;
  summary: string;
};
