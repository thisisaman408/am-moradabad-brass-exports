"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { SITE } from "@/lib/utils";

export function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = `Buyer enquiry — ${form.name ? form.name : ""}${form.company ? ` (${form.company})` : ""}: ${form.message || "I would like to enquire."}${form.email ? ` Reach me at ${form.email}.` : ""}`;
    window.location.href = `https://wa.me/918043810994?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page max-w-[1080px] mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-16 items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">06 / open a line</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-[clamp(32px,4.6vw,64px)] leading-[1.06] tracking-[0.02em] uppercase text-ink">
              Open the line.<br />
              <em className="not-italic font-light text-brass-2">We respond same business day.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 mb-10 text-ink-2 text-[17px] max-w-[480px] font-light">
              For trade enquiries: include category, target volumes, destination port and delivery window. Tech-packs and technical drawings welcomed for OEM.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="grid gap-4 list-none">
              {[
                ["Atelier", SITE.unitAddress],
                ["Trade line", <a key="p" href={`tel:${SITE.phoneHref}`} className="hover:text-brass-2">{SITE.phone}</a>],
                ["WhatsApp", <a key="w" href={SITE.whatsapp} target="_blank" rel="noopener" className="hover:text-brass-2">{SITE.phone}</a>],
                ["Email", <a key="e" href={`mailto:${SITE.email}`} className="hover:text-brass-2">{SITE.email}</a>],
              ].map(([k, v], i) => (
                <li key={i} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 border-t border-line pt-4 text-[15px] text-ink-2">
                  <strong className="font-mono text-[11px] tracking-[0.24em] uppercase text-brass-2 font-normal">{k}</strong>
                  <span className="font-light">{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.18} variant="scaleIn">
          <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-6 border border-line p-10 bg-bg-2/40 backdrop-blur-sm">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2">Name</label>
              <input id="name" type="text" autoComplete="name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none focus:border-brass-2 transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="company" className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2">Company</label>
              <input id="company" type="text" required value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none focus:border-brass-2 transition-colors" />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2">Email</label>
              <input id="email" type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none focus:border-brass-2 transition-colors" />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2">Brief</label>
              <textarea id="message" rows={4} placeholder="500 brass candle stands, antique finish, FOB Mundra by Sept…" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-2.5 text-ink text-[16px] outline-none resize-y focus:border-brass-2 transition-colors" />
            </div>
            <button type="submit" className="sm:col-span-2 mt-3 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-brass text-[#0c1014] font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-brass-2 hover:-translate-y-0.5 transition-all">
              Send via WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
