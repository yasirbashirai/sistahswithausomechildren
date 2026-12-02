import ArtFrame, { type ArtTone, type ArtVariant } from "@components/art";
import { CtaBand, Label, PageHero, Section } from "@components/ui";
import { board } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/board",
  title: "Board of Directors | Meet the Women Leading SWAC",
  description: "Meet the women-led board and leadership team of Sistahs With Ausome Children, committed to supporting mothers raising children with autism.",
});

const art: { variant: ArtVariant; tone: ArtTone }[] = [
  { variant: "nest", tone: "rose" },
  { variant: "petal", tone: "blush" },
  { variant: "bloom", tone: "cream" },
  { variant: "weave", tone: "night" },
  { variant: "community", tone: "blush" },
];

export default function Board() {
  return (
    <>
      <PageHero label="Board of Directors" title={<>The women</>} script="behind the village." text="Our leadership is made up of women who share a passion for service and understand this journey firsthand." />

      <Section className="py-16 sm:py-24">
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {board.map((m, i) => (
            <article key={m.name + i} className="group">
              <ArtFrame variant={art[i % art.length].variant} tone={art[i % art.length].tone} src={m.photo} alt={m.name} className="arch aspect-[4/5] w-full" />
              <div className="mt-6">
                <Label className="text-rose-deep">{m.role}</Label>
                <h2 className="mt-2 font-display text-3xl text-maroon">{m.name}</h2>
                <p className="mt-3 text-brown">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-12 text-xs text-brown-soft">Simone and Jess are confirmed co-founders. Remaining seats and bios are placeholders for SWAC to complete in src/lib/site.ts.</p>
      </Section>

      <CtaBand title="Lead with us." text="Interested in serving? We welcome mothers, professionals and allies who believe in this mission." href="/get-involved" label="Get involved" href2="/contact" label2="Contact us" />
    </>
  );
}
