export type GuideLink = {
  label: string;
  href: string;
};

export type GuideImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type GuideAction = {
  text: string;
  command?: string;
};

export type GoogleApi = {
  name: string;
  serviceId: string;
};

export type GuideStep = {
  id: string;
  title: string;
  summary: string;
  link?: GuideLink;
  actions: GuideAction[];
  showApis?: boolean;
  tip?: string;
  images: GuideImage[];
};
