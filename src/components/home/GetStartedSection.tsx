import Link from "next/link";
import { SkyBackdrop } from "@/components/brand";
import { CommandLine } from "@/components/code";
import { Section } from "@/components/layout";
import { SETUP_GUIDE_PATH, SETUP_STEPS } from "@/constants";
import { InstallCard } from "./InstallCard";

export function GetStartedSection() {
  return (
    <div className="relative overflow-hidden bg-linear-to-b from-sky-low via-sky-mid to-sky-top">
      <SkyBackdrop />
      <Section
        id="install"
        eyebrow="Get started"
        title="Up and running in three commands"
        className="relative"
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          <InstallCard />
          {SETUP_STEPS.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl bg-white/85 p-4 shadow-card backdrop-blur sm:p-5"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary font-black text-sm text-white">
                  {index + 1}
                </span>
                <h3 className="font-extrabold">{step.title}</h3>
              </div>
              <CommandLine command={step.command} />
            </div>
          ))}
          <p className="text-center font-semibold text-foreground/75">
            New to Google Cloud?{" "}
            <Link
              href={SETUP_GUIDE_PATH}
              className="text-foreground underline underline-offset-4"
            >
              Create your OAuth app step by step
            </Link>
          </p>
        </div>
      </Section>
    </div>
  );
}
