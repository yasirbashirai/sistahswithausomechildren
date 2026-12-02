import ShopGrid from "@components/shop-grid";
import { PageHero, Section } from "@components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/shop",
  title: "The SWAC Shop | Wear the Mission",
  description: "Shop Sistahs With Ausome Children tees, totes, mugs and more. Every purchase helps fund Resource Backpacks and support for mothers raising children with autism.",
});

export default function Shop() {
  return (
    <>
      <PageHero label="The SWAC Shop" title={<>Wear the mission.</>} script="Fund the village." text="Every purchase helps put a Resource Backpack in the hands of a newly diagnosed family." />
      <Section className="py-14 sm:py-20">
        <ShopGrid />
      </Section>
    </>
  );
}
