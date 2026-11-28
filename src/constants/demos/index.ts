import type { DemoScript } from "@/types";
import { CREATE_IN_FOLDER_DEMO } from "./create-in-folder";
import { DRIVE_CONVERT_DEMO } from "./drive-convert";
import { DRIVE_FIND_FOLDERS_DEMO } from "./drive-find-folders";
import { DRIVE_UPDATE_DEMO } from "./drive-update";
import { INBOX_TO_DOC_DEMO } from "./inbox-to-doc";
import { MAIL_DRAFT_EDIT_DEMO } from "./mail-draft-edit";
import { MULTI_ACCOUNT_DEMO } from "./multi-account";
import { SHEETS_APPEND_DEMO } from "./sheets-append";
import { SHEETS_COPY_TAB_DEMO } from "./sheets-copy-tab";
import { SUGGEST_EDITS_DEMO } from "./suggest-edits";

export {
  CREATE_IN_FOLDER_DEMO,
  DRIVE_CONVERT_DEMO,
  DRIVE_FIND_FOLDERS_DEMO,
  DRIVE_UPDATE_DEMO,
  INBOX_TO_DOC_DEMO,
  MAIL_DRAFT_EDIT_DEMO,
  MULTI_ACCOUNT_DEMO,
  SHEETS_APPEND_DEMO,
  SHEETS_COPY_TAB_DEMO,
  SUGGEST_EDITS_DEMO,
};

export const SHOWCASE_DEMOS: DemoScript[] = [
  INBOX_TO_DOC_DEMO,
  SUGGEST_EDITS_DEMO,
  SHEETS_APPEND_DEMO,
  DRIVE_CONVERT_DEMO,
];
