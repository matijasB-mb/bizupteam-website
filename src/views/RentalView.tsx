import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/ui/CTABand";
import DeviceGallery from "@/components/ui/DeviceGallery";
import CustomSolutions from "@/components/ui/CustomSolutions";
import Faq from "@/components/ui/Faq";
import Paketi from "@/components/ui/Paketi";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import LdJson from "@/components/ui/LdJson";
import { getUsluge } from "@/lib/content";
import { path, type Lang, type RouteKey } from "@/lib/i18n";
import { serviceGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

const pill =
  "group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.9375rem] font-medium leading-none text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--red)] hover:text-white";

const copy = {
  hr: {
    services: "Usluge",
    quote: "Zatražite ponudu",
    eyebrow: "Usluga najma",
    galleryAlt: "Canon multifunkcijski uređaji dostupni u najmu",
    galleryLabel: "Uređaji u najmu",
    how: "Kako to izgleda u praksi",
    howLabel: "Kako radi",
    howTitle: "Tri koraka do uređaja u uredu",
    koraci: [
      { n: "01", t: "Odaberete uređaj", d: "Prođemo kroz to koliko i što ispisujete. Iz toga izlazi format, brzina i to treba li vam boja, a ne obrnuto." },
      { n: "02", t: "Dogovorimo uvjete", d: "Trajanje, mjesečni opseg i što sve ulazi u cijenu. Sve što ovisi o dogovoru napišemo prije potpisa, ne poslije." },
      { n: "03", t: "Printer stiže u vaš ured", d: "Dostavimo, postavimo i spojimo uređaj na vašu mrežu. Od tog trenutka održavanje je naša briga." },
    ],
    inclLabel: "Što najam može uključivati",
    inclTitle: "Uređaj je samo dio dogovora",
    inclLead:
      "Točan opseg ovisi o ugovoru koji sklopimo. Ovo su dijelovi o kojima razgovaramo. Ne obećavamo ih unaprijed, nego ih dogovorimo prema tome što vam stvarno treba.",
    incl: [
      { t: "Canon uređaj", d: "Odabran prema vašem opsegu ispisa, ne prema tome što je trenutno na skladištu." },
      { t: "Fleksibilni modeli najma", d: "S dugoročnim ugovorom ili bez njega: nudimo i najam bez dugoročne obveze." },
      { t: "Servis i podrška", d: "Preventivno održavanje i dogovoren rok odziva, umjesto otvorenog kraja." },
      { t: "Potrošni materijal", d: "Toner prema dogovoru, uz automatsku dostavu po brojilu ispisa." },
      { t: "Predvidiv trošak", d: "Mjesečni iznos umjesto velike jednokratne investicije u opremu." },
    ],
    whatLabel: "Što iznajmljujemo",
    whatTitle: "Odaberite smjer",
    whatLead: "Format i boja su dvije odluke. Kada su obje jasne, izbor uređaja se sam suzi na dva-tri modela.",
    kategorije: [
      { label: "A4", opis: "Kompaktno, za svakodnevni uredski ispis", key: "a4-monokromatski" as RouteKey },
      { label: "A3", opis: "Puni format kada dokument to traži", key: "a3-monokromatski" as RouteKey },
      { label: "Kolor", opis: "Za dokumente koje netko izvan tvrtke vidi", key: "a4-kolor" as RouteKey },
      { label: "Monokromatski", opis: "Najniža cijena po stranici", key: "a3-monokromatski" as RouteKey },
    ],
    ctaTitle: "Ne kupujte printer prije nego što provjerite opciju najma.",
    ctaLead: "Usporedba traje jedan razgovor. Ako vam se kupnja i dalje više isplati, reći ćemo vam to.",
  },
  en: {
    services: "Services",
    quote: "Request a quote",
    eyebrow: "Rental service",
    galleryAlt: "Canon multifunction devices available for rental",
    galleryLabel: "Devices for rental",
    how: "What it looks like in practice",
    howLabel: "How it works",
    howTitle: "Three steps to a device in your office",
    koraci: [
      { n: "01", t: "You choose a device", d: "We go through how much and what you print. From that come the format, the speed and whether you need colour, not the other way round." },
      { n: "02", t: "We agree the terms", d: "The duration, the monthly volume and everything that goes into the price. Whatever depends on the agreement, we write down before signing, not after." },
      { n: "03", t: "The printer arrives in your office", d: "We deliver, set up and connect the device to your network. From that moment, maintenance is our concern." },
    ],
    inclLabel: "What rental can include",
    inclTitle: "The device is only part of the agreement",
    inclLead:
      "The exact scope depends on the contract we conclude. These are the parts we talk about. We do not promise them in advance, we agree them according to what you really need.",
    incl: [
      { t: "Canon device", d: "Chosen according to your print volume, not according to what happens to be in stock." },
      { t: "Flexible rental models", d: "With or without a long-term contract: we also offer rental without a long-term commitment." },
      { t: "Service and support", d: "Preventive maintenance and an agreed response time, instead of an open end." },
      { t: "Consumables", d: "Toner as agreed, with automatic delivery based on the print meter." },
      { t: "A predictable cost", d: "A monthly amount instead of a large one-off investment in equipment." },
    ],
    whatLabel: "What we rent out",
    whatTitle: "Choose a direction",
    whatLead: "Format and colour are two decisions. Once both are clear, the choice of device narrows itself to two or three models.",
    kategorije: [
      { label: "A4", opis: "Compact, for everyday office printing", key: "a4-monokromatski" as RouteKey },
      { label: "A3", opis: "Full format when the document calls for it", key: "a3-monokromatski" as RouteKey },
      { label: "Colour", opis: "For documents someone outside the company sees", key: "a4-kolor" as RouteKey },
      { label: "Black and white", opis: "The lowest price per page", key: "a3-monokromatski" as RouteKey },
    ],
    ctaTitle: "Do not buy a printer before you have checked the rental option.",
    ctaLead: "The comparison takes one conversation. If buying still pays off more, we will tell you.",
  },
};

export const rentalMeta = (lang: Lang) => {
  const u = getUsluge(lang).uslugaBySlug("najam-printera")!;
  return pageMetadata({ lang, key: "najam-printera", title: u.metaTitle, description: u.metaDescription });
};

export default function RentalView({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { uslugaBySlug, uredaji } = getUsluge(lang);
  const usluga = uslugaBySlug("najam-printera")!;

  /* The rental page has no single device of its own, so the hero shows the
     breadth instead: A3 colour, A3 mono, A4 colour. Pulled from the catalogue
     rather than hard-coded paths. */
  const uNajmu = [
    uredaji["a3-kolor"][0].image,
    uredaji["a3-monokromatski"][0].image,
    uredaji["a4-kolor"][0].image,
  ];

  return (
    <>
      <LdJson data={serviceGraph(usluga, lang)} />
      <PageHero
        lang={lang}
        crumbs={[{ label: T.services, href: path("services", lang) }, { label: usluga.breadcrumb }]}
        eyebrow={T.eyebrow}
        title={usluga.hero}
        lead={usluga.heroLead}
        aside={
          <DeviceGallery
            lang={lang}
            images={uNajmu}
            alt={T.galleryAlt}
            label={T.galleryLabel}
            tone="dark"
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
          />
        }
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href={path("contact", lang)} data-grow="" className={pill}>
            {T.quote}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <a
            href="#kako-radi"
            className="text-[0.9375rem] text-white/60 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
          >
            {T.how}
          </a>
        </div>
      </PageHero>

      <section id="kako-radi" className="section bg-[var(--paper)]">
        <div className="shell">
          <Reveal>
            <SectionLabel>{T.howLabel}</SectionLabel>
            <h2 className="t-h2 mt-7 max-w-[16ch]">{T.howTitle}</h2>
          </Reveal>

          <ol className="mt-16 grid gap-y-14 sm:mt-20 lg:grid-cols-3 lg:gap-x-16">
            {T.koraci.map((k, i) => (
              <Reveal as="li" key={k.n} delay={i * 110}>
                <div className="border-t-2 border-[var(--ink)] pt-8">
                  <span className="t-numeral block text-[var(--red)]" aria-hidden="true">
                    {k.n}
                  </span>
                  <h3 className="t-h3 mt-7 max-w-[14ch]">{k.t}</h3>
                  <p className="t-body mt-4 max-w-[38ch]">{k.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-[var(--ink)] text-white">
        <div className="shell">
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel tone="paper">{T.inclLabel}</SectionLabel>
                <h2 className="t-h2 mt-7 max-w-[14ch] text-white">{T.inclTitle}</h2>
                <p className="t-lead mt-7 max-w-[42ch] text-white/60">{T.inclLead}</p>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={90}>
                <dl className="border-t border-white/15">
                  {T.incl.map((x, i) => (
                    <div key={x.t} className="flex gap-6 border-b border-white/12 py-6">
                      <span className="t-label w-6 shrink-0 pt-1 text-[var(--red-on-dark)]" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <dt className="text-[1.0625rem] font-medium text-white">{x.t}</dt>
                        <dd className="mt-2 max-w-[46ch] text-[0.9375rem] leading-relaxed text-white/55">{x.d}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-[var(--paper-warm)]">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-6 border-t border-[var(--line-strong)] pt-10 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel>{T.whatLabel}</SectionLabel>
                <h2 className="t-h2 mt-6 max-w-[14ch]">{T.whatTitle}</h2>
              </div>
              <p className="max-w-[36ch] text-[0.9375rem] text-[var(--muted)]">{T.whatLead}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid border-t border-[var(--line-strong)] sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {T.kategorije.map((k, i) => (
              <Reveal key={k.label} delay={i * 70} className="h-full">
                <Link
                  href={path(k.key, lang)}
                  className={`group flex h-full flex-col justify-between border-b border-[var(--line)] py-9 pr-8 transition-colors duration-500 hover:bg-[var(--paper)] ${
                    i % 2 === 0 ? "sm:border-r sm:pr-10" : ""
                  } ${i < 3 ? "lg:border-r lg:pr-10" : ""}`}
                >
                  <span
                    className="block text-[2rem] leading-none tracking-[-0.035em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--red-on-light)]"
                    style={{ fontFamily: "var(--font-archivo), sans-serif", fontWeight: 600 }}
                  >
                    {k.label}
                  </span>
                  <span className="mt-8 block text-[0.9375rem] leading-relaxed text-[var(--muted)]">{k.opis}</span>
                  <span aria-hidden="true" className="mt-6 inline-block text-[var(--red)] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <Paketi lang={lang} ctaHref={path("contact", lang)} heading="h2" />
          <CustomSolutions lang={lang} variant="note" />
        </div>
      </section>

      <CustomSolutions lang={lang} />
      <Faq lang={lang} />
      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} primary={{ label: T.quote, href: path("contact", lang) }} />
    </>
  );
}
