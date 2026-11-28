import { AnimatePresence, motion } from "motion/react";
import type { WorkspaceScene } from "@/types";
import { BrowserWindow } from "./BrowserWindow";
import { CalendarView } from "./CalendarView";
import { DocsView } from "./DocsView";
import { DriveView } from "./DriveView";
import { GmailView } from "./GmailView";
import { SheetsView } from "./SheetsView";

function SceneBody({ scene }: { scene: WorkspaceScene }) {
  switch (scene.app) {
    case "gmail":
      return <GmailView scene={scene} />;
    case "docs":
      return <DocsView scene={scene} />;
    case "sheets":
      return <SheetsView scene={scene} />;
    case "calendar":
      return <CalendarView scene={scene} />;
    case "drive":
      return <DriveView scene={scene} />;
  }
}

type WorkspaceViewProps = {
  scene: WorkspaceScene;
};

export function WorkspaceView({ scene }: WorkspaceViewProps) {
  return (
    <BrowserWindow scene={scene}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${scene.app}-${scene.account}-${scene.path.split("/").slice(0, 3).join("/")}`}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0"
        >
          <SceneBody scene={scene} />
        </motion.div>
      </AnimatePresence>
    </BrowserWindow>
  );
}
