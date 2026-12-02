import Link from "next/link";
import ArtFrame, { type ArtTone, type ArtVariant } from "@components/art";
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
                <ArtFrame variant={(["bloom", "community", "weave"] as ArtVariant[])[i % 3]} tone={(["night", "blush", "rose"] as ArtTone[])[i % 3]} framed={false} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-105" />
              </div>
              <Label className="mt-5 text-rose-deep">{p.category}</Label>
              <h2 className="mt-2 font-display text-3xl leading-tight text-maroon group-hover:underline">{p.title}</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-brown-soft">{fmt(p.date)}</p>
              <p className="mt-3 text-brown">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
