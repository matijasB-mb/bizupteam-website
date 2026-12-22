import Link from "next/link";
import Wordmark from "@/components/ui/Wordmark";
import { CookieSettingsButton } from "@/components/ui/CookieConsent";
import { getSite, getUsluge } from "@/lib/content";
import { path, type Lang } from "@/lib/i18n";
import { contact } from "@/lib/site";

const linkClass =
  "inline-block py-1.5 text-sm text-white/70 transition-colors duration-300 hover:text-[var(--red-on-dark)]";

const legalLink =
  "underline underline-offset-4 transition-colors duration-300 hover:text-[var(--red-on-dark)]";

const copy = {
  hr: {
    home: "Biz Up Team | početna",
    blurb: "Ugovorni partner A1-a za telekomunikacijske usluge i partner Canona za uredsku tehnologiju.",
    pagesNav: "Podnožje: stranica",
    pages: "Stranica",
    servicesNav: "Podnožje: usluge",
    contact: "Kontakt",
    rights: "Sva prava pridržana.",
    privacy: "Izjava o privatnosti",
    terms: "Uvjeti korištenja",
    cookies: "Postavke kolačića",
    marks: "A1 i Canon su zaštitni znakovi svojih vlasnika. Biz Up Team je njihov partner.",
  },
  en: {
    home: "Biz Up Team | home",
    blurb: "Contract partner of A1 for telecommunications services and Canon partner for office technology.",
    pagesNav: "Footer: pages",
    pages: "Pages",
    servicesNav: "Footer: services",
    contact: "Contact",
    rights: "All rights reserved.",
    privacy: "Privacy policy",
    terms: "Terms of use",
    cookies: "Cookie settings",
    marks: "A1 and Canon are trademarks of their owners. Biz Up Team is their partner.",
  },
} satisfies Record<Lang, Record<string, string>>;

export default function Footer({ lang }: { lang: Lang }) {
  const year = new Date().getFullYear();
  const { site, nav, uredi, adresaRedak } = getSite(lang);
  const { grupe, uslugeUGrupi } = getUsluge(lang);
  const T = copy[lang];

  return (
    <footer className="bg-[var(--ink)] text-white">
      <div className="shell">
        <div className="grid gap-y-12 border-t border-white/12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-12">
          <div className="sm:col-span-2 lg:col-span-3">
            <Link href={path("home", lang)} aria-label={T.home}>
              <Wordmark className="text-white" />
            </Link>
            <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-white/60">
              {T.blurb} {site.cities}.
            </p>
          </div>

          <nav aria-label={T.pagesNav} className="lg:col-span-2 lg:col-start-5">
            <p className="t-label text-white/55">{T.pages}</p>
            <ul className="mt-4 flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link href={path(item.key, lang) + (item.hash ? `#${item.hash}` : "")} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={T.servicesNav} className="lg:col-span-3 lg:col-start-7">
            {grupe.map((g, i) => (
              <div key={g.id} className={i > 0 ? "mt-6" : ""}>
                <p className="t-label text-white/55">{g.label}</p>
                <ul className="mt-4 flex flex-col gap-1">
                  {uslugeUGrupi(g.id).map((u) => (
                    <li key={u.slug}>
                      <Link href={path(u.slug, lang)} className={linkClass}>
                        {u.nav}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <address className="not-italic lg:col-span-3 lg:col-start-10">
            <p className="t-label text-white/55">{T.contact}</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-white/70">
              {uredi.map((u) => (
                <li key={u.id} className="pt-1">
                  {adresaRedak(u)}
                </li>
              ))}
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-block py-1 tabular-nums transition-colors duration-300 hover:text-[var(--red-on-dark)]"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="inline-block py-1 transition-colors duration-300 hover:text-[var(--red-on-dark)]"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/12 py-7 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          {/* legalName already ends in "d.o.o." — a full stop here would double it. */}
          <p>
            © {year} {site.legalName} | OIB {site.oib} | {T.rights} |{" "}
            <Link href={path("privacy", lang)} className={legalLink}>
              {T.privacy}
            </Link>{" "}
            |{" "}
            <Link href={path("terms", lang)} className={legalLink}>
              {T.terms}
            </Link>{" "}
            |{" "}
            <CookieSettingsButton label={T.cookies} className={legalLink} />
          </p>
          <p>{T.marks}</p>
        </div>
      </div>
    </footer>
  );
}
