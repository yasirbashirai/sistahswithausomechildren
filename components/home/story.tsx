"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Photo, type PhotoName } from "@components/photo";
import { Btn, Label } from "@components/ui";

const chapters: { n: string; year: string; title: string; text: string; photo: PhotoName; shape: "arch" | "leaf" | "petal" | "soft"; caption: string }[] = [
  {
    n: "01",
    year: "Late 2020",
    title: "A diagnosis, and a hundred questions",
    text: "Simone's daughter Jewel was diagnosed with autism. Like so many mothers, she began searching for resources, understanding and a safe place to land.",
    photo: "event-trio",
    shape: "arch",
    caption: "Mothers who understand",
  },
  {
    n: "02",
    year: "2022",
    title: "The village is born",
    text: "With co-founder Jess Gardner, Simone built what she could not find: a community where Black and Brown mothers feel seen, heard and supported.",
    photo: "group-steps",
    shape: "leaf",
    caption: "The sistahood, together",
  },
  {
    n: "03",
    year: "The work",
    title: "Support, resources, advocacy, joy",
    text: "Support groups, Resource Backpacks, educational opportunities, self-care experiences and social events. Because mothers deserve more than survival.",
    photo: "resource-table-2",
    shape: "petal",
    caption: "Out in the community",
  },
  {
    n: "04",
    year: "Today",
    title: "A movement, not just a nonprofit",
    text: "SWAC is a community of families and a growing village of partners, donors and allies who believe mothers should never navigate this alone.",
    photo: "group-tees",
    shape: "arch",
    caption: "SWAC members",
  },
];

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const line = useTransform(scrollYProgress, [0.08, 0.9], [0, 1]);

  return (
    <section ref={ref} id="story" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">The story</Label>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] text-maroon">
              One mother&apos;s search became <span className="italic text-rose-deep">a movement.</span>
            </h2>
          </div>
          <Btn href="/about" variant="outline">
            Read our story
          </Btn>
        </div>

        <div className="relative mt-14 lg:mt-20">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-line lg:block">
            <motion.div style={{ scaleY: line }} className="h-full w-px origin-top bg-maroon" />
          </div>

          <div className="space-y-16 lg:space-y-24 lg:pl-16">
            {chapters.map((c, i) => (
              <Chapter key={c.n} c={c} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Chapter({ c, i }: { c: (typeof chapters)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const flip = i % 2 === 1;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      className={`grid items-center gap-10 lg:gap-20 ${flip ? "lg:grid-cols-[1fr_0.85fr]" : "lg:grid-cols-[0.85fr_1fr]"}`}
    >
      <div className={`relative ${flip ? "lg:order-2" : ""}`}>
        <motion.div style={{ y }}>
          <Photo name={c.photo} ratio="landscape" shape={c.shape} sizes="(min-width:1024px) 45vw, 92vw" caption={c.caption} captionOutside />
        </motion.div>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute font-display text-[7rem] leading-none text-maroon/[0.12] sm:text-[9rem] ${flip ? "-bottom-14 left-2" : "-bottom-14 right-2"}`}
        >
          {c.n}
        </span>
      </div>
      <div className={`relative z-10 ${flip ? "lg:order-1" : ""}`}>
        <p className="label text-rose-deep">{c.year}</p>
        <h3 className="mt-4 max-w-xl font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1] text-maroon">{c.title}</h3>
        <p className="mt-5 max-w-lg text-brown">{c.text}</p>
      </div>
    </motion.article>
  );
}
