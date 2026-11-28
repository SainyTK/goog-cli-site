"use client";

import { CommandLine } from "@/components/code";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { INSTALL_OPTIONS } from "@/constants";

export function InstallCard() {
  return (
    <Tabs defaultValue={INSTALL_OPTIONS[0].id} className="w-full gap-3">
      <TabsList className="h-9 rounded-full bg-white/60 p-1 shadow-clay-sm backdrop-blur">
        {INSTALL_OPTIONS.map((option) => (
          <TabsTrigger
            key={option.id}
            value={option.id}
            className="rounded-full px-3.5 font-bold text-xs data-active:shadow-sm"
          >
            {option.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {INSTALL_OPTIONS.map((option) => (
        <TabsContent key={option.id} value={option.id}>
          <CommandLine command={option.command} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
