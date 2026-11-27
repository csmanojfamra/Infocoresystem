"use client";

import { useState } from "react";
import { site } from "@/lib/site";

// If NEXT_PUBLIC_FORM_ENDPOINT is set (e.g. a Formspree/Getform/your API URL), the form POSTs JSON there.
// Otherwise it opens WhatsApp with the enquiry pre-filled, so leads are never lost on a static deploy.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!endpoint) {
      const text = [
        "Demo request – Infotech Core System",
        `Name: ${data.name}`,
        `Society: ${data.society}`,
        `Phone: ${data.phone}`,
        data.email && `Email: ${data.email}`,
        `Type: ${data.type}`,
        `Branches: ${data.branches}`,
        data.message && `Message: ${data.message}`,
      ]
        .filter(Boolean)
        .join("\n");
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" noValidate={false}>
      <h2 className="text-xl font-semibold text-slate-900">Request a demo</h2>
      <p className="mt-1 text-sm text-slate-500">We usually respond within one business day.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required />
        <Field label="Society name" name="society" autoComplete="organization" required />
        <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" required pattern="[0-9+\s\-]{10,15}" />
        <Field label="Email (optional)" name="email" type="email" autoComplete="email" />
        <label className="block text-sm font-medium text-slate-700">
          Society type
          <select name="type" className="field" defaultValue="State credit co-operative society">
            <option>State credit co-operative society</option>
            <option>Multi-state credit co-operative society</option>
            <option>Employees&apos; credit society</option>
            <option>Thrift / mahila credit society</option>
            <option>Other</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Number of branches
          <select name="branches" className="field" defaultValue="1">
            <option>1</option>
            <option>2–5</option>
            <option>6–20</option>
            <option>20+</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
          What would you like to see? (optional)
          <textarea name="message" rows={4} className="field" placeholder="e.g. Gold loan, agent app, migration from our current software" />
        </label>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request free demo"}
      </button>

      <p role="status" aria-live="polite" className="mt-4 text-sm">
        {status === "sent" && <span className="text-accent-700">Thank you! Our team will contact you shortly.</span>}
        {status === "error" && (
          <span className="text-rose-600">
            Something went wrong. Please call us at {site.phone} or email {site.email}.
          </span>
        )}
      </p>
    </form>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input className="field" {...props} />
    </label>
  );
}
