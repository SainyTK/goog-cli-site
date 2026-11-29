import { FileText } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { DocTab } from "@/types";

type DocTabsOutlineProps = {
  tabs: DocTab[];
  activeTab?: string;
};

export function DocTabsOutline({ tabs, activeTab }: DocTabsOutlineProps) {
  return (
    <aside className="flex w-24 shrink-0 flex-col gap-0.5 pt-1 sm:w-32">
      <span className="mb-1.5 px-2 font-semibold text-[11px] text-slate-500">
        Document tabs
      </span>
      {tabs.map((tab) => (
        <motion.div
          key={tab.id}
          animate={{
            backgroundColor: tab.title === activeTab ? "#d3e3fd" : "#f0f4f9",
          }}
          transition={{ duration: 0.35 }}
          className={cn(
            "flex items-center gap-1.5 rounded-full py-1 pr-2 text-[11px] text-slate-700",
            tab.title === activeTab && "font-bold text-slate-900",
          )}
          style={{ paddingLeft: `${0.5 + tab.level * 0.75}rem` }}
        >
          <FileText className="size-3 shrink-0" />
          <span className="truncate">{tab.title}</span>
        </motion.div>
      ))}
    </aside>
  );
}
