import { ChevronRight, HardDrive, Plus, Server, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import type { DriveScene } from "@/types";
import { DriveFileIcon } from "./DriveFileIcon";

const DRIVE_SECTIONS = [
  { label: "My Drive", icon: HardDrive },
  { label: "Shared drives", icon: Server },
  { label: "Shared with me", icon: Users },
];

type DriveViewProps = {
  scene: DriveScene;
};

export function DriveView({ scene }: DriveViewProps) {
  return (
    <div className="flex h-full bg-[#f6f8fc]">
      <aside className="hidden w-36 shrink-0 flex-col gap-1 p-3 sm:flex">
        <div className="mb-2 flex w-fit items-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-slate-800 text-xs shadow-sm">
          <Plus className="size-3.5" />
          New
        </div>
        {DRIVE_SECTIONS.map((section) => (
          <div
            key={section.label}
            className={cn(
              "flex items-center gap-2.5 whitespace-nowrap rounded-full px-3 py-1.5 text-slate-700 text-xs",
              section.label === scene.trail[0] &&
                "bg-[#c2e7ff] font-bold text-slate-800",
            )}
          >
            <section.icon className="size-3.5 shrink-0" />
            {section.label}
          </div>
        ))}
      </aside>
      <div className="m-2 flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl bg-white sm:ml-0">
        <div className="flex items-center gap-1 px-4 pt-4 pb-3 text-base text-slate-800">
          {scene.trail.map((crumb, index) => (
            <Fragment key={crumb}>
              {index > 0 && <ChevronRight className="size-4 text-slate-400" />}
              <span
                className={
                  index === scene.trail.length - 1
                    ? "font-semibold"
                    : "text-slate-500"
                }
              >
                {crumb}
              </span>
            </Fragment>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_5rem] border-slate-100 border-b px-4 pb-2 font-semibold text-[11px] text-slate-500">
          <span>Name</span>
          <span>Modified</span>
        </div>
        <AnimatePresence initial={false} mode="popLayout">
          {scene.files.map((file) => (
            <motion.div
              key={file.id}
              layout
              initial={{ opacity: 0, x: -12, backgroundColor: "#e8f0fe" }}
              animate={{ opacity: 1, x: 0, backgroundColor: "#ffffff" }}
              exit={{ opacity: 0, x: 24 }}
              transition={{
                duration: 0.35,
                backgroundColor: { duration: 1.6 },
              }}
              className="grid grid-cols-[1fr_5rem] items-center border-slate-100 border-b px-4 py-2.5 text-xs"
            >
              <span className="flex min-w-0 items-center gap-2.5 font-medium text-slate-800">
                <DriveFileIcon kind={file.kind} />
                <span className="truncate">{file.name}</span>
                {file.note && (
                  <motion.span
                    key={file.note}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="shrink-0 rounded-full bg-[#e8f0fe] px-2 py-0.5 font-semibold text-[#1a73e8] text-[10px]"
                  >
                    {file.note}
                  </motion.span>
                )}
              </span>
              <span className="text-slate-500">{file.modified}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
