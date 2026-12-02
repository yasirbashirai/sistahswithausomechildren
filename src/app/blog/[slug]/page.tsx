import { notFound } from "next/navigation";
import { Btn } from "@components/ui";
import { posts } from "@/lib/site";
import { abs, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMetadata({ path: `/blog/${post.slug}`, title: post.title, description: post.excerpt });
}

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    description: post.excerpt,
    mainEntityOfPage: abs(`/blog/${post.slug}`),
    author: { "@type": "Organization", name: "Sistahs With Ausome Children" },
  };

  return (
    <article className="bg-night pb-20 text-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-5 pt-36 sm:px-8 sm:pt-44">
        <p className="label text-rose">
          {post.category} · {new Date(post.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>
        <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.95]">{post.title}</h1>
        <div className="mt-12 space-y-6 border-t border-ivory/15 pt-10 text-lg leading-relaxed text-ivory/75">
          {post.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="mt-14">
          <Btn href="/blog" variant="outline">
            ← All posts
          </Btn>
        </div>
      </div>
    </article>
  );
}
