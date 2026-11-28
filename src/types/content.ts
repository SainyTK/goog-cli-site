import type { AppId } from "./app";

export type InstallOption = {
  id: string;
  label: string;
  command: string;
};

export type Release = {
  version: string;
  date: string;
  app?: AppId;
  headline: string;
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

export type SetupStep = {
  title: string;
  command: string;
};
