import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Label, Section } from "@components/ui";
import { events } from "@/lib/site";
import { SESSION_COOKIE, readSession } from "@/lib/auth";
import { HeartMark } from "@components/logo";

export const metadata = { title: "Members Area", robots: { index: false, follow: false } };

const memberEvents = [
  { title: "Members Brunch & Paint", date: "Spring 2027", text: "A relaxed, child-free morning of brunch, art and laughter. Details and RSVP link will appear here." },
  { title: "Sistah Game Night (Virtual)", date: "Monthly", text: "Cards, trivia and good company from the comfort of home." },
];
const memberResources = [
  { title: "Workshop replays", text: "Recordings of guest speakers and advocacy trainings." },
  { title: "IEP meeting prep checklist", text: "A printable guide to walk into your next meeting prepared." },
  { title: "Member directory & group chat", text: "Connect with moms in your area. Invite link goes here." },
];

export default async function Members() {
  const session = readSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/members/login");

  return (
    <>
      <section className="relative overflow-hidden bg-night pb-14 pt-36 text-ivory sm:pt-44">
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <svg viewBox="0 0 1440 500" className="h-full w-full" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <circle key={i} cx="1200" cy="60" r={90 + i * 50} fill="none" stroke="currentColor" strokeWidth="1" />
            ))}
          </svg>
        </div>
        <div className="relative mx-auto flex max-w-[88rem] flex-wrap items-end justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <div>
            <Label className="text-rose">Members area</Label>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95]">
              Welcome home, <span className="script text-rose">sistah.</span>
            </h1>
            <p className="mt-4 text-ivory/55">Signed in as {session.email}</p>
          </div>
          <form action="/api/members/logout" method="post">
            <button className="rounded-full border border-ivory/30 px-7 py-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] transition-colors hover:bg-ivory/10">Sign out</button>
          </form>
        </div>
      </section>

      <Section className="py-16 sm:py-24">
        <Label className="text-rose-deep">Members only</Label>
        <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1] text-maroon">Exclusive events</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {memberEvents.map((e) => (
            <div key={e.title} className="rounded-[2rem] bg-maroon p-9 text-ivory">
              <p className="label text-rose">{e.date}</p>
              <h3 className="mt-3 font-display text-3xl">{e.title}</h3>
              <p className="mt-3 text-ivory/70">{e.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1] text-maroon">Public events, early access</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {events.map((e) => (
            <a key={e.id} href={`/events#${e.id}`} className="flex flex-wrap items-baseline justify-between gap-2 py-5 transition-colors hover:text-rose-deep">
              <span className="font-display text-2xl text-maroon">{e.title}</span>
              <span className="text-xs uppercase tracking-[0.16em] text-brown-soft">
                {e.date} · {e.place}
              </span>
            </a>
          ))}
        </div>

        <h2 className="mt-16 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1] text-maroon">Member resources</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {memberResources.map((r) => (
            <div key={r.title} className="rounded-[1.5rem] border border-line bg-cream p-7">
              <HeartMark className="h-7 w-7 text-rose-deep" />
              <h3 className="mt-3 font-display text-2xl text-maroon">{r.title}</h3>
              <p className="mt-2 text-sm text-brown">{r.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
