/**
 * SWAC mark: heart built from puzzle pieces (matching the brand logo), plus the
 * wordmark with alternating blush / maroon letters as in the original artwork.
 */

export function HeartMark({ className = "", stroke = "currentColor", strokeWidth = 1.6 }: { className?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 120 108" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {/* heart outline */}
      <path d="M60 103C27 78 5 57 5 33 5 17 17 6 32 6c11 0 21 6 28 16 7-10 17-16 28-16 15 0 27 11 27 27 0 24-22 45-55 70Z" />
      {/* puzzle seams */}
      <path d="M60 22v22M60 44v59" />
      <path d="M8 56h26M34 56h26M60 56h26M86 56h26" />
      {/* puzzle knobs */}
      <path d="M34 56c-1-7 6-9 9-5 3 4-1 8-5 6" />
      <path d="M86 56c1-7-6-9-9-5-3 4 1 8 5 6" />
      <path d="M60 44c-7-1-9 6-5 9 4 3 8-1 6-5" />
      <path d="M60 73c-7 1-9-6-5-9 4-3 8 1 6 5" />
    </svg>
  );
}

const letters = ["S", "i", "s", "T", "a", "h", "s"] as const;

export default function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const tones = light
    ? ["text-blush", "text-ivory", "text-blush", "text-rose", "text-ivory", "text-blush", "text-rose"]
    : ["text-rose-deep", "text-maroon", "text-rose-deep", "text-maroon-deep", "text-maroon", "text-rose-deep", "text-maroon-deep"];

  return (
    <span className={`flex items-center gap-2.5 ${light ? "text-ivory" : "text-maroon"}`}>
      <HeartMark className={compact ? "h-8 w-8" : "h-10 w-10"} />
      <span className="flex flex-col leading-none">
        <span className={`font-brand font-semibold tracking-tight ${compact ? "text-lg" : "text-[1.5rem]"}`} aria-label="Sistahs">
          {letters.map((l, i) => (
            <span key={i} aria-hidden="true" className={tones[i]}>
              {l}
            </span>
          ))}
        </span>
        <span className={`mt-1 font-sans text-[0.5rem] font-medium uppercase tracking-[0.24em] ${light ? "text-ivory/60" : "text-brown-soft"}`}>
          With Ausome Children
        </span>
      </span>
    </span>
  );
}
