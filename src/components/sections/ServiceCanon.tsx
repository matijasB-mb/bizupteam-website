import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Figure from "@/components/ui/Figure";
import AmbientFlow from "@/components/ui/AmbientFlow";
import CanonFlow from "@/components/sections/CanonFlow";
import { ButtonLink } from "@/components/ui/Button";
import { getSite } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { images } from "@/lib/site";

const copy = {
  hr: {
    service: "Usluga",
    alt: "Dvije osobe za stolom pregledavaju ispisane dokumente",
    flowLabel: "Put dokumenta",
    flowTitle: "Od papira do datoteke koju možete pronaći",
    flowText:
      "Ista oprema koja ispisuje ujedno i skenira. Uz cloud skeniranje i arhiviranje dokument ne ostaje u ladici: završi na mjestu gdje ga za godinu dana i dalje možete naći.",
    price: (from: string) => `Najam A4 printera od ${from} mjesečno + PDV`,
    prices: "Pogledajte cjenik",
    ghost: "ili nazovite i objasnimo u pet minuta",
  },
  en: {
    service: "Service",
    alt: "Two people at a table going through printed documents",
    flowLabel: "The path of a document",
    flowTitle: "From paper to a file you can actually find",
    flowText:
      "The same equipment that prints also scans. With cloud scanning and archiving, a document does not stay in a drawer: it ends up where you can still find it a year from now.",
    price: (from: string) => `A4 printer rental from ${from} a month + VAT`,
    prices: "See prices",
    ghost: "or call us and we will explain in five minutes",
  },
};


/** Usluga 02 — Canon. Light, warm ground; the rented device is the subject. */
export default function ServiceCanon({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { canon, paketi } = getSite(lang);

  return (
    <section className="section relative overflow-hidden bg-[var(--paper-warm)]">
      <AmbientFlow tone="light" variant="quiet" />

      <div className="shell relative">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-3">
            <Reveal>
              <SectionLabel>{T.service} {canon.index}</SectionLabel>
              <p className="t-numeral mt-6 text-[var(--line-strong)]/60" aria-hidden="true">
                {canon.index}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-9">
            <Reveal delay={80}>
              <p className="t-label mb-5 text-[var(--red-on-light)]">
                {canon.kicker} | {canon.brand}
              </p>
              <h2 className="t-h2 max-w-[16ch]">{canon.title}</h2>
              <p className="t-lead mt-8 max-w-[54ch] text-[var(--text-2)]">
                {canon.lead}
              </p>
              <p className="mt-5 max-w-[54ch] text-[var(--muted)]">{canon.body}</p>
            </Reveal>
          </div>
        </div>

        {/* Three things that make the rental worth having */}
        <div className="mt-16 grid gap-px border-t border-[var(--line-strong)] sm:mt-20 lg:grid-cols-3">
          {canon.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="flex h-full flex-col border-[var(--line)] py-8 lg:pr-10 lg:py-10">
                <span className="t-label text-[var(--muted)]" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="t-h3 mt-5">{p.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--muted)]">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── Put dokumenta ──────────────────────────────────────────
            The section's centrepiece: image, then the flow the service
            actually performs on what that image shows.                  */}
        <div className="mt-24 grid gap-y-12 sm:mt-32 lg:grid-cols-12 lg:gap-x-16">
          <Figure
            className="lg:col-span-5"
            src={images.documents}
            alt={T.alt}
            ratio="4 / 3"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />

          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <Reveal>
              <SectionLabel>{T.flowLabel}</SectionLabel>
              <h3 className="t-h2 mt-6 max-w-[16ch]">{T.flowTitle}</h3>
              <p className="t-body mt-6 max-w-[46ch]">{T.flowText}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 border-t border-[var(--line-strong)] pt-14 sm:mt-20">
          <CanonFlow lang={lang} />
        </div>

        {/* ── Cijene stoje gore, ovdje samo put do njih ─────────── */}
        <Reveal delay={80}>
          <div className="mt-20 flex flex-col gap-7 border-t border-[var(--line-strong)] pt-10 sm:mt-24 lg:flex-row lg:items-center lg:justify-between">
            <h3 className="t-h3">{T.price(paketi[0].cijena)}</h3>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <ButtonLink href="#cjenik">{T.prices}</ButtonLink>
              <ButtonLink href="#kontakt" variant="ghost" arrow={false}>
                {T.ghost}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
