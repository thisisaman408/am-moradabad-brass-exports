import { SITE } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line mt-12 pt-20 pb-8 container-x">
      <div className="max-page grid gap-16 md:grid-cols-[1fr_1.5fr] items-start">
        <div className="flex items-start gap-3.5">
          <span className="grid place-items-center w-11 h-11 rounded-full border border-line-2 text-brass-2 font-display text-lg">M</span>
          <div>
            <strong className="block font-display text-[20px] tracking-[0.06em] uppercase text-ink">{SITE.name}</strong>
            <small className="text-brass-2 text-[13px] block mt-1">{SITE.tagline}</small>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2 mb-3.5">Workshop</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              A-216, Ginnori Street<br />
              Sirsi, Moradabad<br />
              UP 244001 · India
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2 mb-3.5">Trade</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              <a href={`tel:${SITE.phoneHref}`} className="hover:text-brass-2">{SITE.phone}</a><br />
              <a href={SITE.whatsapp} className="hover:text-brass-2" target="_blank" rel="noopener">WhatsApp</a><br />
              <a href={`mailto:${SITE.email}`} className="hover:text-brass-2">{SITE.email}</a>
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass-2 mb-3.5">Credentials</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              EPCH {SITE.epchMember}<br />
              IEC {SITE.iec}<br />
              HS {SITE.hsCode} · {SITE.fobPorts}
            </p>
          </div>
        </div>
      </div>
      <div className="max-page mt-12 pt-6 border-t border-line flex flex-wrap gap-3 justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-brass-2">
        <span>© Moradabad Brass Atelier · सोने का शहर · since 1991</span>
        <span>Site by AM Web Studio</span>
      </div>
    </footer>
  );
}
