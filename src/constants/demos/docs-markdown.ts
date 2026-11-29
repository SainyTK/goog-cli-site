import type { DemoScript, DocsScene, DriveScene } from "@/types";
import { markedBlock, textBlock } from "@/utils";

const DOC_ID = "1Md4Rw9Hx2";

const MARKDOWN = [
  "# Q3 report",
  "",
  "Revenue grew to **$4.2M**, up 18% on Q2.",
  "",
  "## Highlights",
  "",
  "- Churn fell to 2.1% after the onboarding redesign.",
  "- 12 pilot stores signed for December.",
];

const myDrive: DriveScene = {
  app: "drive",
  account: "work",
  path: "drive/my-drive",
  trail: ["My Drive"],
  files: [
    { id: "q2", name: "Q2 report", kind: "doc", modified: "Aug 4" },
    { id: "budget", name: "Q3 budget", kind: "sheet", modified: "Jul 9" },
  ],
};

const created: DocsScene = {
  app: "docs",
  account: "work",
  path: `document/d/${DOC_ID}/edit`,
  title: "Q3 report",
  blocks: [
    textBlock("t", "title", "Q3 report"),
    markedBlock("p1", "paragraph", [
      { text: "Revenue grew to " },
      { text: "$4.2M", mark: "bold" },
      { text: ", up 18% on Q2." },
    ]),
    textBlock("h", "heading", "Highlights"),
    textBlock(
      "b1",
      "bullet",
      "Churn fell to 2.1% after the onboarding redesign.",
    ),
    textBlock("b2", "bullet", "12 pilot stores signed for December."),
  ],
  cards: [],
};

export const DOCS_MARKDOWN_DEMO: DemoScript = {
  id: "docs-markdown",
  label: "Markdown to Doc",
  app: "docs",
  surface: "shell",
  initialScene: myDrive,
  steps: [
    {
      entry: { kind: "command", text: "cat q3-report.md", output: MARKDOWN },
      runMs: 400,
      holdMs: 1600,
    },
    {
      entry: {
        kind: "command",
        text: 'goog docs create "Q3 report" --markdown ./q3-report.md',
        output: [
          `${DOC_ID}  https://docs.google.com/document/d/${DOC_ID}/edit`,
        ],
      },
      scene: created,
      runMs: 1200,
      holdMs: 2000,
    },
    {
      entry: {
        kind: "command",
        text: `goog docs export-markdown ${DOC_ID}`,
        output: MARKDOWN,
      },
      runMs: 800,
      holdMs: 2400,
    },
  ],
};
