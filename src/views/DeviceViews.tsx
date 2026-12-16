import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/ui/CTABand";
import DeviceFrame from "@/components/ui/DeviceFrame";
import DeviceGallery from "@/components/ui/DeviceGallery";
import DeviceSpec from "@/components/ui/DeviceSpec";
import CustomSolutions from "@/components/ui/CustomSolutions";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import LdJson from "@/components/ui/LdJson";
import { getSite, getUsluge } from "@/lib/content";
import { path, type Lang, type RouteKey } from "@/lib/i18n";
import { serviceGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

/* Stranice uređaja: isti raspored na oba jezika, tekst po jeziku.
   Uređaji i njihove specifikacije dolaze iz kataloga (usluge.ts / usluge.en.ts). */

const pill =
  "group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.9375rem] font-medium leading-none text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--red)] hover:text-white";
const pillDark =
  "group mt-9 inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-6 py-3.5 text-[0.9375rem] font-medium leading-none text-white transition-colors duration-300 hover:bg-[var(--red)]";
const arrow = (
  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
);

const common = {
  hr: { services: "Usluge", quote: "Zatražite ponudu", alsoRent: "Dostupno i u najmu", device: "Uređaj", rentFrom: (p: string) => `Najam od ${p} mjesečno + PDV` },
  en: { services: "Services", quote: "Request a quote", alsoRent: "Also available for rental", device: "Device", rentFrom: (p: string) => `Rental from ${p} a month + VAT` },
};

function metaFor(lang: Lang, key: RouteKey) {
  const u = getUsluge(lang).uslugaBySlug(key)!;
  return pageMetadata({ lang, key, title: u.metaTitle, description: u.metaDescription });
}

export const a3ColourMeta = (l: Lang) => metaFor(l, "a3-kolor");
export const a3MonoMeta = (l: Lang) => metaFor(l, "a3-monokromatski");
export const a4ColourMeta = (l: Lang) => metaFor(l, "a4-kolor");
export const a4MonoMeta = (l: Lang) => metaFor(l, "a4-monokromatski");

/* ───────────────────────── A3 colour ───────────────────────── */

const a3c = {
  hr: {
    alt: "Canon imageRUNNER ADVANCE DX C3926i, A3 multifunkcijski uređaj u boji",
    ourChoice: "Naš izbor za A3 kolor",
    lead: "Jedan uređaj koji pokriva i puni format i svakodnevni A4 ispis, bez drugog stroja u kutu koji se pali dvaput mjesečno.",
    why: "Zašto A3 kolor",
    whyTitle: "Format i boja mijenjaju kako dokument djeluje",
    razlozi: [
      { n: "01", t: "Dokument koji se ne mora ispričavati", d: "Ponuda, prezentacija ili plan u punom formatu i punoj boji izgleda kao nešto što je netko namjerno napravio, a ne kao ispis koji je prošao kroz najbliži uređaj." },
      { n: "02", t: "Boja koja je svaki put ista", d: "Uredski kolor ispis vrijedi samo ako je predvidiv. Isti logotip mora izaći isto u ponedjeljak i u petak, na prvom i na tristotom listu." },
      { n: "03", t: "Dva formata, jedan uređaj", d: "A3 uređaj ne služi samo za A3. Svakodnevni A4 ispis radi jednako dobro, a veliki format je tu onda kada zatreba, bez drugog uređaja u kutu." },
      { n: "04", t: "Manje prekida u danu", d: "Uređaji ove klase rađeni su za urede koji ispisuju stalno. To se ne vidi u brošuri nego u tome koliko puta tjedno netko mora ustati i riješiti zastoj." },
    ],
    ctaTitle: "Treba vam A3 pisač u boji?",
    ctaLead: "Pronađimo rješenje koje odgovara vašem poslovanju: prvo pogledamo koliko i što ispisujete, pa tek onda predlažemo uređaj.",
  },
  en: {
    alt: "Canon imageRUNNER ADVANCE DX C3926i, an A3 colour multifunction device",
    ourChoice: "Our choice for A3 colour",
    lead: "One device that covers both full format and everyday A4 printing, without a second machine in the corner that is switched on twice a month.",
    why: "Why A3 colour",
    whyTitle: "Format and colour change how a document comes across",
    razlozi: [
      { n: "01", t: "A document that does not need to apologise", d: "A quote, presentation or plan in full format and full colour looks like something someone made on purpose, not like a printout that went through the nearest device." },
      { n: "02", t: "Colour that is the same every time", d: "Office colour printing is only worth it if it is predictable. The same logo has to come out the same on Monday and on Friday, on the first sheet and on the three-hundredth." },
      { n: "03", t: "Two formats, one device", d: "An A3 device is not only for A3. Everyday A4 printing works just as well, and the large format is there when it is needed, without another device in the corner." },
      { n: "04", t: "Fewer interruptions in the day", d: "Devices of this class are built for offices that print all the time. You do not see that in a brochure but in how many times a week someone has to get up and clear a jam." },
    ],
    ctaTitle: "Need an A3 colour printer?",
    ctaLead: "Let us find the solution that fits your business: first we look at how much and what you print, and only then do we suggest a device.",
  },
};

export function A3ColourView({ lang }: { lang: Lang }) {
  const T = a3c[lang];
  const C = common[lang];
  const { uslugaBySlug, uredaji } = getUsluge(lang);
  const usluga = uslugaBySlug("a3-kolor")!;
  const [device] = uredaji["a3-kolor"];

  return (
    <>
      <LdJson data={serviceGraph(usluga, lang)} />
      <PageHero
        lang={lang}
        crumbs={[{ label: C.services, href: path("services", lang) }, { label: usluga.breadcrumb }]}
        eyebrow={`${usluga.format} · ${usluga.boja}`}
        title={usluga.hero}
        lead={usluga.heroLead}
        aside={
          <DeviceFrame
            src={device.image}
            alt={T.alt}
            label="imageRUNNER ADVANCE DX C3926i"
            tone="dark"
            ratio="5 / 4"
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
          />
        }
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href={path("contact", lang)} data-grow="" className={pill}>
            {C.quote}
            {arrow}
          </Link>
          <Link
            href={path("najam-printera", lang)}
            className="text-[0.9375rem] text-white/60 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
          >
            {C.alsoRent}
          </Link>
        </div>
      </PageHero>

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <Reveal>
            <div className="grid gap-y-6 border-t border-[var(--line-strong)] pt-10 lg:grid-cols-12 lg:gap-x-16">
              <div className="lg:col-span-5">
                <SectionLabel>{C.device}</SectionLabel>
                <h2 className="t-h2 mt-6 max-w-[14ch]">{T.ourChoice}</h2>
              </div>
              <p className="t-lead lg:col-span-6 lg:col-start-7 lg:self-end">{T.lead}</p>
            </div>
          </Reveal>

          <div className="mt-14 grid items-center gap-y-10 sm:mt-16 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-6">
              <DeviceGallery lang={lang} images={device.slike} alt={`Canon ${device.serija}`} sizes="(min-width: 1024px) 46vw, 100vw" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <span className="t-label text-[var(--red-on-light)]">Canon</span>
              <h3 className="t-h2 mt-4 max-w-[14ch]">{device.serija}</h3>
              <p className="t-body mt-6 max-w-[44ch]">{device.opis}</p>
              <DeviceSpec device={device} lang={lang} />
              <Link href={path("contact", lang)} data-grow="" className={pillDark}>
                {C.quote}
                {arrow}
              </Link>
            </div>
          </div>

          <CustomSolutions lang={lang} variant="note" />
        </div>
      </section>

      <section className="section bg-[var(--paper-warm)]">
        <div className="shell">
          <Reveal>
            <SectionLabel>{T.why}</SectionLabel>
            <h2 className="t-h2 mt-7 max-w-[20ch]">{T.whyTitle}</h2>
          </Reveal>

          <ul className="mt-16 border-t border-[var(--line-strong)] sm:mt-20">
            {T.razlozi.map((r, i) => (
              <Reveal as="li" key={r.n} delay={i * 70}>
                <div className="group grid gap-y-4 border-b border-[var(--line)] py-9 transition-colors duration-500 hover:bg-[var(--paper)] sm:grid-cols-12 sm:gap-x-8 lg:py-11">
                  <span
                    className="t-numeral text-[var(--line-strong)] transition-colors duration-500 group-hover:text-[var(--red)]/25 sm:col-span-2 sm:text-[3.25rem]"
                    aria-hidden="true"
                  >
                    {r.n}
                  </span>
                  <h3 className="t-h3 sm:col-span-4 sm:self-center">{r.t}</h3>
                  <p className="t-body max-w-[52ch] sm:col-span-6 sm:self-center">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CustomSolutions lang={lang} />
      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} />
    </>
  );
}

/* ───────────────────────── A3 mono ───────────────────────── */

const a3m = {
  hr: {
    ourChoice: "Naš izbor za A3 crno-bijelo",
    lead: "Kada je najveći dio ispisa ionako crno-bijel, mono uređaj je jeftiniji za držati, a puni format je tu kada zatreba.",
    uses: "Gdje se najviše koristi",
    usesTitle: "Tamo gdje se ispisuje svaki dan",
    usesLead: "Crno-bijeli A3 rijetko kupuje netko tko ispisuje povremeno. Kupuje ga netko kome je ispis dio radnog dana.",
    primjene: [
      { t: "Računovodstvo", d: "Mjesečna zaključenja i arhiva koja mora biti čitljiva i za pet godina." },
      { t: "Administracija", d: "Obrasci, zapisnici i interni dokumenti u stalnom protoku." },
      { t: "Uredi s više odjela", d: "Jedan uređaj koji podnosi opterećenje cijelog kata." },
      { t: "Dokumentacija", d: "Nacrti, tablice i pregledi kojima A4 jednostavno nije dovoljan." },
    ],
    same: "Isti uređaj dostupan je i u najmu",
    ctaTitle: "Koliko stvarno ispisujete mjesečno?",
    ctaLead: "Odgovor na to pitanje bira uređaj umjesto vas. Pogledamo brojila i potrošnju, pa predložimo ono što ima smisla.",
  },
  en: {
    ourChoice: "Our choice for A3 black and white",
    lead: "When most of your printing is black and white anyway, a mono device is cheaper to run, and full format is there when you need it.",
    uses: "Where it is used most",
    usesTitle: "Wherever people print every day",
    usesLead: "A black-and-white A3 is rarely bought by someone who prints occasionally. It is bought by someone for whom printing is part of the working day.",
    primjene: [
      { t: "Accounting", d: "Month-end closes and an archive that has to stay legible for five years." },
      { t: "Administration", d: "Forms, minutes and internal documents in constant flow." },
      { t: "Multi-department offices", d: "One device that handles the load of a whole floor." },
      { t: "Documentation", d: "Drawings, tables and overviews for which A4 is simply not enough." },
    ],
    same: "The same device is also available for rental",
    ctaTitle: "How much do you really print each month?",
    ctaLead: "The answer to that question chooses the device for you. We look at the meter readings and usage, then suggest what makes sense.",
  },
};

export function A3MonoView({ lang }: { lang: Lang }) {
  const T = a3m[lang];
  const C = common[lang];
  const { uslugaBySlug, uredaji } = getUsluge(lang);
  const usluga = uslugaBySlug("a3-monokromatski")!;
  const [device] = uredaji["a3-monokromatski"];

  return (
    <>
      <LdJson data={serviceGraph(usluga, lang)} />
      <PageHero
        lang={lang}
        crumbs={[{ label: C.services, href: path("services", lang) }, { label: usluga.breadcrumb }]}
        eyebrow={`${usluga.format} · ${usluga.boja}`}
        title={usluga.hero}
        lead={usluga.heroLead}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href={path("contact", lang)} data-grow="" className={pill}>
            {C.quote}
            {arrow}
          </Link>
          <Link
            href={path("najam-printera", lang)}
            className="text-[0.9375rem] text-white/60 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
          >
            {C.alsoRent}
          </Link>
        </div>
      </PageHero>

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <Reveal>
            <div className="grid gap-y-6 border-t border-[var(--line-strong)] pt-10 lg:grid-cols-12 lg:gap-x-16">
              <div className="lg:col-span-5">
                <SectionLabel>{C.device}</SectionLabel>
                <h2 className="t-h2 mt-6 max-w-[14ch]">{T.ourChoice}</h2>
              </div>
              <p className="t-lead lg:col-span-6 lg:col-start-7 lg:self-end">{T.lead}</p>
            </div>
          </Reveal>

          <div className="mt-14 grid items-center gap-y-10 sm:mt-16 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <span className="t-label text-[var(--red-on-light)]">Canon</span>
              <h3 className="t-h2 mt-4 max-w-[13ch]">{device.serija}</h3>
              <p className="t-body mt-6 max-w-[42ch]">{device.opis}</p>
              <DeviceSpec device={device} lang={lang} />
              <Link href={path("contact", lang)} data-grow="" className={pillDark}>
                {C.quote}
                {arrow}
              </Link>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <DeviceGallery lang={lang} images={device.slike} alt={`Canon ${device.serija}`} priority sizes="(min-width: 1024px) 46vw, 100vw" />
            </div>
          </div>

          <CustomSolutions lang={lang} variant="note" />
        </div>
      </section>

      <section className="section bg-[var(--paper-warm)]">
        <div className="shell">
          <Reveal>
            <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-16">
              <div className="lg:col-span-5">
                <SectionLabel>{T.uses}</SectionLabel>
                <h2 className="t-h2 mt-6 max-w-[13ch]">{T.usesTitle}</h2>
              </div>
              <p className="t-lead lg:col-span-6 lg:col-start-7 lg:self-end">{T.usesLead}</p>
            </div>
          </Reveal>

          <div className="mt-14 grid border-t border-[var(--line-strong)] sm:mt-16 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {T.primjene.map((p, i) => (
              <Reveal key={p.t} delay={i * 70}>
                <div
                  className={`flex h-full flex-col border-[var(--line)] py-8 ${i % 2 === 0 ? "sm:border-r sm:pr-10" : ""} ${i < 3 ? "lg:border-r lg:pr-10" : ""}`}
                >
                  <span className="t-label text-[var(--muted)]" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="t-h3 mt-5">{p.t}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--muted)]">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-14 border-t border-[var(--line)] pt-10">
              <Link
                href={path("najam-printera", lang)}
                className="group inline-flex items-center gap-3 text-[1.0625rem] font-medium transition-colors duration-300 hover:text-[var(--red-on-light)]"
              >
                {T.same}
                {arrow}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CustomSolutions lang={lang} />
      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} primary={{ label: C.quote, href: path("contact", lang) }} />
    </>
  );
}

/* ───────────────────────── A4 colour ───────────────────────── */

const a4c = {
  hr: {
    alt: "Canon imageRUNNER C1533iF, A4 multifunkcijski uređaj u boji",
    useLabel: "Za što se koristi",
    useTitle: "Boja se u uredu ne troši svaki dan, ali kad zatreba, mora biti dobra",
    p1: "Većina ureda ispisuje crno-bijelo. Onaj dio koji ide u boji obično je onaj koji netko izvan tvrtke stvarno vidi: ponuda, prezentacija, dokument s logotipom. Zato A4 kolor uređaj ne mora biti najbrži u sobi, ali mora biti pouzdan onda kada se koristi.",
    p2: "Ovi uređaji stanu na ormarić i priključe se na postojeću mrežu. Ispis radi izravno s telefona ili prijenosnika, bez instalacije na svakom računalu.",
    primjene: [
      "Ponude i prezentacije koje idu klijentu",
      "Računi i dokumenti s logotipom",
      "Interni materijali i upute",
      "Marketinški letci u malim nakladama",
      "Svakodnevni uredski ispis u boji",
    ],
    ourChoice: "Naš izbor za A4 kolor",
    ourLead: "Kompaktan multifunkcijski uređaj: ispis, kopiranje, skeniranje i slanje iz jednog kućišta.",
    ctaTitle: "Treba vam kolor koji radi kad zatreba?",
    ctaLead: "Recite nam koliko ispisujete u boji mjesečno i predložit ćemo uređaj koji nije ni premalen ni preskup za to.",
  },
  en: {
    alt: "Canon imageRUNNER C1533iF, an A4 colour multifunction device",
    useLabel: "What it is used for",
    useTitle: "Colour is not used in an office every day, but when it is needed, it has to be good",
    p1: "Most offices print in black and white. The part that goes out in colour is usually the part that someone outside the company really sees: a quote, a presentation, a document with a logo. That is why an A4 colour device does not have to be the fastest in the room, but it must be reliable when it is used.",
    p2: "These devices fit on a cabinet and connect to your existing network. Printing works straight from a phone or laptop, with nothing to install on every computer.",
    primjene: [
      "Quotes and presentations that go to a client",
      "Invoices and documents with a logo",
      "Internal materials and instructions",
      "Marketing flyers in small runs",
      "Everyday office printing in colour",
    ],
    ourChoice: "Our choice for A4 colour",
    ourLead: "A compact multifunction device: printing, copying, scanning and sending from a single housing.",
    ctaTitle: "Need colour that works when you need it?",
    ctaLead: "Tell us how much you print in colour each month and we will suggest a device that is neither too small nor too expensive for it.",
  },
};

export function A4ColourView({ lang }: { lang: Lang }) {
  const T = a4c[lang];
  const C = common[lang];
  const { uslugaBySlug, uredaji } = getUsluge(lang);
  const usluga = uslugaBySlug("a4-kolor")!;
  const [device] = uredaji["a4-kolor"];

  return (
    <>
      <LdJson data={serviceGraph(usluga, lang)} />
      <PageHero
        lang={lang}
        crumbs={[{ label: C.services, href: path("services", lang) }, { label: usluga.breadcrumb }]}
        eyebrow={`${usluga.format} · ${usluga.boja}`}
        title={usluga.hero}
        lead={usluga.heroLead}
        aside={
          <DeviceFrame
            src={device.image}
            alt={T.alt}
            label="imageRUNNER C1533iF"
            tone="dark"
            ratio="4 / 3"
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
          />
        }
      >
        <Link href={path("contact", lang)} data-grow="" className={pill}>
          {C.quote}
          {arrow}
        </Link>
      </PageHero>

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionLabel>{T.useLabel}</SectionLabel>
                <h2 className="t-h2 mt-7 max-w-[15ch]">{T.useTitle}</h2>
                <p className="t-body mt-8 max-w-[var(--measure)]">{T.p1}</p>
                <p className="t-body mt-5 max-w-[var(--measure)]">{T.p2}</p>
              </Reveal>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal delay={90}>
                <ul className="border-t border-[var(--line-strong)]">
                  {T.primjene.map((p, i) => (
                    <li key={p} className="flex items-baseline gap-5 border-b border-[var(--line)] py-5">
                      <span className="t-label text-[var(--red-on-light)]" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[1.0625rem] leading-snug text-[var(--text)]">{p}</span>
                    </li>
                  ))}
                </ul>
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
                <SectionLabel>{C.device}</SectionLabel>
                <h2 className="t-h2 mt-6 max-w-[14ch]">{T.ourChoice}</h2>
              </div>
              <p className="max-w-[38ch] text-[0.9375rem] text-[var(--muted)]">{T.ourLead}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-6">
              <DeviceGallery lang={lang} images={device.slike} alt={`Canon ${device.serija}`} sizes="(min-width: 1024px) 46vw, 100vw" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <span className="t-label text-[var(--red-on-light)]">Canon</span>
              <h3 className="t-h2 mt-4 max-w-[13ch]">{device.serija}</h3>
              <p className="t-body mt-6 max-w-[42ch]">{device.opis}</p>
              <DeviceSpec device={device} lang={lang} />
            </div>
          </div>

          <CustomSolutions lang={lang} variant="note" />
        </div>
      </section>

      <CustomSolutions lang={lang} />
      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} primary={{ label: C.quote, href: path("contact", lang) }} />
    </>
  );
}

/* ───────────────────────── A4 mono ───────────────────────── */

const a4m = {
  hr: {
    why: "Zašto je ovo dovoljno",
    claims: [
      { t: "Jedna stvar, dobro odrađena", d: "Crno-bijeli ispis je posao koji ovi uređaji rade cijeli dan bez razmišljanja. Nema funkcija koje nitko nikad ne uključi." },
      { t: "Najniža cijena po stranici", d: "Kada je najveći dio ispisa ionako crno-bijel, mono uređaj je jeftiniji za držati nego kolor koji se rijetko koristi u boji." },
      { t: "Manje toga što se može pokvariti", d: "Jednostavniji uređaj znači manje intervencija i kraći zastoj kada intervencija ipak zatreba." },
    ],
    alt: "Kompaktnija alternativa",
    ctaTitle: "Jednostavan uređaj, jasan trošak.",
    ctaLead: "Recite nam koliko stranica mjesečno ispisujete i javljamo se s prijedlogom: kupnja ili najam, kako vam više odgovara.",
  },
  en: {
    why: "Why this is enough",
    claims: [
      { t: "One thing, done well", d: "Black-and-white printing is the job these devices do all day without a second thought. There are no functions that nobody ever switches on." },
      { t: "The lowest price per page", d: "When most of your printing is black and white anyway, a mono device is cheaper to keep than a colour one that is rarely used in colour." },
      { t: "Less that can break", d: "A simpler device means fewer interventions and a shorter stoppage when one is needed after all." },
    ],
    alt: "A more compact alternative",
    ctaTitle: "A simple device, a clear cost.",
    ctaLead: "Tell us how many pages you print each month and we will come back with a proposal: purchase or rental, whichever suits you better.",
  },
};

/* Deliberately the calmest page on the site: one device held large, three
   short statements, nothing else. The restraint is the argument. */
export function A4MonoView({ lang }: { lang: Lang }) {
  const T = a4m[lang];
  const C = common[lang];
  const { uslugaBySlug, uredaji } = getUsluge(lang);
  const usluga = uslugaBySlug("a4-monokromatski")!;
  const [lead, ...rest] = uredaji["a4-monokromatski"];

  return (
    <>
      <LdJson data={serviceGraph(usluga, lang)} />
      <PageHero
        lang={lang}
        crumbs={[{ label: C.services, href: path("services", lang) }, { label: usluga.breadcrumb }]}
        eyebrow={`${usluga.format} · ${usluga.boja}`}
        title={usluga.hero}
        lead={usluga.heroLead}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href={path("contact", lang)} data-grow="" className={pill}>
            {C.quote}
            {arrow}
          </Link>
          <Link
            href={`${path("najam-printera", lang)}#cjenik`}
            className="text-[0.9375rem] text-white/80 underline underline-offset-4 transition-colors duration-300 hover:text-white"
          >
            {C.rentFrom(getSite(lang).paketi[0].cijena)}
          </Link>
        </div>
      </PageHero>

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <div className="mx-auto max-w-4xl">
            <DeviceGallery lang={lang} images={lead.slike} alt={`Canon ${lead.serija}`} label={lead.serija} priority sizes="(min-width: 1024px) 56rem, 100vw" />
          </div>

          <Reveal delay={80}>
            <div className="mx-auto mt-14 grid max-w-4xl gap-y-8 border-t border-[var(--line-strong)] pt-10 sm:grid-cols-12 sm:gap-x-12">
              <div className="sm:col-span-5">
                <h2 className="t-h3">{lead.serija}</h2>
                <p className="mt-2 text-[0.875rem] text-[var(--muted)]">{lead.modeli.join(" · ")}</p>
              </div>
              <div className="sm:col-span-7">
                <p className="t-body max-w-[46ch]">{lead.opis}</p>
                <div className="mt-7">
                  <DeviceSpec device={lead} lang={lang} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-[var(--paper-warm)]">
        <div className="shell">
          <Reveal>
            <SectionLabel>{T.why}</SectionLabel>
          </Reveal>

          <div className="mt-12 grid gap-y-12 lg:grid-cols-3 lg:gap-x-16">
            {T.claims.map((x, i) => (
              <Reveal key={x.t} delay={i * 90}>
                <div className="border-t border-[var(--line-strong)] pt-8">
                  <span className="t-label text-[var(--muted)]" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="t-h3 mt-5 max-w-[16ch]">{x.t}</h3>
                  <p className="t-body mt-4 max-w-[40ch]">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-6 border-t border-[var(--line-strong)] pt-10 md:flex-row md:items-end md:justify-between">
              <h2 className="t-h3 max-w-[22ch]">{T.alt}</h2>
              <Link
                href={path("najam-printera", lang)}
                className="group inline-flex items-center gap-2.5 text-[0.9375rem] font-medium transition-colors duration-300 hover:text-[var(--red-on-light)]"
              >
                {C.alsoRent}
                {arrow}
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-x-12 gap-y-12 lg:grid-cols-2">
            {rest.map((d, i) => (
              <Reveal key={d.id} delay={i * 80} className="h-full">
                <article className="flex h-full gap-6">
                  <div className="w-2/5 shrink-0">
                    <DeviceFrame src={d.image} alt={`Canon ${d.serija}`} ratio="1 / 1" sizes="(min-width: 640px) 18vw, 40vw" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[1rem] font-semibold tracking-[-0.02em]" style={{ fontFamily: "var(--font-archivo), sans-serif" }}>
                      {d.serija}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--muted)]">{d.opis}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <CustomSolutions lang={lang} variant="note" />
        </div>
      </section>

      <CustomSolutions lang={lang} />
      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} primary={{ label: C.quote, href: path("contact", lang) }} />
    </>
  );
}
