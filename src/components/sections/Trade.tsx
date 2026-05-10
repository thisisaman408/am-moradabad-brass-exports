"use client";

import { Reveal } from "@/components/animations/Reveal";

const trades = [
  { num: "01", title: "Wholesale & retail", body: "Home-decor brands, design retailers, museum gift shops. We work with mid-and-high-end stores on net-30/60 terms after the second order. Wholesale price-list on request." },
  { num: "02", title: "Hospitality & FF&E", body: "Hotel groups, yacht builders, restoration architects. We've supplied lighting and lobby objects to 30+ hospitality projects across Asia and the Gulf since 2008." },
  { num: "03", title: "OEM / private label", body: "Your tech-pack, your packaging, your tag. Tooling included free above 1,000 pcs. NDA standard. We've been somebody's factory since 2003 and never lost an account on quality." },
  { num: "04", title: "Religious & funeral trade", body: "Pooja item retailers, temple suppliers, cremation/burial industry distributors (urns). Solid brass, food/funerary-safe finishes, full HS code 74199930 documentation." },
];

export function Trade() {
  return (
    <section id="trade" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16">
          <Reveal><div className="eyebrow mb-4">04 / trade channels</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(32px,4.6vw,64px)] leading-[1.06] tracking-[0.02em] uppercase text-ink">
              We supply brands, hotels &amp; importers.<br />
              <em className="not-italic font-light text-brass-2">Direct from the atelier.</em>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {trades.map((t, i) => (
            <Reveal key={t.num} variant={i % 2 === 0 ? "slideRight" : "slideLeft"}>
              <div className="border border-line p-12 hover:border-brass-2 hover:-translate-y-1 transition-all duration-500 bg-bg-2/30 backdrop-blur-sm">
                <div className="font-mono text-[12px] tracking-[0.32em] text-brass-2 mb-6">{t.num}</div>
                <h3 className="font-display font-medium text-[28px] text-ink uppercase tracking-[0.04em] mb-4">{t.title}</h3>
                <p className="text-ink-2 text-[15px] leading-relaxed font-light">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
