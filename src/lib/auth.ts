import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "swac_member";
const MAX_AGE = 60 * 60 * 24 * 30;

/**
 * Sessions are signed with SESSION_SECRET. Without it we use a review-only fallback
 * so the members area works on preview links; set SESSION_SECRET before launch.
 */
const secret = () => process.env.SESSION_SECRET ?? "swac-review-only-secret";

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function createSession(email: string) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readSession(token?: string): { email: string } | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = sign(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.exp > Date.now() ? { email: data.email } : null;
  } catch {
    return null;
  }
}

export const sessionMaxAge = MAX_AGE;

/**
 * Member credentials. Set MEMBER_ACCOUNTS="email:password,email2:password2" in the host's env.
 * A preview login (preview@swac.org / swac-preview) is handled in the login route.
 * Phase 2: replace with a database + Stripe webhook that creates accounts on payment.
 */
export function checkCredentials(email: string, password: string) {
  const accounts = (process.env.MEMBER_ACCOUNTS ?? "")
    .split(",")
    .map((p) => p.trim().split(":"))
    .filter((p) => p.length === 2);
  return accounts.some(([e, p]) => e.toLowerCase() === email.toLowerCase() && p === password);
}
