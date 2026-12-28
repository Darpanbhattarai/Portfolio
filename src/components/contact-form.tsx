"use client";

import { useRef, useState } from "react";
import { contactSchema, fieldErrors, topics, type ContactField, type FieldErrors } from "@/lib/contact";
import { buttonStyles } from "./ui";

const input =
  "block w-full rounded-control border bg-surface px-4 text-base text-text placeholder:text-muted transition-colors duration-200 hover:border-muted focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent";

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");

  const showErrors = (next: FieldErrors) => {
    setErrors(next);
    const first = (["name", "email", "topic", "message"] as const).find((field) => next[field]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    setFailure("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) return showErrors(fieldErrors(parsed.error));

    setErrors({});
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (response.ok) return setState("sent");
      setState("idle");
      setFailure(result.error);
      if (result.fields) showErrors(result.fields);
    } catch {
      setState("idle");
      setFailure("Your message wasn't sent. Check your connection and try again.");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-card border border-line-strong p-8">
        <p className="font-display text-2xl font-medium tracking-[-0.03em]">Message sent</p>
        <p className="mt-3 leading-7 text-soft">Thank you for getting in touch. I&apos;ll reply to the email address you gave.</p>
      </div>
    );
  }

  const field = (name: ContactField) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors((current) => ({ ...current, [name]: undefined })),
  });
  const border = (name: ContactField) => (errors[name] ? "border-danger" : "border-line-strong");

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <input {...field("name")} autoComplete="name" className={`${input} h-12 ${border("name")}`} />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input {...field("email")} type="email" autoComplete="email" className={`${input} h-12 ${border("email")}`} />
        </Field>
      </div>
      <Field label="What is this about?" name="topic" error={errors.topic}>
        <select {...field("topic")} defaultValue="" className={`${input} h-12 ${border("topic")}`}>
          <option value="" disabled>Choose a topic</option>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </Field>
      <Field label="Message" name="message" error={errors.message}>
        <textarea {...field("message")} rows={6} className={`${input} resize-y py-3 leading-7 ${border("message")}`} />
      </Field>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" aria-disabled={state === "sending"} className={`${buttonStyles.primary} w-full sm:w-auto sm:min-w-40`}>
        {state === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="alert" className="leading-7 text-danger empty:hidden">{failure}</p>
    </form>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[0.9375rem] font-medium">{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}
