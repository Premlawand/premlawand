"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { proficiencyLabels, skillCategories, toolStack } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { Proficiency, SkillCategory } from "@/types";

const accentStyles: Record<SkillCategory["accent"], { text: string; bg: string; bar: string; ring: string }> = {
  cyan: { text: "text-cyan", bg: "bg-cyan/10", bar: "bg-cyan", ring: "border-cyan/30" },
  green: { text: "text-green", bg: "bg-green/10", bar: "bg-green", ring: "border-green/30" },
  amber: { text: "text-amber", bg: "bg-amber/10", bar: "bg-amber", ring: "border-amber/30" },
};

function ProficiencyMeter({ level, barClass }: { level: Proficiency; barClass: string }) {
  return (
    <span className="flex items-center gap-1" role="img" aria-label={`Proficiency: ${proficiencyLabels[level]}`}>
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className={cn("h-1.5 w-4 rounded-full", step <= level ? barClass : "bg-border-strong")}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<string>("all");
  const visible = filter === "all" ? skillCategories : skillCategories.filter((c) => c.id === filter);

  return (
    <Section id="skills" labelledBy="skills-title" className="bg-surface/30">
      <SectionHeading
        id="skills-title"
        index="02"
        eyebrow="Skills"
        title="Technical capabilities"
        description="Organized by security domain. Each indicator shows how deeply a skill has been practiced, not just studied."
      />

      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter skills by domain" className="flex flex-wrap gap-2">
          {[{ id: "all", title: "All domains" }, ...skillCategories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              aria-pressed={filter === c.id}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === c.id
                  ? "border-cyan bg-cyan/10 text-cyan"
                  : "border-border text-muted hover:border-border-strong hover:text-fg",
              )}
            >
              {c.title}
            </button>
          ))}
        </div>

        <ul className="flex flex-wrap gap-4 font-mono text-[11px] text-muted" aria-label="Proficiency legend">
          {([3, 2, 1] as Proficiency[]).map((lvl) => (
            <li key={lvl} className="flex items-center gap-2">
              <ProficiencyMeter level={lvl} barClass="bg-cyan" />
              {proficiencyLabels[lvl]}
            </li>
          ))}
        </ul>
      </div>

      <m.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((category) => {
            const Icon = category.icon;
            const accent = accentStyles[category.accent];
            return (
              <m.article
                key={category.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -4 }}
                className="panel panel-hover group p-6"
              >
                <div className="flex items-start gap-3">
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border", accent.bg, accent.ring, accent.text)}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-fg">{category.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{category.description}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-fg/90">{skill.name}</span>
                      <ProficiencyMeter level={skill.level} barClass={accent.bar} />
                    </li>
                  ))}
                </ul>
              </m.article>
            );
          })}
        </AnimatePresence>
      </m.div>

      <div className="mt-12">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-subtle">Toolbox</p>
        <ul className="flex flex-wrap gap-2">
          {toolStack.map((tool) => (
            <li key={tool} className="chip hover:border-cyan/40 hover:text-cyan">
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
