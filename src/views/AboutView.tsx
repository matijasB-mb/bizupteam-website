import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/ui/CTABand";
import Figure from "@/components/ui/Figure";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { getSite } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { adresaLinije, images } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const copy = {
  hr: {
    meta: {
      title: "O nama, Osijek i Zagreb",
      description:
        "Biz Up Team je osječka tvrtka s uredima u Osijeku i Zagrebu, ugovorni partner A1-a za telekomunikacije i partner Canona za uredsku tehnologiju.",
      ogDescription:
        "Osječka tvrtka s uredima u Osijeku i Zagrebu: telekomunikacije i uredska tehnologija za poslovne korisnike.",
    },
    crumb: "O nama",
    heroTitle: "Dva dobavljača manje.",
    heroLead:
      "Telekomunikacije i uredska tehnologija obično se kupuju od dvije različite tvrtke. Kod nas se ne moraju.",
    who: "Tko smo",
    whoTitle: "Mala tvrtka koja radi s malim tvrtkama",
    lead: "Biz Up Team je osječka tvrtka. Poslujemo isključivo s poslovnim korisnicima i pokrivamo dva područja koja im oduzimaju nesrazmjerno mnogo vremena: telekomunikacije i uredski ispis.",
    p1: "Nismo operator i nismo proizvođač. Kao ugovorni partner A1-a savjetujemo tvrtke pri odabiru telekomunikacijskih usluga. Kao partner Canona isporučujemo, iznajmljujemo i održavamo printere, skenere i multifunkcijske uređaje.",
    p2: "Ta dva posla imaju više zajedničkog nego što se čini. Oba se kupuju rijetko, oba se ugovaraju na duže i oba se pokvare u najgorem trenutku. U oba slučaja najviše vrijedi to da imate koga nazvati.",
    figAlt: "Uredski prostor s radnim mjestima i opremom",
    figCaption: "Oprema, veze i podrška iza svakodnevnog rada",
    how: "Kako radimo",
    howTitle: "Prvo pitanja, pa tek onda ponuda",
    h1: "Svaki razgovor počinje istim koracima: pogledamo postojeće račune, brojila i to kako ured stvarno radi. Tek iz tih brojeva izlazi prijedlog. Uređaj koji je premalen jednako je loš izbor kao onaj koji je prevelik: prvi koči rad, drugi se plaća bez potrebe.",
    h2: "Ne prodajemo ono što je trenutno na skladištu. Ako procijenimo da vam postojeće rješenje već odgovara, to i kažemo. Takav razgovor donosi manje u tom mjesecu, ali čuva suradnju koja traje.",
    h3: "Nakon isporuke javljate se nama, a ne pozivnom centru. To je prednost koju mala tvrtka ima nad velikim dobavljačem i jedina koju vrijedi isticati.",
    quote: "Ovo nije kraj prodaje, ovo je početak partnerstva.",
    cite: "Iz Biz Up pozdravne kartice",
    partners: "Partnerstva",
    partnersTitle: "Dvije uloge, jasno razdvojene",
    partnersLead: "Važno nam je da se zna tko što radi, i vama i njima.",
    a1Role: "01 | Ugovorni partner",
    a1Text:
      "Savjetujemo poslovne korisnike pri odabiru telekomunikacijskih usluga i vodimo ih kroz proces. A1 je pružatelj usluge; naša je uloga da odaberete ono što vašoj tvrtki stvarno treba.",
    canonRole: "02 | Ovlašteni partner",
    canonText:
      "Isporučujemo, iznajmljujemo i održavamo Canon printere, skenere i multifunkcijske uređaje. Uz njih idu servis, automatska dostava tonera i rješenja za digitalizaciju dokumenata.",
    ctaTitle: "Pitajte nas što god vas zanima.",
    ctaLead: "Ne morate imati pripremljen popis zahtjeva. Dovoljno je opisati kako ured danas radi.",
  },
  en: {
    meta: {
      title: "About us, Osijek and Zagreb",
      description:
        "Biz Up Team is a company from Osijek with offices in Osijek and Zagreb: contract partner of A1 for telecommunications and Canon partner for office technology.",
      ogDescription:
        "A company from Osijek with offices in Osijek and Zagreb: telecommunications and office technology for business customers.",
    },
    crumb: "About us",
    heroTitle: "Two suppliers fewer.",
    heroLead:
      "Telecommunications and office technology are usually bought from two different companies. With us they do not have to be.",
    who: "Who we are",
    whoTitle: "A small company that works with small companies",
    lead: "Biz Up Team is a company from Osijek. We work exclusively with business customers and cover two areas that take up a disproportionate amount of their time: telecommunications and office printing.",
    p1: "We are not an operator and we are not a manufacturer. As a contract partner of A1 we advise companies on choosing telecommunications services. As a Canon partner we deliver, rent and maintain printers, scanners and multifunction devices.",
    p2: "The two jobs have more in common than it seems. Both are bought rarely, both are contracted for a longer period and both break at the worst possible moment. In both cases what matters most is having someone to call.",
    figAlt: "Office space with workstations and equipment",
    figCaption: "The equipment, connections and support behind everyday work",
    how: "How we work",
    howTitle: "Questions first, quote second",
    h1: "Every conversation starts with the same steps: we look at your current bills, meter readings and how the office really works. Only from those numbers does a proposal emerge. A device that is too small is as bad a choice as one that is too large: the first slows work down, the second is paid for without need.",
    h2: "We do not sell what happens to be in stock. If we judge that your existing solution already fits, we say so. A conversation like that earns less that month, but it keeps a relationship that lasts.",
    h3: "After delivery you call us, not a call centre. That is the advantage a small company has over a large supplier, and the only one worth stressing.",
    quote: "This is not the end of a sale, this is the start of a partnership.",
    cite: "From the Biz Up welcome card",
    partners: "Partnerships",
    partnersTitle: "Two roles, clearly separated",
    partnersLead: "It matters to us that it is clear who does what, for you and for them.",
    a1Role: "01 | Contract partner",
    a1Text:
      "We advise business customers on choosing telecommunications services and guide them through the process. A1 is the service provider; our role is to help you choose what your company really needs.",
    canonRole: "02 | Authorised partner",
    canonText:
      "We deliver, rent and maintain Canon printers, scanners and multifunction devices. They come with service, automatic toner delivery and document digitisation solutions.",
    ctaTitle: "Ask us whatever you like.",
    ctaLead: "You do not need a prepared list of requirements. It is enough to describe how your office works today.",
  },
};

export const aboutMeta = (lang: Lang) => pageMetadata({ lang, key: "about", ...copy[lang].meta });

export default function AboutView({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { site, uredi } = getSite(lang);

  return (
    <>
      <PageHero
        lang={lang}
        crumbs={[{ label: T.crumb }]}
        eyebrow={`${site.cities} · B2B`}
        title={T.heroTitle}
        lead={T.heroLead}
      />

      {/* ── Priča ── */}
      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionLabel>{T.who}</SectionLabel>
                <h2 className="t-h2 mt-7 max-w-[12ch]">{T.whoTitle}</h2>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={90}>
                <p className="t-lead text-[var(--text)]">{T.lead}</p>

                <div className="mt-8 flex max-w-[var(--measure)] flex-col gap-5">
                  <p className="t-body">{T.p1}</p>
                  <p className="t-body">{T.p2}</p>
                </div>

                {/* Dvije lokacije, pa „lokalno" ne znači samo Slavonija. */}
                <dl className="mt-12 grid gap-px border-t border-[var(--line-strong)] sm:grid-cols-2">
                  {uredi.map((u) => (
                    <div key={u.id} className="pt-6">
                      <dt className="t-label text-[var(--muted)]">{u.label}</dt>
                      <dd className="mt-3 text-[1.0625rem] leading-relaxed text-[var(--text-2)]">
                        {adresaLinije(u).map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>

          <Figure
            className="mt-20 sm:mt-24"
            src={images.office}
            alt={T.figAlt}
            caption={T.figCaption}
            ratio="21 / 9"
            sizes="(min-width: 1344px) 1216px, 100vw"
          />
        </div>
      </section>

      {/* ── Kako radimo ── */}
      <section className="section bg-[var(--paper-warm)]">
        <div className="shell">
          <Reveal>
            <SectionLabel>{T.how}</SectionLabel>
            <h2 className="t-h2 mt-7 max-w-[18ch]">{T.howTitle}</h2>
          </Reveal>

          <div className="mt-16 grid gap-y-12 sm:mt-20 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-7">
              <Reveal delay={70}>
                <div className="flex max-w-[var(--measure)] flex-col gap-5">
                  <p className="t-body">{T.h1}</p>
                  <p className="t-body">{T.h2}</p>
                  <p className="t-body">{T.h3}</p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={140}>
                <figure className="border-l-2 border-[var(--red)] pl-6">
                  <blockquote className="t-h3 max-w-[22ch] text-balance">{T.quote}</blockquote>
                  <figcaption className="t-label mt-4 text-[var(--muted)]">{T.cite}</figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partnerstva ── */}
      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <Reveal>
            <div className="grid gap-y-6 border-t border-[var(--line-strong)] pt-10 lg:grid-cols-12 lg:gap-x-16">
              <div className="lg:col-span-5">
                <SectionLabel>{T.partners}</SectionLabel>
                <h2 className="t-h2 mt-6 max-w-[13ch]">{T.partnersTitle}</h2>
              </div>
              <p className="t-lead lg:col-span-6 lg:col-start-7 lg:self-end">{T.partnersLead}</p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-px border-t border-[var(--line-strong)] sm:mt-16 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col py-10 lg:border-r lg:border-[var(--line)] lg:pr-12">
                <span className="t-label text-[var(--red-on-light)]">{T.a1Role}</span>
                <h3 className="t-h2 mt-5">A1</h3>
                <p className="t-body mt-6 max-w-[42ch]">{T.a1Text}</p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="flex h-full flex-col py-10 lg:pl-12">
                <span className="t-label text-[var(--red-on-light)]">{T.canonRole}</span>
                <h3 className="t-h2 mt-5">Canon</h3>
                <p className="t-body mt-6 max-w-[42ch]">{T.canonText}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} />
    </>
  );
}
