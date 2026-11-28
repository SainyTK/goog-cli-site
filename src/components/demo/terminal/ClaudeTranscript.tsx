import type { DemoFrame, VisibleEntry } from "@/types";
import { ClaudeHeader } from "./ClaudeHeader";
import { ClaudeInput } from "./ClaudeInput";
import { ClaudeToolCall } from "./ClaudeToolCall";

type ClaudeTranscriptProps = {
  frame: DemoFrame;
};

function HistoryEntry({ visible }: { visible: VisibleEntry }) {
  const { entry } = visible;
  switch (entry.kind) {
    case "prompt":
      return (
        <div className="mb-2.5 text-terminal-muted">
          &gt; <span className="text-terminal-text/90">{entry.text}</span>
        </div>
      );
    case "tool":
      return (
        <ClaudeToolCall
          command={entry.command}
          output={entry.output}
          status={visible.status}
        />
      );
    case "reply":
      return (
        <div className="mb-2.5 flex gap-2">
          <span className="shrink-0 text-terminal-text">⏺</span>
          <span className="text-terminal-text">{visible.typed}</span>
        </div>
      );
    case "command":
      return null;
  }
}

export function ClaudeTranscript({ frame }: ClaudeTranscriptProps) {
  const last = frame.entries.at(-1);
  const typingPrompt =
    last?.entry.kind === "prompt" && last.status === "typing" ? last : null;
  const history = typingPrompt ? frame.entries.slice(0, -1) : frame.entries;
  const working = Boolean(last) && !typingPrompt && !frame.finished;
  return (
    <>
      <ClaudeHeader />
      {history.map((visible) => (
        <HistoryEntry key={visible.key} visible={visible} />
      ))}
      {working && (
        <div className="text-claude">
          ✻ <span className="animate-pulse">Working</span>
          <span className="text-terminal-muted"> (esc to interrupt)</span>
        </div>
      )}
      <ClaudeInput text={typingPrompt?.typed ?? ""} />
    </>
  );
}
