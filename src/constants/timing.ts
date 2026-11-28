import type { TimelineTiming } from "@/utils";

export const DEMO_TIMING: TimelineTiming = {
  msPerChar: {
    command: 26,
    prompt: 16,
    reply: 10,
    tool: 0,
  },
  maxTypeMs: 2400,
  runMs: 700,
  holdMs: 1500,
  loopHoldMs: 3500,
};

export const CLOCK_FRAME_MS = 33;
