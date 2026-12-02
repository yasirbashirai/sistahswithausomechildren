import ResourceDirectory from "@components/resource-directory";
import { CtaBand, PageHero, Section } from "@components/ui";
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
      <Section className="py-16 sm:py-24">
        <ResourceDirectory initialCategory={typeof cat === "string" ? cat : "All"} />
      </Section>
      <CtaBand title="Can't find what you need?" text="Tell us what you are looking for. A SWAC sister will help you find it, and we will add it to the directory." href="/contact" label="Ask SWAC" />
    </>
  );
}
