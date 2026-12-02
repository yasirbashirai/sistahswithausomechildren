"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { events, membershipTiers, money, products } from "@/lib/site";
import ArtFrame, { type ArtTone, type ArtVariant } from "@components/art";
import { Btn, Label, TextLink } from "@components/ui";
import { HeartMark } from "@components/logo";

/* ---------------------------------------------------------------- */
/* Resources: editorial split with marquee categories               */
/* ---------------------------------------------------------------- */
export function ResourceSplit() {
  const cats = ["Newly Diagnosed", "Education & IEPs", "Health & Therapy", "Advocacy & Legal", "Mom Wellness", "Georgia Resources"];
  return (
    <section className="relative overflow-hidden bg-night py-20 text-ivory sm:py-28">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-12">
        <div>
          <Label className="text-rose">Autism Resource Center</Label>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95]">
            Find the right help, <span className="italic text-rose">faster.</span>
          </h2>
          <p className="mt-6 max-w-lg text-ivory/70">
            A searchable, categorized directory of trusted resources for the first week after a diagnosis, the IEP table, therapy, wellness and beyond.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Btn href="/resources" variant="light">
              Search the directory
            </Btn>
            <span className="text-sm text-ivory/50">13+ vetted organizations</span>
          </div>
        </div>

        <div className="relative">
          <div className="-rotate-2">
            {cats.map((c, i) => (
              <Link key={c} href={`/resources?cat=${encodeURIComponent(c)}`} className="group flex items-baseline justify-between gap-4 border-b border-ivory/15 py-3.5 transition-colors hover:border-rose" style={{ marginLeft: i * 14 }}>
                <span className="font-display text-2xl text-ivory/85 transition-colors group-hover:text-rose sm:text-3xl">{c}</span>
                <span className="text-xs tracking-[0.2em] text-ivory/30 transition-transform group-hover:translate-x-1">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Social Club: dark membership panel with drawn heart              */
/* ---------------------------------------------------------------- */
export function ClubPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const path = useTransform(scrollYProgress, [0.15, 0.55], [0, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-blush py-20 sm:py-28">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-12">
        <div className="relative">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-night p-10 text-ivory sm:p-14">
            <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-44 arch border border-rose/25" />
            <div className="relative flex items-center justify-between gap-6">
              <div>
                <p className="label text-rose">SWAC Social Club</p>
                <p className="mt-3 font-display text-3xl leading-tight">Most loved membership</p>
              </div>
              <motion.svg viewBox="0 0 120 108" className="h-16 w-16 shrink-0 text-rose" fill="none" stroke="currentColor" strokeWidth="1.5">
                <motion.path d="M60 103C27 78 5 57 5 33 5 17 17 6 32 6c11 0 21 6 28 16 7-10 17-16 28-16 15 0 27 11 27 27 0 24-22 45-55 70Z" style={{ pathLength: path }} />
              </motion.svg>
            </div>

            <div className="mt-8 space-y-4">
              {membershipTiers.map((t) => (
                <div key={t.id} className={`flex items-start justify-between gap-4 rounded-2xl border p-5 ${"featured" in t && t.featured ? "border-rose/60 bg-ivory/[0.06]" : "border-ivory/12"}`}>
                  <div>
                    <p className="font-display text-2xl">{t.name}</p>
                    <p className="text-sm text-ivory/55">{t.blurb}</p>
                  </div>
                  <p className="whitespace-nowrap font-display text-2xl text-rose">
                    {money(t.monthly)}
                    <span className="text-sm text-ivory/45">/mo</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Btn href="/social-club#join" variant="light">
                Join the Club
              </Btn>
              <TextLink href="/members/login" light>
                Member login
              </TextLink>
            </div>
            <p className="mt-6 text-xs text-ivory/40">Exclusive events · Private community · Workshops · Shop perks</p>
          </div>
        </div>

        <div className="lg:pl-6">
          <Label className="text-rose-deep">Membership</Label>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] text-maroon">
            The sistahood, with a <span className="italic text-rose-deep">members-only door.</span>
          </h2>
          <p className="mt-6 max-w-lg text-brown">
            Some gatherings are just for us. A private space for mothers to connect, celebrate, rest and be poured into, with events and activities reserved for members.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Members-only events", "Private community", "Workshop replays", "Shop perks"].map((b) => (
              <li key={b} className="flex items-center gap-2.5 rounded-full bg-ivory px-4 py-3 text-sm text-maroon">
                <HeartMark className="h-4 w-4 text-rose-deep" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Events rail: horizontal drag / scroll list                       */
/* ---------------------------------------------------------------- */
export function EventsRail() {
  const rail = useRef<HTMLDivElement>(null);
  const fmt = (d: string) => {
    const date = new Date(d + "T12:00:00");
    return { d: date.getDate(), m: date.toLocaleDateString("en-US", { month: "short" }), y: date.getFullYear() };
  };

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">Gather with us</Label>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] text-maroon">Upcoming events</h2>
          </div>
          <Btn href="/events" variant="outline">
            All events
          </Btn>
        </div>
      </div>

      <div ref={rail} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-12">
        {events.map((e, i) => {
          const d = fmt(e.date);
          return (
            <Link key={e.id} href={`/events#${e.id}`} className="group relative w-[19rem] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-line bg-cream sm:w-[23rem]">
              <ArtFrame variant={(["community", "bloom", "petal"] as ArtVariant[])[i % 3]} tone={(["night", "blush", "rose"] as ArtTone[])[i % 3]} framed={false} className="aspect-[4/3] w-full" />
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="flex flex-col items-center rounded-xl bg-maroon px-3 py-1.5 text-ivory">
                    <span className="font-display text-xl leading-none">{d.d}</span>
                    <span className="text-[0.55rem] uppercase tracking-[0.2em]">{d.m}</span>
                  </span>
                  <span className="label text-rose-deep">{e.kind}</span>
                  <span className="ml-auto text-xs text-brown-soft">{e.price}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-tight text-maroon">{e.title}</h3>
                <p className="mt-1 text-xs text-brown-soft">
                  {e.time} · {e.place}
                </p>
                <p className="mt-3 line-clamp-2 text-sm text-brown">{e.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-maroon">
                  Register <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Shop rail: tilt on hover + drag scroll                           */
/* ---------------------------------------------------------------- */
export function ShopRail() {
  const x = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 24 });

  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">The SWAC Shop</Label>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] text-maroon">
              Wear the mission. <span className="script text-rose-deep">Fund the village.</span>
            </h2>
          </div>
          <Btn href="/shop" variant="outline">
            Visit the shop
          </Btn>
        </div>
      </div>

      <motion.div style={{ x: sx }} drag="x" dragConstraints={{ left: -320, right: 0 }} dragElastic={0.12} className="mt-12 flex cursor-grab gap-6 px-5 active:cursor-grabbing sm:px-8 lg:px-12">
        {products.slice(0, 4).map((p, i) => (
          <Link key={p.id} href="/shop" className="group w-[16rem] shrink-0 sm:w-[19rem]">
            <div className="overflow-hidden rounded-[1.75rem]">
              <ArtFrame variant={(["petal", "weave", "bloom", "nest"] as ArtVariant[])[i]} tone={(["blush", "night", "cream", "rose"] as ArtTone[])[i]} framed={false} className="aspect-square w-full transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl leading-tight text-maroon">{p.name}</h3>
                <p className="text-xs text-brown-soft">{p.tag ?? p.text}</p>
              </div>
              <p className="whitespace-nowrap font-display text-xl text-rose-deep">${p.price}</p>
            </div>
          </Link>
        ))}
      </motion.div>
      <p className="mx-auto mt-8 max-w-[88rem] px-5 text-xs uppercase tracking-[0.22em] text-brown-soft sm:px-8 lg:px-12">Drag to explore →</p>
    </section>
  );
}
