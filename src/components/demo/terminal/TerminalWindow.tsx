import { TERMINAL_COLORS } from "@/constants";
import type { DemoFrame, TerminalSurface } from "@/types";
import { ClaudeTranscript } from "./ClaudeTranscript";
import { ShellTranscript } from "./ShellTranscript";

const SURFACE_TITLES: Record<TerminalSurface, string> = {
  shell: "zsh",
  claude: "claude",
};

const TRAFFIC_LIGHTS = ["#FF5F57", "#FEBC2E", "#28C840"];

type TerminalWindowProps = {
  surface: TerminalSurface;
  frame: DemoFrame;
};

export function TerminalWindow({ surface, frame }: TerminalWindowProps) {
  return (
    <div
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 shadow-clay"
      style={{ backgroundColor: TERMINAL_COLORS.slate }}
    >
      <div className="relative flex h-9 shrink-0 items-center gap-1.5 bg-terminal-deep/70 px-3.5">
        {TRAFFIC_LIGHTS.map((color) => (
          <span
            key={color}
            className="size-3 rounded-full"
            style={{ backgroundColor: color }}
          />
        ))}
        <span className="absolute inset-x-0 text-center font-mono text-terminal-muted text-xs">
          {SURFACE_TITLES[surface]}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden p-4 font-mono text-[11px] leading-relaxed sm:text-[12.5px]">
        {surface === "shell" ? (
          <ShellTranscript frame={frame} />
        ) : (
          <ClaudeTranscript frame={frame} />
        )}
      </div>
    </div>
  );
}
