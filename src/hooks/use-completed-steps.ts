"use client";

import { useCallback, useEffect, useState } from "react";
import { SETUP_GUIDE_STORAGE_KEY } from "@/constants";
import { readCompletedSteps, writeCompletedSteps } from "@/services";

export function useCompletedSteps() {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    setCompleted(readCompletedSteps(SETUP_GUIDE_STORAGE_KEY));
  }, []);

  const toggle = useCallback((stepId: string) => {
    setCompleted((current) => {
      const next = current.includes(stepId)
        ? current.filter((id) => id !== stepId)
        : [...current, stepId];
      writeCompletedSteps(SETUP_GUIDE_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    writeCompletedSteps(SETUP_GUIDE_STORAGE_KEY, []);
    setCompleted([]);
  }, []);

  return { completed, toggle, reset };
}
