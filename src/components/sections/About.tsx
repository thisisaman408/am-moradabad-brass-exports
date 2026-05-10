"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/animations/Reveal";

// Real Moradabad brass photography (reference exporter Akbar Brass Corporation + Pexels brass)
const images = [
  { src: "https://akbarbrasscorporation.com/assets/images/resource/portfolio-1.jpg", pos: "top-0 left-0 w-[68%] h-[58%]", z: "z-20", alt: "Brass lanterns" },
  { src: "https://akbarbrasscorporation.com/assets/images/resource/portfolio-3.jpg", pos: "bottom-0 right-0 w-[58%] h-[52%]", z: "z-10", alt: "Brass bowls" },
  { src: "https://images.pexels.com/photos/6207956/pexels-photo-6207956.jpeg", pos: "bottom-[20%] left-[28%] w-[36%] h-[28%]", z: "z-30", alt: "Brass detail" },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-12, 28]);
  const ys = [y1, y2, y3];

  return (
    <section id="about" ref={ref} className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page grid gap-20 lg:grid-cols-[1fr_1.05fr] items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">01 / about</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(32px,4.6vw,64px)] leading-[1.06] tracking-[0.02em] uppercase text-ink">
              The town casts. <em className="not-italic font-light text-brass-2">We finish.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="font-display italic text-[clamp(20px,1.7vw,26px)] mt-9 leading-snug text-ink-2 mb-7">
              Moradabad is called Pital Nagri — the town of brass. About forty per cent of India&rsquo;s metal handicraft exports leave from here, and seventy per cent of all brassware made in the country.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="text-ink-2 mb-4 max-w-[480px] font-light">
              Our atelier sits on Ginnori Street in Sirsi. The pieces are sand-cast at the family foundry, then come to us for the work that decides whether brass becomes brass — chasing, polishing, lacquering, hand-painting, antiquing.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-ink-2 max-w-[480px] font-light">
              We&rsquo;ve been a wholesale-only supplier to home-decor brands, hospitality groups and importers since 1991. EPCH-listed. IHGF regulars. Our oldest export client placed their first order in 1996 and is still on the books.
            </p>
          </Reveal>
          <Reveal delay={0.36}>
            <a href="#capability" className="inline-flex items-center gap-2.5 mt-5 font-mono text-[12px] tracking-[0.22em] uppercase text-brass-2 border-b border-line-2 pb-1 hover:text-ink hover:border-brass transition-colors group">
              See the capability brief <span className="transition-transform group-hover:translate-x-1.5">→</span>
            </a>
          </Reveal>
        </div>

        <figure className="relative aspect-[4/5]">
          {images.map((img, i) => (
            <motion.div key={img.src} className={`absolute rounded overflow-hidden ${img.pos} ${img.z}`} style={{ y: ys[i], boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(214, 162, 94, 0.15)" }}>
              <img src={img.src} alt={img.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ filter: "contrast(1.08) saturate(0.92) brightness(0.92)" }} />
            </motion.div>
          ))}
          <figcaption className="absolute -bottom-9 left-0 font-mono text-[11px] tracking-[0.18em] uppercase text-brass-2">Atelier · Ginnori Street, Sirsi · 1991</figcaption>
        </figure>
      </div>
    </section>
  );
}
