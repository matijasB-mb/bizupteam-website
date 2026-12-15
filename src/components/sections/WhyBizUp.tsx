import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { getSite } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

const copy = {
  hr: {
    label: "Zašto Biz Up",
    title: "Vaše pogodnosti kao Biz Up partnera",
    lead: "Ništa od ovoga nije obećanje za budućnost: to je način na koji radimo sa svakim klijentom od prvog dana.",
  },
  en: {
    label: "Why Biz Up",
    title: "Your benefits as a Biz Up partner",
    lead: "None of this is a promise for the future: it is how we work with every client from day one.",
  },
} satisfies Record<Lang, Record<string, string>>;

/**
 * Four reasons, set as an indexed list rather than icon cards.
 * The numbering is real structure here — it mirrors the four benefits the
 * client already lists on the printed card, in the same order.
 */
export default function WhyBizUp({ lang }: { lang: Lang }) {
  const T = copy[lang];
  const { prednosti } = getSite(lang);

  return (
    <section id="zasto" className="section bg-[var(--paper)]">
      <div className="shell">
        <Reveal>
          <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-16">
            <div className="lg:col-span-5">
              <SectionLabel>{T.label}</SectionLabel>
              <h2 className="t-h2 mt-7 max-w-[15ch]">{T.title}</h2>
            </div>
            <p className="t-lead lg:col-span-6 lg:col-start-7 lg:self-end">{T.lead}</p>
          </div>
        </Reveal>

        <ul className="mt-16 border-t border-[var(--line)] sm:mt-20">
          {prednosti.map((item, i) => (
            <Reveal as="li" key={item.index} delay={i * 70}>
              <div className="group grid gap-y-3 border-b border-[var(--line)] py-8 transition-colors duration-500 hover:bg-[var(--paper-warm)] sm:grid-cols-12 sm:items-baseline sm:gap-x-8 sm:py-10 lg:py-12">
                <span
                  className="t-label text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--red-on-light)] sm:col-span-1"
                  aria-hidden="true"
                >
                  {item.index}
                </span>
                <h3 className="t-h2 sm:col-span-5 lg:col-span-4">{item.title}</h3>
                <p className="t-body max-w-[52ch] sm:col-span-6 lg:col-span-6 lg:col-start-7">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
