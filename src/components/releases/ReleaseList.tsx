import { RELEASES } from "@/constants";
import { ReleaseCard } from "./ReleaseCard";

export function ReleaseList() {
  return (
    <ol className="mx-auto flex max-w-3xl flex-col gap-5 px-5 py-14 sm:py-20">
      {RELEASES.map((release) => (
        <li key={release.version}>
          <ReleaseCard release={release} />
        </li>
      ))}
    </ol>
  );
}
