"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Preloader: heart draws itself, wordmark rises, curtain lifts         */
/* ------------------------------------------------------------------ */
export function Preloader() {
  // Phases are driven by plain timers, never by animation completion, so a
  // throttled tab (or a reduced-motion user) can't be left stuck on the curtain.
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const out = setTimeout(() => setPhase("out"), 1700);
    const gone = setTimeout(() => {
      setPhase("gone");
      document.documentElement.style.overflow = "";
    }, 2600);
    return () => {
      clearTimeout(out);
      clearTimeout(gone);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-maroon-deep text-ivory transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)] ${
        phase === "out" ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <motion.svg
        viewBox="0 0 120 108"
        className="h-20 w-20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <path d="M60 103C27 78 5 57 5 33 5 17 17 6 32 6c11 0 21 6 28 16 7-10 17-16 28-16 15 0 27 11 27 27 0 24-22 45-55 70Z" />
      </motion.svg>
      <div className="mt-6 overflow-hidden">
        <motion.p initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.35, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }} className="font-brand text-2xl font-semibold tracking-[0.18em] text-blush">
          SISTAHS
        </motion.p>
      </div>
      <p className="mt-2 text-[0.55rem] uppercase tracking-[0.4em] text-ivory/50">with Ausome Children</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Custom cursor: a soft ring that grows over links                     */
/* ------------------------------------------------------------------ */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 });
  const [big, setBig] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      setBig(Boolean(t.closest("a, button, [role='slider'], input, textarea, summary")));
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[95] hidden lg:block">
      <motion.div animate={{ scale: big ? 2.4 : 1, opacity: big ? 0.85 : 0.55 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} className="h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-maroon bg-blush/40 mix-blend-multiply" />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic button wrapper                                             */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  return (
    <motion.span
      ref={ref}
      className="magnet"
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll progress line                                                */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-rose via-maroon to-rose" />;
}

/* ------------------------------------------------------------------ */
/* Split text reveal: words rise into place                            */
/* ------------------------------------------------------------------ */
export function SplitReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: delay + i * 0.035, ease: [0.2, 0.75, 0.2, 1] }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Counter: counts up when scrolled into view                          */
/* ------------------------------------------------------------------ */
export function Counter({ to, suffix = "", prefix = "", className = "" }: { to: number; suffix?: string; prefix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Parallax wrapper                                                    */
/* ------------------------------------------------------------------ */
export function Parallax({ children, distance = 60, className = "" }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee band                                                        */
/* ------------------------------------------------------------------ */
export function Marquee({ items, className = "", slow = false, separator = "✦" }: { items: readonly string[]; className?: string; slow?: boolean; separator?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className={`flex w-max ${slow ? "animate-marquee-slow" : "animate-marquee"} items-center whitespace-nowrap`}>
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-6 px-6">
            {w}
            <span className="text-rose">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
