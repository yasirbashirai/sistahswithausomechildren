"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { posts } from "@/lib/site";
import { Counter, Marquee } from "@components/motion";
import { Btn, Label, TextLink } from "@components/ui";
import { HeartMark } from "@components/logo";
import ArtFrame from "@components/art";

/* ---------------------------------------------------------------- */
/* Voices: real quotes from Simone's published interview             */
/* ---------------------------------------------------------------- */
const quotes = [
  {
    q: "What started as a desire to connect with other mothers has grown into a movement focused on supporting, uplifting and empowering women in our community.",
    by: "Simone Smith-Gillette",
    role: "Co-Founder & CEO",
  },
  {
    q: "At SWAC, we believe mothers are more than just caregivers. They are individuals with dreams, talents, passions and purpose.",
    by: "Simone Smith-Gillette",
    role: "Co-Founder & CEO",
  },
  {
    q: "Every time a mother shares that SWAC helped her feel seen, supported, or less alone, it reminds us why this mission matters.",
    by: "Simone Smith-Gillette",
    role: "Co-Founder & CEO",
  },
];

export function Voices() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % quotes.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-maroon py-20 text-ivory sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ivory/20" />
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.4fr_1fr]">
          <div>
            <Label className="text-rose">In her words</Label>
            <p className="mt-6 font-display text-3xl leading-tight text-ivory/90">
              Why this <span className="script text-rose">matters.</span>
            </p>
            <div className="mt-8 flex gap-2">
              {quotes.map((_, n) => (
                <button key={n} onClick={() => setI(n)} aria-label={`Quote ${n + 1}`} className={`h-1.5 rounded-full transition-all ${n === i ? "w-10 bg-rose" : "w-4 bg-ivory/25"}`} />
              ))}
            </div>
          </div>
          <div className="relative min-h-[16rem]">
            <span aria-hidden="true" className="absolute -left-3 -top-10 font-display text-[10rem] leading-none text-ivory/10">
              &ldquo;
            </span>
            <AnimatePresence mode="wait">
              <motion.blockquote key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }} className="relative">
                <p className="font-display text-[clamp(1.7rem,3.3vw,3rem)] leading-[1.15]">{quotes[i].q}</p>
                <footer className="mt-7 flex items-center gap-3">
                  <HeartMark className="h-8 w-8 text-rose" />
                  <div>
                    <p className="text-sm font-medium">{quotes[i].by}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-ivory/50">{quotes[i].role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Impact: counters + drawn heart                                   */
/* ---------------------------------------------------------------- */
export function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const draw = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:items-center">
          <div className="relative mx-auto max-w-sm">
            <motion.svg viewBox="0 0 120 108" style={{ rotate }} className="h-auto w-full text-maroon" fill="none" stroke="currentColor" strokeWidth="0.6">
              <motion.path d="M60 103C27 78 5 57 5 33 5 17 17 6 32 6c11 0 21 6 28 16 7-10 17-16 28-16 15 0 27 11 27 27 0 24-22 45-55 70Z" style={{ pathLength: draw }} />
              <motion.path d="M60 22v22M60 44v59M8 56h26M34 56h26M60 56h26M86 56h26" style={{ pathLength: draw }} opacity="0.5" />
            </motion.svg>
            <p className="mt-2 text-center font-script text-4xl text-rose-deep">sistahood</p>
          </div>

          <div>
            <Label className="text-rose-deep">Our impact</Label>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] text-maroon">
              The need is great. <span className="italic text-rose-deep">So is the love.</span>
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              {[
                { n: 6, s: "", l: "Core programs" },
                { n: 13, s: "+", l: "Vetted resources" },
                { n: 100, s: "%", l: "Women-led" },
                { n: 2022, s: "", l: "Since" },
              ].map((k) => (
                <div key={k.l} className="border-t border-line pt-4">
                  <p className="font-display text-4xl text-maroon sm:text-5xl">
                    <Counter to={k.n} suffix={k.s} />
                  </p>
                  <p className="label mt-2 text-brown-soft">{k.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-brown-soft">Figures marked DRAFT pending SWAC&apos;s confirmed program and reach numbers.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Blog preview                                                     */
/* ---------------------------------------------------------------- */
export function Journal() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">Blog & news</Label>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] text-maroon">From the village</h2>
          </div>
          <TextLink href="/blog">All posts</TextLink>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {posts.map((p, i) => (
            <a key={p.slug} href={`/blog/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded-[1.5rem]">
                <ArtFrame variant={(["bloom", "community", "weave"] as const)[i % 3]} tone={(["night", "blush", "rose"] as const)[i % 3]} framed={false} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="label mt-5 text-rose-deep">{p.category}</p>
              <h3 className="mt-2 font-display text-2xl leading-tight text-maroon group-hover:underline">{p.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-brown">{p.excerpt}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Donate strip                                                     */
/* ---------------------------------------------------------------- */
export function DonateStrip() {
  return (
    <section className="relative overflow-hidden bg-ivory pb-4 pt-20 sm:pt-28">
      <Marquee items={["Give monthly", "Change a mother's day", "Fund a Resource Backpack", "Build the village"]} separator="♡" className="mb-14 font-display text-3xl italic text-maroon/70 sm:text-5xl" slow />
      <div className="mx-auto grid max-w-[88rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
        <div>
          <Label className="text-rose-deep">Give</Label>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] text-maroon">
            Help a mother feel <span className="italic text-rose-deep">less alone.</span>
          </h2>
          <p className="mt-6 max-w-lg text-brown">Monthly donors give mothers steady support all year. Every gift is tax-deductible and funds resources, community and encouragement.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Btn href="/donate">Donate today</Btn>
            <Btn href="/get-involved" variant="outline">
              Get involved
            </Btn>
          </div>
        </div>
        <div className="relative">
          <ArtFrame variant="ripple" tone="blush" className="aspect-[4/3] w-full" caption="$100 funds a full Resource Backpack" />
        </div>
      </div>
    </section>
  );
}
