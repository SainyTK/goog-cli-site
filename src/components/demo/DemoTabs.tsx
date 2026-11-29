"use client";

import { AppIcon } from "@/components/brand";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DemoScript } from "@/types";
import { DemoPlayer } from "./DemoPlayer";

type DemoTabsProps = {
  demos: DemoScript[];
};

export function DemoTabs({ demos }: DemoTabsProps) {
  return (
    <Tabs defaultValue={demos[0].id} className="items-center gap-6">
      <TabsList className="h-auto flex-wrap justify-center gap-1 rounded-2xl bg-white/80 p-1.5 shadow-clay-sm group-data-horizontal/tabs:h-auto">
        {demos.map((demo) => (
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
      {demos.map((demo) => (
        <TabsContent
          key={demo.id}
          value={demo.id}
          className="w-full rounded-3xl bg-linear-to-b from-sky-mid/60 to-sky-low p-3 shadow-card sm:p-5"
        >
          <DemoPlayer script={demo} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
