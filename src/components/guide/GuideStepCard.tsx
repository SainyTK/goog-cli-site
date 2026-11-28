import { Check, ExternalLink, Lightbulb } from "lucide-react";
import { CommandLine } from "@/components/code";
import { cn } from "@/lib/utils";
import type { GuideStep } from "@/types";
import { ApiList } from "./ApiList";
import { GuideScreenshot } from "./GuideScreenshot";

type GuideStepCardProps = {
  step: GuideStep;
  number: number;
  done: boolean;
  onToggle: () => void;
};

export function GuideStepCard({
  step,
  number,
  done,
  onToggle,
}: GuideStepCardProps) {
  return (
    <section
      id={step.id}
      className={cn(
        "scroll-mt-24 rounded-3xl bg-white p-6 shadow-card transition-opacity sm:p-8",
        done && "opacity-75",
      )}
    >
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full font-black text-lg",
            done ? "bg-[#34A853] text-white" : "bg-primary text-white",
          )}
        >
          {done ? <Check className="size-5" /> : number}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-extrabold text-2xl tracking-tight">
            {step.title}
          </h2>
          <p className="mt-1 text-muted-foreground">{step.summary}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-5 sm:pl-14">
        {step.link && (
          <a
            href={step.link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-bold text-sm text-white shadow-clay-sm transition-colors hover:bg-primary/90"
          >
            {step.link.label}
            <ExternalLink className="size-4" />
          </a>
        )}
        <ol className="flex flex-col gap-3">
          {step.actions.map((action, index) => (
            <li key={action.text} className="flex gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-primary text-xs">
                {String.fromCharCode(97 + index)}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="font-semibold">{action.text}</p>
                {action.command && <CommandLine command={action.command} />}
              </div>
            </li>
          ))}
        </ol>
        {step.showApis && <ApiList />}
        {step.tip && (
          <p className="flex gap-3 rounded-2xl bg-[#fef7e0] px-4 py-3 font-semibold text-[#7a5300] text-sm">
            <Lightbulb className="mt-0.5 size-4 shrink-0" />
            {step.tip}
          </p>
        )}
        {step.images.length > 0 && (
          <div
            className={cn(
              "grid grid-cols-1 gap-3",
              step.images.length > 1 && "sm:grid-cols-2",
            )}
          >
            {step.images.map((image) => (
              <GuideScreenshot key={image.src} image={image} />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={done}
          className={cn(
            "flex w-fit items-center gap-2 rounded-full border px-4 py-2 font-bold text-sm transition-colors",
            done
              ? "border-[#34A853] bg-[#e6f4ea] text-[#137333]"
              : "border-border bg-white text-foreground hover:border-primary/40",
          )}
        >
          <span
            className={cn(
              "flex size-4 items-center justify-center rounded border",
              done
                ? "border-[#34A853] bg-[#34A853] text-white"
                : "border-slate-400",
            )}
          >
            {done && <Check className="size-3" />}
          </span>
          {done ? "Done" : "Mark as done"}
        </button>
      </div>
    </section>
  );
}
