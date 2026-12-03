import { Logo, type PhotoName } from "@components/photo";
import { Label } from "@components/ui";

const partners: { logo: PhotoName; name: string }[] = [
  { logo: "harlem-zen", name: "Harlem Zen" },
  { logo: "sold-realty", name: "Sold Realty Co." },
  { logo: "mercedes-benz-stadium", name: "Mercedes-Benz Stadium" },
  { logo: "majestic-designs", name: "Majestic Designs" },
  { logo: "atlanta-police", name: "Atlanta Police" },
  { logo: "edgefield-baptist", name: "Edgefield Baptist" },
  { logo: "sbtb", name: "SBTB" },
];

export function PartnerStrip({
  tone = "cream",
  title = "Our community & partners",
  text = "The organizations, businesses and churches who help us reach more mothers.",
}: {
  tone?: "cream" | "ivory" | "blush";
  title?: string;
  text?: string;
}) {
  const bg = { cream: "bg-cream", ivory: "bg-ivory", blush: "bg-blush" }[tone];
  return (
    <section className={`${bg} py-16 sm:py-24`}>
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">Together, further</Label>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-maroon">{title}</h2>
          </div>
          <p className="max-w-sm text-sm text-brown">{text}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
          {partners.map((p) => (
            <div key={p.logo}>
              <Logo name={p.logo} />
              <p className="mt-2 text-center text-[0.62rem] uppercase tracking-[0.18em] text-brown-soft">{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
