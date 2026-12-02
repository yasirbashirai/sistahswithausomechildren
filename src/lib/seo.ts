import type { Metadata } from "next";
import { site } from "@/lib/site";

export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: site.name, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const abs = (path: string) => `${site.url}${path}`;
