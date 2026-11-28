import type { DemoFrame } from "@/types";
import { Caret } from "./Caret";
import { ShellPrompt } from "./ShellPrompt";

type ShellTranscriptProps = {
  frame: DemoFrame;
};

export function ShellTranscript({ frame }: ShellTranscriptProps) {
  const last = frame.entries.at(-1);
  const idle = !last || last.status === "done";
  return (
    <>
      {frame.entries.map((visible) =>
        visible.entry.kind === "command" ? (
          <div key={visible.key} className="mb-2">
            <div className="whitespace-pre-wrap break-all">
              <ShellPrompt />
              <span className="text-terminal-text">{visible.typed}</span>
              {visible.status !== "done" && <Caret />}
            </div>
            {visible.status === "done" &&
              visible.entry.output.map((line, index) => (
                <div
                  key={`${visible.key}-${index}`}
                  className="truncate whitespace-pre text-terminal-muted"
                >
                  {line || " "}
                </div>
              ))}
          </div>
        ) : null,
      )}
      {idle && (
        <div>
          <ShellPrompt />
          <Caret />
        </div>
      )}
    </>
  );
}
