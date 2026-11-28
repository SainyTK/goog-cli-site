import { CommandLine } from "@/components/code";
import type { ReleaseChange } from "@/types";

type ReleaseChangeItemProps = {
  change: ReleaseChange;
};

export function ReleaseChangeItem({ change }: ReleaseChangeItemProps) {
  return (
    <article className="rounded-3xl bg-white p-6 shadow-card sm:p-7">
      <h3 className="font-extrabold text-xl tracking-tight">{change.title}</h3>
      <p className="mt-2 text-muted-foreground">{change.body}</p>
      {change.commands && (
        <div className="mt-4 flex flex-col gap-2">
          {change.commands.map((command) => (
            <CommandLine key={command} command={command} />
          ))}
        </div>
      )}
    </article>
  );
}
