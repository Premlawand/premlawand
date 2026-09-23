import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" className="bg-surface/30">
      <SectionHeading
        id="services-title"
        index="06"
        eyebrow="Services"
        title="How I can contribute to your team"
        description="Capabilities based directly on my training and lab work, focused on the day-to-day needs of a security operations team."
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <Reveal as="li" key={service.title} delay={(i % 3) * 0.06} className="panel panel-hover group flex flex-col p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-strong bg-surface-2 text-cyan transition-colors group-hover:border-cyan/40 group-hover:bg-cyan/10">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-semibold text-fg">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {service.deliverables.map((d) => (
                  <li key={d} className="chip">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </ul>

      <Reveal delay={0.1} className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-cyan/20 bg-cyan/[0.05] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="font-semibold text-fg">Hiring for a SOC Analyst L1 or Cybersecurity Analyst?</p>
          <p className="mt-1 text-sm text-muted">I&apos;m ready to learn fast, work shifts and take ownership of the alert queue.</p>
        </div>
        <a href="#contact" className="btn btn-primary">
          Let&apos;s talk
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
}
