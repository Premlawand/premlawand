import type { LucideIcon } from "lucide-react";

export interface SocialLinks {
  linkedin?: string;
  github?: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  roles: string[];
  tagline: string;
  headline: string;
  summary: string[];
  objective: string;
  email: string;
  phone: string;
  location: string;
  country: string;
  availability: string;
  careerStart: string; // ISO date — used to derive hands-on experience
  domains: string[];
  highlights: string[];
  social: SocialLinks;
}

/** Honest proficiency scale for an early-career profile. */
export type Proficiency = 1 | 2 | 3;

export interface Skill {
  name: string;
  level: Proficiency;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "cyan" | "green" | "amber";
  skills: Skill[];
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  impact: string[];
  technologies: string[];
}

export interface LearningMilestone {
  period: string;
  title: string;
  topics: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  icon: LucideIcon;
  problem: string;
  solution: string;
  technologies: string[];
  impact: string;
  outcomes: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  type: "certification" | "program";
  icon: LucideIcon;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}
