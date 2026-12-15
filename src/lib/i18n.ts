/**
 * Jezici i adrese.
 *
 * Hrvatski je zadani jezik i ostaje na korijenu (`/o-nama/`); engleski živi
 * pod `/en/` s engleskim nazivima stranica (`/en/about-us/`). Engleske adrese
 * nisu prijevod hrvatskih nego prave engleske riječi — tako ih čitaju i ljudi
 * i tražilice.
 *
 * Svaka stranica ima ključ. Iz ključa i jezika dobije se adresa, a iz adrese
 * se može naći ista stranica na drugom jeziku (prekidač jezika, hreflang,
 * sitemap). Dodavanje stranice znači jedan redak ovdje.
 */

export type Lang = "hr" | "en";
export const langs: readonly Lang[] = ["hr", "en"];
export const defaultLang: Lang = "hr";

export type RouteKey =
  | "home"
  | "about"
  | "services"
  | "a1-telekomunikacije"
  | "a3-kolor"
  | "a3-monokromatski"
  | "a4-kolor"
  | "a4-monokromatski"
  | "najam-printera"
  | "why"
  | "team"
  | "contact"
  | "privacy"
  | "terms";

export const routes: Record<RouteKey, Record<Lang, string>> = {
  home: { hr: "/", en: "/en/" },
  about: { hr: "/o-nama/", en: "/en/about-us/" },
  services: { hr: "/usluge/", en: "/en/services/" },
  "a1-telekomunikacije": {
    hr: "/usluge/a1-telekomunikacije/",
    en: "/en/services/a1-telecommunications/",
  },
  "a3-kolor": { hr: "/usluge/a3-kolor/", en: "/en/services/a3-colour/" },
  "a3-monokromatski": {
    hr: "/usluge/a3-monokromatski/",
    en: "/en/services/a3-black-and-white/",
  },
  "a4-kolor": { hr: "/usluge/a4-kolor/", en: "/en/services/a4-colour/" },
  "a4-monokromatski": {
    hr: "/usluge/a4-monokromatski/",
    en: "/en/services/a4-black-and-white/",
  },
  "najam-printera": {
    hr: "/usluge/najam-printera/",
    en: "/en/services/printer-rental/",
  },
  why: { hr: "/zasto-biz-up/", en: "/en/why-biz-up/" },
  team: { hr: "/tim/", en: "/en/team/" },
  contact: { hr: "/kontakt/", en: "/en/contact/" },
  privacy: { hr: "/privatnost/", en: "/en/privacy/" },
  terms: { hr: "/uvjeti-koristenja/", en: "/en/terms/" },
};

export const routeKeys = Object.keys(routes) as RouteKey[];

/** Adresa stranice na zadanom jeziku, uvijek sa završnom kosom crtom. */
export function path(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

const normalise = (p: string) => (p.endsWith("/") ? p : p + "/");

/** Ključ stranice za neku adresu, na bilo kojem jeziku. */
export function keyOfPath(pathname: string): RouteKey | undefined {
  const p = normalise(pathname.split(/[?#]/)[0] || "/");
  return routeKeys.find((k) => langs.some((l) => routes[k][l] === p));
}

/** Jezik kojem adresa pripada. */
export function langOfPath(pathname: string): Lang {
  return normalise(pathname).startsWith("/en/") || pathname === "/en" ? "en" : "hr";
}

/** Ista stranica na drugom jeziku; ako je nema, naslovnica tog jezika. */
export function switchPath(pathname: string, to: Lang): string {
  const key = keyOfPath(pathname);
  return key ? routes[key][to] : routes.home[to];
}

/** Oznaka za Open Graph (`og:locale`). */
export const ogLocale: Record<Lang, string> = { hr: "hr_HR", en: "en_GB" };

/** Oznaka za strukturirane podatke i hreflang. */
export const htmlLang: Record<Lang, string> = { hr: "hr", en: "en" };
