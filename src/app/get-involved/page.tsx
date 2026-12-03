import InterestForm from "@components/forms";
import { Photo } from "@components/photo";
import { PartnerStrip } from "@components/partners";
import { Label, PageHero, Section } from "@components/ui";
import { involve } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { HeartMark } from "@components/logo";

export const metadata = pageMetadata({
  path: "/get-involved",
  title: "Get Involved | Volunteer, Partner or Sponsor",
  description: "Volunteer, partner or sponsor Sistahs With Ausome Children and help bring resources and community to mothers raising children with autism.",
});

const ways = [
  { id: "volunteer", kicker: "Volunteers", title: "Give your time", text: "Lend your hands and your heart at events, packing days and virtual gatherings.", list: involve.volunteer, kind: "volunteer" as const },
  { id: "partner", kicker: "Partnerships", title: "Partner with us", text: "Organizations, schools and providers: let's bring more access to the families we both serve.", list: involve.partner, kind: "partner" as const },
  { id: "sponsor", kicker: "Sponsorships", title: "Sponsor the sistahood", text: "Put your brand beside a mission that mothers trust. Sponsors are celebrated at every event.", list: involve.sponsor, kind: "sponsor" as const },
];

export default function GetInvolved() {
  return (
    <>
      <PageHero label="Get involved" title={<>There is a seat for you</>} script="in the village." text="However you show up, time, expertise or resources, you help a mother feel seen." />

      <Section className="py-16 sm:py-24">
        <div className="space-y-10">
          {ways.map((w, i) => (
            <article key={w.id} id={w.id} className="grid scroll-mt-28 gap-10 overflow-hidden rounded-[2.5rem] border border-line bg-cream p-8 sm:p-12 lg:grid-cols-2">
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-6xl leading-none text-rose/40">0{i + 1}</span>
                  <Label className="text-rose-deep">{w.kicker}</Label>
                </div>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1] text-maroon">{w.title}</h2>
                <p className="mt-4 text-lg text-brown">{w.text}</p>
                <ul className="mt-7 space-y-2.5">
                  {w.list.map((l) => (
                    <li key={l} className="flex items-center gap-3 border-b border-line pb-2.5 text-sm text-ink/75">
                      <HeartMark className="h-4 w-4 shrink-0 text-rose-deep" />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[1.75rem] bg-ivory p-6 sm:p-8">
                <p className="font-display text-2xl text-maroon">Start here</p>
                <div className="mt-4">
                  <InterestForm kind={w.kind} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="blush" className="py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">In the community</Label>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-maroon">
              When we show up, <span className="italic text-rose-deep">mothers feel it.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-brown">Resource fairs, partner events and moments that remind every mother she belongs.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <Photo name="banner-table" ratio="portrait" shape="soft" caption="Resource fairs" captionOutside align="top" />
          <div className="sm:mt-8">
            <Photo name="backdrop-duo" ratio="portrait" shape="arch" caption="Partner celebrations" captionOutside align="top" />
          </div>
          <Photo name="speaker" ratio="portrait" shape="petal" caption="Sharing our story" captionOutside align="top" />
        </div>
      </Section>

      <PartnerStrip tone="ivory" title="Our partners & sponsors" text="Thank you to the organizations standing with SWAC mothers and families." />
    </>
  );
}
