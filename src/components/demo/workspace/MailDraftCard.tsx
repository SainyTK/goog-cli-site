import { Paperclip, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { MailDraft } from "@/types";

type MailDraftCardProps = {
  draft: MailDraft;
};

function DraftField({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, backgroundColor: "#fff7d6" }}
      animate={{ opacity: 1, backgroundColor: "#ffffff" }}
      transition={{ backgroundColor: { duration: 1.6 } }}
      className="flex gap-2 border-slate-100 border-b px-3 py-1.5"
    >
      <span className="w-12 shrink-0 text-slate-500">{label}</span>
      <span className="truncate text-slate-800">{value}</span>
    </motion.div>
  );
}

export function MailDraftCard({ draft }: MailDraftCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 24 }}
      className="absolute right-3 bottom-0 flex w-[min(22rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-t-xl bg-white text-[11px] shadow-[0_8px_30px_rgba(30,64,120,0.3)]"
    >
      <div className="flex items-center justify-between bg-[#f2f6fc] px-3 py-2 font-semibold text-slate-800">
        <span className="truncate">{draft.subject}</span>
        <X className="size-3.5 text-slate-500" />
      </div>
      <DraftField key={`to-${draft.to}`} label="To" value={draft.to} />
      <AnimatePresence initial={false}>
        {draft.cc && (
          <DraftField key={`cc-${draft.cc}`} label="Cc" value={draft.cc} />
        )}
      </AnimatePresence>
      <DraftField
        key={`subject-${draft.subject}`}
        label="Subject"
        value={draft.subject}
      />
      <div className="flex flex-col gap-1.5 px-3 py-2.5 text-slate-700 leading-relaxed">
        <AnimatePresence initial={false} mode="popLayout">
          {draft.body.map((line) => (
            <motion.p
              key={line}
              layout
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {line}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap gap-1.5 px-3 pb-3">
        <AnimatePresence initial={false} mode="popLayout">
          {draft.attachments.map((attachment) => (
            <motion.span
              key={attachment}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-medium text-slate-700"
            >
              <Paperclip className="size-3 text-slate-500" />
              {attachment}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
