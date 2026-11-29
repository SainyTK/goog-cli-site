import type { Release } from "@/types";
import { SUGGEST_EDITS_DEMO } from "../demos";

export const V0_2_15: Release = {
  version: "v0.2.15",
  date: "2026-11-25",
  apps: ["docs"],
  title: "Suggested edits and anchored comments in Docs",
  summary:
    "Edit other people's documents the way you would in the Docs editor. Changes land as suggestions for the owner to accept or reject, and comments highlight the text they discuss.",
  changes: [
    {
      title: "Write edits as suggestions",
      body: "--suggest on docs text insert and docs text replace writes the change in Suggesting mode. Inserted text shows in color, replaced text is struck through, and each change gets a card in the margin. An account with comment access can suggest.",
      commands: [
        'goog docs text replace DOCUMENT_ID --find "lazy dog" --replace "sleepy cat" --suggest',
        'goog docs text insert DOCUMENT_ID "Reviewed draft. " --at "before-text:The quick" --suggest',
      ],
    },
    {
      title: "Review suggestions",
      body: "List open suggestions, including ones made in the browser, then accept, reject or withdraw them one at a time or all at once.",
      commands: [
        "goog docs suggestions DOCUMENT_ID --open",
        "goog docs suggestion-accept DOCUMENT_ID --suggestion-id SUGGESTION_ID",
        "goog docs suggestion-reject DOCUMENT_ID --all",
      ],
    },
    {
      title: "Comments anchored to text",
      body: "docs comment-create highlights the quoted text and puts the comment card beside it, like a comment added in the editor. Pick the anchor by quote, index range, entry, or page and line.",
      commands: [
        `goog docs comment-create DOCUMENT_ID --text "Can you confirm this?" --quote '$4.2M' --mention reviewer@example.com`,
        'goog docs comment-create DOCUMENT_ID --deleted "Prices were listed here." --text "Moved to the appendix." --quote "Pricing moved to the appendix."',
      ],
    },
  ],
  demos: [SUGGEST_EDITS_DEMO],
};
