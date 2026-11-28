"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useMemo, useRef } from "react";
import { DEMO_TIMING } from "@/constants";
import type { DemoScript } from "@/types";
import { frameAt, scriptDuration } from "@/utils";
import { useDemoClock } from "./use-demo-clock";

const IN_VIEW_AMOUNT = 0.35;

export function useDemoPlayback(script: DemoScript) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: IN_VIEW_AMOUNT });
  const reducedMotion = useReducedMotion() ?? false;
  const duration = useMemo(() => scriptDuration(script, DEMO_TIMING), [script]);
  const { elapsed, restart } = useDemoClock(duration, inView && !reducedMotion);
  const t = reducedMotion ? duration : elapsed;
  const frame = useMemo(() => frameAt(script, t, DEMO_TIMING), [script, t]);
  return { ref, frame, restart };
}
