import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import MemberLogin from "@components/member-login";
import { HeartMark } from "@components/logo";
import { SESSION_COOKIE, readSession } from "@/lib/auth";

export const metadata = { title: "Member Login", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (readSession((await cookies()).get(SESSION_COOKIE)?.value)) redirect("/members");
  return (
    <section className="flex min-h-[80vh] items-center bg-gradient-to-b from-blush via-blush-soft to-ivory px-5 pb-16 pt-36">
      <div className="mx-auto w-full max-w-md rounded-[2.5rem] border border-line bg-ivory p-8 shadow-[0_40px_80px_-40px_rgba(107,31,42,0.5)] sm:p-10">
        <HeartMark className="mx-auto h-14 w-14 text-maroon" />
        <h1 className="mt-4 text-center text-4xl text-maroon">Welcome back, sistah</h1>
        <p className="mb-8 mt-2 text-center text-brown">Sign in to the SWAC Social Club members area.</p>
        <MemberLogin />
        <p className="mt-6 text-center text-sm text-brown-soft">
          Not a member yet?{" "}
          <Link href="/social-club#join" className="font-medium text-maroon underline">
            Join the Social Club
          </Link>
        </p>
      </div>
    </section>
  );
}
