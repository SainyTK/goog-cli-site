import { DemoPlayer, DemoTabs } from "@/components/demo";
import type { DemoScript } from "@/types";

type ReleaseDemosProps = {
  demos: DemoScript[];
};

export function ReleaseDemos({ demos }: ReleaseDemosProps) {
  if (demos.length > 1) {
    return <DemoTabs demos={demos} />;
  }
  return (
    <div className="rounded-3xl bg-linear-to-b from-sky-mid/60 to-sky-low p-3 shadow-card sm:p-5">
      <DemoPlayer script={demos[0]} />
    </div>
  );
}
