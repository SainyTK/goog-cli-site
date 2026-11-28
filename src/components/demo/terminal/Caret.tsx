import { cn } from "@/lib/utils";

type CaretProps = {
  className?: string;
};

export function Caret({ className }: CaretProps) {
  return (
    <span
      className={cn(
        "ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-terminal-text/85",
        className,
      )}
      aria-hidden="true"
    />
  );
}
