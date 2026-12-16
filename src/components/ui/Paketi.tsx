import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { getSite } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { iznos, paketiMjeseci, type Paket } from "@/lib/site";
import { months } from "@/lib/text";

const copy = {
  hr: {
    perMonth: "mjesečno + PDV",
    caption: "Usporedba paketa najma: uključene količine, servis i mjesečna cijena",
    item: "Stavka",
    monthlyPrice: "Mjesečna cijena",
    a1: "A1 korisnici",
    quote: "Zatražite ponudu",
    forPackage: "za paket",
    termLabel: "Ugovorno razdoblje",
    termText: (n: string) => `Mjesečne cijene vrijede za ugovoreno razdoblje od ${n}.`,
    popularLabel: "Najtraženiji izbor",
    popular: (name: string, std: string, a1: string) =>
      `${name} paket: ${std}/mj. ili ${a1}/mj. za A1 korisnike`,
    savingLabel: "Ušteda za A1 korisnika",
    saving: (total: number, n: string) => `${total} € kroz ${n} u odnosu na standardnu cijenu`,
    label: "Cjenik najma",
    title: (from: string) => `Najam A4 printera od ${from} mjesečno`,
    note: "Konačna cijena ovisi o broju uređaja i opsegu ispisa te se potvrđuje u pisanoj ponudi. Uz najam nudimo i kupnju uz servisni ugovor.",
  },
  en: {
    perMonth: "per month + VAT",
    caption: "Comparison of rental packages: included quantities, service and monthly price",
    item: "Item",
    monthlyPrice: "Monthly price",
    a1: "A1 customers",
    quote: "Request a quote",
    forPackage: "for the",
    termLabel: "Contract term",
    termText: (n: string) => `The monthly prices apply for a contract term of ${n}.`,
    popularLabel: "Most popular choice",
    popular: (name: string, std: string, a1: string) =>
      `${name} package: ${std}/month, or ${a1}/month for A1 customers`,
    savingLabel: "Saving for A1 customers",
    saving: (total: number, n: string) => `€${total} over ${n} compared with the standard price`,
    label: "Rental prices",
    title: (from: string) => `A4 printer rental from ${from} a month`,
    note: "The final price depends on the number of devices and the print volume, and is confirmed in a written quote. Alongside rental we also offer purchase with a service contract.",
  },
};

/**
 * Paketi najma — jedna komponenta za oba mjesta na kojima se prikazuju
 * (naslovnica i /usluge/najam-printera). Prije je isti blok postojao dvaput;
 * razlika bi se prije ili kasnije uvukla u sadržaj.
 *
 * Dva prikaza, jedan izvor podataka:
 *   • od `lg` naviše — usporedna tablica, kakvu je klijent i poslao. Retci se
 *     poravnavaju po samoj konstrukciji tablice, bez pogađanja visina.
 *   • ispod `lg` — kartice. Tablica od pet stupaca na mobitelu je horizontalni
 *     scroll i ništa drugo.
 *
 * Istaknuti paket nosi crvenu samo u svom stupcu. Crvena je na ovoj stranici
 * signal, ne ukras — ako je dobije cijelo zaglavlje, prestane išta značiti.
 */

function Badge({ text }: { text: string }) {
  return <span className="t-label inline-block whitespace-nowrap bg-[var(--red)] px-2 py-1 text-white max-xl:tracking-[0.08em]">{text}</span>;
}

function Cijena({ value, lang, dark = false }: { value: string; lang: Lang; dark?: boolean }) {
  return (
    <>
      <span
        className="block text-[2.5rem] leading-none tabular-nums tracking-[-0.04em]"
        style={{ fontFamily: "var(--font-archivo), sans-serif", fontWeight: 600 }}
      >
        {value}
      </span>
      <span
        className={`mt-2 block text-[0.8125rem] ${dark ? "text-white/45" : "text-[var(--muted)]"}`}
      >
        {copy[lang].perMonth}
      </span>
    </>
  );
}

/** Gumb ispod cijene. Paket putuje s klikom (vidi ContactForm), pa upit
    stiže s nazivom paketa: na naslovnici kao `data-paket`, na drugoj stranici
    i u adresi. */
function Ponuda({
  p,
  ctaHref,
  lang,
  dark = false,
}: {
  p: Paket;
  ctaHref: string;
  lang: Lang;
  dark?: boolean;
}) {
  const T = copy[lang];
  const tone = p.featured
    ? `bg-[var(--red)] text-white ${dark ? "hover:bg-white hover:text-[var(--ink)]" : "hover:bg-[var(--ink)]"}`
    : "border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white";

  return (
    <Link
      href={ctaHref.startsWith("#") ? ctaHref : `${ctaHref}?paket=${p.id}`}
      data-paket={p.id}
      data-grow=""
      className={`flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-2 py-3 text-[0.875rem] font-medium leading-none transition-colors duration-300 ${tone}`}
    >
      {T.quote}
      <span aria-hidden="true" className="lg:max-xl:hidden">→</span>
      <span className="sr-only">
        {T.forPackage} {p.name}
      </span>
    </Link>
  );
}

/* ── Tablica (lg i više) ───────────────────────────────────────────────── */

function Tablica({ ctaHref, lang }: { ctaHref: string; lang: Lang }) {
  const T = copy[lang];
  const { paketi, paketRedci } = getSite(lang);

  return (
    <table className="w-full table-fixed border-collapse text-left">
      <caption className="sr-only">
        {T.caption}
      </caption>

      <colgroup>
        <col style={{ width: "20%" }} />
        {paketi.map((p) => (
          <col key={p.id} style={{ width: "20%" }} />
        ))}
      </colgroup>

      <thead>
        <tr>
          <td className="border-b-2 border-[var(--ink)] pb-5 pr-6 align-bottom">
            <span className="t-label text-[var(--muted)]">{T.item}</span>
          </td>
          {paketi.map((p) => (
            <th
              key={p.id}
              scope="col"
              className={`border-b-2 px-4 pb-5 align-top font-normal xl:px-6 ${
                p.featured
                  ? "border-[var(--red)] bg-[var(--red-wash)]"
                  : "border-[var(--ink)]"
              }`}
            >
              <span className="flex min-h-7 items-start">
                {p.badge && <Badge text={p.badge} />}
              </span>
              <span
                className="t-h3 mt-4 block"
                style={{ fontFamily: "var(--font-archivo), sans-serif" }}
              >
                {p.name}
              </span>
              <span className="mt-3 block text-[0.875rem] leading-snug text-[var(--muted)]">
                {p.blurb}
              </span>
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {/* Cijena i gumb stoje prvi: to je ono po što posjetitelj dolazi, a
            specifikacije čita tek onaj kome cijena odgovara. */}
        <tr>
          <th scope="row" className="border-b border-[var(--line-strong)] py-6 pr-6 align-top font-normal">
            <span className="t-label text-[var(--muted)]">{T.monthlyPrice}</span>
          </th>
          {paketi.map((p) => (
            <td
              key={p.id}
              className={`border-b border-[var(--line-strong)] px-4 py-6 align-top xl:px-6 ${p.featured ? "bg-[var(--red-wash)]" : ""}`}
            >
              <Cijena value={p.cijena} lang={lang} />
              <p className="mt-3 mb-5 flex flex-wrap items-baseline gap-x-2 text-[var(--ink)]">
                <span className="t-label text-[var(--red-on-light)]">{T.a1}</span>
                <span className="text-[1.125rem] font-semibold tabular-nums">{p.cijenaA1}</span>
              </p>
              <Ponuda p={p} ctaHref={ctaHref} lang={lang} />
            </td>
          ))}
        </tr>

        {paketRedci.map((redak) => (
          <tr key={redak.k} className="group">
            <th
              scope="row"
              className="border-b border-[var(--line)] py-4 pr-6 align-top font-normal"
            >
              <span className="t-label text-[var(--muted)]">{redak.k}</span>
            </th>
            {paketi.map((p) => (
              <td
                key={p.id}
                className={`border-b border-[var(--line)] px-6 py-4 align-top text-[0.9375rem] leading-snug text-[var(--text-2)] ${
                  p.featured ? "bg-[var(--red-wash)]" : ""
                }`}
              >
                {redak.get(p)}
              </td>
            ))}
          </tr>
        ))}

      </tbody>
    </table>
  );
}

/* ── Kartice (ispod lg) ────────────────────────────────────────────────── */

function Kartica({
  p,
  ctaHref,
  index,
  naslov: Naziv,
  lang,
}: {
  p: Paket;
  ctaHref: string;
  index: number;
  naslov: "h3" | "h4";
  lang: Lang;
}) {
  const T = copy[lang];
  const { paketRedci } = getSite(lang);
  const dark = Boolean(p.featured);

  return (
    <Reveal delay={index * 70} className="h-full">
      <article
        className={`flex h-full flex-col p-7 ${
          dark ? "bg-[var(--ink)] text-white" : "bg-[var(--paper)]"
        }`}
      >
        <div className="flex items-start sm:min-h-7">
          {p.badge && <Badge text={p.badge} />}
        </div>

        <Naziv
          className="t-h3 mt-4"
          style={{ fontFamily: "var(--font-archivo), sans-serif" }}
        >
          {p.name}
        </Naziv>
        <p className={`mt-3 text-[0.9375rem] ${dark ? "text-white/55" : "text-[var(--muted)]"}`}>
          {p.blurb}
        </p>

        <div className="mt-7">
          <Cijena value={p.cijena} lang={lang} dark={dark} />
          <p className={`mt-4 text-[0.9375rem] ${dark ? "text-white/70" : "text-[var(--text-2)]"}`}>
            <span className={`t-label mr-2 ${dark ? "text-[var(--red-on-dark)]" : "text-[var(--red-on-light)]"}`}>
              {T.a1}
            </span>
            <span className="tabular-nums font-medium">{p.cijenaA1}</span>
          </p>
          <div className="mt-5">
            <Ponuda p={p} ctaHref={ctaHref} lang={lang} dark={dark} />
          </div>
        </div>

        <dl
          className={`mt-7 flex flex-1 flex-col border-t text-[0.9375rem] ${
            dark ? "border-white/15" : "border-[var(--line)]"
          }`}
        >
          {paketRedci.map((redak) => (
            <div
              key={redak.k}
              className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b py-3 ${
                dark ? "border-white/10" : "border-[var(--line)]"
              }`}
            >
              <dt className={`t-label ${dark ? "text-white/45" : "text-[var(--muted)]"}`}>
                {redak.k}
              </dt>
              <dd className={`ml-auto min-w-0 text-right leading-snug ${dark ? "text-white/85" : "text-[var(--text-2)]"}`}>
                {redak.get(p)}
              </dd>
            </div>
          ))}
        </dl>

      </article>
    </Reveal>
  );
}

/* ── Uvjeti ugovora ────────────────────────────────────────────────────── */

/** Ušteda se računa iz cijena u site.ts, ne upisuje rukom: ako se cijena
    promijeni, ovaj iznos se promijeni s njom i ne može se razići s tablicom. */
function Uvjeti({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { paketi } = getSite(lang);
  const razdoblje = months(lang, paketiMjeseci);
  const istaknut = paketi.find((p) => p.featured) ?? paketi[0];
  const mjesecnaUsteda = iznos(istaknut.cijena) - iznos(istaknut.cijenaA1);
  const ukupnaUsteda = mjesecnaUsteda * paketiMjeseci;

  const redci: { k: string; v: string; d?: string; accent?: boolean }[] = [
    { k: T.termLabel, v: razdoblje, d: T.termText(razdoblje) },
    {
      k: T.popularLabel,
      v: T.popular(istaknut.name, istaknut.cijena, istaknut.cijenaA1),
      accent: true,
    },
    { k: T.savingLabel, v: T.saving(ukupnaUsteda, razdoblje) },
  ];

  return (
    <dl className="mt-10 border-t-2 border-[var(--ink)]">
      {redci.map((r) => (
        <div
          key={r.k}
          className="grid gap-x-8 gap-y-1 border-b border-[var(--line)] py-5 sm:grid-cols-12 sm:items-baseline"
        >
          <dt
            className={`t-label sm:col-span-4 ${r.accent ? "text-[var(--red-on-light)]" : "text-[var(--muted)]"}`}
          >
            {r.k}
          </dt>
          <dd className="sm:col-span-8">
            <span className="block text-[1.0625rem] font-medium leading-snug text-[var(--ink)]">{r.v}</span>
            {r.d && <span className="mt-1 block text-[0.875rem] text-[var(--muted)]">{r.d}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ── Sastavljeno ───────────────────────────────────────────────────────── */

export default function Paketi({
  lang,
  ctaHref,
  heading = "h3",
}: {
  lang: Lang;
  /** "#kontakt" na naslovnici, "/kontakt" na podstranicama. */
  ctaHref: string;
  /** Razina naslova ovisi o tome što je iznad bloka na toj stranici. */
  heading?: "h2" | "h3";
}) {
  const Naslov = heading;
  const T = copy[lang];
  const { paketi, paketiPdv, paketiUvod } = getSite(lang);

  return (
    <div>
      <Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>{T.label}</SectionLabel>
            <Naslov className="t-h2 mt-6 max-w-[18ch] text-balance">{T.title(paketi[0].cijena)}</Naslov>
          </div>
          <p className="max-w-[42ch] text-[0.9375rem] text-[var(--muted)]">{paketiUvod}</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-12 hidden lg:block">
          <Tablica ctaHref={ctaHref} lang={lang} />
        </div>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
        {paketi.map((p, i) => (
          <Kartica key={p.id} p={p} ctaHref={ctaHref} index={i} lang={lang} naslov={heading === "h2" ? "h3" : "h4"} />
        ))}
      </div>

      <Reveal delay={60}>
        <Uvjeti lang={lang} />
      </Reveal>

      <Reveal delay={100}>
        <p className="mt-8 max-w-[62ch] text-[0.875rem] leading-relaxed text-[var(--muted)]">
          {paketiPdv} {T.note}
        </p>
      </Reveal>
    </div>
  );
}
