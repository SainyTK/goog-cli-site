import { APP_NAMES } from "@/constants";
import type { WorkspaceScene } from "@/types";

export function sceneTitle(scene: WorkspaceScene): string {
  switch (scene.app) {
    case "gmail":
      return `${scene.label} - Gmail`;
    case "docs":
    case "sheets":
      return scene.title;
    case "calendar":
      return APP_NAMES.calendar;
    case "drive":
      return `${scene.trail.at(-1)} - Drive`;
  }
}
