import type { DemoScript, DocsScene } from "@/types";
import { markedBlock, textBlock } from "@/utils";

const DOC_ID = "1Q3rPt7Lx0";

const original: DocsScene = {
  app: "docs",
  account: "work",
  path: `document/d/${DOC_ID}`,
  title: "Q3 report",
  blocks: [
    textBlock("t", "title", "Q3 report"),
    textBlock(
      "p1",
      "paragraph",
      "We are pleased to be able to report that revenue grew to $4.2M, up 18% on Q2.",
    ),
    textBlock(
      "p2",
      "paragraph",
      "Churn fell to 2.1% after the onboarding redesign shipped in August.",
    ),
  ],
  cards: [],
};

const suggested: DocsScene = {
  ...original,
  blocks: [
    original.blocks[0],
    markedBlock("p1", "paragraph", [
      {
        text: "We are pleased to be able to report that revenue",
        mark: "deleted",
      },
      { text: "In Q3, revenue", mark: "inserted" },
      { text: " grew to $4.2M, up 18% on Q2." },
    ]),
    original.blocks[2],
  ],
  cards: [
    {
      id: "s1",
      kind: "suggestion",
      author: "alex@acme.com",
      body: 'Replace: "We are pleased to be able to report that revenue" with "In Q3, revenue"',
    },
  ],
};

const commented: DocsScene = {
  ...suggested,
  blocks: [
    suggested.blocks[0],
    markedBlock("p1", "paragraph", [
      {
        text: "We are pleased to be able to report that revenue",
        mark: "deleted",
      },
      { text: "In Q3, revenue", mark: "inserted" },
      { text: " grew to " },
      { text: "$4.2M", mark: "commented" },
      { text: ", up 18% on Q2." },
    ]),
    suggested.blocks[2],
  ],
  cards: [
    ...suggested.cards,
    {
      id: "c1",
      kind: "comment",
      author: "alex@acme.com",
      body: "@dana@acme.com Can you confirm this against the finance close?",
    },
  ],
};

export const SUGGEST_EDITS_DEMO: DemoScript = {
  id: "suggest-edits",
  label: "Suggest edits",
  app: "docs",
  surface: "claude",
  initialScene: original,
  steps: [
    {
      entry: {
        kind: "prompt",
        text: "Tighten the intro of the Q3 report as a suggestion so Dana can review it, and ask Dana to confirm the revenue figure.",
      },
      runMs: 900,
      holdMs: 300,
    },
    {
      entry: {
        kind: "tool",
        command: `goog docs text replace ${DOC_ID} --find "We are pleased to be able to report that revenue" --replace "In Q3, revenue" --suggest`,
        output: [
          `{"documentId":"${DOC_ID}","replies":[{"replaceAllText":{"occurrencesChanged":1}}]}`,
        ],
      },
      scene: suggested,
      runMs: 1000,
      holdMs: 2000,
    },
    {
      entry: {
        kind: "tool",
        command: `goog docs comment-create ${DOC_ID} --text "Can you confirm this against the finance close?" --quote "$4.2M" --mention dana@acme.com`,
        output: [
          '{"id":"AAAB3kQ9xLc","content":"Can you confirm this against the finance close?"}',
        ],
      },
      scene: commented,
      runMs: 1000,
      holdMs: 1400,
    },
    {
      entry: {
        kind: "reply",
        text: "The rewrite is waiting in the margin as a suggestion, and Dana has a comment on $4.2M. The text stays as it was until the suggestion is accepted.",
      },
      runMs: 0,
      holdMs: 2000,
    },
  ],
};
