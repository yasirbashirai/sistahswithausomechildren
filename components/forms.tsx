"use client";

import { useState } from "react";
import { inputCls } from "@components/ui";

type Kind = "contact" | "volunteer" | "partner" | "sponsor" | "event" | "club";

const copy: Record<Kind, { placeholder: string; button: string }> = {
  contact: { placeholder: "How can we help?", button: "Send message" },
  volunteer: { placeholder: "How would you like to help? Skills, availability, interests", button: "Sign me up" },
  partner: { placeholder: "Your organization and the partnership you have in mind", button: "Start a partnership" },
  sponsor: { placeholder: "Your organization and the sponsorship level you are considering", button: "Become a sponsor" },
  event: { placeholder: "Anything we should know? (accessibility, children attending, questions)", button: "Reserve my spot" },
  club: { placeholder: "Anything you would like us to know?", button: "Continue" },
};

/** Posts to /api/contact. `extra` adds hidden context (e.g. which event). */
export default function InterestForm({ kind, extra, phone = false }: { kind: Kind; extra?: Record<string, string>; phone?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, ...extra, ...Object.fromEntries(new FormData(e.currentTarget)) }),
    }).catch(() => null);
    setStatus(res?.ok ? "done" : "error");
  }

  if (status === "done")
    return (
      <div className="rounded-3xl bg-blush p-8 text-center">
        <p className="font-script text-4xl text-maroon">Thank you, sistah.</p>
        <p className="mt-2 text-brown">We received your message and will be in touch soon.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input name="name" required placeholder="Your name" autoComplete="name" className={inputCls} />
      <input name="email" type="email" required placeholder="Email" autoComplete="email" className={inputCls} />
      {phone && <input name="phone" type="tel" placeholder="Phone (optional)" autoComplete="tel" className={inputCls} />}
      {kind === "event" && <input name="guests" type="number" min={1} max={10} defaultValue={1} aria-label="Number of guests" className={inputCls} />}
      <textarea name="message" rows={4} placeholder={copy[kind].placeholder} className={inputCls} />
      <button disabled={status === "sending"} className="rounded-full bg-maroon py-3.5 font-medium text-ivory transition-all hover:-translate-y-0.5 hover:bg-maroon-deep disabled:opacity-60">
        {status === "sending" ? "Sending…" : copy[kind].button}
      </button>
      {status === "error" && <p className="text-sm text-maroon">Something went wrong. Please check your email address and try again.</p>}
    </form>
  );
}
