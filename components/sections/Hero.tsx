import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { CyberBackground } from "@/components/effects/CyberBackground";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { profile } from "@/data/profile";

const terminalLines: Array<{ cmd: string; out: string; tone?: "cyan" | "green" | "amber" }> = [
  { cmd: "whoami", out: "prem_lawand" },
  { cmd: "cat role.txt", out: "SOC Analyst L1 · Cybersecurity Trainee", tone: "cyan" },
  { cmd: "ls ./focus", out: "siem/  threat-detection/  network-sec/  incident-response/" },
  { cmd: "systemctl status career", out: "● active (seeking) — SOC Analyst L1 roles", tone: "green" },
];

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      <CyberBackground />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
        <div className="min-w-0">
          <div className="animate-fade-up">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.07] px-3 py-1.5 font-mono text-[11px] text-cyan sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse-soft rounded-full bg-cyan" aria-hidden="true" />
              {profile.availability}
            </p>
          </div>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-fg sm:text-6xl lg:text-7xl">
            {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
          </h1>

          <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted sm:text-base sm:tracking-[0.18em]">{profile.title}</p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>

          <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/resume" className="btn btn-primary">
                <Download size={16} aria-hidden="true" />
                Download Resume
              </Link>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </a>
              <a href="#projects" className="btn btn-ghost">
                View Projects
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "300ms" }}>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted">
                <dt className="sr-only">Location</dt>
                <MapPin size={15} className="text-cyan" aria-hidden="true" />
                <dd>{profile.location}</dd>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <dt className="sr-only">Email</dt>
                <Mail size={15} className="text-cyan" aria-hidden="true" />
                <dd>
                  <a href={`mailto:${profile.email}`} className="hover:text-cyan">
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="animate-fade-up relative" style={{ animationDelay: "150ms" }}>
          <div className="panel relative overflow-hidden p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <ProfileAvatar size={112} priority />
              <div className="min-w-0">
                <p className="text-lg font-semibold text-fg">{profile.name}</p>
                <p className="mt-1 text-sm text-muted">{profile.headline}</p>
              </div>
            </div>

            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-bg/80">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-danger/70" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber/70" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-green/70" aria-hidden="true" />
                <span className="ml-3 font-mono text-[11px] text-subtle">analyst@soc: ~</span>
              </div>
              <div className="space-y-3 p-4 font-mono text-[12.5px] leading-relaxed">
                {terminalLines.map((line) => (
                  <div key={line.cmd}>
                    <p className="text-subtle">
                      <span className="text-green">$</span> {line.cmd}
                    </p>
                    <p
                      className={
                        line.tone === "cyan" ? "text-cyan" : line.tone === "green" ? "text-green" : "text-fg/90"
                      }
                    >
                      {line.out}
                    </p>
                  </div>
                ))}
                <p className="text-subtle">
                  <span className="text-green">$</span>{" "}
                  <span className="inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-cyan" aria-hidden="true" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
