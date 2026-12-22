import type { Lang } from "@/lib/i18n";
import { contact } from "@/lib/site";

const copy = {
  hr: { label: "Glavni kontakt", role: "menadžer" },
  en: { label: "Main contact", role: "manager" },
};

/** Glavni broj s imenom osobe, veći od ostalih podataka. Za tamne sekcije. */
export default function MainContact({ lang, className = "" }: { lang: Lang; className?: string }) {
  const T = copy[lang];

  return (
    <div className={className}>
      <p className="t-label text-[var(--red-on-dark)]">{T.label}</p>
      <a
        href={contact.phoneHref}
        className="t-h3 mt-3 inline-block whitespace-nowrap py-1 tabular-nums text-white transition-colors duration-300 hover:text-[var(--red-on-dark)]"
      >
        {contact.phone}
      </a>
      <p className="mt-1 text-white/70">
        {contact.person}, {T.role}
      </p>
    </div>
  );
}
