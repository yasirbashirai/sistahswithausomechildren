import ResourceDirectory from "@components/resource-directory";
import { Graphic } from "@components/photo";
import { Btn, CtaBand, Label, PageHero, Section } from "@components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/resources",
  title: "Autism Resource Center | Searchable Resource Directory",
  description: "A searchable, categorized directory of autism resources for families: newly diagnosed support, IEP and school advocacy, therapy, Georgia resources and mom wellness.",
});

export default async function Resources({ searchParams }: PageProps<"/resources">) {
  const cat = (await searchParams).cat;
  return (
    <>
      <PageHero label="Autism Resource Center" title={<>Find the right help,</>} script="faster." text="Search or browse trusted resources, from your first week after a diagnosis to advocating at the IEP table." />

      <Section tone="blush" className="py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
          <Graphic name="heart-to-heart-flyer" ratio="square" sizes="(min-width:1024px) 32vw, 90vw" />
          <div>
            <Label className="text-rose-deep">Virtual Connect</Label>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-maroon">
              Heart-to-Heart, <span className="italic text-rose-deep">together.</span>
            </h2>
            <p className="mt-4 max-w-lg text-brown">
              Join our monthly virtual conversations for honest connection, encouragement and practical guidance from mothers who understand the journey.
            </p>
            <div className="mt-7">
              <Btn href="/events" variant="outline">
                See upcoming gatherings
              </Btn>
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-16 sm:py-24">
        <ResourceDirectory initialCategory={typeof cat === "string" ? cat : "All"} />
      </Section>
      <CtaBand title="Can't find what you need?" text="Tell us what you are looking for. A SWAC sister will help you find it, and we will add it to the directory." href="/contact" label="Ask SWAC" />
    </>
  );
}
