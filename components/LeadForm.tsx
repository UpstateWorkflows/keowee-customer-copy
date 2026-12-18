"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "textarea" | "select" | "checkbox";
  /** checkbox only: extra content shown after the label (e.g. terms links) */
  after?: React.ReactNode;
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  placeholder?: string;
  wide?: boolean;
  min?: number;
  max?: number;
};

type Props = {
  kind: "pickup" | "catering" | "supplier";
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
  extra?: () => Record<string, unknown>;
  onSuccess?: () => void;
  disabled?: boolean;
  className?: string;
};

export function LeadForm({ kind, fields, submitLabel, successTitle, successBody, extra, onSuccess, disabled, className }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [demo, setDemo] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  // Bring the confirmation into view; the form above it can be long.
  useEffect(() => {
    if (state === "done") doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...data, ...(extra?.() ?? {}) }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setDemo(Boolean(json.demo));
      setState("done");
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div ref={doneRef} className={cn("scroll-mt-28 py-10", className)} role="status">
        <p className="t-section">{successTitle}</p>
        <p className="t-lede muted mt-4 max-w-lg">{successBody}</p>
        {demo && <p className="t-meta muted mt-6 border-l-2 border-[var(--color-cedar)] pl-4">Preview site: this form checked out, but no message was sent.</p>}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={cn("grid grid-cols-1 gap-6 md:grid-cols-2", className)} noValidate={false}>
      {fields.map((f) => {
        const id = `${kind}-${f.name}`;
        if (f.type === "checkbox") {
          // Optional consent-style checkbox: always starts unchecked.
          return (
            <label key={f.name} htmlFor={id} className="flex cursor-pointer items-start gap-3 md:col-span-2">
              <input id={id} name={f.name} type="checkbox" value="yes" className="mt-[3px] h-5 w-5 shrink-0 accent-[var(--color-cedar)]" />
              <span className="t-meta muted">{f.label} {f.after}</span>
            </label>
          );
        }
        return (
          <div key={f.name} className={cn("field", (f.wide || f.type === "textarea") && "md:col-span-2")}>
            <label htmlFor={id}>
              {f.label}
              {f.required && <span aria-hidden> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} placeholder={f.placeholder} className="input" maxLength={3000} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} className="input" defaultValue="">
                <option value="" disabled>Choose one</option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type ?? "text"}
                required={f.required}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                min={f.min}
                max={f.max}
                className="input"
                maxLength={f.type === "number" ? undefined : 300}
              />
            )}
          </div>
        );
      })}
      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${kind}-website`}>Website</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="md:col-span-2 flex flex-col items-start gap-4">
        <button type="submit" className="btn btn-ink" disabled={disabled || state === "sending"}>
          {state === "sending" ? "Sending..." : submitLabel}
        </button>
        {state === "error" && (
          <p role="alert" className="t-meta text-[#8a2b1d]">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
