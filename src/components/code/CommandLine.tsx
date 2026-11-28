import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";

type CommandLineProps = {
  command: string;
  className?: string;
};

export function CommandLine({ command, className }: CommandLineProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl bg-terminal py-1.5 pr-1.5 pl-4 font-mono text-[12.5px] shadow-clay-sm sm:text-sm",
        className,
      )}
    >
      <span className="select-none text-[#7ee2b8]">$</span>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1.5 text-terminal-text [scrollbar-width:none]">
        {command}
      </code>
      <CopyButton text={command} />
    </div>
  );
}
