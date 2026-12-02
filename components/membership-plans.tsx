"use client";

import { useState } from "react";
import { membershipTiers, money } from "@/lib/site";
import { inputCls } from "@components/ui";

export default function MembershipPlans() {
  const [yearly, setYearly] = useState(false);
  const [selected, setSelected] = useState<string>("sistah-plus");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function join(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setNote("");
    const form = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "membership", tier: selected, yearly, ...form }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setNote(data.message ?? "Membership checkout is not switched on yet.");
    } catch {
      setNote("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const active = membershipTiers.find((t) => t.id === selected)!;

  return (
    <div id="join">
      <div className="mx-auto grid w-fit grid-cols-2 gap-1 rounded-full bg-blush p-1" role="group" aria-label="Billing period">
        {[false, true].map((y) => (
          <button key={String(y)} onClick={() => setYearly(y)} aria-pressed={yearly === y} className={`rounded-full px-7 py-2.5 text-sm font-medium transition-colors ${yearly === y ? "bg-maroon text-ivory" : "text-maroon"}`}>
            {y ? "Yearly · 2 months free" : "Monthly"}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {membershipTiers.map((t) => {
          const on = selected === t.id;
          return (
            <button key={t.id} onClick={() => setSelected(t.id)} aria-pressed={on} className={`relative rounded-[2rem] border p-8 text-left transition-all sm:p-10 ${on ? "border-maroon bg-ivory shadow-[0_40px_80px_-40px_rgba(107,31,42,0.55)]" : "border-line bg-cream hover:border-rose"}`}>
              {"featured" in t && t.featured && <span className="absolute right-6 top-6 rounded-full bg-maroon px-4 py-1 text-xs uppercase tracking-[0.2em] text-ivory">Most loved</span>}
              <h3 className="text-4xl text-maroon">{t.name}</h3>
              <p className="mt-1 text-brown">{t.blurb}</p>
              <p className="mt-6 font-display text-6xl text-maroon">
                {money(yearly ? t.yearly : t.monthly)}
                <span className="text-xl text-brown-soft">/{yearly ? "yr" : "mo"}</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-brown">
                {t.perks.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="text-rose-deep">♡</span>
                    {p}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <form onSubmit={join} className="mx-auto mt-10 grid max-w-xl gap-3 rounded-[2rem] bg-blush-soft p-8">
        <p className="font-display text-3xl text-maroon">
          Join as {active.name} · {money(yearly ? active.yearly : active.monthly)}/{yearly ? "yr" : "mo"}
        </p>
        <input name="name" required placeholder="Your name" autoComplete="name" className={inputCls} />
        <input name="email" type="email" required placeholder="Email (this is your member login)" autoComplete="email" className={inputCls} />
        <input name="childAge" placeholder="Child's age range (optional, helps us plan events)" className={inputCls} />
        <button disabled={busy} className="rounded-full bg-maroon py-4 font-medium text-ivory transition-all hover:-translate-y-0.5 hover:bg-maroon-deep disabled:opacity-60">
          {busy ? "One moment…" : "Continue to secure payment"}
        </button>
        {note && <p className="rounded-2xl bg-ivory p-4 text-sm text-maroon">{note}</p>}
        <p className="text-center text-xs text-brown-soft">Pay by card, Apple Pay or Google Pay. Cancel any time.</p>
      </form>
    </div>
  );
}
