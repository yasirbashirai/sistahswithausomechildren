"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { programs } from "@/lib/site";
import { Photo, type PhotoName } from "@components/photo";
import { Btn, Label } from "@components/ui";
import { HeartMark } from "@components/logo";

const art: Record<string, { photo: PhotoName; caption: string }> = {
  backpack: { photo: "kids-group-blush", caption: "Resource Backpacks for new families" },
  support: { photo: "community-hug-night", caption: "Support circles" },
  events: { photo: "kids-park", caption: "Community events" },
  selfcare: { photo: "family-sky", caption: "Rest and self-care" },
  advocacy: { photo: "booth-2", caption: "Education and advocacy" },
  partners: { photo: "community-hug-maroon", caption: "Partners in the village" },
};

export default function ProgramsTabs() {
  const [active, setActive] = useState(0);
  const p = programs[active];
  const a = art[p.id];

  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">Programs & services</Label>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95] text-maroon">
              Support that meets mothers <span className="italic text-rose-deep">where they are.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-brown">Six ways we show up. Choose one to see how it works.</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* interactive list */}
          <div className="border-t border-line">
            {programs.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-expanded={on}
                  className={`group flex w-full items-center gap-5 border-b border-line py-5 text-left transition-colors ${on ? "text-maroon" : "text-ink/60 hover:text-maroon"}`}
                >
                  <span className={`font-display text-sm ${on ? "text-rose-deep" : "text-brown-soft"}`}>0{i + 1}</span>
                  <span className="flex-1 font-display text-2xl leading-tight sm:text-3xl">{item.title}</span>
                  <motion.span animate={{ rotate: on ? 45 : 0, backgroundColor: on ? "#6b1f2a" : "transparent", color: on ? "#fffbf5" : "#a5696f" }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-lg">
                    +
                  </motion.span>
                </button>
              );
            })}
          </div>

          {/* live panel */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
                <Photo name={a.photo} ratio="landscape" shape="soft" sizes="(min-width:1024px) 48vw, 92vw" caption={a.caption} captionOutside />
                <div className="mt-8">
                  <p className="label text-rose-deep">{p.kicker}</p>
                  <h3 className="mt-3 font-display text-4xl leading-tight text-maroon">{p.title}</h3>
                  <p className="mt-4 max-w-xl text-brown">{p.text}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-ink/75">
                        <HeartMark className="mt-1 h-4 w-4 shrink-0 text-rose-deep" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Btn href={`/programs#${p.id}`} variant="outline">
                      Explore this program
                    </Btn>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
