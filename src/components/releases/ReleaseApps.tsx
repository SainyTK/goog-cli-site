import { AppIcon, GoogMark } from "@/components/brand";
import type { AppId } from "@/types";

type ReleaseAppsProps = {
  apps: AppId[];
};

export function ReleaseApps({ apps }: ReleaseAppsProps) {
  if (apps.length === 0) {
    return (
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-clay-sm">
        <GoogMark className="h-6 w-auto" />
      </span>
    );
  }
  return (
    <span className="flex shrink-0 -space-x-3">
      {apps.map((app) => (
        <AppIcon key={app} app={app} size="md" className="ring-2 ring-white" />
      ))}
    </span>
  );
}
