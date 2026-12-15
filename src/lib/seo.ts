import type { Metadata } from "next";
import { langs, ogLocale, path, type Lang, type RouteKey } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * Sve što tražilice i društvene mreže čitaju iz <head>-a, na jednom mjestu.
 *
 * Stranica se uvijek predstavlja kao bizupteam.hr: canonical, sitemap, OG i
 * strukturirani podaci koriste site.url, bez obzira na to gdje je build
 * objavljen. Svaka stranica navodi svoju drugojezičnu inačicu (hreflang), a
 * hrvatska je x-default.
 */

const OG_IMAGE: Record<Lang, { url: string; alt: string }> = {
  hr: {
    url: "/opengraph-image.png",
    alt: "Biz Up Team | telekomunikacije i uredska tehnologija za poslovne korisnike, Osijek i Zagreb",
  },
  en: {
    url: "/og-en.png",
    alt: "Biz Up Team | telecommunications and office technology for business customers, Osijek and Zagreb",
  },
};

export const ogImage = (lang: Lang) => ({ ...OG_IMAGE[lang], width: 1200, height: 630 });

export function og({
  title,
  description,
  url,
  lang,
}: {
  title: string;
  description: string;
  url: string;
  lang: Lang;
}) {
  return {
    type: "website" as const,
    locale: ogLocale[lang],
    siteName: site.name,
    title,
    description,
    url,
    images: [ogImage(lang)],
  };
}

/** hreflang za stranicu: obje inačice + x-default na hrvatsku. */
export function languageAlternates(key: RouteKey) {
  return {
    hr: path(key, "hr"),
    en: path(key, "en"),
    "x-default": path(key, "hr"),
  };
}

export function pageMetadata({
  lang,
  key,
  title,
  description,
  ogDescription,
}: {
  lang: Lang;
  key: RouteKey;
  /** Bez imena tvrtke: nastavak " | Biz Up Team" dodaje predložak u layoutu. */
  title: string;
  description: string;
  ogDescription?: string;
}): Metadata {
  const url = path(key, lang);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(key) },
    openGraph: og({
      title: `${title} | ${site.name}`,
      description: ogDescription ?? description,
      url,
      lang,
    }),
  };
}

const ROOT = {
  hr: {
    title: "Najam Canon printera i A1 poslovne usluge",
    ogTitle: `${site.name} | Telekomunikacije i uredska tehnologija`,
    description:
      "Biz Up Team: partner A1-a za telekomunikacijske usluge i partner Canona za najam i prodaju printera, skenera te cloud rješenja za urede. Osijek i Zagreb.",
    keywords: [
      "najam printera Osijek",
      "najam printera Zagreb",
      "Canon printeri Osijek",
      "Canon multifunkcijski uređaji",
      "A1 poslovne usluge",
      "poslovne telekomunikacije",
      "uredska tehnologija",
      "najam fotokopirnih uređaja",
      "Biz Up Team",
    ],
  },
  en: {
    title: "Canon printer rental and A1 business services",
    ogTitle: `${site.name} | Telecommunications and office technology`,
    description:
      "Biz Up Team: A1 partner for telecommunications and Canon partner for renting and selling printers, scanners and cloud solutions for offices. Osijek and Zagreb.",
    keywords: [
      "printer rental Osijek",
      "printer rental Zagreb",
      "Canon printers Croatia",
      "Canon multifunction devices",
      "A1 business services",
      "business telecommunications",
      "office technology",
      "photocopier rental",
      "Biz Up Team",
    ],
  },
} satisfies Record<Lang, object>;

/**
 * Smije li se ova inačica stranice indeksirati.
 *
 * Probna Vercel adresa (*.vercel.app) dobiva X-Robots-Tag: noindex u
 * next.config.ts, pa se ne natječe s pravom domenom. SITE_INDEXABLE=false
 * isključuje indeksiranje cijelog builda (npr. prije lansiranja).
 */
export const indexable = process.env.SITE_INDEXABLE !== "false";

export function rootMetadata(lang: Lang): Metadata {
  const r = ROOT[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: `${r.title} | ${site.name}`, template: `%s | ${site.name}` },
    description: r.description,
    keywords: r.keywords,
    alternates: { canonical: path("home", lang), languages: languageAlternates("home") },
    openGraph: og({ title: r.ogTitle, description: r.description, url: path("home", lang), lang }),
    /* Bez naslova i opisa: Next ih za svaku stranicu preuzima iz openGraph. */
    twitter: { card: "summary_large_image" },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: false },
  };
}

export { langs };
