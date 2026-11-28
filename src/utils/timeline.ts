import type {
  AccountProbe,
  DemoFrame,
  DemoScript,
  DemoStep,
  EntryStatus,
  TerminalEntry,
  VisibleEntry,
} from "@/types";

export type TimelineTiming = {
  msPerChar: Record<TerminalEntry["kind"], number>;
  maxTypeMs: number;
  runMs: number;
  holdMs: number;
  loopHoldMs: number;
};

type StepWindow = {
  start: number;
  typeEnd: number;
  doneAt: number;
  end: number;
};

function typedText(entry: TerminalEntry): string {
  switch (entry.kind) {
    case "command":
    case "prompt":
    case "reply":
      return entry.text;
    case "tool":
      return entry.command;
  }
}

function msPerChar(entry: TerminalEntry, timing: TimelineTiming): number {
  const length = typedText(entry).length;
  if (length === 0) {
    return 0;
  }
  return Math.min(timing.msPerChar[entry.kind], timing.maxTypeMs / length);
}

function stepWindows(steps: DemoStep[], timing: TimelineTiming): StepWindow[] {
  let cursor = 0;
  return steps.map((step) => {
    const start = cursor;
    const typeEnd =
      start + typedText(step.entry).length * msPerChar(step.entry, timing);
    const doneAt = typeEnd + (step.runMs ?? timing.runMs);
    const end = doneAt + (step.holdMs ?? timing.holdMs);
    cursor = end;
    return { start, typeEnd, doneAt, end };
  });
}

export function scriptDuration(
  script: DemoScript,
  timing: TimelineTiming,
): number {
  const windows = stepWindows(script.steps, timing);
  const last = windows.at(-1);
  return (last?.end ?? 0) + timing.loopHoldMs;
}

function entryStatus(t: number, window: StepWindow): EntryStatus {
  if (t < window.typeEnd) {
    return "typing";
  }
  if (t < window.doneAt) {
    return "running";
  }
  return "done";
}

export function frameAt(
  script: DemoScript,
  t: number,
  timing: TimelineTiming,
): DemoFrame {
  const windows = stepWindows(script.steps, timing);
  const entries: VisibleEntry[] = [];
  let scene = script.initialScene;
  let probe: AccountProbe | null = null;
  let probeKey = "";

  script.steps.forEach((step, index) => {
    const window = windows[index];
    if (t < window.start) {
      return;
    }
    const text = typedText(step.entry);
    const perChar = msPerChar(step.entry, timing);
    const typedCount =
      perChar === 0
        ? text.length
        : Math.min(text.length, Math.floor((t - window.start) / perChar));
    entries.push({
      key: `${script.id}-${index}`,
      entry: step.entry,
      typed: text.slice(0, typedCount),
      status: entryStatus(t, window),
    });
    if (t >= window.typeEnd && step.probe) {
      probe = step.probe;
      probeKey = `${script.id}-${index}`;
    }
    if (t >= window.doneAt && step.scene) {
      scene = step.scene;
    }
  });

  const total = scriptDuration(script, timing);
  const lastDone = windows.at(-1)?.doneAt ?? 0;
  return {
    entries,
    scene,
    probe,
    probeKey,
    finished: t >= lastDone,
    progress: Math.min(1, t / total),
  };
}
