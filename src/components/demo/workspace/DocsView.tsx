import { MessageSquare, PencilLine } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { DocBlock, DocMark, DocsScene } from "@/types";
import { DocTabsOutline } from "./DocTabsOutline";

const BLOCK_CLASSES: Record<DocBlock["kind"], string> = {
  title: "mb-3 text-lg font-bold text-slate-900 sm:text-xl",
  heading: "mt-3 mb-1 text-sm font-bold text-slate-800",
  paragraph: "mb-2 text-xs leading-relaxed text-slate-700",
  bullet:
    "mb-1 ml-4 list-item list-disc text-xs leading-relaxed text-slate-700",
};

const MARK_CLASSES: Record<DocMark, string> = {
  inserted: "text-[#188038] underline decoration-[#188038]",
  deleted: "mr-1 text-[#188038] line-through decoration-[#188038]",
  commented: "rounded-sm bg-[#fde293]",
  replaced: "rounded-sm bg-[#d3e3fd]",
  bold: "font-bold text-slate-900",
};

type DocsViewProps = {
  scene: DocsScene;
};

export function DocsView({ scene }: DocsViewProps) {
  return (
    <div className="flex h-full gap-3 overflow-hidden bg-[#f0f4f9] p-3 sm:p-4">
      {scene.tabs && <DocTabsOutline tabs={scene.tabs} activeTab={scene.tab} />}
      <div className="min-w-0 flex-1 overflow-hidden rounded-sm bg-white px-6 py-5 shadow-sm sm:px-10 sm:py-7">
        <AnimatePresence initial={false}>
          {scene.blocks.map((block) => (
            <motion.div
              key={block.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className={BLOCK_CLASSES[block.kind]}
            >
              {block.segments.map((segment, index) => (
                <motion.span
                  key={`${block.id}-${index}-${segment.mark ?? "plain"}`}
                  initial={segment.mark ? { opacity: 0 } : false}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className={cn(segment.mark && MARK_CLASSES[segment.mark])}
                >
                  {segment.text}
                </motion.span>
              ))}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {!scene.tabs && (
        <div className="hidden w-44 shrink-0 flex-col gap-2 pt-10 sm:flex">
          <AnimatePresence initial={false}>
            {scene.cards.map((card) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="rounded-xl bg-white p-3 text-[11px] shadow-md"
              >
                <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-slate-800">
                  {card.kind === "suggestion" ? (
                    <PencilLine className="size-3 text-[#188038]" />
                  ) : (
                    <MessageSquare className="size-3 text-[#F29900]" />
                  )}
                  <span className="truncate">{card.author}</span>
                </div>
                <p className="text-slate-600 leading-snug">{card.body}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
