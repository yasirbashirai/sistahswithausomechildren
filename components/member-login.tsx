"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inputCls } from "@components/ui";

export default function MemberLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/members/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    }).catch(() => null);
    if (res?.ok) {
      router.push("/members");
      router.refresh();
    } else {
      setError((await res?.json().catch(() => null))?.message ?? "We could not sign you in. Please try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input name="email" type="email" required placeholder="Member email" autoComplete="email" className={inputCls} />
      <input name="password" type="password" required placeholder="Member password" autoComplete="current-password" className={inputCls} />
      <button disabled={busy} className="rounded-full bg-maroon py-3.5 font-medium text-ivory transition-all hover:-translate-y-0.5 hover:bg-maroon-deep disabled:opacity-60">
        {busy ? "Signing in…" : "Sign in"}
      </button>
      {error && <p className="rounded-2xl bg-blush-soft p-4 text-sm text-maroon">{error}</p>}
    </form>
  );
}
