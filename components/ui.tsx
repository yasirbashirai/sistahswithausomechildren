import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@components/motion";

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label ${className}`}>
      <span className="mr-3 inline-block h-px w-8 translate-y-[-4px] bg-current align-middle opacity-50" />
      {children}
    </p>
  );
}

type BtnProps = {
  href?: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | "ghost";
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  full?: boolean;
};

const btnStyle: Record<NonNullable<BtnProps["variant"]>, string> = {
  solid: "bg-maroon text-ivory hover:bg-night",
  outline: "border border-current text-current hover:bg-maroon hover:text-ivory hover:border-maroon",
  light: "bg-blush text-maroon hover:bg-ivory",
  ghost: "text-current",
};

export function Btn({ href, children, variant = "solid", external, onClick, type = "button", disabled, full }: BtnProps) {
  const cls = `group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 py-3.5 text-[0.82rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${btnStyle[variant]} ${full ? "w-full" : ""}`;
  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {variant !== "ghost" && (
        <span aria-hidden="true" className="absolute inset-0 z-0 translate-y-full bg-rose-deep transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover/btn:translate-y-0" />
      )}
    </>
  );
  if (!href) {
    return (
      <button type={type} onClick={onClick} disabled={disabled} className={cls}>
        {inner}
      </button>
    );
  }
  return (
    <Magnetic strength={0.18}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 text-[0.8rem] font-medium uppercase tracking-[0.2em] ${light ? "text-ivory" : "text-maroon"}`}>
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform duration-500 group-hover:scale-x-0" />
      </span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

export function Section({ children, className = "", id, tone = "ivory" }: { children: ReactNode; className?: string; id?: string; tone?: "ivory" | "cream" | "blush" | "maroon" | "night" }) {
  const bg = { ivory: "bg-ivory text-ink", cream: "bg-cream text-ink", blush: "bg-blush text-ink", maroon: "bg-maroon text-ivory", night: "bg-night text-ivory" }[tone];
  return (
    <section id={id} className={`${bg} ${className}`}>
      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

/** Page hero for interior routes — dark, oversized serif, arch accent. */
export function PageHero({ label, title, script, text, children, tone = "night" }: { label: string; title: ReactNode; script?: string; text?: string; children?: ReactNode; tone?: "night" | "maroon" | "blush" }) {
  const bg = { night: "bg-night text-ivory", maroon: "bg-maroon text-ivory", blush: "bg-blush text-ink" }[tone];
  const muted = tone === "blush" ? "text-brown" : "text-ivory/70";
  return (
    <section className={`relative overflow-hidden ${bg}`}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.13]">
        <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <circle cx="1240" cy="90" r="330" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="1240" cy="90" r="240" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="1240" cy="90" r="150" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M-40 600C160 470 300 590 470 520s260-210 470-250 300 60 540-40" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      <div className="relative mx-auto max-w-[88rem] px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:px-12">
        <Label className={tone === "blush" ? "text-rose-deep" : "text-rose"}>{label}</Label>
        <h1 className="mt-6 max-w-4xl text-[3.2rem] leading-[0.92] sm:text-7xl lg:text-[5.5rem]">
          {title}
          {script && <span className="script ml-3 text-[1.25em] font-normal text-rose">{script}</span>}
        </h1>
        {text && <p className={`mt-7 max-w-2xl text-lg ${muted}`}>{text}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** CTA panel. */
export function CtaBand({ title, script, text, href, label, href2, label2 }: { title: string; script?: string; text: string; href: string; label: string; href2?: string; label2?: string }) {
  return (
    <section className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-maroon via-maroon-deep to-night px-7 py-16 text-center text-ivory sm:px-16 sm:py-24">
        <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-56 arch border border-rose/30" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-60 arch border border-rose/30" />
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <svg viewBox="0 0 900 500" className="h-full w-full" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, i) => (
              <circle key={i} cx="450" cy="250" r={70 + i * 34} fill="none" stroke="currentColor" strokeWidth="0.8" />
            ))}
          </svg>
        </div>
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-4xl leading-[0.98] sm:text-6xl">
            {title}
            {script && <span className="script block text-rose">{script}</span>}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-ivory/75">{text}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Btn href={href} variant="light">
              {label}
            </Btn>
            {href2 && label2 && (
              <Link href={href2} className="rounded-full border border-ivory/35 px-8 py-3.5 text-[0.82rem] font-medium uppercase tracking-[0.16em] transition-colors hover:bg-ivory/10">
                {label2}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export const inputCls =
  "w-full rounded-2xl border border-line bg-ivory px-5 py-4 text-base text-ink placeholder:text-brown-soft/70 transition-colors focus:border-maroon focus:outline-none";
