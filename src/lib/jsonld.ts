/**
 * Strukturirani podaci.
 *
 * Isto pravilo kao u site.ts: u graf ide samo ono što je potvrđeno. Nema
 * `priceRange`, nema `openingHours`, nema `aggregateRating` — Google te
 * oznake rado prikaže, ali netočan podatak u njima je gori nego nikakav.
 *
 * Graf ima jedan `Organization` i po jedan `LocalBusiness` za svaki ured,
 * povezan preko `branchOf`. Isti identifikatori (@id) koriste se na obje
 * jezične inačice, pa tražilica vidi jednu tvrtku s dvije jezične inačice
 * stranice, a ne dvije tvrtke. Opisi i nazivi su po jeziku.
 */

import { getSite } from "@/lib/content";
import { path, type Lang } from "@/lib/i18n";
import { contact, site, uredi, type Ured } from "@/lib/site";
import { ui } from "@/lib/text";

const ORG = `${site.url}/#organization`;
const WEBSITE = `${site.url}/#website`;

const abs = (p: string) => `${site.url}${p}`;

function postalAddress(u: Ured) {
  return {
    "@type": "PostalAddress",
    streetAddress: u.street,
    addressLocality: u.city,
    ...(u.postal ? { postalCode: u.postal } : {}),
    addressCountry: "HR",
  };
}

function branch(u: Ured) {
  return {
    "@type": "LocalBusiness",
    "@id": `${site.url}/#ured-${u.id}`,
    name: `${site.legalName} | ${u.city}`,
    branchOf: { "@id": ORG },
    url: site.url,
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    image: `${site.url}/opengraph-image.png`,
    address: postalAddress(u),
    areaServed: "HR",
  };
}

const KNOWS: Record<Lang, string[]> = {
  hr: [
    "Najam printera",
    "Canon multifunkcijski uređaji",
    "Poslovne telekomunikacije",
    "Digitalizacija dokumenata",
  ],
  en: [
    "Printer rental",
    "Canon multifunction devices",
    "Business telecommunications",
    "Document digitisation",
  ],
};

export function siteGraph(lang: Lang) {
  const s = getSite(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG,
        name: site.legalName,
        alternateName: site.name,
        taxID: site.oib,
        url: site.url,
        logo: `${site.url}/brand/logo-biz-up.png`,
        description: s.site.description,
        telephone: contact.phoneHref.replace("tel:", ""),
        email: contact.email,
        address: postalAddress(uredi.find((u) => u.hq)!),
        location: uredi.map((u) => ({ "@id": `${site.url}/#ured-${u.id}` })),
        areaServed: "HR",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: contact.phoneHref.replace("tel:", ""),
            email: contact.email,
            areaServed: "HR",
            availableLanguage: "hr",
          },
        ],
        knowsAbout: KNOWS[lang],
      },
      ...uredi.map(branch),
      {
        "@type": "WebSite",
        "@id": WEBSITE,
        url: site.url,
        name: site.name,
        inLanguage: ["hr-HR", "en"],
        publisher: { "@id": ORG },
      },
    ],
  };
}

/**
 * BreadcrumbList iz istih mrvica koje stranica i prikazuje — ne postoji
 * drugi popis koji bi se mogao razići s onim što korisnik vidi.
 */
export function breadcrumbGraph(
  crumbs: { label: string; href?: string }[],
  lang: Lang,
) {
  const items = [{ label: ui[lang].home, href: path("home", lang) }, ...crumbs];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: abs(c.href) } : {}),
    })),
  };
}

const SERVICE_TYPE: Record<Lang, Record<"telekom" | "canon", string>> = {
  hr: {
    telekom: "Savjetovanje o poslovnim telekomunikacijama (ugovorni partner A1-a)",
    canon: "Najam i prodaja uredskih uređaja (partner Canona)",
  },
  en: {
    telekom: "Business telecommunications advice (contract partner of A1)",
    canon: "Rental and sale of office devices (Canon partner)",
  },
};

/**
 * Service za stranicu usluge. Pružatelj je organizacija iz grafa u layoutu
 * (@id), pa se ne ponavlja adresa i telefon. Opis je isti kao meta opis —
 * jedan izvor, ne dva teksta koja se mogu razići.
 */
export function serviceGraph(
  u: {
    slug: Parameters<typeof path>[0];
    title: string;
    metaDescription: string;
    grupa: "telekom" | "canon";
  },
  lang: Lang,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: u.title,
    description: u.metaDescription,
    url: abs(path(u.slug, lang)),
    inLanguage: lang === "en" ? "en" : "hr-HR",
    serviceType: SERVICE_TYPE[lang][u.grupa],
    provider: { "@id": ORG },
    areaServed: { "@type": "Country", name: lang === "en" ? "Croatia" : "Hrvatska" },
    audience: {
      "@type": "BusinessAudience",
      name: lang === "en" ? "Business customers" : "Poslovni korisnici",
    },
  };
}
