import Hero from "@components/home/hero";
import Morph from "@components/home/morph";
import Story from "@components/home/story";
import ProgramsTabs from "@components/home/programs-tabs";
import { ClubPanel, EventsRail, ResourceSplit, ShopRail } from "@components/home/rails";
import { DonateStrip, Impact, Journal, Voices } from "@components/home/impact";
import { CtaBand } from "@components/ui";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Morph />
      <Story />
      <ProgramsTabs />
      <ResourceSplit />
      <Voices />
      <ClubPanel />
      <Impact />
      <EventsRail />
      <ShopRail />
      <Journal />
      <DonateStrip />
      <div className="pb-8">
        <CtaBand
          title="Come as you are."
          script="Stay for the sistahood."
          text="Join the community, explore our resources, or help us reach the next mother who needs a village."
          href="/social-club"
          label="Join the Social Club"
          href2="/contact"
          label2="Contact us"
        />
      </div>
    </>
  );
}
