import { Photo, type PhotoName } from "@components/photo";
import { Btn, CtaBand, Label, PageHero, Section } from "@components/ui";
import { programs } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/programs",
  title: "Programs & Services | Resource Backpacks, Support Groups & More",
  description: "SWAC programs for mothers raising children with autism: the Resource Backpack Initiative, support groups, community events, self-care retreats, advocacy education and partnerships.",
});

const art: Record<string, { photo: PhotoName; caption: string }> = {
  backpack: { photo: "kids-group-blush", caption: "Resource Backpacks for new families" },
  support: { photo: "community-hug-night", caption: "Support circles" },
  events: { photo: "kids-park", caption: "Community events" },
  selfcare: { photo: "family-sky", caption: "Rest and self-care" },
  advocacy: { photo: "booth-2", caption: "Education and advocacy" },
  partners: { photo: "community-hug-maroon", caption: "Partners in the village" },
};

export default function Programs() {
  return (
    <>
      <PageHero label="Programs & services" title={<>Support that starts the moment a family</>} script="needs it." text="From a first backpack after diagnosis to a restful weekend for mom, every program is shaped by the mothers it serves." />

      <Section className="py-16 sm:py-24">
        <div className="space-y-20 sm:space-y-28">
          {programs.map((p, i) => {
            const a = art[p.id];
            const flip = i % 2 === 1;
            return (
              <article key={p.id} id={p.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={flip ? "lg:order-2" : ""}>
                  <Photo name={a.photo} ratio="landscape" shape={flip ? "leaf" : "petal"} sizes="(min-width:1024px) 46vw, 92vw" caption={a.caption} captionOutside />
                </div>
                <div className={flip ? "lg:order-1" : ""}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-6xl leading-none text-rose/40">0{i + 1}</span>
                    <Label className="text-rose-deep">{p.kicker}</Label>
                  </div>
                  <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1] text-maroon">{p.title}</h2>
                  <p className="mt-5 text-lg text-brown">{p.text}</p>
                  <ul className="mt-7 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3 border-b border-line pb-2.5 text-sm text-ink/75">
                        <span className="font-display text-rose-deep">✦</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Btn href={p.id === "backpack" ? "/contact" : "/events"}>{p.id === "backpack" ? "Request a backpack" : "See events"}</Btn>
                    <Btn href="/donate" variant="outline">
                      Support this program
                    </Btn>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <CtaBand title="Know a mother who needs her village?" text="Send her our way. Every conversation starts with, you are not alone." href="/contact" label="Contact us" href2="/resources" label2="Browse resources" />
    </>
  );
}
