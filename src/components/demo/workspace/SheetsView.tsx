import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { SheetsScene } from "@/types";
import { SheetChartCard } from "./SheetChartCard";

const COLUMN_LETTERS = ["A", "B", "C", "D", "E", "F"];
const HIGHLIGHT_FILL = "#d6f5df";
const NEW_ROW_FLASH = "#fff7d6";

type SheetsViewProps = {
  scene: SheetsScene;
};

export function SheetsView({ scene }: SheetsViewProps) {
  const blankLetters = scene.chart
    ? COLUMN_LETTERS.slice(scene.columns.length)
    : [];
  const columnCount = scene.columns.length + blankLetters.length;
  const gridTemplate = `2.25rem repeat(${columnCount}, minmax(0, 1fr))`;
  const chartLeft = `calc(2.25rem + (100% - 2.25rem) * ${scene.columns.length / columnCount} + 0.5rem)`;
  return (
    <div className="flex h-full flex-col bg-white text-[11px]">
      <div className="flex h-8 shrink-0 items-center gap-2 border-slate-200 border-b px-3 text-slate-500">
        <span className="font-bold font-serif italic">fx</span>
        <span className="h-4 w-px bg-slate-200" />
        <span className="truncate text-slate-700">{scene.columns[0]}</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div
          className="grid bg-[#f8f9fa] text-slate-500"
          style={{ gridTemplateColumns: gridTemplate }}
        >
          <span className="border-slate-200 border-r border-b" />
          {scene.columns.map((column, index) => (
            <span
              key={column}
              className="border-slate-200 border-r border-b py-1 text-center"
            >
              {COLUMN_LETTERS[index]}
            </span>
          ))}
          {blankLetters.map((letter) => (
            <span
              key={letter}
              className="border-slate-200 border-r border-b py-1 text-center"
            >
              {letter}
            </span>
          ))}
        </div>
        <div className="grid" style={{ gridTemplateColumns: gridTemplate }}>
          <span className="border-slate-200 border-r border-b bg-[#f8f9fa] py-1.5 text-center text-slate-500">
            1
          </span>
          {scene.columns.map((column) => (
            <motion.span
              key={column}
              animate={{ fontWeight: scene.boldHeader ? 700 : 400 }}
              className="truncate border-slate-200 border-r border-b px-2 py-1.5 text-slate-800"
            >
              {column}
            </motion.span>
          ))}
          {blankLetters.map((letter) => (
            <span key={letter} className="border-slate-200 border-r border-b" />
          ))}
        </div>
        <AnimatePresence initial={false}>
          {scene.rows.map((row, rowIndex) => (
            <motion.div
              key={row.id}
              initial={{ opacity: 0, backgroundColor: NEW_ROW_FLASH }}
              animate={{ opacity: 1, backgroundColor: "#ffffff" }}
              transition={{
                duration: 0.3,
                backgroundColor: { duration: 1.6 },
                delay: rowIndex * 0.04,
              }}
              className="grid"
              style={{ gridTemplateColumns: gridTemplate }}
            >
              <span className="border-slate-200 border-r border-b bg-[#f8f9fa] py-1.5 text-center text-slate-500">
                {rowIndex + 2}
              </span>
              {row.cells.map((cell, cellIndex) => {
                const highlighted =
                  row.highlighted?.includes(cellIndex) ?? false;
                return (
                  <motion.span
                    key={`${row.id}-${scene.columns[cellIndex]}`}
                    animate={{
                      backgroundColor: highlighted
                        ? HIGHLIGHT_FILL
                        : "rgba(255,255,255,0)",
                    }}
                    transition={{
                      duration: 0.4,
                      delay: highlighted ? rowIndex * 0.08 : 0,
                    }}
                    className={cn(
                      "truncate border-slate-200 border-r border-b px-2 py-1.5 text-slate-700",
                      /^[\d,.]+$/.test(cell) && "text-right",
                    )}
                  >
                    {cell}
                  </motion.span>
                );
              })}
              {blankLetters.map((letter) => (
                <span
                  key={letter}
                  className="border-slate-200 border-r border-b"
                />
              ))}
            </motion.div>
          ))}
        </AnimatePresence>
        {scene.chart && (
          <div
            className="absolute top-8 right-2 bottom-2 flex items-start"
            style={{ left: chartLeft }}
          >
            <SheetChartCard
              chart={scene.chart}
              columns={scene.columns}
              rows={scene.rows}
            />
          </div>
        )}
      </div>
      <div className="flex h-8 shrink-0 items-center gap-2 border-slate-200 border-t bg-[#f8f9fa] px-3">
        <AnimatePresence initial={false}>
          {(scene.tabs ?? [scene.tab]).map((tab) => (
            <motion.span
              key={tab}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "rounded-t-md px-3 py-1 font-semibold",
                tab === scene.tab
                  ? "border-[#188038] border-b-2 bg-white text-[#188038]"
                  : "text-slate-600",
              )}
            >
              {tab}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
