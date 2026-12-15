import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/ui/CTABand";
import Figure from "@/components/ui/Figure";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { path, type Lang } from "@/lib/i18n";
import { images } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

/* Each reason is written as an argument with a cost attached, not as a claim. */
const copy = {
  hr: {
    meta: {
      title: "Zašto Biz Up",
      description:
        "Jedan partner za telekomunikacije i uredsku tehnologiju, podrška iz Osijeka i Zagreba, servis s dogovorenim rokom odziva i predvidivi mjesečni troškovi.",
      ogDescription: "Jedan partner za telekomunikacije i uredsku tehnologiju, s podrškom iz Osijeka i Zagreba.",
    },
    crumb: "Zašto Biz Up",
    eyebrow: "Vaše pogodnosti kao Biz Up partnera",
    title: "Šest razloga, svaki s brojkom iza sebe.",
    lead: "Ništa od ovoga nije obećanje za budućnost: to je način na koji radimo sa svakim klijentom od prvog dana.",
    razlozi: [
      {
        n: "01",
        t: "Jedan partner",
        lead: "Dva ugovora manje, dva broja manje, dvije eskalacije manje.",
        body: "Kada telekomunikacije i uredsku opremu vodi ista tvrtka, nestaje prostor u kojem se dva dobavljača prebacuju odgovornost. Nema pitanja je li problem u vezi ili u uređaju. Netko ga jednostavno riješi.",
      },
      {
        n: "02",
        t: "Dvije lokacije",
        lead: "Uredi u Osijeku i Zagrebu, pa dolazak nije logistički projekt.",
        body: "Sjedište nam je u Osijeku, a drugi ured u Zagrebu, pa pokrivamo i istok i sjeverozapad zemlje. Poznajemo tržišta na kojima poslujete i dolazimo kada treba doći. Za servis uredske opreme to je razlika između istog dana i sljedećeg tjedna.",
      },
      {
        n: "03",
        t: "Servis s rokom",
        lead: "Rok odziva zapisan u ugovoru, ne obećan u razgovoru.",
        body: "Paketi najma nose dogovoren rok odziva: osam sati, u najvišem paketu četiri, uz zamjenski uređaj isti dan. To je broj koji možete planirati, a ne otvoren kraj.",
      },
      {
        n: "04",
        t: "Trošak koji se ne mijenja",
        lead: "Mjesečni iznos umjesto niza nepredvidivih računa.",
        body: "Najam znači jedan iznos u kojem su uređaj, servis i toner. Automatska dostava tonera po brojilu uklanja i onaj trošak koji obično iskoči u najgorem trenutku.",
      },
      {
        n: "05",
        t: "Prijedlog prema brojevima",
        lead: "Prvo pogledamo koliko stvarno ispisujete.",
        body: "Uređaj biramo iz brojila i računa, ne iz kataloga. Ako procijenimo da vam postojeće rješenje već odgovara, to i kažemo. Takav razgovor donosi manje u tom mjesecu, ali čuva suradnju.",
      },
      {
        n: "06",
        t: "Suradnja koja traje",
        lead: "Isporuka je početak, a ne kraj posla.",
        body: "Uređaji koje iznajmljujemo ostaju naša odgovornost cijelo vrijeme trajanja ugovora. To nas drži zainteresiranima za to da rade, i nakon što je račun plaćen.",
      },
    ],
    behind: "Iza svega toga",
    behindTitle: "Na kraju ipak zovete čovjeka",
    behindText:
      "Svaka od gornjih šest točaka svodi se na isto: kada nešto zapne, znate koga zvati i ta osoba zna vaš ured. To je jedina prednost koju veliki dobavljač teško može kopirati.",
    meet: "Upoznajte tim",
    figAlt: "Tim za zajedničkim stolom radi na prijenosnim računalima",
    ctaTitle: "Provjerite nas na jednom uređaju.",
    ctaLead: "Ne morate premjestiti cijeli ured odjednom. Počnite s jednim uređajem i vidite kako izgleda suradnja.",
  },
  en: {
    meta: {
      title: "Why Biz Up",
      description:
        "One partner for telecommunications and office technology, support from Osijek and Zagreb, service with an agreed response time and predictable monthly costs.",
      ogDescription: "One partner for telecommunications and office technology, with support from Osijek and Zagreb.",
    },
    crumb: "Why Biz Up",
    eyebrow: "Your benefits as a Biz Up partner",
    title: "Six reasons, each with a figure behind it.",
    lead: "None of this is a promise for the future: it is how we work with every client from day one.",
    razlozi: [
      {
        n: "01",
        t: "One partner",
        lead: "Two contracts fewer, two phone numbers fewer, two escalations fewer.",
        body: "When the same company looks after telecommunications and office equipment, there is no room for two suppliers to pass responsibility between them. There is no question of whether the problem is in the connection or in the device. Someone simply solves it.",
      },
      {
        n: "02",
        t: "Two locations",
        lead: "Offices in Osijek and Zagreb, so a visit is not a logistics project.",
        body: "Our headquarters are in Osijek and our second office is in Zagreb, so we cover both the east and the north-west of the country. We know the markets you work in and we come when we need to. For office equipment service, that is the difference between the same day and next week.",
      },
      {
        n: "03",
        t: "Service with a deadline",
        lead: "A response time written into the contract, not promised in conversation.",
        body: "Rental packages carry an agreed response time: eight hours, and four in the top package, with a replacement device the same day. It is a number you can plan around, not an open end.",
      },
      {
        n: "04",
        t: "A cost that does not change",
        lead: "One monthly amount instead of a series of unpredictable bills.",
        body: "Rental means one amount that covers the device, service and toner. Automatic toner delivery based on the meter removes the cost that usually appears at the worst moment.",
      },
      {
        n: "05",
        t: "A proposal based on numbers",
        lead: "First we look at how much you really print.",
        body: "We choose the device from meter readings and bills, not from a catalogue. If we judge that your existing solution already fits, we say so. A conversation like that earns less that month, but it keeps the relationship.",
      },
      {
        n: "06",
        t: "A relationship that lasts",
        lead: "Delivery is the start of the job, not the end.",
        body: "The devices we rent remain our responsibility for the whole duration of the contract. That keeps us interested in making sure they work, even after the invoice has been paid.",
      },
    ],
    behind: "Behind all of it",
    behindTitle: "In the end, you still call a person",
    behindText:
      "Each of the six points above comes down to the same thing: when something goes wrong, you know who to call and that person knows your office. It is the one advantage a large supplier finds hard to copy.",
    meet: "Meet the team",
    figAlt: "A team working on laptops around a shared table",
    ctaTitle: "Try us on a single device.",
    ctaLead: "You do not have to move the whole office at once. Start with one device and see what working together looks like.",
  },
};

export const whyMeta = (lang: Lang) => pageMetadata({ lang, key: "why", ...copy[lang].meta });

export default function WhyView({ lang }: { lang: Lang }) {
  const T = copy[lang];

  return (
    <>
      <PageHero lang={lang} crumbs={[{ label: T.crumb }]} eyebrow={T.eyebrow} title={T.title} lead={T.lead} />

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <ol className="border-t border-[var(--line-strong)]">
            {T.razlozi.map((r, i) => (
              <Reveal as="li" key={r.n} delay={i * 60}>
                <article className="group grid gap-y-5 border-b border-[var(--line)] py-12 transition-colors duration-500 hover:bg-[var(--paper-warm)] lg:grid-cols-12 lg:gap-x-16 lg:py-16">
                  <div className="lg:col-span-4">
                    <span
                      className="t-numeral block text-[var(--line-strong)] transition-colors duration-500 group-hover:text-[var(--red)]/25"
                      aria-hidden="true"
                    >
                      {r.n}
                    </span>
                    <h2 className="t-h2 mt-6 max-w-[12ch]">{r.t}</h2>
                  </div>

                  <div className="lg:col-span-7 lg:col-start-6 lg:self-end">
                    <p className="t-lead max-w-[40ch] text-[var(--text)]">{r.lead}</p>
                    <p className="t-body mt-5 max-w-[52ch]">{r.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Ljudi ── */}
      <section className="section bg-[var(--paper-warm)]">
        <div className="shell">
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>{T.behind}</SectionLabel>
                <h2 className="t-h2 mt-7 max-w-[13ch]">{T.behindTitle}</h2>
                <p className="t-body mt-8 max-w-[42ch]">{T.behindText}</p>
                <Link
                  href={path("team", lang)}
                  className="group mt-9 inline-flex items-center gap-2.5 border-b border-[var(--line-strong)] pb-1.5 text-[0.9375rem] font-medium transition-colors duration-300 hover:border-[var(--red)] hover:text-[var(--red-on-light)]"
                >
                  {T.meet}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Figure
                src={images.teamWorking}
                alt={T.figAlt}
                ratio="4 / 3"
                sizes="(min-width: 1024px) 46vw, 100vw"
                delay={80}
              />
            </div>
          </div>
        </div>
      </section>

      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} />
    </>
  );
}
