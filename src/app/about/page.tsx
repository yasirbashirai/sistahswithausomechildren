import { Photo } from "@components/photo";
import { PartnerStrip } from "@components/partners";
import { Btn, Label, Section } from "@components/ui";
import { PageHero, CtaBand } from "@components/ui";
import { Marquee, Parallax, SplitReveal } from "@components/motion";
import { facts, founderStory, site, values } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About SWAC | Our Story, Mission & Values",
  description: "Sistahs With Ausome Children is a women-led 501(c)(3) built from lived experience, supporting Black and Brown mothers raising children with autism.",
});

export default function About() {
  return (
    <>
      <PageHero
        label="About SWAC"
        title={<>Built from lived experience.</>}
        script="Led by love."
        text={site.mission}
      >
        <div className="flex flex-wrap gap-x-12 gap-y-6">
          {facts.map((f) => (
            <div key={f.k}>
              <p className="font-display text-3xl text-ivory">{f.k}</p>
              <p className="label mt-1 text-ivory/45">{f.v}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <Section className="py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Parallax distance={40}>
            <Photo name="simone-portrait" ratio="portrait" shape="arch" sizes="(min-width:1024px) 38vw, 92vw" caption="Simone Smith-Gillette · Co-Founder & CEO" />
          </Parallax>
          <div>
            <Label className="text-rose-deep">Our story</Label>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.96] text-maroon">
              It started with one mother and a question.
            </h2>
            <div className="mt-8 space-y-5 text-brown">
              {founderStory.map((p) => (
                <p key={p.slice(0, 20)} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
              <p className="text-lg leading-relaxed">
                Today SWAC is a thriving community of families who come together through support groups, resources, educational opportunities, self-care experiences, advocacy and social events, with a focus on Black and Brown mothers and their families.
              </p>
            </div>
            <div className="mt-9">
              <Btn href="/programs" variant="outline">
                See our programs
              </Btn>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="maroon" className="py-20 text-center sm:py-28">
        <Label className="justify-center text-rose">Our mission</Label>
        <p className="mx-auto mt-8 max-w-4xl font-display text-[clamp(2rem,4.2vw,3.8rem)] leading-[1.05]">
          To ensure mothers know they are not alone, and that they have the resources, connections and encouragement they need throughout their journey.
        </p>
      </Section>

      <Section className="py-20 sm:py-28">
        <div className="max-w-2xl">
          <Label className="text-rose-deep">What we believe</Label>
          <SplitReveal
            text="Mothers are not just raising children with autism. They are part of a movement."
            className="mt-5 block font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.96] text-maroon"
          />
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2">
          {values.map((v, i) => (
            <div key={v.title} className="group bg-ivory p-9 transition-colors hover:bg-blush">
              <p className="label text-rose-deep">0{i + 1}</p>
              <h3 className="mt-4 font-display text-3xl text-maroon">{v.title}</h3>
              <p className="mt-3 text-brown">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="blush" className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">Our community</Label>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.96] text-maroon">
              Real mothers. <span className="italic text-rose-deep">Real moments.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-brown">Celebrations, support circles and everyday joy, captured with the families who make the village.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Photo name="gift-gown" ratio="portrait" shape="arch" caption="Celebrating together" captionOutside align="top" />
          <div className="sm:mt-10">
            <Photo name="luncheon-duo" ratio="portrait" shape="petal" caption="Mother-daughter moments" captionOutside align="top" />
          </div>
          <Photo name="kids-trio" ratio="portrait" shape="soft" caption="Our children" captionOutside align="top" />
          <div className="sm:mt-10">
            <Photo name="seven-women-portrait" ratio="portrait" shape="arch" caption="The women of SWAC" captionOutside align="top" />
          </div>
        </div>
      </Section>

      <PartnerStrip tone="ivory" />

      <div className="border-y border-line py-6 text-maroon/60">
        <Marquee items={["Seen", "Heard", "Supported", "Empowered", "Advocacy", "Sistahood"]} className="font-display text-3xl italic sm:text-4xl" slow />
      </div>

      <CtaBand title="Come as you are." script="Stay for the sistahood." text="Join our community, explore our resources, or help us reach the next mother who needs a village." href="/social-club" label="Join the Social Club" href2="/get-involved" label2="Get involved" />
    </>
  );
}
