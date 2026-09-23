import { Briefcase, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, learningTimeline } from "@/data/experience";

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading
        id="experience-title"
        index="03"
        eyebrow="Experience"
        title="Professional experience"
        description="Structured, hands-on training aimed at one outcome: being effective on a SOC floor from day one."
      />

      <ol className="relative space-y-10 border-l border-border pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 0.05} className="relative">
            <span
              className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-bg bg-cyan sm:-left-[47px]"
              aria-hidden="true"
            >
              {job.current && <span className="absolute h-4 w-4 animate-ping rounded-full bg-cyan/50" />}
            </span>

            <article className="panel panel-hover p-6 sm:p-8">
              <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-fg">{job.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={14} className="text-cyan" aria-hidden="true" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-cyan" aria-hidden="true" />
                      {job.location}
                    </span>
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs text-muted">
                  <time>{job.start}</time> — <time>{job.end}</time>
                  {job.current && (
                    <span className="ml-2 rounded-full border border-green/30 bg-green/10 px-2 py-0.5 text-green">Current</span>
                  )}
                </p>
              </header>

              <p className="mt-4 text-sm leading-relaxed text-muted">{job.summary}</p>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                <div>
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-subtle">Responsibilities</h4>
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-sm leading-relaxed text-fg/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-green/15 bg-green/[0.04] p-5">
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-green">
                    <ShieldCheck size={14} aria-hidden="true" />
                    Security Impact
                  </h4>
                  <ul className="space-y-2.5">
                    {job.impact.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-fg/85">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                {job.technologies.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>

      <div className="mt-20">
        <Reveal>
          <h3 className="text-xl font-semibold text-fg">Professional learning timeline</h3>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            An eight-stage progression from security foundations to SOC investigation and job readiness.
          </p>
        </Reveal>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {learningTimeline.map((step, i) => (
            <Reveal as="li" key={step.title} delay={(i % 4) * 0.05} className="panel panel-hover relative p-5">
              <span className="font-mono text-[11px] text-cyan">
                {String(i + 1).padStart(2, "0")} · {step.period}
              </span>
              <p className="mt-2 text-sm font-semibold text-fg">{step.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{step.topics}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
