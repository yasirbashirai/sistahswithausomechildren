import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import Logo from "@components/logo";
import { Marquee } from "@components/motion";
import { HeartMark } from "@components/logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-ivory">
      <div className="border-b border-ivory/10 py-6 text-ivory/25">
        <Marquee items={["Sistahood", "Ausome", "Seen", "Heard", "Supported", "Empowered"]} separator="✦" slow className="font-display text-[2.4rem] sm:text-[3.4rem]" />
      </div>

      <div className="mx-auto max-w-[88rem] px-5 pb-10 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-8 max-w-sm font-display text-3xl leading-[1.05] text-ivory">
              Every mother deserves a village that <span className="script text-rose">truly sees her.</span>
            </p>
            <p className="mt-5 max-w-sm text-sm text-ivory/60">{site.mission}</p>
          </div>

          <div>
            <p className="label text-rose">Explore</p>
            <ul className="mt-6 space-y-2.5 text-sm text-ivory/70">
              {footerNav.slice(0, 6).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-rose">More</p>
            <ul className="mt-6 space-y-2.5 text-sm text-ivory/70">
              {footerNav.slice(6).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="transition-colors hover:text-ivory">
                  Shop
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="label text-rose">Stay close</p>
            <ul className="mt-6 space-y-2.5 text-sm text-ivory/70">
              {Object.entries(site.socials).map(([k, href]) => (
                <li key={k}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="capitalize transition-colors hover:text-ivory">
                    {k} ↗
                  </a>
                </li>
              ))}
            </ul>
            <a href={`mailto:${site.email}`} className="mt-6 inline-block text-sm text-ivory underline decoration-rose/50 underline-offset-4 hover:text-rose">
              {site.email}
            </a>
            <p className="mt-2 text-xs text-ivory/40">{site.city}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-[0.7rem] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. 501(c)(3) nonprofit. Donations tax-deductible to the extent allowed by law.
          </p>
          <p className="flex items-center gap-2">
            <HeartMark className="h-4 w-4 text-rose" /> SisTahs With Ausome Children
          </p>
        </div>
      </div>
    </footer>
  );
}
