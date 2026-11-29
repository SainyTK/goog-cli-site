import { DemoTabs } from "@/components/demo";
import { Section } from "@/components/layout";
import { SHOWCASE_DEMOS } from "@/constants";

export function DemosSection() {
  return (
    <Section
      id="demos"
      eyebrow="Demos"
      title="From the terminal to Workspace"
      description="Type the commands yourself or ask Claude Code. The result lands in Google Workspace."
    >
      <DemoTabs demos={SHOWCASE_DEMOS} />
    </Section>
  );
}
