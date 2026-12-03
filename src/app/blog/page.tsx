import Link from "next/link";
import { Graphic, Photo, type PhotoName } from "@components/photo";
import { Label, PageHero, Section } from "@components/ui";
import { posts } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Blog & News | Stories from the SWAC Village",
  description: "News, stories and resources from Sistahs With Ausome Children for mothers raising children with autism.",
});

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default function Blog() {
  return (
    <>
      <PageHero label="Blog & news" title={<>Stories from</>} script="the village." />
      <Section className="py-16 sm:py-24">
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded-[1.5rem]">
                <Photo name={(["group-steps", "resource-table-2", "selfie-duo"] as PhotoName[])[i % 3]} ratio="landscape" shape="none" className="w-full" sizes="(min-width:1024px) 30vw, 92vw" />
              </div>
              <Label className="mt-5 text-rose-deep">{p.category}</Label>
              <h2 className="mt-2 font-display text-3xl leading-tight text-maroon group-hover:underline">{p.title}</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-brown-soft">{fmt(p.date)}</p>
              <p className="mt-3 text-brown">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="cream" className="py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-rose-deep">From our community</Label>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-maroon">
              Moments & <span className="italic text-rose-deep">milestones.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-brown">Announcements, celebrations and words of encouragement shared with our village.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Graphic name="heart-to-heart-flyer" ratio="square" caption="Virtual Connect · Heart-to-Heart" />
          <Graphic name="you-are-amazing" ratio="square" caption="A word for every mother" />
          <Graphic name="our-vote" ratio="square" caption="Our voice, our children's future" />
          <Graphic name="thanksgiving" ratio="square" caption="With gratitude" />
          <Graphic name="giving-tuesday" ratio="square" caption="Giving Tuesday" />
          <Graphic name="award-nominee-card" ratio="square" caption="Being the Change Awards" />
        </div>
      </Section>
    </>
  );
}
