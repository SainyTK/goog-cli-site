import type { AppId } from "./app";
import type { DemoScript } from "./demo";

export type InstallOption = {
  id: string;
  label: string;
  command: string;
};

export type ReleaseChange = {
  title: string;
  body: string;
  commands?: string[];
};

export type Release = {
  version: string;
  date: string;
  apps: AppId[];
  title: string;
  summary: string;
  changes: ReleaseChange[];
  demos?: DemoScript[];
};

export type AgentTrait = {
  title: string;
  body: string;
  example: string;
};

export type NavLink = {
  href: string;
  label: string;
};

export type SetupStep =
  | { title: string; command: string }
  | { title: string; body: string; link: NavLink };
