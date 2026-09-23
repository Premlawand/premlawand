import { CheckCircle2, GraduationCap, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, focusAreas, profile } from "@/data/profile";
import { monthsSince } from "@/lib/utils";

export function About() {
  const months = monthsSince(profile.careerStart);

  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading
        id="about-title"
        index="01"
        eyebrow="About"
        title="A defender's mindset, built from the packet up."
      />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {profile.summary.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">{paragraph}</p>
            </Reveal>
          ))}

          <Reveal delay={0.1} className="panel p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Target size={16} className="text-cyan" aria-hidden="true" />
              Career Objective
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{profile.objective}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-subtle">Career Highlights</h3>
            <ul className="space-y-3">
              {profile.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="space-y-6">
          <Reveal delay={0.05} className="panel grid grid-cols-2 divide-x divide-border overflow-hidden">
            <div className="p-6">
              <p className="text-3xl font-semibold text-fg">
                {months}
                <span className="text-cyan">+</span>
              </p>
              <p className="mt-1 text-xs text-muted">Months of hands-on security training</p>
            </div>
            <div className="p-6">
              <p className="text-3xl font-semibold text-fg">{profile.domains.length}</p>
              <p className="mt-1 text-xs text-muted">Security domains covered</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="panel p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">Security Domains</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.domains.map((d) => (
                <li key={d} className="rounded-md border border-cyan/20 bg-cyan/[0.06] px-2.5 py-1 text-xs text-cyan">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="panel p-6">
            <div className="flex items-center gap-2">
              <GraduationCap size={17} className="text-cyan" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">Education</h3>
            </div>
            <ul className="mt-4 space-y-4">
              {education.map((e) => (
                <li key={e.degree}>
                  <p className="text-sm font-semibold text-fg">{e.degree}</p>
                  <p className="text-sm text-muted">{e.institution}</p>
                  <p className="mt-0.5 font-mono text-xs text-subtle">
                    {e.period} · <span className="text-amber">{e.status}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted">
              <span className="font-semibold text-fg">Focus areas: </span>
              {focusAreas.join(" · ")}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
