import type { DemoScript, DocsScene, DocTab } from "@/types";
import { markedBlock, textBlock } from "@/utils";

const DOC_ID = "1Tb7Kq3Nm8";

const TABS: DocTab[] = [
  { id: "t.0", title: "Proposal", level: 0 },
  { id: "t.k2x9", title: "Appendix", level: 1 },
  { id: "t.m4p1", title: "Meeting notes", level: 0 },
];

const proposal: DocsScene = {
  app: "docs",
  account: "work",
  path: `document/d/${DOC_ID}/edit?tab=t.0`,
  title: "Northwind proposal",
  tabs: TABS,
  tab: "Proposal",
  blocks: [
    textBlock("p-t", "title", "Northwind proposal"),
    textBlock(
      "p-1",
      "paragraph",
      "We propose a 12-store pilot from 7 December, with a full rollout in Q1.",
    ),
    textBlock("p-2", "paragraph", "Pricing and terms are in the appendix."),
  ],
  cards: [],
};

const appendix: DocsScene = {
  ...proposal,
  path: `document/d/${DOC_ID}/edit?tab=t.k2x9`,
  tab: "Appendix",
  blocks: [
    textBlock("a-t", "title", "Appendix"),
    textBlock("a-h", "heading", "Pricing"),
    textBlock("a-1", "bullet", "Kiosk licence: $40 per store per month."),
    textBlock("a-2", "bullet", "Onboarding: one-off fee of $1,200."),
  ],
};

const replaced: DocsScene = {
  ...appendix,
  blocks: [
    appendix.blocks[0],
    appendix.blocks[1],
    markedBlock("a-1", "bullet", [
      { text: "Kiosk licence: " },
      { text: "$36 per store per month", mark: "replaced" },
      { text: "." },
    ]),
    appendix.blocks[3],
  ],
};

export const DOCS_TAB_EDIT_DEMO: DemoScript = {
  id: "docs-tab-edit",
  label: "Edit a tab",
  app: "docs",
  surface: "shell",
  initialScene: proposal,
  steps: [
    {
      entry: {
        kind: "command",
        text: `goog docs export-markdown ${DOC_ID} --tab-id Appendix`,
        output: [
          "# Appendix",
          "",
          "## Pricing",
          "",
          "- Kiosk licence: $40 per store per month.",
          "- Onboarding: one-off fee of $1,200.",
        ],
      },
      scene: appendix,
      runMs: 800,
      holdMs: 1800,
    },
    {
      entry: {
        kind: "command",
        text: `goog docs text replace ${DOC_ID} --find '$40 per store per month' --replace '$36 per store per month' --tab-id Appendix`,
        output: [
          `{"documentId":"${DOC_ID}","replies":[{"replaceAllText":{"occurrencesChanged":1}}]}`,
        ],
      },
      scene: replaced,
      runMs: 1000,
      holdMs: 2600,
    },
  ],
};
