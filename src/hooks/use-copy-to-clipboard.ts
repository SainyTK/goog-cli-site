"use client";

import { useCallback, useEffect, useState } from "react";
import { copyText } from "@/services";

const COPIED_RESET_MS = 1600;

export function useCopyToClipboard() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), COPIED_RESET_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = useCallback(async (text: string) => {
    await copyText(text);
    setCopied(true);
  }, []);

  return { copied, copy };
}
