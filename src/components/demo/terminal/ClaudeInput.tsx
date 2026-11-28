import { Caret } from "./Caret";

type ClaudeInputProps = {
  text: string;
};

export function ClaudeInput({ text }: ClaudeInputProps) {
  return (
    <div className="mt-2 rounded-md border border-terminal-muted/40 px-3 py-2">
      <span className="text-terminal-muted">&gt; </span>
      <span className="text-terminal-text">{text}</span>
      <Caret />
    </div>
  );
}
