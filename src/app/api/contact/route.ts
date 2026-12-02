import { NextResponse } from "next/server";
import { site } from "@/lib/site";

/**
 * Contact, volunteer, partner, sponsor and event-registration forms.
 * With RESEND_API_KEY set, each submission is emailed to CONTACT_TO_EMAIL (defaults to the site email).
 * Without it the submission is logged so nothing breaks during preview.
 */
export async function POST(req: Request) {
  const data = await req.json().catch(() => ({}));

  if (typeof data.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log("[contact]", data);
    return NextResponse.json({ ok: true });
  }

  const lines = Object.entries(data)
    .map(([k, v]) => `${k}: ${String(v).slice(0, 2000)}`)
    .join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? `SWAC Website <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO_EMAIL ?? site.email],
      reply_to: data.email,
      subject: `[SWAC website] ${String(data.kind ?? "contact")} from ${String(data.name ?? "visitor").slice(0, 80)}`,
      text: lines,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "Could not send." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
