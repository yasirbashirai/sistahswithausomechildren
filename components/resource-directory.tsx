"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { resourceCategories, resources } from "@/lib/site";
import { inputCls } from "@components/ui";
import ArtFrame from "@components/art";
import { HeartMark } from "@components/logo";

export default function ResourceDirectory({ initialCategory = "All" }: { initialCategory?: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>(initialCategory);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (cat === "All") url.searchParams.delete("cat");
    else url.searchParams.set("cat", cat);
    window.history.replaceState(null, "", url);
  }, [cat]);

  const term = q.trim().toLowerCase();
  const results = resources.filter((r) => {
    if (cat !== "All" && r.category !== cat) return false;
    if (!term) return true;
    return [r.title, r.org, r.text, r.category, ...r.tags].join(" ").toLowerCase().includes(term);
  });

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[0.55fr_1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <div className="relative">
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-brown-soft" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input id="resource-search" aria-label="Search resources" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: IEP, Georgia, therapy…" className={`${inputCls} !rounded-full !py-4 !pl-14 shadow-sm`} />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {["All", ...resourceCategories].map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.12em] transition-colors ${cat === c ? "border-maroon bg-maroon text-ivory" : "border-line bg-ivory text-maroon hover:border-rose"}`}>
                {c}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-brown-soft" aria-live="polite">
            <span className="font-display text-2xl text-maroon">{results.length}</span>{" "}
            {results.length === 1 ? "resource" : "resources"} {cat !== "All" ? `in ${cat}` : ""}
          </p>

          <button onClick={() => setSent(true)} className="group mt-8 flex w-full items-center gap-4 rounded-[1.5rem] bg-night p-5 text-left text-ivory">
            <HeartMark className="h-8 w-8 shrink-0 text-rose" />
            <span>
              <span className="block font-display text-xl">Need a hand?</span>
              <span className="block text-xs text-ivory/55">Ask a SWAC sister to help you find support.</span>
            </span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {results.map((r) => (
              <motion.a
                layout
                key={r.title + r.org}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-ivory p-6 transition-all hover:-translate-y-1 hover:border-rose hover:shadow-[0_30px_60px_-35px_rgba(107,31,42,0.45)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="label text-rose-deep">{r.category}</p>
                  <span className="text-brown-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-tight text-maroon">{r.title}</h3>
                <p className="text-xs uppercase tracking-[0.16em] text-brown-soft">{r.org}</p>
                <p className="mt-3 flex-1 text-sm text-brown">{r.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {r.tags.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-full bg-cream px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.1em] text-brown-soft">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {results.length === 0 && (
        <div className="mt-10 overflow-hidden rounded-[2rem] bg-blush">
          <div className="grid items-center gap-6 p-8 sm:grid-cols-[1fr_0.5fr]">
            <div>
              <p className="font-display text-3xl text-maroon">Nothing matched, yet.</p>
              <p className="mt-2 text-brown">Try another word, or ask us and we will help you find it.</p>
              <Link href="/contact" className="mt-4 inline-block rounded-full bg-maroon px-6 py-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory">
                Ask SWAC
              </Link>
            </div>
            <ArtFrame variant="ripple" tone="rose" className="aspect-square w-full" />
          </div>
        </div>
      )}

      <AnimatePresence>
        {sent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex items-center justify-center bg-night/70 p-5 backdrop-blur-sm" onClick={() => setSent(false)}>
            <motion.div initial={{ y: 20, scale: 0.97 }} animate={{ y: 0, scale: 1 }} className="w-full max-w-md rounded-[2rem] bg-ivory p-8 text-center" onClick={(e) => e.stopPropagation()}>
              <HeartMark className="mx-auto h-10 w-10 text-maroon" />
              <p className="mt-4 font-display text-3xl text-maroon">We are here for you.</p>
              <p className="mt-2 text-brown">Reach us directly and a SWAC sister will help you find the right support.</p>
              <a href="mailto:hello@sistahswithausomechildren.org" className="mt-6 inline-block rounded-full bg-maroon px-7 py-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory">
                Email SWAC
              </a>
              <button onClick={() => setSent(false)} className="mt-4 block w-full text-xs uppercase tracking-[0.2em] text-brown-soft">
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
