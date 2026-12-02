"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HeartMark } from "@components/logo";
import { donationTiers, money } from "@/lib/site";

export default function DonateWidget() {
  const [amount, setAmount] = useState<number>(50);
  const [custom, setCustom] = useState("");
  const [monthly, setMonthly] = useState(true);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const value = custom ? Math.max(0, Number(custom) || 0) : amount;
  const tier = [...donationTiers].reverse().find((t) => value >= t.amount) ?? donationTiers[0];

  async function give() {
    if (value < 1) return setNote("Please enter an amount.");
    setBusy(true);
    setNote("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "donation", amount: value, monthly }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setNote(data.message ?? "Online giving is not switched on yet.");
    } catch {
      setNote("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid overflow-hidden rounded-[2.5rem] border border-line bg-ivory shadow-[0_40px_80px_-40px_rgba(107,31,42,0.5)] md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-maroon-ink via-maroon-deep to-maroon p-10 text-center text-ivory">
        <motion.div animate={{ scale: 0.8 + Math.min(value, 500) / 1400 }} transition={{ type: "spring", stiffness: 120, damping: 14 }}>
          <HeartMark className="h-32 w-32 text-blush" />
        </motion.div>
        <div>
          <motion.p key={`${value}${monthly}`} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-6xl">
            {money(value)}
            {monthly && <span className="text-2xl text-ivory/70">/mo</span>}
          </motion.p>
          <AnimatePresence mode="wait">
            <motion.p key={tier.amount} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mx-auto mt-3 max-w-xs text-ivory/85">
              {value >= donationTiers[0].amount ? "provides" : "goes toward"} {tier.impact}
              {monthly ? ", every month." : "."}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="p-8 sm:p-10">
        <div className="grid grid-cols-2 gap-1 rounded-full bg-blush-soft p-1" role="group" aria-label="Giving frequency">
          {[true, false].map((m) => (
            <button key={String(m)} onClick={() => setMonthly(m)} aria-pressed={monthly === m} className={`rounded-full py-3 text-sm font-medium transition-colors ${monthly === m ? "bg-maroon text-ivory" : "text-maroon"}`}>
              {m ? "Give monthly" : "Give once"}
            </button>
          ))}
        </div>
        {monthly && <p className="mt-3 text-center text-sm text-brown-soft">Monthly donors give mothers steady support all year.</p>}

        <div className="mt-6 grid grid-cols-3 gap-3">
          {donationTiers.map((t) => (
            <button
              key={t.amount}
              onClick={() => {
                setAmount(t.amount);
                setCustom("");
              }}
              aria-pressed={!custom && amount === t.amount}
              className={`rounded-2xl border py-4 font-display text-2xl transition-colors ${!custom && amount === t.amount ? "border-maroon bg-blush text-maroon" : "border-line text-maroon hover:border-rose"}`}
            >
              ${t.amount}
            </button>
          ))}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-soft">$</span>
            <input value={custom} onChange={(e) => setCustom(e.target.value.replace(/[^0-9.]/g, ""))} inputMode="decimal" aria-label="Custom amount" placeholder="Other" className="h-full w-full rounded-2xl border border-line bg-ivory py-4 pl-8 pr-3 text-lg focus:border-maroon focus:outline-none" />
          </div>
        </div>

        <button onClick={give} disabled={busy} className="mt-6 w-full rounded-full bg-maroon py-4 text-lg font-medium text-ivory transition-all hover:-translate-y-0.5 hover:bg-maroon-deep disabled:opacity-60">
          {busy ? "One moment…" : `Give ${money(value)}${monthly ? " monthly" : ""}`}
        </button>
        {note && <p className="mt-4 rounded-2xl bg-blush-soft p-4 text-sm text-maroon">{note}</p>}
        <p className="mt-4 text-center text-xs text-brown-soft">Secure checkout · Cards, Apple Pay & Google Pay · Tax-deductible to the extent allowed by law</p>
      </div>
    </div>
  );
}
