import type { MetadataRoute } from "next";
import { path, routeKeys, type Lang, type RouteKey } from "@/lib/i18n";
import { site } from "@/lib/site";

/* Statički izvoz traži da ruta bude eksplicitno statična; na Vercelu je
   ionako nema smisla generirati po zahtjevu. */
export const dynamic = "force-static";

const priority: Record<RouteKey, number> = {
  home: 1,
  services: 0.9,
  "a1-telekomunikacije": 0.8,
  "a3-kolor": 0.8,
  "a3-monokromatski": 0.8,
  "a4-kolor": 0.8,
  "a4-monokromatski": 0.8,
  "najam-printera": 0.8,
  contact: 0.8,
  about: 0.7,
  why: 0.7,
  team: 0.6,
  privacy: 0.2,
  terms: 0.2,
};

const abs = (p: string) => `${site.url}${p}`;

/**
 * Svaka stranica dolazi u oba jezika, a svaki unos navodi i drugu inačicu
 * (hreflang), uz x-default na hrvatsku. Isto što stoji u <head>-u stranice:
 * tražilica tako vidi isti odnos iz dva izvora.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const langs: Lang[] = ["hr", "en"];

  return routeKeys.flatMap((key) =>
    langs.map((lang) => ({
      url: abs(path(key, lang)),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: priority[key],
      alternates: {
        languages: {
          hr: abs(path(key, "hr")),
          en: abs(path(key, "en")),
          "x-default": abs(path(key, "hr")),
        },
      },
    })),
  );
}
