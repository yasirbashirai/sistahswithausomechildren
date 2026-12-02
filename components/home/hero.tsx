"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Cutout, Photo } from "@components/photo";
import { Btn, Label } from "@components/ui";
import { Marquee, SplitReveal } from "@components/motion";
import { HeartMark } from "@components/logo";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yArt = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yArt2 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-night text-ivory">
      {/* soft light + oversized watermark */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[46rem] w-[46rem] rounded-full bg-maroon/40 blur-[120px]" />
        <div className="absolute -bottom-56 right-0 h-[36rem] w-[36rem] rounded-full bg-rose/10 blur-[120px]" />
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-ivory/[0.07]" aria-hidden="true">
          <circle cx="1180" cy="140" r="380" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="1180" cy="140" r="270" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="1180" cy="140" r="160" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M-60 760C180 620 320 740 500 660s300-250 520-290 320 70 480-30" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M-60 820C180 680 320 800 500 720s300-250 520-290 320 70 480-30" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        </svg>
        <motion.p style={{ opacity: fade }} aria-hidden="true" className="absolute -bottom-[3vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[26vw] font-semibold leading-none tracking-[-0.04em] text-ivory/[0.035]">
          AUSOME
        </motion.p>
      </div>

      <div className="relative mx-auto grid max-w-[88rem] items-center gap-14 px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-12 lg:pb-28">
        <motion.div style={{ y: yCopy }} className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8 }}>
            <Label className="text-rose">501(c)(3) · Women-led · Est. 2022</Label>
          </motion.div>

          <h1 className="mt-7 font-display text-[clamp(3rem,7.4vw,6.6rem)] font-normal leading-[0.9] tracking-[-0.03em]">
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "108%" }} animate={{ y: 0 }} transition={{ delay: 2.05, duration: 1, ease: [0.2, 0.8, 0.2, 1] }} className="block">
                A village for
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "108%" }} animate={{ y: 0 }} transition={{ delay: 2.15, duration: 1, ease: [0.2, 0.8, 0.2, 1] }} className="block italic">
                the mothers
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span initial={{ y: "108%" }} animate={{ y: 0 }} transition={{ delay: 2.25, duration: 1, ease: [0.2, 0.8, 0.2, 1] }} className="block">
                raising <span className="script mr-2 text-[1.15em] text-rose">Ausome</span>
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "108%" }} animate={{ y: 0 }} transition={{ delay: 2.35, duration: 1, ease: [0.2, 0.8, 0.2, 1] }} className="block">
                children.
              </motion.span>
            </span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 1 }} className="mt-8 max-w-lg text-lg leading-relaxed text-ivory/70">
            Sistahs With Ausome Children supports, empowers and uplifts Black and Brown mothers raising children with autism, through community, resources, advocacy and sistahood.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.75, duration: 0.9 }} className="mt-10 flex flex-wrap items-center gap-4">
            <Btn href="/social-club" variant="light">
              Join the Social Club
            </Btn>
            <Btn href="/resources" variant="outline">
              Find resources
            </Btn>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 1 }} className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-ivory/10 pt-7">
            {[
              { k: "2022", v: "Founded" },
              { k: "501(c)(3)", v: "Nonprofit" },
              { k: "Women-led", v: "Board & team" },
            ].map((s) => (
              <div key={s.k}>
                <p className="font-display text-2xl text-ivory">{s.k}</p>
                <p className="label mt-1 text-ivory/40">{s.v}</p>
              </div>
            ))}
            <p className="flex items-center gap-2 text-sm text-ivory/50">
              <HeartMark className="h-4 w-4 text-rose" /> You are not alone.
            </p>
          </motion.div>
        </motion.div>

        {/* Art stack */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div style={{ y: yArt }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.95, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="arch relative h-[30rem] w-full overflow-hidden bg-gradient-to-b from-rose/70 to-maroon-deep shadow-[0_60px_120px_-40px_rgba(0,0,0,0.85)] sm:h-[34rem] lg:h-[38rem]"><Photo name="community-hug-night" ratio="auto" shape="none" priority sizes="(min-width:1024px) 40vw, 90vw" className="absolute inset-0 h-full" /></div>
          </motion.div>

          <motion.div style={{ y: yArt2 }} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.3, duration: 1 }} className="absolute -bottom-12 -left-4 w-[38%] sm:-left-10">
            <div className="aspect-square w-full overflow-hidden rounded-full border border-ivory/25 bg-blush shadow-2xl">
              <Photo name="family-blush" ratio="auto" shape="none" sizes="20vw" className="h-full" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.9 }} className="absolute -right-2 top-6 hidden rounded-2xl bg-ivory px-5 py-4 text-maroon shadow-xl sm:block lg:-right-6">
            <p className="label text-rose-deep">Our promise</p>
            <p className="mt-1 max-w-[9rem] font-display text-xl leading-tight">Seen. Supported. Never alone.</p>
          </motion.div>
        </div>
      </div>

      {/* bottom band */}
      <div className="relative border-y border-ivory/10 py-4 text-rose/70">
        <Marquee items={["Sistahood", "Advocacy", "Resources", "Community", "Self-care", "Ausome"]} className="font-display text-xl italic sm:text-2xl" />
      </div>

      <div className="relative flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <p className="label text-ivory/35">Peachtree City, Georgia</p>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }} className="flex items-center gap-2 text-ivory/40">
          <span className="label">Scroll</span>
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M7 1v16M2 12l5 6 5-6" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
