import type { AccountId } from "./account";
import type { AppId } from "./app";
import type { WorkspaceScene } from "./workspace";

export type TerminalEntry =
  | { kind: "command"; text: string; output: string[] }
  | { kind: "prompt"; text: string }
  | { kind: "tool"; command: string; output: string[] }
  | { kind: "reply"; text: string };

export type ProbeReason = "remembered" | "active" | "fallback" | "explicit";

export type ProbeAttempt = {
  account: AccountId;
  reason: ProbeReason;
  granted: boolean;
};

export type AccountProbe = {
  target: string;
  attempts: ProbeAttempt[];
};

export type DemoStep = {
  entry: TerminalEntry;
  scene?: WorkspaceScene;
  probe?: AccountProbe;
  runMs?: number;
  holdMs?: number;
};

export type TerminalSurface = "shell" | "claude";

export type DemoScript = {
  id: string;
  label: string;
  app: AppId;
  surface: TerminalSurface;
  initialScene: WorkspaceScene;
  steps: DemoStep[];
};

export type EntryStatus = "typing" | "running" | "done";

export type VisibleEntry = {
  key: string;
  entry: TerminalEntry;
  typed: string;
  status: EntryStatus;
};

export type DemoFrame = {
  entries: VisibleEntry[];
  scene: WorkspaceScene;
  probe: AccountProbe | null;
  probeKey: string;
  finished: boolean;
  progress: number;
};
