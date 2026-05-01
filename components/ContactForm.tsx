"use client";

import { FormEvent, useState } from "react";

export function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const sender = String(form.get("email") || "").trim();
    const subject =
      String(form.get("subject") || "").trim() || "Portfolio inquiry";
    const message = String(form.get("message") || "").trim();

    const body = [`Name: ${name}`, `Email: ${sender}`, "", message].join("\n");
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/70">
          <span>Name</span>
          <input
            name="name"
            required
            placeholder="Your name"
            className="input-field"
          />
        </label>
        <label className="grid gap-2 text-sm text-white/70">
          <span>Email</span>
          <input
            name="email"
            required
            type="email"
            placeholder="you@email.com"
            className="input-field"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm text-white/70">
        <span>Subject</span>
        <input
          name="subject"
          placeholder="Project inquiry"
          className="input-field"
        />
      </label>
      <label className="grid gap-2 text-sm text-white/70">
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Tell me about your project..."
          className="input-field resize-none"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex min-w-[12rem] items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(34,211,238,0.9),rgba(59,130,246,0.95))] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
        >
          Send Message
        </button>
        <p className="text-sm text-white/45">
          {sent
            ? "Mail app opened. Thanks for reaching out."
            : "Form opens your email app with a prefilled message."}
        </p>
      </div>
    </form>
  );
}
