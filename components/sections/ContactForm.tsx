"use client";

import { CheckCircle2, LoaderCircle, Send, ShieldAlert } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(data: { name: string; email: string; message: string }): FormErrors {
  const errors: FormErrors = {};
  if (data.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email.trim())) errors.email = "Please enter a valid email address.";
  if (data.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);

    // Honeypot: bots fill hidden fields, people do not.
    if (fd.get("website")) return;

    const data = {
      name: String(fd.get("name") ?? "").slice(0, 100),
      email: String(fd.get("email") ?? "").slice(0, 200),
      company: String(fd.get("company") ?? "").slice(0, 120),
      message: String(fd.get("message") ?? "").slice(0, 3000),
    };

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = `Portfolio enquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`;

    if (!siteConfig.contactEndpoint) {
      const body = `${data.message}\n\n— ${data.name}\n${data.email}${data.company ? `\n${data.company}` : ""}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: subject }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldError = (key: keyof FormErrors) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-xs text-danger">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="panel space-y-5 p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-fg">
            Name <span className="text-cyan" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="field"
            placeholder="Jane Doe"
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg">
            Email <span className="text-cyan" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="field"
            placeholder="jane@company.com"
          />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-fg">
          Company <span className="text-subtle">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={120}
          className="field"
          placeholder="Acme Security"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-fg">
          Message <span className="text-cyan" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={3000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="field resize-y"
          placeholder="Tell me about the role or opportunity…"
        />
        {fieldError("message")}
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
          {status === "sending" ? (
            <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
          ) : (
            <Send size={16} aria-hidden="true" />
          )}
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" && (
            <span className="flex items-center gap-2 text-green">
              <CheckCircle2 size={16} aria-hidden="true" />
              {siteConfig.contactEndpoint ? "Message sent. I'll reply soon." : "Opening your email client…"}
            </span>
          )}
          {status === "error" && (
            <span className="flex items-center gap-2 text-danger">
              <ShieldAlert size={16} aria-hidden="true" />
              Something went wrong. Please email me directly.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
