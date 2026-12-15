import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/ui/CTABand";
import Team from "@/components/sections/Team";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { getSite } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { adresaRedak, contact } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const copy = {
  hr: {
    meta: {
      title: "Tim",
      description:
        "Ljudi iza Biz Up Teama: kontakti za telekomunikacijske usluge, Canon opremu i tehničku podršku. Uredi u Osijeku i Zagrebu.",
      ogDescription: "Tehnologija je važna. Ljudi koji stoje iza nje još su važniji.",
    },
    crumb: "Tim",
    eyebrow: "Naš tim",
    title: "Ljudi iza rješenja.",
    lead: "Tehnologija je važna. Ljudi koji stoje iza nje još su važniji. Kod nas znate koga zovete i tko vam odgovara.",
    who: "Kome se javiti",
    whoTitle: "Ako niste sigurni, nazovite centralu",
    whoLead:
      "Ne morate pogoditi pravu osobu iz prve. Jedan poziv na centralu i preusmjerimo vas onome tko vam može odgovoriti.",
    phone: "Telefon",
    email: "E-mail",
    ctaTitle: "Trebate nekoga tko poznaje vaš ured?",
    ctaLead: "Javite se i dogovorimo kratak razgovor, bez obveze i bez pripreme s vaše strane.",
  },
  en: {
    meta: {
      title: "Team",
      description:
        "The people behind Biz Up Team: contacts for telecommunications services, Canon equipment and technical support. Offices in Osijek and Zagreb.",
      ogDescription: "Technology matters. The people behind it matter even more.",
    },
    crumb: "Team",
    eyebrow: "Our team",
    title: "The people behind the solutions.",
    lead: "Technology matters. The people behind it matter even more. With us you know who you are calling and who is answering.",
    who: "Who to contact",
    whoTitle: "If you are not sure, call the main line",
    whoLead:
      "You do not have to guess the right person the first time. One call to the main line and we put you through to whoever can answer.",
    phone: "Phone",
    email: "E-mail",
    ctaTitle: "Need someone who knows your office?",
    ctaLead: "Get in touch and we will arrange a short conversation, with no obligation and no preparation on your side.",
  },
};

export const teamMeta = (lang: Lang) => pageMetadata({ lang, key: "team", ...copy[lang].meta });

export default function TeamView({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { uredi } = getSite(lang);

  return (
    <>
      <PageHero lang={lang} crumbs={[{ label: T.crumb }]} eyebrow={T.eyebrow} title={T.title} lead={T.lead} />

      {/* Reuses the homepage section without its own intro, so the two pages
          stay in sync and the heading is not said twice. */}
      <Team lang={lang} showIntro={false} />

      <section className="section bg-[var(--paper)]">
        <div className="shell">
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>{T.who}</SectionLabel>
                <h2 className="t-h2 mt-7 max-w-[14ch]">{T.whoTitle}</h2>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={90}>
                <p className="t-lead text-[var(--text)]">{T.whoLead}</p>
                <dl className="mt-10 border-t border-[var(--line-strong)]">
                  <div className="flex items-baseline justify-between gap-6 border-b border-[var(--line)] py-5">
                    <dt className="t-label text-[var(--muted)]">{T.phone}</dt>
                    <dd>
                      <a
                        href={contact.phoneHref}
                        className="text-[1.0625rem] tabular-nums transition-colors duration-300 hover:text-[var(--red-on-light)]"
                      >
                        {contact.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6 border-b border-[var(--line)] py-5">
                    <dt className="t-label text-[var(--muted)]">{T.email}</dt>
                    <dd>
                      <a
                        href={contact.emailHref}
                        className="break-all text-[1.0625rem] transition-colors duration-300 hover:text-[var(--red-on-light)]"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                  {uredi.map((u, i) => (
                    <div
                      key={u.id}
                      className={`flex items-baseline justify-between gap-6 py-5 ${
                        i < uredi.length - 1 ? "border-b border-[var(--line)]" : ""
                      }`}
                    >
                      <dt className="t-label text-[var(--muted)]">{u.city}</dt>
                      <dd className="text-right text-[1.0625rem]">{adresaRedak(u)}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTABand lang={lang} title={T.ctaTitle} lead={T.ctaLead} />
    </>
  );
}
