"use client";

import { AppIcon } from "@/components/brand";
import { DemoPlayer } from "@/components/demo";
import { Section } from "@/components/layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SHOWCASE_DEMOS } from "@/constants";

export function DemosSection() {
  return (
    <Section
      id="demos"
      eyebrow="Demos"
      title="From the terminal to Workspace"
      description="Type the commands yourself or ask Claude Code. The result lands in Google Workspace."
    >
      <Tabs defaultValue={SHOWCASE_DEMOS[0].id} className="items-center gap-6">
        <TabsList className="h-auto flex-wrap justify-center gap-1 rounded-2xl bg-white/80 p-1.5 shadow-clay-sm group-data-horizontal/tabs:h-auto">
          {SHOWCASE_DEMOS.map((demo) => (
            <TabsTrigger
              key={demo.id}
              value={demo.id}
              className="h-9 flex-none gap-2 rounded-xl px-3.5 font-bold text-sm data-active:bg-secondary data-active:text-primary"
            >
              <AppIcon app={demo.app} size="xs" />
              {demo.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {SHOWCASE_DEMOS.map((demo) => (
          <TabsContent
            key={demo.id}
            value={demo.id}
            className="w-full rounded-3xl bg-linear-to-b from-sky-mid/60 to-sky-low p-3 shadow-card sm:p-5"
          >
            <DemoPlayer script={demo} />
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
