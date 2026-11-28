import { cn } from "@/lib/utils";
import type { EntryStatus } from "@/types";

const VISIBLE_OUTPUT_LINES = 3;

type ClaudeToolCallProps = {
  command: string;
  output: string[];
  status: EntryStatus;
};

export function ClaudeToolCall({
  command,
  output,
  status,
}: ClaudeToolCallProps) {
  const done = status === "done";
  const shown = output.slice(0, VISIBLE_OUTPUT_LINES);
  const hidden = output.length - shown.length;
  return (
    <div className="mb-2.5">
      <div className="flex gap-2">
        <span
          className={cn(
            "shrink-0",
            done ? "text-[#7ee2b8]" : "animate-blink text-terminal-muted",
          )}
        >
          ⏺
        </span>
        <span className="line-clamp-2 break-all">
          <span className="font-bold text-terminal-text">Bash</span>
          <span className="text-terminal-muted">(</span>
          <span className="text-terminal-text">{command}</span>
          <span className="text-terminal-muted">)</span>
        </span>
      </div>
      <div className="flex gap-2 pl-[1.15em] text-terminal-muted">
        <span className="shrink-0 select-none">⎿</span>
        <div className="min-w-0">
          {done ? (
            <>
              {shown.map((line, index) => (
                <div
                  key={`${index}-${line}`}
                  className="truncate whitespace-pre"
                >
                  {line}
                </div>
              ))}
              {hidden > 0 && <div>+{hidden} lines</div>}
            </>
          ) : (
            <div>Running</div>
          )}
        </div>
      </div>
    </div>
  );
}
