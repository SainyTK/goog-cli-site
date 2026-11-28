import { Folder } from "lucide-react";
import { AppIcon } from "@/components/brand";
import type { DriveFileKind } from "@/types";

const LETTER_TILES: Partial<
  Record<DriveFileKind, { letter: string; color: string }>
> = {
  word: { letter: "W", color: "#2b579a" },
  pdf: { letter: "PDF", color: "#d93025" },
};

type DriveFileIconProps = {
  kind: DriveFileKind;
};

export function DriveFileIcon({ kind }: DriveFileIconProps) {
  switch (kind) {
    case "folder":
      return <Folder className="size-4 fill-slate-500 text-slate-500" />;
    case "doc":
      return <AppIcon app="docs" size="xs" />;
    case "sheet":
      return <AppIcon app="sheets" size="xs" />;
    case "slides":
      return <AppIcon app="slides" size="xs" />;
    case "word":
    case "pdf": {
      const tile = LETTER_TILES[kind];
      return (
        <span
          className="flex h-4 min-w-4 items-center justify-center rounded-[3px] px-0.5 font-black text-[7px] text-white"
          style={{ backgroundColor: tile?.color }}
        >
          {tile?.letter}
        </span>
      );
    }
  }
}
