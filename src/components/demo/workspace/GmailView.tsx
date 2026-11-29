import { File, Inbox, Pencil, Send, Star, Tag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { GmailScene } from "@/types";
import { MailDraftCard } from "./MailDraftCard";

const FOLDERS = [
  { label: "Inbox", icon: Inbox },
  { label: "Starred", icon: Star },
  { label: "Sent", icon: Send },
  { label: "Drafts", icon: File },
];

type GmailViewProps = {
  scene: GmailScene;
};

export function GmailView({ scene }: GmailViewProps) {
  return (
    <div className="relative flex h-full bg-[#f6f8fc]">
      <aside className="hidden w-36 shrink-0 flex-col gap-1 p-3 sm:flex">
        <div className="mb-2 flex w-fit items-center gap-2 rounded-2xl bg-[#c2e7ff] px-4 py-3 font-semibold text-slate-800 text-xs">
          <Pencil className="size-3.5" />
          Compose
        </div>
        {FOLDERS.map((folder) => (
          <div
            key={folder.label}
            className={cn(
              "flex items-center gap-2.5 rounded-full px-3 py-1.5 text-slate-700 text-xs",
              folder.label === scene.label && "bg-[#d3e3fd] font-bold",
            )}
          >
            <folder.icon className="size-3.5" />
            {folder.label}
          </div>
        ))}
        {scene.userLabels && (
          <span className="mt-3 mb-1 px-3 font-semibold text-[11px] text-slate-500">
            Labels
          </span>
        )}
        <AnimatePresence initial={false}>
          {scene.userLabels?.map((label) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -8, backgroundColor: "#c2e7ff" }}
              animate={{
                opacity: 1,
                x: 0,
                backgroundColor:
                  label === scene.label ? "#d3e3fd" : "rgba(246,248,252,0)",
              }}
              transition={{
                duration: 0.35,
                backgroundColor: { duration: 1.2 },
              }}
              className={cn(
                "flex items-center gap-2.5 rounded-full px-3 py-1.5 text-slate-700 text-xs",
                label === scene.label && "font-bold",
              )}
            >
              <Tag className="size-3.5 shrink-0" />
              <span className="truncate">{label}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </aside>
      <div className="m-2 flex-1 overflow-hidden rounded-2xl bg-white sm:ml-0">
        <AnimatePresence initial={false} mode="popLayout">
          {scene.messages.map((message) => (
            <motion.div
              key={message.id}
              layout
              exit={{ opacity: 0, x: 24 }}
              animate={{
                backgroundColor: message.highlighted ? "#e8f0fe" : "#ffffff",
              }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 border-slate-100 border-b px-4 py-3 text-xs"
            >
              <motion.span
                animate={{
                  backgroundColor: message.highlighted ? "#1a73e8" : "#ffffff",
                  borderColor: message.highlighted ? "#1a73e8" : "#94a3b8",
                }}
                className="size-3.5 shrink-0 rounded-[3px] border"
              />
              <span className="w-24 shrink-0 truncate font-bold text-slate-800">
                {message.from}
              </span>
              <span className="min-w-0 flex-1 truncate text-slate-600">
                {message.labels?.map((label) => (
                  <motion.span
                    key={label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mr-1.5 hidden rounded bg-slate-200 px-1.5 py-0.5 font-semibold text-[10px] text-slate-700 sm:inline"
                  >
                    {label}
                  </motion.span>
                ))}
                <span className="font-semibold text-slate-800">
                  {message.subject}
                </span>
                <span className="text-slate-500"> - {message.snippet}</span>
              </span>
              <span className="shrink-0 font-semibold text-[11px] text-slate-500">
                {message.time}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {scene.draft && <MailDraftCard draft={scene.draft} />}
    </div>
  );
}
