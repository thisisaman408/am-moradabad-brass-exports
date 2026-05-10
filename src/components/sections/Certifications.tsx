"use client";

import { Reveal } from "@/components/animations/Reveal";
import { SITE } from "@/lib/utils";

const certs = [
  { code: SITE.epchMember, name: "EPCH membership", body: "Export Promotion Council for Handicrafts, sponsored by Ministry of Textiles. Listed in the all-India member directory." },
  { code: SITE.iec, name: "IEC code", body: "Importer Exporter Code issued by Directorate General of Foreign Trade. Mandatory for all India-out shipments." },
  { code: "HS 74199930", name: "Brass artware HS", body: "Customs classification for wrought brass articles, decorative & functional. We pre-document at this code on every shipment." },
  { code: "IHGF Spring 2026", name: "Trade fair", body: "Hall 14, Booth 162. India Expo Centre, Greater Noida. Feb 14–18, 2026. Sample displays + appointment-only buyer meetings." },
  { code: "GST · MSME", name: "Statutory", body: "GST registered. Udyam MSME registered. CIN, PAN and bank routing details supplied with every commercial invoice." },
  { code: "FOB · CIF", name: "Shipping terms", body: "FOB Mundra and Nhava Sheva default. CIF named-port option. Documents-against-payment or LC at sight on second order onwards." },
];

export function Certifications() {
  return (
    <section id="certifications" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16 max-w-[980px]">
          <Reveal><div className="eyebrow mb-4">05 / credentials</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(32px,4.6vw,64px)] leading-[1.06] tracking-[0.02em] uppercase text-ink">
              Buyers ask for these. <em className="not-italic font-light text-brass-2">We have them.</em>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {certs.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.07}>
              <article className="border border-line p-8 bg-bg-2/40 hover:border-brass-2 transition-colors">
                <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-brass-2 mb-3">{c.code}</div>
                <h3 className="font-display text-[20px] uppercase tracking-[0.04em] text-ink mb-3">{c.name}</h3>
                <p className="text-ink-2 text-[14.5px] leading-relaxed font-light">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
