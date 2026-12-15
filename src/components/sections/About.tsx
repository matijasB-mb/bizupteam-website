import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Figure from "@/components/ui/Figure";
import ReadMore from "@/components/ui/ReadMore";
import type { Lang } from "@/lib/i18n";
import { contact, images } from "@/lib/site";

const copy = {
  hr: {
    label: "O nama",
    head1: "Lokalni partner.",
    head2: "Ozbiljna tehnologija.",
    lead: "Biz Up Team je osječka tvrtka s uredima u Osijeku i Zagrebu. Poslovnim korisnicima pokrivamo dva područja koja se inače kupuju od dva različita dobavljača: telekomunikacije i uredsku tehnologiju.",
    p1: "Kao ugovorni partner A1-a savjetujemo tvrtke pri odabiru telekomunikacijskih usluga. Kao partner Canona isporučujemo, iznajmljujemo i održavamo printere, skenere i multifunkcijske uređaje, uz automatsku dostavu tonera i rješenja za digitalizaciju dokumenata.",
    p2: "Radimo s B2B sektorom i pristupamo svakom klijentu pojedinačno: prvo analiziramo kako ured stvarno radi, pa tek onda predlažemo opremu i usluge. Kada nešto zatreba, javljate se nama, a ne pozivnom centru.",
    quote: "Ovo nije kraj prodaje, ovo je početak partnerstva.",
    cite: "Iz Biz Up pozdravne kartice",
    alt: "Uredski prostor s radnim mjestima i opremom",
    caption: "Ured koji radi: oprema, veze i podrška iza njega",
    facts: [
      { k: "Uredi", v: "Osijek · Zagreb" },
      { k: "Fokus", v: "B2B" },
      { k: "Partnerstva", v: "A1 · Canon" },
    ],
    contact: "Kontakt",
  },
  en: {
    label: "About us",
    head1: "A local partner.",
    head2: "Serious technology.",
    lead: "Biz Up Team is a company from Osijek with offices in Osijek and Zagreb. For business customers we cover two areas that are usually bought from two different suppliers: telecommunications and office technology.",
    p1: "As a contract partner of A1 we advise companies on choosing telecommunications services. As a Canon partner we deliver, rent and maintain printers, scanners and multifunction devices, with automatic toner delivery and document digitisation solutions.",
    p2: "We work with the B2B sector and approach every client individually: first we analyse how the office really works, and only then do we propose equipment and services. When something is needed, you call us, not a call centre.",
    quote: "This is not the end of a sale, this is the start of a partnership.",
    cite: "From the Biz Up welcome card",
    alt: "Office space with workstations and equipment",
    caption: "An office at work: the equipment, connections and support behind it",
    facts: [
      { k: "Offices", v: "Osijek · Zagreb" },
      { k: "Focus", v: "B2B" },
      { k: "Partnerships", v: "A1 · Canon" },
    ],
    contact: "Contact",
  },
};

/* Facts only — each one verifiable from the client's own material. */
export default function About({ lang }: { lang: Lang }) {
  const T = copy[lang];

  return (
    <section id="o-nama" className="section bg-[var(--paper)]">
      <div className="shell">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>{T.label}</SectionLabel>
              <h2 className="t-h2 mt-7 max-w-[14ch]">
                {T.head1}
                <br />
                <span className="text-[var(--muted)]">{T.head2}</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={90}>
              <p className="t-lead text-[var(--text)]">{T.lead}</p>

              {/* Two long paragraphs read as a wall on a phone, so there they
                  sit behind "Read more"; from md up they show in full. */}
              <div className="mt-8 max-w-[var(--measure)]">
                <ReadMore lang={lang}>
                  <div className="flex flex-col gap-5">
                    <p className="t-body">{T.p1}</p>
                    <p className="t-body">{T.p2}</p>
                  </div>
                </ReadMore>
              </div>

              {/* The line the client already prints on the card in every box.
                  Repeating it here makes the site feel like the same company. */}
              <figure className="mt-12 border-l-2 border-[var(--red)] pl-6">
                <blockquote className="t-h3 max-w-[26ch] text-balance">{T.quote}</blockquote>
                <figcaption className="t-label mt-4 text-[var(--muted)]">{T.cite}</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Carries the eye out of the text and into the services */}
        <Figure
          className="mt-20 sm:mt-24"
          src={images.office}
          alt={T.alt}
          caption={T.caption}
          ratio="21 / 9"
          sizes="(min-width: 1344px) 1216px, 100vw"
        />

        <Reveal delay={120}>
          <dl className="mt-20 grid grid-cols-2 gap-px border-t border-[var(--line)] sm:mt-24 sm:grid-cols-4">
            {T.facts.map((f) => (
              <div key={f.k} className="pt-6">
                <dt className="t-label text-[var(--muted)]">{f.k}</dt>
                <dd className="t-h3 mt-3">{f.v}</dd>
              </div>
            ))}
            <div className="pt-6">
              <dt className="t-label text-[var(--muted)]">{T.contact}</dt>
              <dd className="t-h3 mt-3">
                <a
                  href={contact.phoneHref}
                  className="tabular-nums transition-colors duration-300 hover:text-[var(--red-on-light)]"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
