import { Lock } from "lucide-react";
import { AppIcon } from "@/components/brand";
import { APP_HOSTS } from "@/constants";
import type { WorkspaceScene } from "@/types";
import { AccountAvatar } from "./AccountAvatar";
import { sceneTitle } from "./scene-title";

type BrowserWindowProps = {
  scene: WorkspaceScene;
  children: React.ReactNode;
};

export function BrowserWindow({ scene, children }: BrowserWindowProps) {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/70 bg-white shadow-clay">
      <div className="flex h-9 shrink-0 items-end gap-2 bg-[#dfe7f2] px-3">
        <div className="flex h-7 max-w-[60%] items-center gap-2 rounded-t-lg bg-white px-3">
          <AppIcon app={scene.app} size="xs" />
          <span className="truncate font-semibold text-[11px] text-slate-700">
            {sceneTitle(scene)}
          </span>
        </div>
      </div>
      <div className="flex h-10 shrink-0 items-center gap-3 border-slate-200 border-b px-3">
        <div className="flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-slate-100 px-3 text-[11px] text-slate-500">
          <Lock className="size-3 shrink-0" />
          <span className="truncate">
            {APP_HOSTS[scene.app]}/{scene.path}
          </span>
        </div>
        <AccountAvatar account={scene.account} />
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
