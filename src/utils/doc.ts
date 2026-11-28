import type { DocBlock, DocBlockKind, DocSegment } from "@/types";

export function textBlock(
  id: string,
  kind: DocBlockKind,
  text: string,
): DocBlock {
  return { id, kind, segments: [{ text }] };
}

export function markedBlock(
  id: string,
  kind: DocBlockKind,
  segments: DocSegment[],
): DocBlock {
  return { id, kind, segments };
}
