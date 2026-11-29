"use client";

import { useDemoPlayback } from "@/hooks";
import type { DemoScript } from "@/types";
import { AccountRail } from "./AccountRail";
import { DemoControls } from "./DemoControls";
import { TerminalWindow } from "./terminal";
import { WorkspaceView } from "./workspace";

type DemoPlayerProps = {
  script: DemoScript;
  showAccounts?: boolean;
};

export function DemoPlayer({ script, showAccounts = false }: DemoPlayerProps) {
  const { ref, frame, restart } = useDemoPlayback(script);
  return (
    <div ref={ref} className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-3 lg:h-[30rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[minmax(0,1fr)]">
        <div className="h-72 lg:h-full">
          <TerminalWindow surface={script.surface} frame={frame} />
        </div>
        <div className="flex min-h-0 flex-col gap-3">
          {showAccounts && (
            <AccountRail probe={frame.probe} probeKey={frame.probeKey} />
          )}
          <div className="h-96 min-h-0 lg:h-auto lg:flex-1">
            <WorkspaceView scene={frame.scene} />
          </div>
        </div>
      </div>
      <DemoControls progress={frame.progress} onReplay={restart} />
    </div>
  );
}
