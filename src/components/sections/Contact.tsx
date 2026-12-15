import SectionLabel from "@/components/ui/SectionLabel";
import ContactForm from "@/components/ui/ContactForm";
import { getSite } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { adresaLinije, contact } from "@/lib/site";

const copy = {
  hr: {
    label: "Kontakt",
    title: "Razgovarajmo o vašem poslovanju.",
    lead: "Recite nam čime se bavite i što vas trenutno koči. Javljamo se s konkretnim prijedlogom, bez obveze.",
    phone: "Telefon",
    email: "E-mail",
  },
  en: {
    label: "Contact",
    title: "Let's talk about your business.",
    lead: "Tell us what you do and what is holding you back right now. We come back with a concrete proposal, with no obligation.",
    phone: "Phone",
    email: "E-mail",
  },
};

/**
 * Homepage contact section. The form itself now lives in ui/ContactForm so the
 * dedicated /kontakt page shares one implementation of validation, the honeypot
 * and the API contract — this section renders it without the service picker,
 * exactly as it looked before the split.
 */
export default function Contact({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { site, uredi } = getSite(lang);

  return (
    <section id="kontakt" className="section bg-[var(--ink)] text-white">
      <div className="shell">
        <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <SectionLabel tone="paper">{T.label}</SectionLabel>
            <h2 className="t-h2 mt-7 max-w-[13ch] text-white">{T.title}</h2>
            <p className="t-lead mt-7 max-w-[42ch] text-white/60">{T.lead}</p>

            <dl className="mt-14 grid gap-px border-t border-white/12 sm:grid-cols-2 lg:grid-cols-1">
              {uredi.map((u) => (
                <div key={u.id} className="pt-6 lg:border-b lg:border-white/12 lg:pb-6">
                  <dt className="t-label text-white/55">{u.label}</dt>
                  <dd className="mt-3 text-white/85">
                    {adresaLinije(u).map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
              <div className="pt-6 lg:border-b lg:border-white/12 lg:pb-6">
                <dt className="t-label text-white/55">{T.phone}</dt>
                <dd className="mt-3">
                  <a
                    href={contact.phoneHref}
                    className="inline-block py-1 tabular-nums text-white/85 transition-colors duration-300 hover:text-[var(--red-on-dark)]"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>
              <div className="pt-6">
                <dt className="t-label text-white/55">{T.email}</dt>
                <dd className="mt-3">
                  <a
                    href={contact.emailHref}
                    className="inline-block py-1 text-white/85 transition-colors duration-300 hover:text-[var(--red-on-dark)]"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
            </dl>

            <p className="mt-8 text-sm tabular-nums text-white/55">
              {site.legalName} · OIB {site.oib}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm lang={lang} serviceOptions={[]} />
          </div>
        </div>
      </div>
    </section>
  );
}
