import { NextResponse } from "next/server";
import { SESSION_COOKIE, checkCredentials, createSession, sessionMaxAge } from "@/lib/auth";

/** Preview login is always available so review links work before real accounts are created. */
const PREVIEW = { email: "preview@swac.org", password: "swac-preview" };

export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}));
  const ok =
    typeof email === "string" &&
    typeof password === "string" &&
    (checkCredentials(email.trim(), password) || (email.trim().toLowerCase() === PREVIEW.email && password === PREVIEW.password));

  if (!ok) return NextResponse.json({ message: "That email and password do not match a member account." }, { status: 401 });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createSession(email.trim().toLowerCase()), {
    httpOnly: true,
    sameSite: "lax",
    secure: new URL(req.url).protocol === "https:",
    path: "/",
    maxAge: sessionMaxAge,
  });
  return res;
}
