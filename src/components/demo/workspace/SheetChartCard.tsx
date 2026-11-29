import { motion } from "motion/react";
import { GOOGLE_COLORS } from "@/constants";
import type { SheetChart, SheetRow } from "@/types";

const SERIES_COLORS = [GOOGLE_COLORS.blue, GOOGLE_COLORS.red];
const PLOT_HEIGHT = 100;
const GROUP_WIDTH = 24;
const BAR_GAP = 1;

type SheetChartCardProps = {
  chart: SheetChart;
  columns: string[];
  rows: SheetRow[];
};

export function SheetChartCard({ chart, columns, rows }: SheetChartCardProps) {
  const values = rows.map((row) =>
    chart.seriesColumns.map((column) => Number(row.cells[column])),
  );
  const max = Math.max(...values.flat());
  const barWidth =
    (GROUP_WIDTH * 0.7 - BAR_GAP * (chart.seriesColumns.length - 1)) /
    chart.seriesColumns.length;
  const plotWidth = GROUP_WIDTH * rows.length;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="flex max-h-full w-full flex-col gap-1.5 rounded-md border border-slate-200 bg-white p-2.5 shadow-md"
    >
      <span className="truncate text-center font-semibold text-[11px] text-slate-800">
        {chart.title}
      </span>
      <svg
        viewBox={`0 0 ${plotWidth} ${PLOT_HEIGHT + 12}`}
        className="min-h-0 w-full flex-1"
        role="img"
        aria-label={chart.title}
      >
        {[0.25, 0.5, 0.75, 1].map((fraction) => (
          <line
            key={fraction}
            x1={0}
            x2={plotWidth}
            y1={PLOT_HEIGHT * (1 - fraction)}
            y2={PLOT_HEIGHT * (1 - fraction)}
            stroke="#e2e8f0"
            strokeWidth={0.5}
          />
        ))}
        {values.map((group, rowIndex) => {
          const groupX = rowIndex * GROUP_WIDTH + GROUP_WIDTH * 0.15;
          return (
            <g key={rows[rowIndex].id}>
              {group.map((value, seriesIndex) => {
                const height = (value / max) * PLOT_HEIGHT;
                return (
                  <motion.rect
                    key={columns[chart.seriesColumns[seriesIndex]]}
                    x={groupX + seriesIndex * (barWidth + BAR_GAP)}
                    width={barWidth}
                    initial={{ y: PLOT_HEIGHT, height: 0 }}
                    animate={{ y: PLOT_HEIGHT - height, height }}
                    transition={{ duration: 0.5, delay: 0.2 + rowIndex * 0.06 }}
                    fill={SERIES_COLORS[seriesIndex % SERIES_COLORS.length]}
                  />
                );
              })}
              <text
                x={rowIndex * GROUP_WIDTH + GROUP_WIDTH / 2}
                y={PLOT_HEIGHT + 9}
                textAnchor="middle"
                fontSize={6}
                fill="#64748b"
              >
                {rows[rowIndex].cells[chart.categoryColumn]}
              </text>
            </g>
          );
        })}
        <line
          x1={0}
          x2={plotWidth}
          y1={PLOT_HEIGHT}
          y2={PLOT_HEIGHT}
          stroke="#94a3b8"
          strokeWidth={0.5}
        />
      </svg>
      <div className="flex justify-center gap-3 text-[10px] text-slate-600">
        {chart.seriesColumns.map((column, seriesIndex) => (
          <span key={columns[column]} className="flex items-center gap-1">
            <span
              className="size-2 rounded-full"
              style={{
                backgroundColor:
                  SERIES_COLORS[seriesIndex % SERIES_COLORS.length],
              }}
            />
            {columns[column]}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
