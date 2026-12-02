"use client";

import { useId, type ReactNode } from "react";

/**
 * ArtFrame: art-directed poster compositions in the SWAC palette.
 * These stand in until Simone's photography is supplied — each one is a finished
 * editorial piece, not an empty box. Pass `src` (e.g. /images/simone.jpg) to swap
 * in a real photo with the same framing and caption treatment.
 */
export type ArtVariant = "nest" | "petal" | "weave" | "community" | "bloom" | "ripple" | "portrait" | "quilt";
export type ArtTone = "night" | "blush" | "cream" | "rose";

import Image from "next/image";

const palettes: Record<ArtTone, { bg: string; bg2: string; a: string; b: string; c: string; line: string; text: string }> = {
  night: { bg: "#260e12", bg2: "#4c1219", a: "#c58b8f", b: "#6b1f2a", c: "#f6e2de", line: "#f6e2de", text: "#f6e2de" },
  blush: { bg: "#f3dcd6", bg2: "#e7c3bd", a: "#6b1f2a", b: "#a5696f", c: "#2b1a1d", line: "#6b1f2a", text: "#4c1219" },
  cream: { bg: "#f6efe4", bg2: "#ecdccd", a: "#6b1f2a", b: "#c58b8f", c: "#260e12", line: "#6e4a38", text: "#4c1219" },
  rose: { bg: "#c58b8f", bg2: "#8f4f57", a: "#260e12", b: "#f6e2de", c: "#fffbf5", line: "#260e12", text: "#2b1a1d" },
};

function Composition({ variant, p }: { variant: ArtVariant; p: (typeof palettes)[ArtTone] }) {
  switch (variant) {
    /* Mother and child: nested arches, a heart cradled between them */
    case "nest":
      return (
        <>
          <path d="M200 470V150a110 110 0 0 1 110-110h0" stroke={p.line} strokeWidth="1.2" fill="none" opacity="0.5" />
          <path d="M200 480V210a120 120 0 0 0-120-120" stroke={p.a} strokeWidth="1.6" fill="none" opacity="0.85" />
          <circle cx="200" cy="196" r="74" fill={p.a} opacity="0.16" />
          <circle cx="200" cy="196" r="74" stroke={p.line} strokeWidth="1.2" fill="none" opacity="0.6" />
          <path d="M200 252c34 0 56-24 56-50 0-20-15-34-32-34-10 0-19 5-24 14-5-9-14-14-24-14-17 0-32 14-32 34 0 26 22 50 56 50Z" fill={p.b} opacity="0.9" />
          <path d="M200 236c18 0 30-13 30-27" stroke={p.c} strokeWidth="1.2" fill="none" opacity="0.7" />
          <circle cx="200" cy="352" r="26" fill={p.b} opacity="0.55" />
          <path d="M162 470c0-30 17-52 38-52s38 22 38 52" fill={p.a} opacity="0.4" />
          <path d="M0 470h400" stroke={p.line} strokeWidth="1.2" opacity="0.35" />
        </>
      );

    /* Portrait: a mother and child, drawn as an expressive editorial silhouette */
    case "portrait":
      return (
        <>
          <path d="M0 470h400v90H0z" fill={p.b} opacity="0.35" />
          <circle cx="200" cy="150" r="120" fill={p.a} opacity="0.14" />
          {/* child */}
          <circle cx="258" cy="286" r="44" fill={p.c} opacity="0.92" />
          <path d="M258 330c-34 0-58 26-58 62v78h116v-78c0-36-24-62-58-62Z" fill={p.c} opacity="0.92" />
          {/* mother */}
          <circle cx="156" cy="196" r="62" fill={p.a} />
          <path d="M156 258c-52 0-88 38-88 92v120h176V350c0-54-36-84-88-92Z" fill={p.a} />
          <path d="M110 262c8-40 30-58 46-58s38 18 46 58" fill={p.a} opacity="0.6" />
          {/* held hands */}
          <path d="M196 356c22-10 42-6 58 4" stroke={p.bg} strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="216" cy="196" r="112" fill="none" stroke={p.line} strokeWidth="1.2" opacity="0.45" />
          <path d="M60 520h280" stroke={p.line} strokeWidth="1.2" opacity="0.4" />
        </>
      );

    /* Quilt: patchwork hearts, one village of families */
    case "quilt":
      return (
        <>
          {Array.from({ length: 12 }).map((_, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const x = 40 + col * 112;
            const y = 90 + row * 118;
            const fill = [p.a, p.b, p.c][i % 3];
            return (
              <g key={i} opacity={0.55 + (i % 3) * 0.18}>
                <path d={`M${x + 40} ${y + 62}c-24-17-38-31-38-46 0-11 8-19 19-19 8 0 15 4 19 11 4-7 11-11 19-11 11 0 19 8 19 19 0 15-14 29-38 46Z`} fill={fill} />
              </g>
            );
          })}
          <path d="M0 76h400M0 194h400M0 312h400M0 430h400" stroke={p.line} strokeWidth="1" opacity="0.25" />
          <path d="M152 76v354M264 76v354" stroke={p.line} strokeWidth="1" opacity="0.25" />
        </>
      );

    /* Radial petals: a flower opening, echoes the logo's heart shape */
    case "petal":
      return (
        <>
          {Array.from({ length: 14 }).map((_, i) => {
            const angle = (i / 14) * 360;
            return (
              <ellipse
                key={i}
                cx="200"
                cy="250"
                rx="42"
                ry="150"
                fill="none"
                stroke={i % 3 === 0 ? p.b : p.a}
                strokeWidth="1.1"
                opacity={i % 2 ? 0.55 : 0.8}
                transform={`rotate(${angle} 200 250)`}
              />
            );
          })}
          <circle cx="200" cy="250" r="66" fill={p.b} opacity="0.9" />
          <circle cx="200" cy="250" r="66" fill="none" stroke={p.line} strokeWidth="1.2" opacity="0.7" />
          <circle cx="200" cy="250" r="40" fill="none" stroke={p.c} strokeWidth="1" opacity="0.5" />
          <circle cx="200" cy="250" r="14" fill={p.c} opacity="0.85" />
        </>
      );

    /* Woven textile window: gingham + arch, southern elegance */
    case "weave":
      return (
        <>
          {Array.from({ length: 26 }).map((_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 22}H400`} stroke={p.a} strokeWidth={i % 4 === 0 ? 3 : 1} opacity={i % 4 === 0 ? 0.35 : 0.16} />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <path key={`v${i}`} d={`M${i * 22} 0V560`} stroke={p.b} strokeWidth={i % 4 === 0 ? 3 : 1} opacity={i % 4 === 0 ? 0.28 : 0.14} />
          ))}
          <path d="M104 500V206a96 96 0 0 1 192 0v294Z" fill={p.bg} />
          <path d="M104 500V206a96 96 0 0 1 192 0v294" fill="none" stroke={p.line} strokeWidth="1.6" />
          <path d="M140 500V214a60 60 0 0 1 120 0v286" fill="none" stroke={p.a} strokeWidth="1.1" opacity="0.8" />
          <circle cx="200" cy="210" r="18" fill={p.a} opacity="0.9" />
          <path d="M200 232v104" stroke={p.a} strokeWidth="1.2" opacity="0.8" />
        </>
      );

    /* Community: overlapping silhouettes, one village */
    case "community":
      return (
        <>
          {[
            { x: 92, h: 210, r: 30, o: 0.5 },
            { x: 158, h: 270, r: 36, o: 0.85 },
            { x: 232, h: 235, r: 32, o: 0.6 },
            { x: 300, h: 190, r: 27, o: 0.4 },
          ].map((f, i) => (
            <g key={i}>
              <circle cx={f.x} cy={520 - f.h - f.r * 2} r={f.r} fill={i % 2 ? p.a : p.b} opacity={f.o} />
              <path d={`M${f.x - f.r * 1.5} 520V${520 - f.h} a${f.r * 1.5} ${f.r * 1.6} 0 0 1 ${f.r * 3} 0V520Z`} fill={i % 2 ? p.a : p.b} opacity={f.o} />
            </g>
          ))}
          <path d="M0 520h400" stroke={p.line} strokeWidth="1.2" opacity="0.5" />
          <path d="M70 96c40 0 62-22 62-46" stroke={p.line} strokeWidth="1.1" fill="none" opacity="0.45" />
          <circle cx="318" cy="88" r="26" fill="none" stroke={p.line} strokeWidth="1.1" opacity="0.45" />
          <circle cx="318" cy="88" r="8" fill={p.a} opacity="0.7" />
        </>
      );

    /* Bloom: soft overlapping forms + hand-drawn botanicals */
    case "bloom":
      return (
        <>
          <circle cx="140" cy="200" r="130" fill={p.a} opacity="0.22" />
          <circle cx="270" cy="290" r="150" fill={p.b} opacity="0.3" />
          <circle cx="190" cy="400" r="110" fill={p.a} opacity="0.18" />
          <path d="M200 520V150" stroke={p.line} strokeWidth="1.3" opacity="0.55" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} opacity={0.7}>
              <path d={`M200 ${430 - i * 52}q${i % 2 ? -46 : 46} -18 ${i % 2 ? -70 : 70} -46`} stroke={p.line} strokeWidth="1.1" fill="none" />
              <ellipse cx={i % 2 ? 158 : 252} cy={392 - i * 52} rx="20" ry="9" fill={p.c} opacity="0.35" transform={`rotate(${i % 2 ? -32 : 32} ${i % 2 ? 158 : 252} ${392 - i * 52})`} />
            </g>
          ))}
          <path d="M200 150c22 0 34-14 34-30 0-14-10-24-20-24-6 0-11 3-14 9-3-6-8-9-14-9-10 0-20 10-20 24 0 16 12 30 34 30Z" fill={p.b} opacity="0.85" />
        </>
      );

    /* Ripple: concentric arcs like sound waves / community reach */
    default:
      return (
        <>
          {Array.from({ length: 11 }).map((_, i) => (
            <path
              key={i}
              d={`M${-60 + i * 46} 560a${220 + i * 20} ${220 + i * 20} 0 0 1 ${440 + i * 40} 0`}
              fill="none"
              stroke={i % 3 === 0 ? p.b : p.a}
              strokeWidth={i % 3 === 0 ? 2 : 1}
              opacity={0.75 - i * 0.05}
            />
          ))}
          <circle cx="340" cy="120" r="52" fill={p.b} opacity="0.75" />
          <circle cx="340" cy="120" r="72" fill="none" stroke={p.line} strokeWidth="1" opacity="0.5" />
          <path d="M60 470c30 0 46-18 46-40" stroke={p.line} strokeWidth="1.2" fill="none" opacity="0.5" />
        </>
      );
  }
}

export type ArtShape = "arch" | "petal" | "leaf" | "soft" | "none";

const shapeCls: Record<ArtShape, string> = {
  arch: "rounded-[999px_999px_2rem_2rem]",
  petal: "rounded-[9rem_1rem_9rem_1rem]",
  leaf: "rounded-[1rem_9rem_1rem_9rem]",
  soft: "rounded-[2rem]",
  none: "",
};

export default function ArtFrame({
  variant = "nest",
  tone = "blush",
  caption,
  className = "",
  src,
  alt = "",
  priority = false,
  framed = true,
  shape = "soft",
  overlay,
}: {
  variant?: ArtVariant;
  tone?: ArtTone;
  caption?: string;
  className?: string;
  src?: string;
  alt?: string;
  priority?: boolean;
  framed?: boolean;
  shape?: ArtShape;
  overlay?: ReactNode;
}) {
  const uid = useId().replace(/[:]/g, "");
  const p = palettes[tone];

  return (
    <figure className={`group relative overflow-hidden ${framed ? shapeCls[shape] : ""} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" priority={priority} className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]" />
      ) : (
        <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={caption ?? "SWAC artwork"}>
          <defs>
            <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={p.bg} />
              <stop offset="1" stopColor={p.bg2} />
            </linearGradient>
            <pattern id={`d${uid}`} width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="4.5" cy="4.5" r="1.15" fill={p.c} opacity="0.5" />
            </pattern>
            <radialGradient id={`v${uid}`} cx="50%" cy="42%" r="75%">
              <stop offset="55%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.28" />
            </radialGradient>
          </defs>
          <rect width="400" height="560" fill={`url(#g${uid})`} />
          <Composition variant={variant} p={p} />
          <rect width="400" height="560" fill={`url(#d${uid})`} opacity="0.13" />
          <rect width="400" height="560" fill={`url(#v${uid})`} />
        </svg>
      )}

      {/* paper grain over the artwork */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {overlay && <div className="pointer-events-none absolute inset-0">{overlay}</div>}

      {caption && (
        <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-full bg-ivory/85 px-4 py-2 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-maroon backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-rose" />
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
