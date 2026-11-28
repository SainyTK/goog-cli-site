import type { DemoScript } from "@/types";
import { DRIVE_CONVERT_DEMO } from "./drive-convert";
import { INBOX_TO_DOC_DEMO } from "./inbox-to-doc";
import { MULTI_ACCOUNT_DEMO } from "./multi-account";
import { SHEETS_APPEND_DEMO } from "./sheets-append";
import { SUGGEST_EDITS_DEMO } from "./suggest-edits";

export { MULTI_ACCOUNT_DEMO };

export const SHOWCASE_DEMOS: DemoScript[] = [
  INBOX_TO_DOC_DEMO,
  SUGGEST_EDITS_DEMO,
  SHEETS_APPEND_DEMO,
  DRIVE_CONVERT_DEMO,
];
