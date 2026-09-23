import { Lightbulb, ShieldCheck, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section id="projects" labelledBy="projects-title" className="bg-surface/30">
      <SectionHeading
        id="projects-title"
        index="04"
        eyebrow="Labs & Projects"
        title="Hands-on security labs"
        description="Controlled, authorized lab work across the blue-team and red-team skills a SOC analyst relies on."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, i) => {
          const Icon = project.icon;
          return (
            <Reveal
              as="article"
              key={project.slug}
              delay={(i % 2) * 0.08}
              className={`panel panel-hover flex flex-col p-6 sm:p-8 ${i === projects.length - 1 && projects.length % 2 === 1 ? "lg:col-span-2" : ""}`}
            >
              <header className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan/25 bg-cyan/10 text-cyan">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-cyan">{project.category}</p>
                  <h3 className="mt-1 text-lg font-semibold leading-snug text-fg">{project.title}</h3>
                </div>
              </header>

              <dl className="mt-6 space-y-5 text-sm leading-relaxed">
                <div>
                  <dt className="mb-1 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber">
                    <Target size={13} aria-hidden="true" /> Problem
                  </dt>
                  <dd className="text-muted">{project.problem}</dd>
                </div>
                <div>
                  <dt className="mb-1 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan">
                    <Lightbulb size={13} aria-hidden="true" /> Solution
                  </dt>
                  <dd className="text-muted">{project.solution}</dd>
                </div>
                <div>
                  <dt className="mb-1 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-green">
                    <ShieldCheck size={13} aria-hidden="true" /> Security Impact
                  </dt>
                  <dd className="text-muted">{project.impact}</dd>
                </div>
              </dl>

              <div className="mt-6 rounded-xl border border-border bg-bg/60 p-4">
                <p className="mb-2 font-mono text-xs uppercase tracking-widest text-subtle">Key Outcomes</p>
                <ul className="space-y-1.5">
                  {project.outcomes.map((o) => (
                    <li key={o} className="flex gap-2.5 text-sm text-fg/85">
                      <span className="font-mono text-green" aria-hidden="true">
                        ✓
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Technologies">
                {project.technologies.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
