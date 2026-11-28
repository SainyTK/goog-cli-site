import { SkyBackdrop } from "@/components/brand";
import { Section } from "@/components/layout";
import { SETUP_STEPS } from "@/constants";
import { InstallCard } from "./InstallCard";
import { SetupStepCard } from "./SetupStepCard";

export function GetStartedSection() {
  return (
    <div className="relative overflow-hidden bg-linear-to-b from-sky-low via-sky-mid to-sky-top">
      <SkyBackdrop />
      <Section
        id="install"
        eyebrow="Get started"
        title="Up and running in four steps"
        className="relative"
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          <InstallCard />
          {SETUP_STEPS.map((step, index) => (
            <SetupStepCard key={step.title} step={step} number={index + 1} />
          ))}
        </div>
      </Section>
    </div>
  );
}
