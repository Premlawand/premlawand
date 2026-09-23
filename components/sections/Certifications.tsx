import { Calendar } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { cn } from "@/lib/utils";

export function Certifications() {
  return (
    <Section id="certifications" labelledBy="certifications-title">
      <SectionHeading
        id="certifications-title"
        index="05"
        eyebrow="Certifications"
        title="Certifications & training"
        description="Industry-recognized credentials plus the structured programs behind the hands-on work."
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => {
          const Icon = cert.icon;
          const isCert = cert.type === "certification";
          return (
            <Reveal as="li" key={cert.title} delay={(i % 3) * 0.06} className="panel panel-hover relative overflow-hidden p-6">
              <div
                aria-hidden="true"
                className={cn(
                  "absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl",
                  isCert ? "bg-cyan/15" : "bg-amber/10",
                )}
              />
              <div className="relative flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl border",
                    isCert ? "border-cyan/30 bg-cyan/10 text-cyan" : "border-amber/30 bg-amber/10 text-amber",
                  )}
                >
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                    isCert ? "border-cyan/30 text-cyan" : "border-amber/30 text-amber",
                  )}
                >
                  {isCert ? "Certificate" : "Program"}
                </span>
              </div>
              <h3 className="relative mt-5 font-semibold leading-snug text-fg">{cert.title}</h3>
              <p className="relative mt-1 text-sm text-muted">{cert.issuer}</p>
              <p className="relative mt-3 text-xs leading-relaxed text-muted">{cert.description}</p>
              <p className="relative mt-4 flex items-center gap-1.5 font-mono text-xs text-subtle">
                <Calendar size={12} aria-hidden="true" />
                {cert.date}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
