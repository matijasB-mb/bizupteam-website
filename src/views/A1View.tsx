import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import LdJson from "@/components/ui/LdJson";
import { getSite, getUsluge } from "@/lib/content";
import { path, type Lang } from "@/lib/i18n";
import { serviceGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { images } from "@/lib/site";

const copy = {
  hr: {
    crumbServices: "Usluge",
    eyebrow: "Ugovorni partner | A1",
    talk: "Dogovorite razgovor",
    role: "Naša uloga",
    roleTitle: "Savjetnik, ne operator",
    p1: "Naš B2B odjel radi isključivo s poslovnim korisnicima. Prolazimo kroz postojeće račune i stvarnu potrošnju tima, pa iz toga izlazi prijedlog, a ne obrnuto.",
    p2: "Nakon ugovora ostajemo vaša točka kontakta. Kada nešto zatreba, zovete nas, a ne pozivni centar.",
    areas: "Područja",
    areasTitle: "Kroz što vas vodimo",
    areasLead: "Četiri odluke koje tvrtka donosi rijetko, a živi s njima godinama.",
    imgAlt: "Snop optičkih vlakana u tami, svjetlo putuje kroz svako vlakno",
    promise: "Povezani. Gdje god posao treba.",
    alsoText:
      "Uz telekomunikacije pokrivamo i uredsku tehnologiju: printere, skenere i digitalizaciju dokumenata, kao partner Canona.",
    alsoLink: "Pogledajte i uredsku tehnologiju",
    ctaTitle: "Donesite zadnji račun i krenimo od njega.",
    ctaLead: "Iz stvarne potrošnje se najbrže vidi što vam treba, a što plaćate bez potrebe.",
  },
  en: {
    crumbServices: "Services",
    eyebrow: "Contract partner | A1",
    talk: "Arrange a conversation",
    role: "Our role",
    roleTitle: "An advisor, not an operator",
    p1: "Our B2B team works exclusively with business customers. We go through your existing bills and the team's actual usage, and the proposal comes out of that, not the other way round.",
    p2: "After the contract we remain your point of contact. When something is needed, you call us, not a call centre.",
    areas: "Areas",
    areasTitle: "What we guide you through",
    areasLead: "Four decisions a company makes rarely and lives with for years.",
    imgAlt: "A bundle of optical fibres in the dark, with light travelling through each strand",
    promise: "Connected. Wherever business takes you.",
    alsoText:
      "Besides telecommunications we also cover office technology: printers, scanners and document digitisation, as a Canon partner.",
    alsoLink: "See office technology too",
    ctaTitle: "Bring your latest bill and we will start from there.",
    ctaLead: "Real usage is the quickest way to see what you need and what you are paying for without need.",
  },
};

export const a1Meta = (lang: Lang) => {
  const u = getUsluge(lang).uslugaBySlug("a1-telekomunikacije")!;
  return pageMetadata({
    lang,
    key: "a1-telekomunikacije",
    title: u.metaTitle,
    description: u.metaDescription,
  });
};

/**
 * Deliberately the shortest service page on the site.
 *
 * Every sentence here has to clear A1's own review, so the page states the
 * advisory role, names the four areas and stops. No tariffs, no packages, no
 * numbers — none of that is ours to publish. If A1 later approves more detail,
 * there is room to add it; there is no room to take a wrong claim back.
 */
export default function A1View({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { a1 } = getSite(lang);
  const usluga = getUsluge(lang).uslugaBySlug("a1-telekomunikacije")!;
  const contactHref = path("contact", lang);

  return (
    <>
      <LdJson data={serviceGraph(usluga, lang)} />
      <PageHero
        lang={lang}
        crumbs={[{ label: T.crumbServices, href: path("services", lang) }, { label: usluga.breadcrumb }]}
        eyebrow={T.eyebrow}
        title={usluga.hero}
        lead={usluga.heroLead}
      >
        <Link
          href={contactHref}
          data-grow=""
          className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.9375rem] font-medium leading-none text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--red)] hover:text-white"
        >
          {T.talk}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </PageHero>

      {/* ── Uloga ── */}
      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionLabel>{T.role}</SectionLabel>
                <h2 className="t-h2 mt-7 max-w-[13ch]">{T.roleTitle}</h2>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={90}>
                <p className="t-lead text-[var(--text)]">{a1.body}</p>
                <div className="mt-8 flex max-w-[var(--measure)] flex-col gap-5">
                  <p className="t-body">{T.p1}</p>
                  <p className="t-body">{T.p2}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Četiri područja ── */}
      <section className="section bg-[var(--paper-warm)]">
        <div className="shell">
          <Reveal>
            <div className="grid gap-y-6 border-t border-[var(--line-strong)] pt-10 lg:grid-cols-12 lg:gap-x-16">
              <div className="lg:col-span-5">
                <SectionLabel>{T.areas}</SectionLabel>
                <h2 className="t-h2 mt-6 max-w-[14ch]">{T.areasTitle}</h2>
              </div>
              <p className="t-lead lg:col-span-6 lg:col-start-7 lg:self-end">{T.areasLead}</p>
            </div>
          </Reveal>

          <div className="mt-14 grid border-t border-[var(--line-strong)] sm:mt-16 sm:grid-cols-2 sm:gap-x-12">
            {a1.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div
                  className={`flex h-full flex-col border-b border-[var(--line)] py-9 ${
                    i % 2 === 0 ? "sm:border-r sm:border-[var(--line)] sm:pr-12" : ""
                  }`}
                >
                  <span className="t-label text-[var(--red-on-light)]" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="t-h3 mt-5 max-w-[18ch]">{item.title}</h3>
                  <p className="t-body mt-4 max-w-[44ch]">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Slika s natpisom ── */}
      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <Reveal variant="media">
            <div className="group relative overflow-hidden bg-[var(--ink-soft)]" style={{ aspectRatio: "21 / 9" }}>
              <Image
                src={images.telecom}
                alt={T.imgAlt}
                fill
                sizes="(min-width: 1344px) 1216px, 100vw"
                loading="lazy"
                className="object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(11,11,12,0.9) 0%, rgba(11,11,12,0.62) 42%, rgba(11,11,12,0.15) 78%, transparent 100%)",
                }}
              />
              <div className="absolute inset-y-0 left-0 flex max-w-[26ch] flex-col justify-end p-6 sm:p-10 lg:p-14">
                <p
                  className="text-white"
                  style={{
                    fontFamily: "var(--font-archivo), sans-serif",
                    fontWeight: 600,
                    fontSize: "clamp(1.15rem, 2.5vw, 2rem)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {T.promise}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 flex flex-col items-start gap-6 border-t border-[var(--line)] pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[48ch] text-[0.9375rem] leading-relaxed text-[var(--muted)]">{T.alsoText}</p>
              <Link
                href={path("services", lang)}
                className="group inline-flex shrink-0 items-center gap-2.5 border-b border-[var(--line-strong)] pb-1.5 text-[0.9375rem] font-medium transition-colors duration-300 hover:border-[var(--red)] hover:text-[var(--red-on-light)]"
              >
                {T.alsoLink}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        lang={lang}
        title={T.ctaTitle}
        lead={T.ctaLead}
        primary={{ label: T.talk, href: contactHref }}
      />
    </>
  );
}
