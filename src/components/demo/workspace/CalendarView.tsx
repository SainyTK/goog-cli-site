import { motion } from "motion/react";
import type { CalendarScene } from "@/types";

const FIRST_HOUR = 7;
const LAST_HOUR = 20;
const HOUR_SPAN = LAST_HOUR - FIRST_HOUR;
const HOUR_LABELS = Array.from(
  { length: HOUR_SPAN },
  (_, index) => FIRST_HOUR + index,
);

function hourLabel(hour: number): string {
  const suffix = hour < 12 ? "AM" : "PM";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display} ${suffix}`;
}

function percentFromTop(hour: number): string {
  return `${((hour - FIRST_HOUR) / HOUR_SPAN) * 100}%`;
}

type CalendarViewProps = {
  scene: CalendarScene;
};

export function CalendarView({ scene }: CalendarViewProps) {
  const gridTemplate = `2.75rem repeat(${scene.days.length}, minmax(0, 1fr))`;
  return (
    <div className="flex h-full flex-col bg-white text-[10px]">
      <div
        className="grid shrink-0 border-slate-200 border-b"
        style={{ gridTemplateColumns: gridTemplate }}
      >
        <span />
        {scene.days.map((day) => {
          const [weekday, date] = day.split(" ");
          return (
            <div key={day} className="flex flex-col items-center py-1.5">
              <span className="font-semibold text-slate-500 uppercase">
                {weekday}
              </span>
              <span className="font-medium text-base text-slate-800">
                {date}
              </span>
            </div>
          );
        })}
      </div>
      <div
        className="relative grid min-h-0 flex-1"
        style={{ gridTemplateColumns: gridTemplate }}
      >
        <div className="relative">
          {HOUR_LABELS.map((hour) => (
            <span
              key={hour}
              className="absolute right-1.5 -translate-y-1/2 text-slate-400"
              style={{ top: percentFromTop(hour) }}
            >
              {hour === FIRST_HOUR ? "" : hourLabel(hour)}
            </span>
          ))}
        </div>
        {scene.days.map((day, dayIndex) => (
          <div key={day} className="relative border-slate-100 border-l">
            {HOUR_LABELS.map((hour) => (
              <span
                key={hour}
                className="absolute inset-x-0 border-slate-100 border-t"
                style={{ top: percentFromTop(hour) }}
              />
            ))}
            {scene.events
              .filter((event) => event.day === dayIndex)
              .map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="absolute inset-x-0.5 overflow-hidden rounded-md px-1.5 py-0.5 font-semibold text-white leading-tight shadow-sm"
                  style={{
                    top: percentFromTop(event.start),
                    height: `max(1.4rem, ${((event.end - event.start) / HOUR_SPAN) * 100}%)`,
                    backgroundColor: event.color,
                  }}
                >
                  <span className="block truncate">{event.title}</span>
                </motion.div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
