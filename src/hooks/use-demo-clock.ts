"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CLOCK_FRAME_MS } from "@/constants";

export function useDemoClock(durationMs: number, playing: boolean) {
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (!playing) {
      return;
    }
    let frame = 0;
    let last = performance.now();
    let lastCommit = 0;
    const tick = (now: number) => {
      elapsedRef.current = (elapsedRef.current + (now - last)) % durationMs;
      last = now;
      if (now - lastCommit >= CLOCK_FRAME_MS) {
        lastCommit = now;
        setElapsed(elapsedRef.current);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, durationMs]);

  const restart = useCallback(() => {
    elapsedRef.current = 0;
    setElapsed(0);
  }, []);

  return { elapsed, restart };
}
