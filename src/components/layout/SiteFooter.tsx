import { GoogMark } from "@/components/brand";
import {
  RELEASE_NOTES_LABEL,
  RELEASE_NOTES_PATH,
  REPO_URL,
  SETUP_GUIDE_LABEL,
  SETUP_GUIDE_PATH,
  SITE_NAME,
  VISION_URL,
} from "@/constants";

const FOOTER_LINKS = [
  { href: REPO_URL, label: "GitHub" },
  { href: SETUP_GUIDE_PATH, label: SETUP_GUIDE_LABEL },
  { href: RELEASE_NOTES_PATH, label: RELEASE_NOTES_LABEL },
  { href: VISION_URL, label: "Vision" },
];

export function SiteFooter() {
  return (
    <footer className="border-border border-t bg-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <GoogMark className="h-6 w-auto" />
          <span className="font-extrabold">{SITE_NAME}</span>
          <span className="text-muted-foreground text-sm">
            Open source CLI for Google Workspace
          </span>
        </div>
        <nav className="flex gap-5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-semibold text-muted-foreground text-sm hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
