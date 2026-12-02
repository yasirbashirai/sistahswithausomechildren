import InterestForm from "@components/forms";
import { Label, PageHero, Section } from "@components/ui";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { HeartMark } from "@components/logo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact SWAC | Sistahs With Ausome Children",
  description: "Reach Sistahs With Ausome Children for support, a Resource Backpack, partnerships or media inquiries.",
});

export default function Contact() {
  return (
    <>
      <PageHero label="Contact" title={<>We would love to</>} script="hear from you." text="Whether you need support, want a Resource Backpack, or are curious about partnering, send us a note." />

      <Section className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-9">
            <div>
              <Label className="text-rose-deep">Email</Label>
              <a href={`mailto:${site.email}`} className="mt-2 block font-display text-3xl break-words text-maroon hover:underline">
                {site.email}
              </a>
            </div>
            <div>
              <Label className="text-rose-deep">Based in</Label>
              <p className="mt-2 font-display text-3xl text-maroon">{site.city}</p>
              <p className="text-brown">Serving mothers virtually and in person.</p>
            </div>
            <div>
              <Label className="text-rose-deep">Follow along</Label>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {Object.entries(site.socials).map(([k, href]) => (
                  <li key={k}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="font-display text-2xl capitalize text-maroon hover:underline">
                      {k} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.5rem] bg-blush p-6">
              <HeartMark className="h-8 w-8 text-maroon" />
              <p className="mt-3 font-display text-2xl text-maroon">In a crisis?</p>
              <p className="mt-1 text-sm text-brown">Call or text 988 for free, confidential support any time.</p>
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-line bg-cream p-7 sm:p-10">
            <p className="font-display text-3xl text-maroon">Send a message</p>
            <div className="mt-6">
              <InterestForm kind="contact" phone />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
