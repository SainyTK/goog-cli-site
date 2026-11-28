import { cva, type VariantProps } from "class-variance-authority";
import { GOOGLE_COLORS } from "@/constants";
import { cn } from "@/lib/utils";
import type { AppId } from "@/types";
import { AppGlyph } from "./AppGlyph";

const TILE_COLORS: Record<AppId, string> = {
  gmail: "#FFFFFF",
  drive: "#FFFFFF",
  calendar: "#FFFFFF",
  docs: GOOGLE_COLORS.blue,
  sheets: GOOGLE_COLORS.green,
  slides: GOOGLE_COLORS.yellow,
};

const appIconVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
  {
    variants: {
      size: {
        xs: "size-4 rounded-[5px]",
        sm: "size-7 rounded-lg",
        md: "size-11 rounded-xl shadow-clay-sm",
        lg: "size-16 rounded-2xl shadow-clay",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type AppIconProps = VariantProps<typeof appIconVariants> & {
  app: AppId;
  className?: string;
};

export function AppIcon({ app, size, className }: AppIconProps) {
  const flat = size === "xs" || size === "sm";
  return (
    <span
      className={cn(appIconVariants({ size }), className)}
      style={{ backgroundColor: TILE_COLORS[app] }}
    >
      {!flat && (
        <span className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/45 to-60% to-transparent" />
      )}
      <svg
        viewBox="0 0 50 50"
        className={flat ? "relative size-full" : "relative size-[78%]"}
        aria-hidden="true"
      >
        <AppGlyph app={app} />
      </svg>
    </span>
  );
}
