import type { InstallOption, NavLink, SetupStep } from "@/types";
import { SETUP_GUIDE_PATH } from "./setup-guide";

export const SITE_NAME = "goog";

export const SITE_URL = "https://goog.sainytk.com";

export const SITE_AUTHOR = "SainyTK";

export const SITE_KEYWORDS = [
  "goog",
  "Google Workspace CLI",
  "Google Drive CLI",
  "Google Docs CLI",
  "Google Sheets CLI",
  "Gmail CLI",
  "Google Calendar CLI",
  "Google Slides CLI",
  "multiple Google accounts",
  "Claude Code",
  "AI agents",
  "command line",
];

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "goog: Google Workspace from your terminal",
};

export const SITE_TITLE =
  "goog: Google Workspace CLI for every account you use";

export const SITE_DESCRIPTION =
  "An open-source CLI for Drive, Docs, Sheets, Slides, Calendar and Gmail across every Google account you use. Built for power users and AI agents.";

export const REPO_URL = "https://github.com/SainyTK/goog-cli";

export const RELEASES_URL = `${REPO_URL}/releases`;

export const VISION_URL = `${REPO_URL}/blob/main/VISION.md`;

export const RELEASE_NOTES_PATH = "/releases/";

export const RELEASE_NOTES_LABEL = "Release notes";

export const NAV_LINKS: NavLink[] = [
  { href: "/#accounts", label: "Accounts" },
  { href: "/#demos", label: "Demos" },
  { href: "/#apps", label: "Apps" },
  { href: "/#agents", label: "Agents" },
  { href: RELEASE_NOTES_PATH, label: RELEASE_NOTES_LABEL },
  { href: "/#install", label: "Install" },
];

export const INSTALL_OPTIONS: InstallOption[] = [
  {
    id: "unix",
    label: "macOS / Linux",
    command:
      "curl -fsSL https://raw.githubusercontent.com/SainyTK/goog-cli/main/install.sh | sh",
  },
  {
    id: "windows",
    label: "Windows",
    command:
      "irm https://raw.githubusercontent.com/SainyTK/goog-cli/main/install.ps1 | iex",
  },
  {
    id: "skill",
    label: "Agent skill",
    command: "npx skills add SainyTK/goog-cli",
  },
];

export const SETUP_STEPS: SetupStep[] = [
  {
    title: "Set up Google Cloud",
    body: "Create the OAuth app goog signs in with, in your own Google Cloud project.",
    link: { href: SETUP_GUIDE_PATH, label: "Open the setup guide" },
  },
  {
    title: "Add your OAuth app",
    command:
      "goog auth setup --client-secret-file ~/Downloads/client_secret_*.json",
  },
  {
    title: "Log in to each account once",
    command: "goog auth login",
  },
  {
    title: "Work across all of them",
    command: "goog drive ls --limit 20",
  },
];
