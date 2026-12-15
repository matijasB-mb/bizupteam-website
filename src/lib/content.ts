import type { Lang, RouteKey } from "@/lib/i18n";
import * as siteHr from "@/lib/site";
import * as siteEn from "@/lib/site.en";
import * as uslugeHr from "@/lib/usluge";
import * as uslugeEn from "@/lib/usluge.en";

/**
 * Sadržaj po jeziku.
 *
 * Hrvatska datoteka je izvor oblika; engleska mora imati iste izvoze istih
 * tipova. Ovdje se to provjerava pri prevođenju: ako se u site.ts doda polje,
 * a u site.en.ts zaboravi, `npm run build` ne prolazi — umjesto da engleska
 * stranica jednog dana prikaže prazno mjesto.
 *
 * `W` proširuje doslovne tipove ("Low") na `string`, jer su hrvatske vrijednosti
 * `as const`, a engleske ne smiju biti vezane uz hrvatske riječi.
 */

/** Ključevi ruta i grupe ostaju doslovni tipovi: nisu tekst nego identifikatori. */
type Keep = RouteKey | "telekom" | "canon";

type W<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends string
    ? T extends Keep
      ? T
      : string
    : T extends readonly (infer U)[]
      ? readonly W<U>[]
      : T extends object
        ? { -readonly [K in keyof T]: W<T[K]> }
        : T;

export type SiteContent = W<typeof siteHr>;
export type UslugeContent = W<typeof uslugeHr>;

const site: Record<Lang, SiteContent> = { hr: siteHr, en: siteEn };
const usluge: Record<Lang, UslugeContent> = { hr: uslugeHr, en: uslugeEn };

export const getSite = (lang: Lang) => site[lang];
export const getUsluge = (lang: Lang) => usluge[lang];
