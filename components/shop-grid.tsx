"use client";

import { useState } from "react";
import { products, site } from "@/lib/site";
import ArtFrame, { type ArtTone, type ArtVariant } from "@components/art";

export default function ShopGrid() {
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState("");

  async function buy(id: string) {
    if (site.shopifyUrl) {
      window.open(site.shopifyUrl, "_blank", "noopener");
      return;
    }
    setBusy(id);
    setNote("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "shop", items: [{ id, qty: 1 }] }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setNote(data.message ?? "Checkout is not switched on yet.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div>
      {note && <p className="mb-8 rounded-2xl bg-blush p-4 text-sm text-maroon">{note}</p>}
      <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <article key={p.id} className="group">
            <div className="relative overflow-hidden rounded-[1.75rem]">
              <ArtFrame
                variant={(["petal", "weave", "bloom", "nest", "ripple", "community"] as ArtVariant[])[i % 6]}
                tone={(["blush", "night", "cream", "rose", "blush", "cream"] as ArtTone[])[i % 6]}
                framed={false}
                className="aspect-square w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              {p.tag && <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-4 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-maroon backdrop-blur-sm">{p.tag}</span>}
              {p.soon && <span className="absolute left-4 top-4 rounded-full bg-night/85 px-4 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-ivory">Coming soon</span>}
            </div>
            <div className="mt-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl leading-tight text-maroon">{p.name}</h3>
                <p className="mt-1 text-sm text-brown">{p.text}</p>
              </div>
              <p className="whitespace-nowrap font-display text-2xl text-rose-deep">${p.price}</p>
            </div>
            <button
              disabled={p.soon || busy === p.id}
              onClick={() => buy(p.id)}
              className="mt-4 w-full rounded-full border border-maroon py-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-maroon transition-colors hover:bg-maroon hover:text-ivory disabled:cursor-not-allowed disabled:border-line disabled:text-brown-soft disabled:hover:bg-transparent disabled:hover:text-brown-soft"
            >
              {p.soon ? "Coming soon" : busy === p.id ? "One moment…" : site.shopifyUrl ? "Buy in the shop ↗" : "Buy now"}
            </button>
          </article>
        ))}
      </div>
      <p className="mt-12 text-xs text-brown-soft">Sample products for design review. Set NEXT_PUBLIC_SHOPIFY_URL to route every Buy button to Simone&apos;s live Shopify store.</p>
    </div>
  );
}
