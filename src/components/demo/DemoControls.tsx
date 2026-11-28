import { RotateCcw } from "lucide-react";

type DemoControlsProps = {
  progress: number;
  onReplay: () => void;
};

export function DemoControls({ progress, onReplay }: DemoControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/70">
        <div
          className="h-full rounded-full bg-linear-to-r from-[#4285F4] via-[#34A853] to-[#FBBC05]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <button
        type="button"
        onClick={onReplay}
        className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 font-semibold text-slate-600 text-xs shadow-clay-sm transition-colors hover:text-slate-900"
      >
        <RotateCcw className="size-3" />
        Replay
      </button>
    </div>
  );
}
