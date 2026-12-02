import InterestForm from "@components/forms";
import ArtFrame, { type ArtTone, type ArtVariant } from "@components/art";
import { CtaBand, Label, PageHero, Section } from "@components/ui";
import { events } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/events",
  title: "Events & Registration | SWAC Community Gatherings",
  description: "Register for SWAC support circles, community days, self-care experiences and retreats for mothers raising children with autism.",
});

const parts = (d: string) => {
  const date = new Date(d + "T12:00:00");
  return { m: date.toLocaleDateString("en-US", { month: "short" }), d: date.getDate(), y: date.getFullYear() };
};

export default function Events() {
  const jsonLd = events.map((e) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    startDate: e.date,
    description: e.text,
    eventAttendanceMode: e.place.toLowerCase().includes("virtual") ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: e.place },
    organizer: { "@type": "Organization", name: "Sistahs With Ausome Children" },
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero label="Events & registration" title={<>Come gather with</>} script="your sistahs." text="Support circles, community days and self-care experiences. Reserve your spot below." />

      <Section className="py-16 sm:py-24">
        <div className="space-y-10">
          {events.map((e, i) => {
            const p = parts(e.date);
            return (
              <article key={e.id} id={e.id} className="grid scroll-mt-28 gap-8 overflow-hidden rounded-[2.5rem] border border-line bg-cream lg:grid-cols-[20rem_1fr_22rem]">
                <ArtFrame variant={(["community", "bloom", "petal"] as ArtVariant[])[i % 3]} tone={(["night", "blush", "rose"] as ArtTone[])[i % 3]} framed={false} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
                <div className="px-6 pb-2 pt-2 lg:py-9 lg:pl-2">
                  <div className="flex items-center gap-4">
                    <span className="flex flex-col items-center rounded-xl bg-maroon px-3.5 py-2 text-ivory">
                      <span className="font-display text-2xl leading-none">{p.d}</span>
                      <span className="text-[0.55rem] uppercase tracking-[0.2em]">{p.m}</span>
                    </span>
                    <Label className="text-rose-deep">{e.kind}</Label>
                  </div>
                  <h2 className="mt-4 font-display text-3xl leading-tight text-maroon sm:text-4xl">{e.title}</h2>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-brown-soft">
                    {p.m} {p.d}, {p.y} · {e.time} · {e.place} · {e.price}
                  </p>
                  <p className="mt-4 text-brown">{e.text}</p>
                </div>
                <div className="p-6 lg:py-9 lg:pr-9">
                  <details className="group rounded-[1.5rem] bg-ivory p-5">
                    <summary className="cursor-pointer list-none rounded-full bg-maroon py-3 text-center text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-night">Register · {e.price}</summary>
                    <div className="mt-5">
                      <InterestForm kind="event" extra={{ event: e.title, date: e.date }} />
                    </div>
                  </details>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-xs text-brown-soft">Sample dates shown for design review. SWAC team: update the events list in src/lib/site.ts.</p>
      </Section>

      <CtaBand title="Want first access to every event?" text="Social Club members register early and enjoy members-only gatherings." href="/social-club" label="Join the Social Club" href2="/board" label2="Meet the board" />
    </>
  );
}
