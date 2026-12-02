import Image from "next/image";

/**
 * The real SWAC logo (heart-of-puzzles wordmark), extracted from the client's own art
 * into transparent WebP. `light` uses the white knockout for dark surfaces.
 */
export default function Logo({ light = false, compact = false, className = "" }: { light?: boolean; compact?: boolean; className?: string }) {
  const src = light ? "/images/logo-mark-light.webp" : "/images/logo-mark.webp";
  return (
    <span className={`flex items-center ${className}`}>
      <Image
        src={src}
        alt="Sistahs With Ausome Children"
        width={292}
        height={104}
        priority
        className={`w-auto ${compact ? "h-8" : "h-10 sm:h-11"}`}
      />
    </span>
  );
}

export function HeartMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 120 108" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-full w-full">
        <path d="M60 103C27 78 5 57 5 33 5 17 17 6 32 6c11 0 21 6 28 16 7-10 17-16 28-16 15 0 27 11 27 27 0 24-22 45-55 70Z" />
        <path d="M60 22v22M60 44v59M8 56h26M34 56h26M60 56h26M86 56h26" />
        <path d="M34 56c-1-7 6-9 9-5 3 4-1 8-5 6" />
        <path d="M86 56c1-7-6-9-9-5-3 4 1 8 5 6" />
        <path d="M60 44c-7-1-9 6-5 9 4 3 8-1 6-5" />
        <path d="M60 73c-7 1-9-6-5-9 4-3 8 1 6 5" />
      </svg>
    </span>
  );
}
