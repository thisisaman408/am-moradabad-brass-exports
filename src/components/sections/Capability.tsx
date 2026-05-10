"use client";

import { Reveal } from "@/components/animations/Reveal";

const steps = [
  { num: "i", title: "Foundry sand-cast", body: "Pieces are sand-cast at our partner foundry in Sirsi using nineteenth-century lost-mould technique. Brass alloys are blended in-house — no scrap, no fillers." },
  { num: "ii", title: "Chasing & filing", body: "Cast pieces come to the atelier and are hand-chased and filed by senior artisans. This is where Moradabad brass gets its tactile depth — not in the casting, in the finishing." },
  { num: "iii", title: "Polishing", body: "Twelve-stage polishing — coarse to mirror — on a single-spindle machine, by hand. Antique, brushed, satin or mirror finish to your spec." },
  { num: "iv", title: "Lacquering / electroplating", body: "Food-safe lacquer, antique shellac, copper plating, EPNS silvering, brass-on-brass — whatever the spec calls for. We don't outsource finishing. Ever." },
  { num: "v", title: "QC & packing", body: "Five-point QC against your tech-pack. Anti-tarnish wrap, foam, double-corrugated cartons, palletised. SKU-marked for retail floor-ready receipt." },
  { num: "vi", title: "Documentation & ship", body: "Pre-shipment inspection, phytosanitary if required, GSP certificate of origin, commercial invoice + packing list. FOB Mundra or Nhava Sheva. Door-to-door optional." },
];

export function Capability() {
  return (
    <section id="capability" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <Reveal><div className="eyebrow mb-4">02 / capability</div></Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display font-normal text-[clamp(32px,4.6vw,64px)] leading-[1.06] tracking-[0.02em] uppercase text-ink mb-16">
            Cast in the city. <em className="not-italic font-light text-brass-2">Finished in our atelier.</em>
          </h2>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-y border-line bg-line gap-px list-none">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06}>
              <li className="bg-bg p-12 h-full transition-colors duration-500 hover:bg-bg-2">
                <div className="font-display italic text-[24px] text-brass-2 mb-5">{s.num}</div>
                <h3 className="font-display font-medium text-[24px] text-ink mb-4 uppercase tracking-[0.04em]">{s.title}</h3>
                <p className="text-ink-2 text-[15px] leading-relaxed font-light">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
