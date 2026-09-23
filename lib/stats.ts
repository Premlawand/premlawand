import { certifications } from "@/data/certifications";
import { learningTimeline } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories, toolStack } from "@/data/skills";
import { monthsSince } from "@/lib/utils";
import type { Stat } from "@/types";

/** All metrics are derived from resume data, so they stay accurate as the data changes. */
export function getStats(now: Date = new Date()): Stat[] {
  const skillCount = skillCategories.reduce((total, c) => total + c.skills.length, 0);

  return [
    {
      label: "Months Hands-on",
      value: monthsSince(profile.careerStart, now),
      suffix: "+",
      description: "Internship & structured training",
    },
    {
      label: "Labs & Projects",
      value: projects.length,
      description: "Documented security labs",
    },
    {
      label: "Certifications & Programs",
      value: certifications.length,
      description: "Cisco, Udemy & industry programs",
    },
    {
      label: "Security Skills",
      value: skillCount,
      description: `Across ${skillCategories.length} domains`,
    },
    {
      label: "Tools & Technologies",
      value: toolStack.length,
      description: "Used in labs & scenarios",
    },
    {
      label: "Training Modules",
      value: learningTimeline.length,
      description: "Foundations to SOC readiness",
    },
  ];
}
