"use client";

import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";

interface Product {
  name: string;
  desc: string;
  img: string;
  meta: [string, string, string];
}

// Real product photography from Akbar Brass Corporation (Moradabad reference exporter) + Pexels brass
const products: Product[] = [
  {
    name: "Vases & Vessels",
    desc: "Hand-finished brass vases — ribbed, hammered, fluted and antique-patinated. Hospitality and retail favourites.",
    img: "https://akbarbrasscorporation.com/assets/images/resource/portfolio-1.jpg",
    meta: ["solid brass · lacquered", "8 to 36 inch", "MOQ 50"],
  },
  {
    name: "Lighting",
    desc: "Pendant lamps, sconces, tea-light lanterns, candelabra. UL/CE wiring on request. Hotel-grade.",
    img: "https://akbarbrasscorporation.com/assets/images/resource/portfolio-2.jpg",
    meta: ["brass + UL wiring", "10 styles", "MOQ 25"],
  },
  {
    name: "Candle Stands",
    desc: "Single, twin, five-arm and seven-arm stands. Tapered, fluted and twisted-stem profiles.",
    img: "https://akbarbrasscorporation.com/assets/images/resource/shop/shop-1.jpg",
    meta: ["brass · antique finish", "6 to 22 inch", "MOQ 100"],
  },
  {
    name: "Planters",
    desc: "Hand-spun brass planters — round, oval, wall-mount. Hospitality lobbies and home-decor brand staples.",
    img: "https://akbarbrasscorporation.com/assets/images/resource/shop/shop-2.jpg",
    meta: ["brass · waterproof liner", "5 sizes", "MOQ 40"],
  },
  {
    name: "Sculptures & Décor",
    desc: "Animal sculptures, abstract objets, traditional figurines. Made-to-spec sculptural commissions.",
    img: "https://akbarbrasscorporation.com/assets/images/resource/shop/shop-3.jpg",
    meta: ["brass / bronze", "bespoke", "from 25 pcs"],
  },
  {
    name: "Religious & Pooja",
    desc: "Diyas, bells, kalash, deity figurines. Solid brass, food-safe finish, traditional or antique-patina.",
    img: "https://akbarbrasscorporation.com/assets/images/resource/shop/shop-4.jpg",
    meta: ["solid brass", "100+ SKUs", "MOQ 250"],
  },
  {
    name: "EPNS Silverware",
    desc: "Electroplated nickel silver tableware — bowls, trays, serveware. Restaurant and hospitality grade.",
    img: "https://images.pexels.com/photos/6207956/pexels-photo-6207956.jpeg",
    meta: ["EPNS / brass core", "30 SKUs", "MOQ 100"],
  },
  {
    name: "Custom / OEM",
    desc: "Your design, our hands. Tech-pack to finished pallet in 8-14 weeks. Tooling on us above 1,000 pcs.",
    img: "https://images.pexels.com/photos/6207815/pexels-photo-6207815.jpeg",
    meta: ["OEM only", "NDA-friendly", "MOQ 250"],
  },
  {
    name: "Hospitality FF&E",
    desc: "Custom brass for hotel lobbies, yacht interiors, restaurant fit-outs. Lighting, mirrors, accents.",
    img: "https://akbarbrasscorporation.com/assets/images/resource/portfolio-3.jpg",
    meta: ["bespoke · CAD", "10–500 pcs", "by quote"],
  },
];

function ProductCard({ p, i }: { p: Product; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.07}>
      <article className="group flex flex-col cursor-pointer">
        <div className="relative aspect-[4/5] overflow-hidden rounded mb-5 bg-bg-2">
          <Image src={p.img} alt={p.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ filter: "contrast(1.05) saturate(0.95) brightness(0.95)" }} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg/65 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        <h3 className="font-display font-medium text-[22px] text-ink uppercase tracking-[0.04em] mb-2">{p.name}</h3>
        <p className="text-ink-2 text-[14.5px] leading-relaxed mb-4 font-light">{p.desc}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase text-ink-3 border-t border-line pt-3.5">
          <span>{p.meta[0]}</span>
          <span>{p.meta[1]}</span>
          <span className="text-brass-2">{p.meta[2]}</span>
        </div>
      </article>
    </Reveal>
  );
}

export function Range() {
  return (
    <section id="range" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16 max-w-[980px]">
          <Reveal><div className="eyebrow mb-4">03 / range</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(32px,4.6vw,64px)] leading-[1.06] tracking-[0.02em] uppercase text-ink">
              Eight categories. <em className="not-italic font-light text-brass-2">Eleven hundred SKUs.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 text-[17px] max-w-[640px] font-light">Lead times 8–14 weeks for custom; 4–6 weeks for stocked profiles. MOQs typically 25–250 pcs depending on category. Sample orders shipped against full payment.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((p, i) => <ProductCard key={p.name} p={p} i={i} />)}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-wrap gap-3">
            <a href="https://wa.me/918043810994?text=Buyer%20enquiry%20%E2%80%94%20please%20send%20the%20full%20catalogue%20PDF.%20Thanks." target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-brass text-[#0c1014] font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-brass-2 hover:-translate-y-0.5 transition-all">
              Get the catalogue PDF on WhatsApp
            </a>
            <a href="#contact" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-line-2 text-ink hover:border-brass-2 hover:bg-[rgba(214,162,94,0.06)] font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
              Open a buyer brief
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
