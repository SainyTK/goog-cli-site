import { useId } from "react";
import { GOOGLE_COLORS, TERMINAL_COLORS } from "@/constants";
import { cn } from "@/lib/utils";

type GoogMarkProps = {
  className?: string;
};

export function GoogMark({ className }: GoogMarkProps) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 120 90"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="goog"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="120" height="90" rx="24" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="60" height="47" fill={GOOGLE_COLORS.blue} />
        <rect x="60" y="0" width="60" height="47" fill={GOOGLE_COLORS.red} />
        <rect x="0" y="47" width="60" height="43" fill={GOOGLE_COLORS.green} />
        <rect
          x="60"
          y="47"
          width="60"
          height="43"
          fill={GOOGLE_COLORS.yellow}
        />
      </g>
      <rect
        x="13"
        y="12"
        width="94"
        height="66"
        rx="14"
        fill={TERMINAL_COLORS.slate}
      />
      <path
        d="M34 32 L50 44 L34 56"
        fill="none"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58 58 H80"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}
