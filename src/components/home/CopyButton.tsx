"use client";

import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  text: string;
  className?: string;
};

export function CopyButton({ text, className }: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={copied ? "Copied" : "Copy command"}
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-lg text-terminal-muted transition-colors hover:bg-white/10 hover:text-white",
        className,
      )}
    >
      {copied ? (
        <Check className="size-4 text-[#7ee2b8]" />
      ) : (
        <Copy className="size-4" />
      )}
    </button>
  );
}
