"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Scroll-driven word morph: "Alone." dissolves into "A village."
 * The two layers overlap so words are never both invisible.
 */
export default function Morph() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Overlap keeps at least one word fully visible at every scroll position.
  const beforeOpacity = useTransform(scrollYProgress, [0, 0.2, 0.34, 0.46], [1, 1, 1, 0]);
  const beforeY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);
  const beforeBlur = useTransform(scrollYProgress, [0.2, 0.46], ["blur(0px)", "blur(8px)"]);
  const afterOpacity = useTransform(scrollYProgress, [0.3, 0.46, 1], [0, 1, 1]);
  const afterY = useTransform(scrollYProgress, [0.3, 0.7], [60, 0]);
  const copyOpacity = useTransform(scrollYProgress, [0.1, 0.32], [0.35, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="relative mx-auto grid max-w-[88rem] gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12">
        <div className="relative h-[9rem] sm:h-[11rem] lg:h-[13rem]">
          <motion.p style={{ opacity: beforeOpacity, y: beforeY, filter: beforeBlur }} className="absolute inset-0 flex items-center font-display text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.9] tracking-[-0.03em] text-brown-soft/70">
            Alone.
          </motion.p>
          <motion.p style={{ opacity: afterOpacity, y: afterY }} className="absolute inset-0 flex items-center font-display text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.9] tracking-[-0.03em] text-maroon">
            A village.
          </motion.p>
        </div>

        <motion.div style={{ opacity: copyOpacity }} className="max-w-md">
          <p className="label text-rose-deep">What changes here</p>
          <p className="mt-5 font-display text-[clamp(1.6rem,2.5vw,2.4rem)] leading-[1.15] text-ink">
            Many mothers were navigating this journey feeling isolated, overwhelmed and unsure where to turn.
          </p>
          <p className="mt-6 text-brown">
            SWAC was created to close that gap. Not just support for our children, but for the mothers carrying so much behind the scenes.
          </p>
          <p className="mt-8 font-script text-4xl text-rose-deep">Sistahs. Ausome. Together.</p>
        </motion.div>
      </div>
    </section>
  );
}
