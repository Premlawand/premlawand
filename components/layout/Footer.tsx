import { Mail, ShieldCheck } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { navItems, profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                <ShieldCheck size={16} aria-hidden="true" />
              </span>
              <span className="font-semibold text-fg">{profile.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {profile.title}. Detect, triage, investigate and escalate, built on solid network and systems
              fundamentals.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-green">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-green" aria-hidden="true" />
              status: {profile.availability.toLowerCase()}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-subtle">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-muted transition-colors hover:text-cyan">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-subtle">Connect</p>
            <div className="flex gap-2">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-cyan hover:text-cyan"
              >
                <Mail size={17} aria-hidden="true" />
              </a>
              {profile.social.linkedin && (
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-cyan hover:text-cyan"
                >
                  <LinkedInIcon size={16} />
                </a>
              )}
              {profile.social.github && (
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-cyan hover:text-cyan"
                >
                  <GitHubIcon size={16} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">{profile.location}, {profile.country} · Secured by design</p>
        </div>
      </div>
    </footer>
  );
}
