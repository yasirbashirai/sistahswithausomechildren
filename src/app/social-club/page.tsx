import Link from "next/link";
import MembershipPlans from "@components/membership-plans";
import { Photo } from "@components/photo";
import { Label, PageHero, Section } from "@components/ui";
import { memberBenefits } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/social-club",
  title: "SWAC Social Club Membership | Members-Only Events & Community",
  description: "Join the SWAC Social Club for exclusive events, a private community space, workshops and shop perks for mothers raising children with autism. Monthly or yearly membership.",
});

export default function SocialClub() {
  return (
    <>
      <PageHero label="SWAC Social Club" title={<>The sistahood, with a</>} script="members-only door." text="Exclusive gatherings, a private space to connect, and perks that pour back into you. Your membership also funds SWAC's mission.">
        <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-ivory/60">
          {["Exclusive events", "Private community", "Workshop replays", "Shop perks"].map((b) => (
            <span key={b} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              {b}
            </span>
          ))}
        </div>
      </PageHero>

      <Section className="py-16 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Photo name="swac-member" ratio="portrait" shape="arch" sizes="(min-width:1024px) 40vw, 92vw" caption="Members-only events & activities" align="top" />
          <div>
            <Label className="text-rose-deep">Membership benefits</Label>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.96] text-maroon">
              More village. More joy. <span className="italic text-rose-deep">More you.</span>
            </h2>
            <div className="mt-10 space-y-px overflow-hidden rounded-[1.5rem] border border-line bg-line">
              {memberBenefits.map((b, i) => (
                <div key={b.title} className="flex gap-5 bg-ivory p-6">
                  <span className="font-display text-2xl text-rose/60">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl text-maroon">{b.title}</h3>
                    <p className="mt-1 text-sm text-brown">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="cream" className="py-20 sm:py-28">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Label className="justify-center text-rose-deep">Choose your membership</Label>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.96] text-maroon">Join the Social Club</h2>
        </div>
        <MembershipPlans />
        <p className="mt-10 text-center text-brown">
          Already a member?{" "}
          <Link href="/members/login" className="font-medium text-maroon underline underline-offset-4">
            Sign in to the members area
          </Link>
        </p>
      </Section>
    </>
  );
}
