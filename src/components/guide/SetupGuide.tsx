"use client";

import { SETUP_GUIDE_STEPS } from "@/constants";
import { useCompletedSteps } from "@/hooks";
import { GuideStepCard } from "./GuideStepCard";
import { GuideStepper } from "./GuideStepper";

export function SetupGuide() {
  const { completed, toggle, reset } = useCompletedSteps();
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-14 sm:py-20 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <GuideStepper
          steps={SETUP_GUIDE_STEPS}
          completed={completed}
          onReset={reset}
        />
      </aside>
      <div className="flex flex-col gap-6">
        {SETUP_GUIDE_STEPS.map((step, index) => (
          <GuideStepCard
            key={step.id}
            step={step}
            number={index + 1}
            done={completed.includes(step.id)}
            onToggle={() => toggle(step.id)}
          />
        ))}
      </div>
    </div>
  );
}
