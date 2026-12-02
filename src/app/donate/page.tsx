import Link from "next/link";
import DonateWidget from "@components/donate-widget";
import { Photo, type PhotoName } from "@components/photo";
import { Label, PageHero, Section } from "@components/ui";
import { programs } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { Marquee } from "@components/motion";

export const metadata = pageMetadata({
  path: "/donate",
  title: "Donate | Give Monthly or Once to Support Autism Moms",
  description: "Your tax-deductible gift to Sistahs With Ausome Children funds Resource Backpacks, support circles, self-care and advocacy for mothers raising children with autism. Monthly giving available.",
});

export default function Donate() {
  return (
    <>
      <PageHero label="Donate" title={<>Help a mother feel</>} script="less alone." text="SWAC is a 501(c)(3) nonprofit. Every gift funds resources, community and encouragement for mothers raising children with autism." />

      <Section className="py-14 sm:py-20">
        <DonateWidget />
      </Section>

      <div className="border-y border-line py-5 text-maroon/60">
        <Marquee items={["$25 · starter kit", "$50 · support seat", "$100 · full backpack", "$250 · self-care day", "$500 · community day"]} separator="♡" className="font-display text-2xl italic sm:text-3xl" slow />
      </div>

      <Section className="py-20 sm:py-28">
        <div className="max-w-2xl">
          <Label className="text-rose-deep">Where it goes</Label>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.96] text-maroon">Your gift, at work.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {programs.slice(0, 3).map((p, i) => (
            <div key={p.id} className="overflow-hidden rounded-[2rem] border border-line bg-cream">
              <Photo name={(["kids-group-blush", "community-hug-night", "family-sky"] as PhotoName[])[i]} ratio="landscape" shape="none" className="w-full" sizes="(min-width:768px) 30vw, 92vw" />
              <div className="p-7">
                <h3 className="font-display text-2xl text-maroon">{p.title}</h3>
                <p className="mt-2 text-sm text-brown">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-brown">
          Prefer to give another way?{" "}
          <Link href="/contact" className="font-medium text-maroon underline underline-offset-4">
            Contact us
          </Link>{" "}
          about checks, employer matching, or sponsorship.
        </p>
      </Section>
    </>
  );
}
