import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Allura, Fredoka } from "next/font/google";
import Header from "@components/header";
import Footer from "@components/footer";
import SmoothScroll from "@components/smooth-scroll";
import { Cursor, Preloader, ScrollProgress } from "@components/motion";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const allura = Allura({ variable: "--font-allura", subsets: ["latin"], weight: "400" });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Autism Support for Black & Brown Mothers`, template: `%s | ${site.short}` },
  description:
    "Sistahs With Ausome Children (SWAC) is a women-led 501(c)(3) nonprofit supporting, empowering and uplifting Black and Brown mothers raising children with autism. Community, resources, events and advocacy.",
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${site.url}/#org`,
  name: site.name,
  alternateName: site.short,
  url: site.url,
  foundingDate: String(site.founded),
  description: site.mission,
  address: { "@type": "PostalAddress", addressLocality: "Peachtree City", addressRegion: "GA", addressCountry: "US" },
  founder: [{ "@type": "Person", name: "Simone Smith-Gillette" }, { "@type": "Person", name: "Jess Gardner" }],
  sameAs: Object.values(site.socials),
  potentialAction: { "@type": "DonateAction", target: `${site.url}/donate` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${allura.variable} ${fredoka.variable}`}>
      <body className="grain flex min-h-screen flex-col bg-ivory">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Preloader />
        <SmoothScroll />
        <Cursor />
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
