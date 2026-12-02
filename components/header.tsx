"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { nav } from "@/lib/site";
import Logo from "@components/logo";
import { Btn } from "@components/ui";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30 });

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70]">
        <div className={`transition-all duration-500 ${solid ? "bg-ivory/90 shadow-[0_1px_0_rgba(107,31,42,0.12)] backdrop-blur-xl" : "bg-transparent"}`}>
          <div className="mx-auto flex h-[5.25rem] max-w-[88rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
            <Link href="/" aria-label="SWAC home" onClick={() => setOpen(false)} className={solid ? "" : "rounded-full bg-ivory/85 px-3 py-2 backdrop-blur-md"}>
              <Logo />
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className={`group relative py-2 text-[0.74rem] font-medium uppercase tracking-[0.18em] ${solid ? "text-maroon" : "text-ivory"}`}>
                  {item.label}
                  <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-400 group-hover:scale-x-100" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/members/login" className={`hidden text-[0.74rem] font-medium uppercase tracking-[0.18em] xl:inline ${solid ? "text-maroon" : "text-ivory/85"}`}>
                Members
              </Link>
              <Btn href="/donate" variant={solid ? "solid" : "light"}>
                Donate
              </Btn>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${solid ? "border-maroon/30 text-maroon" : "border-ivory/40 text-ivory"}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M10 17h10" />
                </svg>
              </button>
            </div>
          </div>
          <motion.span aria-hidden="true" style={{ scaleX: progress }} className="block h-px origin-left bg-rose" />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[75] overflow-y-auto bg-night text-ivory"
          >
            <div className="flex h-[5.25rem] items-center justify-between px-5 sm:px-8 lg:px-12">
              <Logo light />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav className="mx-auto max-w-[88rem] px-5 pb-16 pt-6 sm:px-8 lg:px-12" aria-label="Mobile">
              {[...nav, { label: "Board of Directors", href: "/board" }, { label: "Blog & News", href: "/blog" }, { label: "Contact", href: "/contact" }].map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.05 }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between gap-4 border-b border-ivory/10 py-4 font-display text-4xl transition-colors hover:text-rose sm:text-5xl"
                  >
                    {item.label}
                    <span className="text-xs tracking-[0.3em] text-ivory/30">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-10 grid grid-cols-2 gap-3">
                <Btn href="/donate" variant="light" full>
                  Donate
                </Btn>
                <Btn href="/members/login" variant="outline" full>
                  Members
                </Btn>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
