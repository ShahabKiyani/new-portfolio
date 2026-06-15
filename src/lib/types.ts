export type Link = {
  label: string;
  href: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type Project = {
  title: string;
  subtitle: string;
  timeframe: string;
  description: string;
  role: string;
  image: string;
  accent: "moss" | "tide" | "ember";
  skills: string[];
  bullets: string[];
  links: Link[];
};

export type Experience = {
  role: string;
  company: string;
  dates: string;
  location: string;
  type: string;
  summary: string;
  bullets: string[];
  skills: string[];
  featured?: boolean;
};

export type LeadershipItem = {
  title: string;
  organization: string;
  dates: string;
  summary: string;
  bullets: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};
