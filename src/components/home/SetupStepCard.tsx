import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CommandLine } from "@/components/code";
import type { SetupStep } from "@/types";

type SetupStepCardProps = {
  step: SetupStep;
  number: number;
};

export function SetupStepCard({ step, number }: SetupStepCardProps) {
  return (
    <div className="rounded-2xl bg-white/85 p-4 shadow-card backdrop-blur sm:p-5">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-primary font-black text-sm text-white">
          {number}
        </span>
        <h3 className="font-extrabold">{step.title}</h3>
      </div>
      {"command" in step ? (
        <CommandLine command={step.command} />
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">{step.body}</p>
          <Link
            href={step.link.href}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-bold text-sm text-white shadow-clay-sm transition-colors hover:bg-primary/90"
          >
            {step.link.label}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
