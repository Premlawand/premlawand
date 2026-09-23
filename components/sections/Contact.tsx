import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { profile } from "@/data/profile";
import { telHref } from "@/lib/utils";

interface Channel {
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
  external?: boolean;
}

export function Contact() {
  const channels: Channel[] = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={18} aria-hidden="true" /> },
    { label: "Phone", value: profile.phone, href: telHref(profile.phone), icon: <Phone size={18} aria-hidden="true" /> },
    ...(profile.social.linkedin
      ? [
          {
            label: "LinkedIn",
            value: profile.social.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
            href: profile.social.linkedin,
            icon: <LinkedInIcon size={17} />,
            external: true,
          },
        ]
      : []),
    ...(profile.social.github
      ? [
          {
            label: "GitHub",
            value: profile.social.github.replace(/^https?:\/\/(www\.)?/, ""),
            href: profile.social.github,
            icon: <GitHubIcon size={17} />,
            external: true,
          },
        ]
      : []),
    { label: "Location", value: `${profile.location}, ${profile.country}`, icon: <MapPin size={18} aria-hidden="true" /> },
  ];

  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeading
        id="contact-title"
        index="07"
        eyebrow="Contact"
        title="Let's secure something together."
        description="Recruiters, SOC managers and security leads: I usually reply within 24 hours."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <ul className="space-y-3">
            {channels.map((c) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-surface-2 text-cyan">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-subtle">{c.label}</span>
                    <span className="block truncate text-sm text-fg">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="panel panel-hover flex items-center gap-4 p-4"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="panel flex items-center gap-4 p-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
