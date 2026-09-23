import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PrintButton } from "@/components/ui/PrintButton";
import { certifications } from "@/data/certifications";
import { experience, learningTimeline } from "@/data/experience";
import { education, focusAreas, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.title}. Printable and downloadable as PDF.`,
  alternates: { canonical: "/resume" },
};

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 border-b border-slate-300 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-sky-800">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-bg py-8 print:bg-white print:py-0">
      <div className="mx-auto mb-6 flex max-w-[850px] items-center justify-between px-4 print:hidden">
        <Link href="/" className="btn btn-ghost !px-0">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <main
        id="main"
        className="mx-auto max-w-[850px] bg-white px-8 py-10 text-[13px] leading-relaxed text-slate-800 shadow-2xl sm:px-12 print:max-w-none print:px-0 print:py-0 print:text-[11px] print:shadow-none"
      >
        <header className="flex flex-col gap-4 border-b-2 border-sky-700 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">{profile.name}</h1>
            <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-sky-800">{profile.title}</p>
          </div>
          <address className="text-sm not-italic text-slate-700 sm:text-right">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <br />
            {profile.phone} · {profile.location}
            {profile.social.linkedin && (
              <>
                <br />
                <a href={profile.social.linkedin}>{profile.social.linkedin.replace(/^https?:\/\//, "")}</a>
              </>
            )}
          </address>
        </header>

        <section className="mt-5">
          <Heading>Profile</Heading>
          {profile.summary.map((p) => (
            <p key={p} className="mb-2">
              {p}
            </p>
          ))}
          <p>
            <strong>Objective:</strong> {profile.objective}
          </p>
        </section>

        <section className="mt-5">
          <Heading>Core Technical Skills</Heading>
          <ul className="space-y-1">
            {skillCategories.map((c) => (
              <li key={c.id}>
                <strong>{c.title}:</strong> {c.skills.map((s) => s.name).join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <Heading>Professional Experience</Heading>
          {experience.map((job) => (
            <article key={job.company} className="mb-4 break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold text-slate-900">
                  {job.role} · {job.company}
                </h3>
                <p className="text-xs text-slate-600">
                  {job.start} – {job.end} · {job.location}
                </p>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {job.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="mt-5 break-inside-avoid">
          <Heading>Professional Learning Timeline</Heading>
          <ul className="space-y-1">
            {learningTimeline.map((t) => (
              <li key={t.title}>
                <strong>
                  {t.period} | {t.title}:
                </strong>{" "}
                {t.topics}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <Heading>Labs & Projects</Heading>
          <ul className="space-y-1.5">
            {projects.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <strong>{p.title}:</strong> {p.solution}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-5 grid gap-6 sm:grid-cols-2 print:grid-cols-2">
          <section className="break-inside-avoid">
            <Heading>Certifications & Training</Heading>
            <ul className="space-y-1">
              {certifications.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong> — {c.issuer} ({c.date})
                </li>
              ))}
            </ul>
          </section>
          <section className="break-inside-avoid">
            <Heading>Education</Heading>
            <ul className="space-y-2">
              {education.map((e) => (
                <li key={e.degree}>
                  <strong>{e.degree}</strong> — {e.institution}
                  <br />
                  <span className="text-xs text-slate-600">
                    {e.period} ({e.status})
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-600">
              <strong>Focus areas:</strong> {focusAreas.join(", ")}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
