"use client";

import { motion } from "motion/react";
import { Counter } from "@/components/animations/Counter";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center container-x pt-32 pb-20 overflow-hidden">
      <div className="max-page relative z-10 w-full max-w-[1200px]">
        <motion.div
          className="eyebrow mb-9"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pulse-dot" />
          Moradabad · The Brass City of India
        </motion.div>

        <h1 className="font-display font-normal text-ink leading-[0.96] tracking-[0.01em] text-[clamp(46px,9vw,140px)]">
          {[
            ["Hot brass."],
            ["Cold ", "discipline."],
            ["Six ", "continents."],
          ].map((line, li) => (
            <span key={li} className="block overflow-hidden">
              <motion.span
                className="inline-block uppercase"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 + li * 0.12 }}
              >
                {line.map((seg, si) =>
                  si === 1 ? <em key={si} className="not-italic font-light text-brass-2">{seg}</em> : <span key={si}>{seg}</span>
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-9 max-w-[600px] text-ink-2 text-[19px] leading-relaxed font-light"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
        >
          Sand-cast and hand-finished brass — vases, lighting, candle stands, planters, sculptures and EPNS ware. Sourced and shipped by an EPCH-listed atelier in Sirsi, Moradabad to home-decor brands, hospitality groups and importers across the world.
        </motion.p>

        <motion.div
          className="mt-10 flex gap-3.5 flex-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
        >
          <a href="#range" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-brass text-[#0c1014] font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-brass-2 hover:-translate-y-0.5 transition-all">
            See the range
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#trade" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-line-2 text-ink hover:border-brass-2 hover:bg-[rgba(214,162,94,0.06)] font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
            OEM &amp; private label
          </a>
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-1 sm:grid-cols-4 gap-8 max-w-[840px] border-t border-line pt-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
        >
          {[
            { n: 34, l: "years exporting" },
            { n: 1100, l: "active SKUs" },
            { n: 28, l: "countries shipped" },
            { n: 14, l: "IHGF editions" },
          ].map((m) => (
            <div key={m.l} className="flex flex-col gap-1.5">
              <Counter to={m.n} className="font-display text-[clamp(34px,3.6vw,52px)] font-normal text-ink" />
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2">{m.l}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
