import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GuideStep } from "@/types";

type GuideStepperProps = {
  steps: GuideStep[];
  completed: string[];
  onReset: () => void;
};

export function GuideStepper({ steps, completed, onReset }: GuideStepperProps) {
  const doneCount = steps.filter((step) => completed.includes(step.id)).length;
  return (
    <nav className="rounded-3xl bg-white p-5 shadow-card">
      <div className="mb-1 flex items-baseline justify-between">
        <span className="font-extrabold">Progress</span>
        <span className="font-bold text-muted-foreground text-sm">
          {doneCount} of {steps.length}
        </span>
      </div>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-linear-to-r from-[#4285F4] via-[#34A853] to-[#FBBC05] transition-[width] duration-500"
          style={{ width: `${(doneCount / steps.length) * 100}%` }}
        />
      </div>
      <ol className="flex flex-col gap-0.5">
        {steps.map((step, index) => {
          const done = completed.includes(step.id);
          return (
            <li key={step.id}>
              <a
                href={`#${step.id}`}
                className="flex items-center gap-3 rounded-xl px-2 py-2 font-semibold text-sm transition-colors hover:bg-secondary"
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full font-bold text-xs",
                    done
                      ? "bg-[#34A853] text-white"
                      : "bg-secondary text-primary",
                  )}
                >
                  {done ? <Check className="size-3.5" /> : index + 1}
                </span>
                <span
                  className={cn(done && "text-muted-foreground line-through")}
                >
                  {step.title}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      {doneCount > 0 && (
        <button
          type="button"
          onClick={onReset}
          className="mt-3 px-2 font-semibold text-muted-foreground text-xs hover:text-foreground"
        >
          Start over
        </button>
      )}
    </nav>
  );
}
